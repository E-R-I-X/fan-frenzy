'use client';
// The home page's Football ticket. Tapping it opens the four football quizzes underneath.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ShowScene from './ShowScene';
import type { ThemeId } from '@/lib/types';

export interface QuizLink {
  id: string;
  name: string;
  place: string;
  theme: ThemeId;
}

export default function FootballTicket({ quizzes }: { quizzes: QuizLink[] }) {
  const [open, setOpen] = useState(false);

  // coming back from a football quiz (/#football) opens it again
  useEffect(() => {
    if (window.location.hash === '#football') setOpen(true);
  }, []);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    window.history.replaceState(null, '', next ? '/#football' : '/');
    if (next) setTimeout(() => document.getElementById('football-quizzes')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  };

  return (
    <>
      <button type="button" id="football" className={`ticket football-ticket${open ? ' open' : ''}`} aria-expanded={open} aria-controls="football-quizzes" onClick={toggle}>
        <span className="art footart" aria-hidden="true">
          {quizzes.map((q) => (
            <span key={q.id} className="foottile">
              <ShowScene theme={q.theme} uid={`ticket-${q.id}`} />
            </span>
          ))}
        </span>
        <span className="tb">
          <b>Football</b>
          <small>Premier League, Champions League and more</small>
          <span className="go">{open ? 'Close' : 'Open'}</span>
        </span>
      </button>
      {open ? (
        <div id="football-quizzes" className="subtickets" role="region" aria-label="Football quizzes">
          {quizzes.map((q) => (
            <Link key={q.id} className="subticket" href={`/${q.id}`}>
              <span className="art">
                <ShowScene theme={q.theme} uid={`sub-${q.id}`} />
              </span>
              <span className="tb">
                <b>{q.name}</b>
                <small>{q.place}</small>
              </span>
              <span className="go">Play</span>
            </Link>
          ))}
        </div>
      ) : null}
    </>
  );
}
