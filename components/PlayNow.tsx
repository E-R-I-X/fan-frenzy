'use client';
// The big "Play now" button at the top of the home page: one tap starts a normal round
// (10 questions, multiple choice) of a popular quiz, so a new visitor doesn't have to choose first.
// The quiz changes each day. A first-time visitor is asked one question ("What are you a fan of?"):
// the answer picks the quiz behind the button (see lib/intro.ts). It can be skipped or changed.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { QUIZ_NAMES } from '@/lib/catalog';
import { getIntro, INTRO_OPTIONS, introQuizFor, isChoice, setIntro, type IntroAnswer } from '@/lib/intro';
import { PLAY_NOW, playNowFor } from '@/lib/playnow';
import { onlineReady } from '@/lib/supabase';

export default function PlayNow() {
  // the day and the saved answer are read in the browser, so a page built yesterday still shows today's quiz
  const [pick, setPick] = useState(PLAY_NOW[0]);
  const [intro, setIntroState] = useState<IntroAnswer>('skip'); // 'skip' until read: no flash of the question
  useEffect(() => {
    const answer = getIntro();
    setIntroState(answer);
    if (isChoice(answer)) {
      const id = introQuizFor(answer);
      setPick({ id, name: QUIZ_NAMES[id] ?? id });
    } else {
      setPick(playNowFor());
    }
  }, []);
  const change = (v: IntroAnswer) => {
    setIntro(v);
    setIntroState(v);
    if (isChoice(v)) {
      const id = introQuizFor(v);
      setPick({ id, name: QUIZ_NAMES[id] ?? id });
    } else {
      setPick(playNowFor());
    }
  };
  return (
    <div className="playnow">
      <Link className="btn playnow-btn" href={`/${pick.id}?play=10`}>
        <PlayIcon />
        <span>
          Play now: {pick.name} <small>(10 questions)</small>
        </span>
      </Link>
      {intro === '' && (
        <div className="intro" role="group" aria-label="What are you a fan of?">
          <span className="intro-q">What are you a fan of?</span>
          <span className="intro-chips">
            {INTRO_OPTIONS.map((o) => (
              <Link key={o.id} className="intro-chip" href={`/${introQuizFor(o.id)}?play=10`} onClick={() => setIntro(o.id)}>
                {o.label}
              </Link>
            ))}
            <button type="button" className="intro-skip" onClick={() => change('skip')}>
              Skip
            </button>
          </span>
          {onlineReady ? (
            <Link className="intro-back" href="/me#restore">
              Played before? Get your progress back
            </Link>
          ) : null}
        </div>
      )}
      {isChoice(intro) && (
        <button type="button" className="intro-skip" onClick={() => change('')}>
          Not a {INTRO_OPTIONS.find((o) => o.id === intro)?.label} fan? Change
        </button>
      )}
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
