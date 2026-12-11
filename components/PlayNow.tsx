'use client';
// The big "Play now" button at the top of the home page: one tap starts a normal round
// (10 questions, multiple choice) of a popular quiz, so a new visitor doesn't have to choose first.
// The quiz changes each day.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PLAY_NOW, playNowFor } from '@/lib/playnow';

export default function PlayNow() {
  // the day is read in the browser, so a page built yesterday still shows today's quiz
  const [pick, setPick] = useState(PLAY_NOW[0]);
  useEffect(() => setPick(playNowFor()), []);
  return (
    <div className="playnow">
      <Link className="btn btn-sun playnow-btn" href={`/${pick.id}?play=10`}>
        <PlayIcon />
        <span>
          Play now: {pick.name} <small>(10 questions)</small>
        </span>
      </Link>
      <a className="playnow-more" href="#quizzes">
        or pick your show below
      </a>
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
