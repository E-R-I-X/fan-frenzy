'use client';
// The home page's daily challenges, as a row of circles like WhatsApp statuses: a yellow ring means
// not played yet today, a green tick means done, and a flame shows a streak. One tap plays it.
// Above them, a reminder when a streak's daily hasn't been played yet today.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ShowScene from './ShowScene';
import { Flame } from './Icons';
import { logEvent } from '@/lib/analytics';
import { playerStats } from '@/lib/badges';
import { dayKey } from '@/lib/daily';
import { load, save } from '@/lib/storage';
import { dailyLabel, dailyStatuses, type DailyQuiz, type DailyStatus } from '@/lib/streaks';
import { useNextDaily } from '@/lib/useNextDaily';

const CLOSED_KEY = 'ff-streak-banner-closed';
const SHOWN_KEY = 'ff-streak-banner-shown';

const title = (name: string) => (name === 'football' ? 'Football' : name);

export default function HubDailies({ quizzes }: { quizzes: DailyQuiz[] }) {
  // the server doesn't know your results, so the row starts in the usual order and fills in once loaded
  const [list, setList] = useState<(DailyQuiz & Partial<DailyStatus>)[]>(quizzes);
  const [ready, setReady] = useState(false);
  const [bannerClosed, setBannerClosed] = useState(true);
  const [all, setAll] = useState(false);
  const wait = useNextDaily();

  useEffect(() => {
    setList(dailyStatuses(quizzes, dayKey(), playerStats().per));
    setBannerClosed(load<string>(CLOSED_KEY, '') === dayKey());
    setReady(true);
  }, [quizzes]);

  // the longest streak whose daily hasn't been played yet today
  const waiting = ready ? ([...list].filter((d) => d.streak && !d.today).sort((a, b) => (b.streak ?? 0) - (a.streak ?? 0))[0] ?? null) : null;
  const showBanner = !!waiting && !bannerClosed;

  useEffect(() => {
    if (!showBanner || !waiting) return;
    const tag = `${dayKey()}|${waiting.home}`;
    if (load<string>(SHOWN_KEY, '') === tag) return;
    save(SHOWN_KEY, tag);
    logEvent('streak_banner_shown', { show: waiting.home, n: waiting.streak });
  }, [showBanner, waiting]);

  return (
    <>
      {showBanner && waiting ? (
        <div className="card streakbanner" role="status">
          <Flame />
          <p>
            Your <b>{dailyLabel(title(waiting.name))}</b> daily is waiting. Keep your {waiting.streak}-day streak going!
          </p>
          <Link className="btn btn-sun" prefetch={false} href={`/${waiting.id}?daily=1`} onClick={() => logEvent('streak_banner_clicked', { show: waiting.home, n: waiting.streak })}>
            Play
          </Link>
          <button
            type="button"
            className="sb-close"
            aria-label="Close"
            onClick={() => {
              save(CLOSED_KEY, dayKey());
              setBannerClosed(true);
            }}
          >
            ×
          </button>
        </div>
      ) : null}
      <section className="dailies2" aria-labelledby="dailies-title">
        <div className="d2-head">
          <h2 id="dailies-title">Today&apos;s dailies</h2>
          <small>{wait ? `new in ${wait}` : ''}</small>
        </div>
        <div className={`d2-row${all ? ' all' : ''}`}>
          {list.map((d) => (
            <Link
              key={d.home}
              prefetch={false}
              className={`d2${d.today ? ' done' : ''}`}
              href={d.today ? `/${d.id}?board=daily` : `/${d.id}?daily=1`}
              aria-label={`${title(d.name)} daily: ${d.today ? `done, ${d.today.correct} out of 10` : 'not played yet'}${d.streak ? `, ${d.streak}-day streak` : ''}`}
            >
              <span className="d2-ring">
                <span className="d2-pic" aria-hidden="true">
                  <ShowScene theme={d.theme} uid={`d2-${d.home}`} />
                </span>
                {d.streak ? (
                  <span className="d2-fire" aria-hidden="true">
                    <Flame />
                    {d.streak}
                  </span>
                ) : null}
                {d.today ? (
                  <span className="d2-tick" aria-hidden="true">
                    ✓
                  </span>
                ) : null}
              </span>
              <span className="d2-name">{title(d.name)}</span>
            </Link>
          ))}
        </div>
        {/* laptops show the first twelve, so the box doesn't push everything else down; phones slide sideways */}
        {list.length > 12 ? (
          <button type="button" className="btn d2-more" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? 'Show fewer' : 'See all dailies'}
          </button>
        ) : null}
      </section>
    </>
  );
}
