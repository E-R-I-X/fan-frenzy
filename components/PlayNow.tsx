'use client';
// The big "Play now" button at the top of the home page: one tap starts a normal round
// (10 questions, multiple choice), so a player doesn't have to choose first.
// What it offers: the favourite quiz set on the profile page, if any; otherwise a quiz from the category
// in lib/intro.ts playNowChoice (the welcome screen's answer for the first few rounds, then whatever the
// player plays most), changing each day; otherwise today's quiz from the usual rotation.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { playerStats } from '@/lib/badges';
import { QUIZ_LIST, QUIZ_NAMES } from '@/lib/catalog';
import { getIntro, INTRO_QUIZZES, introQuizFor, playNowChoice } from '@/lib/intro';
import { PLAY_NOW, playNowFor } from '@/lib/playnow';
import { getProfile } from '@/lib/profile';
import { shortName } from '@/lib/streaks';

const FAMILIES: Record<string, string | undefined> = Object.fromEntries(QUIZ_LIST.map((q) => [q.id, q.family]));

/** What the swap button takes turns with: the quizzes Play now may offer anyone (lib/intro.ts). */
const SWAP = [...new Set(Object.values(INTRO_QUIZZES).flat())];

export default function PlayNow() {
  // read in the browser, so a page built yesterday still shows today's quiz
  const [pick, setPick] = useState(PLAY_NOW[0]);
  useEffect(() => {
    const read = () => {
      const fav = getProfile().fav;
      if (fav && QUIZ_NAMES[fav]) return setPick({ id: fav, name: QUIZ_NAMES[fav] });
      const s = playerStats();
      const choice = playNowChoice(getIntro(), s.per, s.rounds, FAMILIES);
      if (choice) {
        const id = introQuizFor(choice);
        return setPick({ id, name: QUIZ_NAMES[id] ?? id });
      }
      setPick(playNowFor());
    };
    read();
    // the welcome screen was answered or skipped
    window.addEventListener('ff-intro', read);
    return () => window.removeEventListener('ff-intro', read);
  }, []);
  const swap = () => {
    const others = SWAP.filter((id) => id !== pick.id && QUIZ_NAMES[id]);
    const id = others[Math.floor(Math.random() * others.length)];
    setPick({ id, name: shortName(QUIZ_NAMES[id]) });
  };
  return (
    <div className="playnow">
      <Link className="btn playnow-btn" href={`/${pick.id}?play=10`}>
        <PlayIcon />
        <span aria-live="polite">
          Play now: {pick.name} <small>(10 questions)</small>
        </span>
      </Link>
      <button type="button" className="swapbtn" aria-label="Pick another quiz" onClick={swap}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 7h3.5c5 0 6 10 11 10H21M3 17h3.5c1.8 0 3-1.3 4-3M13.5 10c1-1.7 2.2-3 4-3H21M18 4l3 3-3 3M18 14l3 3-3 3" />
        </svg>
      </button>
    </div>
  );
}

export function PlayIcon() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <circle cx="16" cy="16" r="13.5" fill="#fff" stroke="currentColor" strokeWidth="2.8" />
      <path d="M13 10.5v11l9-5.5z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
