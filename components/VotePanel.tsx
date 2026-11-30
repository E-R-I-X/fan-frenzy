'use client';
// "Vote for the next show": pick from the list, or suggest one that isn't there (suggestions stay private).
import { useEffect, useState, type FormEvent } from 'react';
import { logEvent } from '@/lib/analytics';
import { showVotes, suggestShow, voteShow, type ShowVote } from '@/lib/online';
import { load, save } from '@/lib/storage';
import { onlineReady } from '@/lib/supabase';

const VOTED_KEY = 'ff-voted';
const MAX_VOTES = 3;

export default function VotePanel() {
  const [rows, setRows] = useState<ShowVote[] | null>(null);
  const [voted, setVoted] = useState<string[]>([]);
  const [busy, setBusy] = useState('');
  const [failed, setFailed] = useState(false);
  const [idea, setIdea] = useState('');
  const [sent, setSent] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    if (!onlineReady) return;
    setVoted(load<string[]>(VOTED_KEY, []));
    let live = true;
    void showVotes().then((r) => live && (r ? setRows(r) : setFailed(true)));
    return () => {
      live = false;
    };
  }, []);

  if (!onlineReady || (failed && !rows)) return null;

  async function vote(id: string) {
    if (voted.includes(id) || voted.length >= MAX_VOTES || busy) return;
    setBusy(id);
    const ok = await voteShow(id);
    setBusy('');
    if (!ok) return;
    logEvent('vote', { info: { id } });
    const next = [...voted, id];
    setVoted(next);
    save(VOTED_KEY, next);
    setRows((r) => (r ? r.map((x) => (x.id === id ? { ...x, votes: x.votes + 1 } : x)) : r));
  }

  async function suggest(e: FormEvent) {
    e.preventDefault();
    if (idea.trim().length < 2) return;
    setSent('sending');
    const ok = await suggestShow(idea);
    setSent(ok ? 'sent' : 'error');
    if (ok) setIdea('');
  }

  const top = rows ? Math.max(1, ...rows.map((r) => r.votes)) : 1;
  const left = MAX_VOTES - voted.length;

  return (
    <section className="card panel vote" aria-labelledby="vote-title">
      <h2 className="title" id="vote-title">
        Vote for the next show
      </h2>
      <p className="note">{left > 0 ? `Pick up to ${MAX_VOTES}. You have ${left} ${left === 1 ? 'vote' : 'votes'} left.` : 'Thanks for voting! The top picks get made first.'}</p>
      {!rows ? <p className="note">Loading…</p> : null}
      {rows ? (
        <ul className="votes">
          {rows.map((r) => {
            const mine = voted.includes(r.id);
            return (
              <li key={r.id}>
                <button type="button" className={mine ? 'mine' : ''} disabled={mine || left <= 0 || !!busy} aria-pressed={mine} onClick={() => void vote(r.id)}>
                  <span className="vname">{r.name}</span>
                  <span className="vbar" style={{ width: `${Math.round((r.votes / top) * 100)}%` }} />
                  <span className="vcount">{mine ? '✓ ' : ''}{r.votes}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
      <form className="suggest" onSubmit={suggest}>
        <label htmlFor="suggest-show">Not on the list?</label>
        <div className="row">
          <input
            id="suggest-show"
            value={idea}
            maxLength={60}
            placeholder="Suggest a show, film or league"
            disabled={sent === 'sending'}
            onChange={(e) => {
              setIdea(e.target.value);
              if (sent !== 'idle' && sent !== 'sending') setSent('idle');
            }}
          />
          <button type="submit" className="btn btn-sun" disabled={idea.trim().length < 2 || sent === 'sending'}>
            {sent === 'sending' ? 'Sending…' : 'Suggest'}
          </button>
        </div>
        {sent === 'sent' ? <p className="note">Thanks! Got it.</p> : null}
        {sent === 'error' ? <p className="error">Couldn&apos;t send it right now. Try again in a moment.</p> : null}
      </form>
    </section>
  );
}
