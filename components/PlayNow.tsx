'use client';
// The big "Play now" button at the top of the home page: one tap starts a normal round
// (10 questions, multiple choice) of a popular quiz, so a new visitor doesn't have to choose first.
// The quiz changes each day. A first-time visitor picks what they're a fan of on the welcome screen
// (components/Welcome.tsx), and that picks the quiz behind the button. "Change" opens it again.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { openWelcome } from './Welcome';
import { QUIZ_NAMES } from '@/lib/catalog';
import { getIntro, INTRO_OPTIONS, introQuizFor, isChoice, type IntroAnswer } from '@/lib/intro';
import { PLAY_NOW, playNowFor } from '@/lib/playnow';

export default function PlayNow() {
  // the day and the saved answer are read in the browser, so a page built yesterday still shows today's quiz
  const [pick, setPick] = useState(PLAY_NOW[0]);
  const [intro, setIntroState] = useState<IntroAnswer>('skip');
  useEffect(() => {
    const read = () => {
      const answer = getIntro();
      setIntroState(answer);
      if (isChoice(answer)) {
        const id = introQuizFor(answer);
        setPick({ id, name: QUIZ_NAMES[id] ?? id });
      } else {
        setPick(playNowFor());
      }
    };
    read();
    // the welcome screen changed the answer (or was skipped)
    window.addEventListener('ff-intro', read);
    return () => window.removeEventListener('ff-intro', read);
  }, []);
  const label = isChoice(intro) ? INTRO_OPTIONS.find((o) => o.id === intro)?.label : null;
  return (
    <div className="playnow">
      <Link className="btn playnow-btn" href={`/${pick.id}?play=10`}>
        <PlayIcon />
        <span>
          Play now: {pick.name} <small>(10 questions)</small>
        </span>
      </Link>
      <button type="button" className="intro-skip" onClick={openWelcome}>
        {label ? `Not a ${label} fan? Change` : 'Pick what you\'re a fan of'}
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
