'use client';
// "Report this question": a tiny private form. Reports go to the question_reports table.
import { useState } from 'react';
import { qid } from '@/lib/deck';
import { logEvent } from '@/lib/analytics';
import { reportQuestion, type ReportReason } from '@/lib/online';
import { load, save } from '@/lib/storage';
import { onlineReady } from '@/lib/supabase';
import type { Question } from '@/lib/types';

const REASONS: { id: ReportReason; label: string }[] = [
  { id: 'wrong', label: 'The answer is wrong' },
  { id: 'unclear', label: 'The question is unclear' },
  { id: 'typo', label: 'Spelling or typo' },
  { id: 'other', label: 'Something else' },
];

const SENT_KEY = 'ff-reported';

export default function ReportQuestion({ show, question, compact = false }: { show: string; question: Question; compact?: boolean }) {
  const id = qid(question);
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<ReportReason>('wrong');
  const [note, setNote] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>(() =>
    load<string[]>(SENT_KEY, []).includes(`${show}:${id}`) ? 'sent' : 'idle',
  );
  if (!onlineReady) return null;
  if (state === 'sent') return <span className="report-done">Reported. Thanks!</span>;
  if (!open)
    return (
      <button type="button" className={compact ? 'linkish' : 'linkish report-open'} onClick={() => setOpen(true)}>
        Report this question
      </button>
    );

  async function send() {
    setState('sending');
    const ok = await reportQuestion({ show, qid: id, question: question.q, reason, note });
    if (ok) {
      save(SENT_KEY, [...load<string[]>(SENT_KEY, []), `${show}:${id}`].slice(-300));
      logEvent('report', { show, info: { reason } });
    }
    setState(ok ? 'sent' : 'error');
  }

  return (
    <div className="report">
      <p className="report-title">What&apos;s wrong with this question?</p>
      <div className="report-reasons" role="radiogroup" aria-label="Reason">
        {REASONS.map((r) => (
          <button key={r.id} type="button" role="radio" aria-checked={reason === r.id} className={reason === r.id ? 'on' : ''} onClick={() => setReason(r.id)}>
            {r.label}
          </button>
        ))}
      </div>
      <input value={note} maxLength={300} placeholder="Anything to add? (optional)" onChange={(e) => setNote(e.target.value)} aria-label="Details" />
      <div className="row">
        <button type="button" className="btn btn-sun" disabled={state === 'sending'} onClick={() => void send()}>
          {state === 'sending' ? 'Sending…' : 'Send report'}
        </button>
        <button type="button" className="btn" onClick={() => setOpen(false)}>
          Cancel
        </button>
      </div>
      {state === 'error' ? <p className="error">Couldn&apos;t send it right now. Try again in a moment.</p> : null}
    </div>
  );
}
