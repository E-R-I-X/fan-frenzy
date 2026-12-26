'use client';
// "Big right now", under the dailies: what people are talking about this week (lib/hot.ts).
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ShowScene from './ShowScene';
import { dayKey } from '@/lib/daily';
import { HOT, hotNow } from '@/lib/hot';

export default function HotRow() {
  const [list, setList] = useState(HOT);
  // the page is made when the site is built, so out-of-date ones are taken off here
  useEffect(() => setList(hotNow(dayKey())), []);
  if (!list.length) return null;
  return (
    <section className="hot" aria-labelledby="hot-title">
      <h2 className="sub" id="hot-title">
        Big right now
      </h2>
      <div className="hotgrid">
        {list.map((h) => (
          <Link key={h.href} prefetch={false} href={h.href} className="hotone">
            <span className="hotart">
              <ShowScene theme={h.theme} uid={`hot${h.href.slice(1)}`} />
            </span>
            <span>
              <b>{h.name}</b>
              <small>{h.why}</small>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
