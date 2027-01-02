'use client';
// "Jump back in" on the home page: the last few quizzes this player played. Nothing shows for someone new.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ShowScene from './ShowScene';
import { playerStats } from '@/lib/badges';
import { backTo, type PickCard } from '@/lib/picks';
import { shortName } from '@/lib/streaks';

export default function JumpBack({ cards }: { cards: PickCard[] }) {
  const [list, setList] = useState<PickCard[]>([]);
  useEffect(() => {
    const s = playerStats();
    const by = new Map(cards.map((c) => [c.id, c]));
    setList(backTo(s.recent, s.per, (id) => by.has(id)).map((id) => by.get(id)!));
  }, [cards]);
  if (!list.length) return null;
  return (
    <section className="homerow" aria-labelledby="back-title">
      <h2 id="back-title">Jump back in</h2>
      <div className="slide backs">
        {list.map((c) => (
          <Link key={c.id} prefetch={false} href={`/${c.id}`} className="hotone">
            <span className="hotart" aria-hidden="true">
              <ShowScene theme={c.theme} uid={`back-${c.id}`} />
            </span>
            <b>{shortName(c.name)}</b>
          </Link>
        ))}
      </div>
    </section>
  );
}
