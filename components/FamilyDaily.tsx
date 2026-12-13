'use client';
// A family's daily on its page (/football, /barbie): one daily shared by every quiz in the family
// (it also sits on each member quiz's page).
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Flame } from './Icons';
import { dailyResult, dayKey } from '@/lib/daily';
import { quizStreak } from '@/lib/streaks';
import { useNextDaily } from '@/lib/useNextDaily';
import type { RoundResult } from '@/lib/types';

export default function FamilyDaily({ family, word, from, first }: { family: string; word: string; from: string; first: string }) {
  const [state, setState] = useState<{ today: RoundResult | null; streak: number } | null>(null);
  const wait = useNextDaily();
  useEffect(() => setState({ today: dailyResult(family, dayKey()), streak: quizStreak(family) }), [family]);
  const today = state?.today;
  return (
    <div className={`dailystrip fb-daily${today ? ' done' : ''}`}>
      <div className="ds-text">
        <b>Today&apos;s {word} daily</b>
        <span className="ds-status">
          <span className="ds-state">{today ? `Done: ${today.correct}/10` : 'Not played yet'}</span>
          {state?.streak ? (
            <>
              {' '}
              <span className="ds-streak">
                · <Flame /> {state.streak}-day streak
              </span>
            </>
          ) : null}
        </span>
        <small>
          10 questions, one try, {from}
          {wait ? ` · next in ${wait}` : ''}
        </small>
      </div>
      <Link className={`btn${today ? '' : ' btn-sun'}`} href={today ? `/${first}?board=daily` : `/${first}?daily=1`}>
        {today ? 'Ranks' : 'Play'}
      </Link>
    </div>
  );
}
