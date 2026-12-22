'use client';
import { useEffect, useRef, useState } from 'react';
import Avatar from './Avatar';
import { BackIcon } from './Battle';
import ProfileCard from './ProfileCard';
import { dayKey } from '@/lib/daily';
import { classicScores, topScores, type ScoreRow } from '@/lib/online';
import { fetchProfiles, getProfile, type PublicProfile } from '@/lib/profile';
import { onlineReady } from '@/lib/supabase';
import type { Mode, RoundKind, ShowConfig } from '@/lib/types';

const TABS: { id: string; label: string; kind: RoundKind; mode: Mode; note?: string }[] = [
  { id: 'daily', label: "Today's daily", kind: 'daily', mode: 'mcq' },
  { id: 'best', label: 'Best dailies', kind: 'daily', mode: 'mcq', note: "Each player's best daily score, from every day so far." },
  { id: 'survival', label: 'Survival', kind: 'survival', mode: 'mcq' },
  // 'mcq' is the id older links and the results screen use
  { id: 'mcq', label: 'Classic', kind: 'solo', mode: 'mcq', note: 'Normal rounds of any length, ranked by points per question.' },
];
const DAILY_TABS = ['daily', 'best'];

export default function Leaderboard({ show, onBack, start, dailyId = show.id }: { show: ShowConfig; onBack: () => void; start?: string; dailyId?: string | null }) {
  // the daily tab shows the family's shared daily board; quizzes without a daily challenge don't have one
  const tabs = dailyId ? TABS : TABS.filter((t) => !DAILY_TABS.includes(t.id));
  const [tab, setTab] = useState(start && tabs.some((t) => t.id === start) ? start : tabs[0].id);
  const [rows, setRows] = useState<ScoreRow[] | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [profiles, setProfiles] = useState<Record<string, PublicProfile>>({});
  const [open, setOpen] = useState<PublicProfile | null>(null);
  const myId = getProfile().id;

  const topRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    topRef.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (!onlineReady) return;
    const t = tabs.find((x) => x.id === tab)!;
    let alive = true;
    setState('loading');
    const load =
      t.id === 'mcq' ? classicScores(show.id, t.mode) : topScores(t.kind === 'daily' && dailyId ? dailyId : show.id, t.kind, t.mode, dayKey(), t.id === 'best');
    load.then((r) => {
      if (!alive) return;
      setRows(r);
      setState(r ? 'ready' : 'error');
      if (r) fetchProfiles(r.map((x) => x.profile_id)).then((m) => alive && setProfiles(m));
    });
    return () => {
      alive = false;
    };
  }, [tab, show.id, dailyId]);

  return (
    <section className="band">
      <div className="wrap narrow">
        <button type="button" className="pill back" onClick={onBack}>
          <BackIcon /> Back
        </button>
        <div className="card panel">
          <h2 className="title lb-title" ref={topRef} tabIndex={-1}>
            Leaderboard
          </h2>
          {!onlineReady ? (
            <p>Leaderboards need Supabase. Add your Supabase URL and key (see the README) and redeploy.</p>
          ) : (
            <>
              <div className="tabs" role="tablist">
                {tabs.map((t) => (
                  <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
                    {t.id === 'daily' && show.family ? `Today's ${show.family.name.toLowerCase()} daily` : t.label}
                  </button>
                ))}
              </div>
              {tabs.find((t) => t.id === tab)?.note ? <p className="note board-note">{tabs.find((t) => t.id === tab)!.note}</p> : null}
              {state === 'loading' ? <p className="note">Loading…</p> : null}
              {state === 'error' ? <p className="error">Couldn&apos;t load the leaderboard right now.</p> : null}
              {state === 'ready' && rows && !rows.length ? <p className="note">No scores yet. Be the first!</p> : null}
              {state === 'ready' && rows && rows.length ? (
                <ol className="board">
                  {rows.map((r, i) => {
                    const p = r.profile_id ? profiles[r.profile_id] : undefined;
                    return (
                    <li key={`${r.name}-${r.created_at}-${i}`} className={`${i < 3 ? `top${i + 1}` : ''}${r.profile_id && r.profile_id === myId ? ' me' : ''}`}>
                      <span className="place">{i + 1}</span>
                      {p ? (
                        <button type="button" className="who-btn" aria-label={`See ${who(r, p)}'s profile`} onClick={() => setOpen(p)}>
                          <Avatar name={p.avatar} color={p.color} size="xs" />
                        </button>
                      ) : null}
                      <span className="who">{who(r, p)}</span>
                      <small>{tab === 'survival' ? `${r.correct} right` : tab === 'best' ? dayLabel(r.day) : `${r.correct}/${r.total ?? 10}`}</small>
                      <b>{r.score.toLocaleString('en-US')}</b>
                    </li>
                    );
                  })}
                </ol>
              ) : null}
              {state === 'ready' && Object.keys(profiles).length ? <p className="note">Tap a picture to see that player&apos;s profile.</p> : null}
              {open ? <ProfileCard profile={open} onClose={() => setOpen(null)} /> : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/** "Dec 18": the day of a daily score. */
function dayLabel(day?: string | null): string {
  if (!day) return '';
  return new Date(`${day}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

/** A player's current name (if they've changed it since posting), otherwise the name on the score. */
function who(r: ScoreRow, p?: PublicProfile): string {
  return p?.name && p.name !== 'You' ? p.name : r.name;
}
