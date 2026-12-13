'use client';
// The football daily on /football: one daily shared by all ten competitions (it also sits on each
// football quiz's page).
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Flame } from './Icons';
import { dailyResult, dayKey } from '@/lib/daily';
import { quizStreak } from '@/lib/streaks';
import { useNextDaily } from '@/lib/useNextDaily';
import type { RoundResult } from '@/lib/types';

export default function FootballDaily({ first }: { first: string }) {
  const [state, setState] = useState<{ today: RoundResult | null; streak: number } | null>(null);
  const wait = useNextDaily();
  useEffect(() => setState({ today: dailyResult('football', dayKey()), streak: quizStreak('football') }), []);
  const today = state?.today;
  return (
    <div className={`dailystrip fb-daily${today ? ' done' : ''}`}>
      <div className="ds-text">
        <b>Today&apos;s football daily</b>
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
        <small>10 questions, one try, from every competition{wait ? ` · next in ${wait}` : ''}</small>
      </div>
      <Link className={`btn${today ? '' : ' btn-sun'}`} href={today ? `/${first}?board=daily` : `/${first}?daily=1`}>
        {today ? 'Ranks' : 'Play'}
      </Link>
    </div>
  );
}
