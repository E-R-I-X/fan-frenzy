'use client';
// Every quiz (/quizzes): a search bar and category chips that stay at the top while you scroll, and a row that slides
// sideways for each category. Searching, a chip or "See all" gives the full A to Z list, two tickets across on phones.
// The address keeps the category (/quizzes#anime), so the back button finds it again. Each family (football, the Barbie
// movies) sits behind one folder ticket (see lib/hublist.ts).
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Chips, Rows, SearchBox, Tickets } from './Finder';
import VotePanel from './VotePanel';
import { dayKey } from '@/lib/daily';
import { freshOn } from '@/lib/fresh';
import { chipSlug, findQuizzes, quizRows, searchIndex, type Chip, type QuizCard } from '@/lib/hublist';
import { replaceUrl } from '@/lib/nav';
import type { Group } from '@/lib/shows';

export type { QuizCard };

export default function HubQuizzes({ quizzes, groups, day }: { quizzes: QuizCard[]; groups: Group[]; day: string }) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<Chip>('All');
  // the page is made when the site is built, so what's new is worked out again on the player's own day
  const [today, setToday] = useState(day);
  const fresh = useMemo(() => freshOn(today), [today]);
  const [ask, setAsk] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const edge = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  // the search bar gets a backdrop only once it's pinned to the top of the screen
  useEffect(() => {
    const el = edge.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => setToday(dayKey()), []);
  // open what the address asks for, now and when "See all" or the back button changes it
  useEffect(() => {
    const open = (moved: boolean) => {
      const want = window.location.hash.slice(1);
      if (want === 'search') return input.current?.focus();
      if (want === 'vote') return setAsk(true);
      const known = ['All', ...(freshOn(dayKey()).length ? ['New'] : []), ...groups] as Chip[];
      setGroup(known.find((c) => chipSlug(c) === want) ?? 'All');
      if (!moved) return;
      setQuery('');
      if (want) window.scrollTo(0, 0);
    };
    open(false);
    const onHash = () => open(true);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [groups]);
  useEffect(() => {
    if (ask) document.getElementById('ask')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [ask]);

  const index = useMemo(() => searchIndex(quizzes), [quizzes]);
  const typed = query.trim();
  const rows = !typed && group === 'All';
  const listed = rows ? [] : findQuizzes(index, query, group, fresh);
  const chips = (['All', 'New', ...groups] as Chip[]).filter((g) => g === 'All' || (g === 'New' ? fresh.length : quizzes.some((q) => q.group === g)));

  const pick = (g: Chip) => {
    setGroup(g);
    replaceUrl(`/quizzes${g === 'All' ? '' : `#${chipSlug(g)}`}`);
    document.getElementById('quizzes')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <section id="quizzes" className="finder-wrap listpage" aria-label="Quizzes">
      <div ref={edge} className="finder-edge" aria-hidden="true" />
      <div className={`finder${stuck ? ' stuck' : ''}`}>
        <SearchBox id="quiz-search" value={query} onChange={setQuery} inputRef={input} />
        <Chips chips={chips} on={group} pick={pick}>
          <Link className="mixchip" prefetch={false} href="/mix">
            Mixed round ↗
          </Link>
        </Chips>
      </div>

      {rows ? (
        <>
          <h1 className="sr-only">All quizzes</h1>
          <Rows rows={quizRows(quizzes, groups, fresh)} fresh={fresh} />
        </>
      ) : (
        <div className="pickrow">
          <h1 className="pick">{listed.length ? `${group === 'All' ? 'Quizzes' : group}${typed ? ` matching “${typed}”` : ''}` : 'No quiz found'}</h1>
          {group === 'New' || group === 'Football' || !listed.length ? null : <small>A to Z</small>}
        </div>
      )}
      {rows ? null : listed.length ? (
        <Tickets list={listed} fresh={fresh} />
      ) : (
        <div className="card panel empty-search">
          <p>
            Nothing called <b>“{typed}”</b>
            {group !== 'All' ? ` in ${group}` : ''} yet.
          </p>
          <div className="row">
            {group !== 'All' ? (
              <button type="button" className="btn" onClick={() => setGroup('All')}>
                Search everything
              </button>
            ) : null}
            <button type="button" className="btn btn-sun" onClick={() => setAsk(true)}>
              Ask for it
            </button>
          </div>
        </div>
      )}
      <div id="ask">
        {ask ? (
          <VotePanel />
        ) : rows || listed.length ? (
          <div className="card panel askrow">
            <b>Can&apos;t find your show?</b>
            <button type="button" className="btn btn-sun" onClick={() => setAsk(true)}>
              Ask for it
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
