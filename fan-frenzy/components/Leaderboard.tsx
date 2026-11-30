'use client';
import { useEffect, useState } from 'react';
import { BackIcon } from './Battle';
import { dayKey } from '@/lib/daily';
import { topScores, type ScoreRow } from '@/lib/online';
import { onlineReady } from '@/lib/supabase';
import type { Mode, RoundKind, ShowConfig } from '@/lib/types';

const TABS: { id: string; label: string; kind: RoundKind; mode: Mode }[] = [
  { id: 'daily', label: "Today's challenge", kind: 'daily', mode: 'mcq' },
  { id: 'mcq', label: 'All-time · Multiple choice', kind: 'solo', mode: 'mcq' },
  { id: 'type', label: 'All-time · Straight answer', kind: 'solo', mode: 'type' },
  { id: 'survival', label: 'Survival', kind: 'survival', mode: 'mcq' },
];

export default function Leaderboard({ show, onBack, start }: { show: ShowConfig; onBack: () => void; start?: string }) {
  const [tab, setTab] = useState(start && TABS.some((t) => t.id === start) ? start : TABS[0].id);
  const [rows, setRows] = useState<ScoreRow[] | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (!onlineReady) return;
    const t = TABS.find((x) => x.id === tab)!;
    let alive = true;
    setState('loading');
    topScores(show.id, t.kind, t.mode, dayKey()).then((r) => {
      if (!alive) return;
      setRows(r);
      setState(r ? 'ready' : 'error');
    });
    return () => {
      alive = false;
    };
  }, [tab, show.id]);

  return (
    <section className="band">
      <div className="wrap narrow">
        <button type="button" className="pill back" onClick={onBack}>
          <BackIcon /> Back
        </button>
        <div className="card panel">
          <h2 className="title">Leaderboard</h2>
          {!onlineReady ? (
            <p>Leaderboards need Supabase. Add your Supabase URL and key (see the README) and redeploy.</p>
          ) : (
            <>
              <div className="tabs" role="tablist">
                {TABS.map((t) => (
                  <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
                    {t.label}
                  </button>
                ))}
              </div>
              {state === 'loading' ? <p className="note">Loading…</p> : null}
              {state === 'error' ? <p className="error">Couldn&apos;t load the leaderboard right now.</p> : null}
              {state === 'ready' && rows && !rows.length ? <p className="note">No scores yet. Be the first!</p> : null}
              {state === 'ready' && rows && rows.length ? (
                <ol className="board">
                  {rows.map((r, i) => (
                    <li key={`${r.name}-${r.created_at}-${i}`} className={i < 3 ? `top${i + 1}` : ''}>
                      <span className="place">{i + 1}</span>
                      <span className="who">{r.name}</span>
                      <small>{tab === 'survival' ? `${r.correct} right` : `${r.correct}/10`}</small>
                      <b>{r.score.toLocaleString('en-US')}</b>
                    </li>
                  ))}
                </ol>
              ) : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
