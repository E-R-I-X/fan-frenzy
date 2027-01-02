'use client';
// "Big right now" on the home page: what people are talking about this week (lib/hot.ts) and the newest
// quizzes (lib/fresh.ts), in one row that slides sideways.
import { useEffect, useState } from 'react';
import Ticket from './Ticket';
import { dayKey } from '@/lib/daily';
import { freshOn } from '@/lib/fresh';
import { isFolder } from '@/lib/hublist';
import { bigNow, type PickCard } from '@/lib/picks';

export default function HotRow({ cards, day }: { cards: PickCard[]; day: string }) {
  // the page is made when the site is built, so out-of-date ones are taken off here
  const [today, setToday] = useState(day);
  useEffect(() => setToday(dayKey()), []);
  const fresh = freshOn(today);
  const list = bigNow(today).flatMap((id) => cards.find((c) => c.id === id) ?? []);
  if (!list.length) return null;
  return (
    <section className="homerow" aria-labelledby="hot-title">
      <h2 id="hot-title">Big right now</h2>
      <div className="tickets mini slide">
        {list.map((c) => (
          <Ticket key={c.id} {...c} folder={isFolder(c.id)} fresh={fresh.includes(c.id)} />
        ))}
      </div>
    </section>
  );
}
