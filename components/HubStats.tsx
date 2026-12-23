'use client';
// Your daily streak and badge count, on the home page. The badges themselves live on your profile page.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BADGES, dailyStreak, earnedBadges } from '@/lib/badges';

export default function HubStats() {
  const [data, setData] = useState<{ streak: number; earned: Record<string, string> } | null>(null);

  useEffect(() => {
    setData({ streak: dailyStreak(), earned: earnedBadges() });
  }, []);

  if (!data) return null;
  const got = BADGES.filter((b) => data.earned[b.id]).length;
  if (!got && !data.streak) return null;

  return (
    <div className="card panel hubstats">
      <div className="hubstats-top">
        <div className="streakbox" title="Days in a row with a daily challenge played">
          <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
            <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff6b5b" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <div>
            <b>{data.streak}</b>
            <small>day streak</small>
          </div>
        </div>
        <div className="badgecount">
          <b>
            {got}/{BADGES.length}
          </b>
          <small>badges</small>
        </div>
        <Link className="btn seebadges" prefetch={false} href="/me#badges">
          See badges
        </Link>
      </div>
      {data.streak ? null : <p className="note">Play any daily challenge to start a streak.</p>}
    </div>
  );
}
