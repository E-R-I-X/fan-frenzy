'use client';
// The home page's daily challenges: a reminder when a streak is waiting, your streaks, and a row with
// today's daily for every quiz (Play, or Done with your score). The dailies themselves don't change.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ShowScene from './ShowScene';
import { Flame } from './ShowMenu';
import { PlayIcon } from './PlayNow';
import { logEvent } from '@/lib/analytics';
import { playerStats } from '@/lib/badges';
import { dayKey } from '@/lib/daily';
import { load, save } from '@/lib/storage';
import { dailyLabel, dailyQuizzes, dailyStatuses, type DailyQuiz, type DailyStatus } from '@/lib/streaks';
import { useNextDaily } from '@/lib/useNextDaily';

const CLOSED_KEY = 'ff-streak-banner-closed';
const SHOWN_KEY = 'ff-streak-banner-shown';

const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

export default function HubDailies() {
  // the server doesn't know your results, so the row starts in the usual order and fills in once loaded
  const [list, setList] = useState<(DailyQuiz & Partial<DailyStatus>)[]>(() => dailyQuizzes());
  const [ready, setReady] = useState(false);
  const [bannerClosed, setBannerClosed] = useState(true);
  const wait = useNextDaily();

  useEffect(() => {
    setList(dailyStatuses(dayKey(), playerStats().per));
    setBannerClosed(load<string>(CLOSED_KEY, '') === dayKey());
    setReady(true);
  }, []);

  const streaks = ready ? list.filter((d) => d.streak).sort((a, b) => (b.streak ?? 0) - (a.streak ?? 0)) : [];
  // the longest streak whose daily hasn't been played yet today
  const waiting = streaks.find((d) => !d.today) ?? null;
  const showBanner = ready && waiting && !bannerClosed;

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
            Your <b>{dailyLabel(waiting.name)}</b> daily is waiting. Keep your {waiting.streak}-day streak going!
          </p>
          <Link className="btn btn-sun" href={`/${waiting.id}?daily=1`} onClick={() => logEvent('streak_banner_clicked', { show: waiting.home, n: waiting.streak })}>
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
      <section className="dailies" aria-labelledby="dailies-title">
        <div className="dailies-head">
          <h2 className="sub" id="dailies-title">
            Today&apos;s dailies
          </h2>
          <small>{wait ? `Same 10 questions for everyone · new ones in ${wait}` : 'Same 10 questions for everyone, one try'}</small>
        </div>
        {streaks.length ? (
          <p className="mystreaks">
            <Flame /> Your streaks:{' '}
            {streaks.map((d, i) => (
              <span key={d.home}>
                {i ? ', ' : ''}
                <b>{d.name === 'football' ? 'Football' : d.name}</b> {days(d.streak!)}
              </span>
            ))}
          </p>
        ) : null}
        <div className="dailyrow">
          {list.map((d) => (
            <Link key={d.home} className={`dailycard${d.today ? ' done' : ''}`} href={d.today ? `/${d.id}?board=daily` : `/${d.id}?daily=1`}>
              <span className="dc-art" aria-hidden="true">
                <ShowScene theme={d.theme} uid={`daily-${d.home}`} />
                {d.streak ? (
                  <span className="dc-streak">
                    <Flame /> {d.streak}
                  </span>
                ) : null}
              </span>
              <b>{d.name === 'football' ? 'Football' : d.name}</b>
              {d.today ? (
                <span className="dc-done">Done {d.today.correct}/10</span>
              ) : (
                <span className="dc-play">
                  <PlayIcon /> Play
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
