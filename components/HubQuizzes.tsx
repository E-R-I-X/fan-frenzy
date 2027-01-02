'use client';
// The list of every quiz (/quizzes), in A to Z order: a search bar and category chips that stay at the top while you scroll,
// and two tickets a row on phones. The address keeps the category (/quizzes#anime), so the back button finds it again. Each family (football, the Barbie movies) sits behind one folder ticket (see lib/hublist.ts).
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Ticket from './Ticket';
import VotePanel from './VotePanel';
import { dayKey } from '@/lib/daily';
import { freshOn } from '@/lib/fresh';
import { fold } from '@/lib/fold';
import { byName, foldFamilies, isFolder, type QuizCard } from '@/lib/hublist';
import { replaceUrl } from '@/lib/nav';
import type { Group } from '@/lib/shows';

export type { QuizCard };

type Chip = Group | 'All' | 'New';
const slug = (c: Chip) => c.toLowerCase().replace(/[^a-z]+/g, '-');

export default function HubQuizzes({ quizzes, groups }: { quizzes: QuizCard[]; groups: Group[] }) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<Chip>('All');
  const [fresh, setFresh] = useState<string[]>([]);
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

  // the page is made when the site is built, so what's new is worked out here; then open what the address asks for
  useEffect(() => {
    const isNew = freshOn(dayKey());
    setFresh(isNew);
    const open = () => {
      const want = window.location.hash.slice(1);
      if (want === 'search') return input.current?.focus();
      if (want === 'vote') return setAsk(true);
      const chip = (['All', ...(isNew.length ? ['New'] : []), ...groups] as Chip[]).find((c) => slug(c) === want);
      setGroup(chip ?? 'All');
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [groups]);
  useEffect(() => {
    if (ask) document.getElementById('ask')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [ask]);

  const index = useMemo(() => quizzes.map((q) => ({ q, text: ` ${fold(`${q.name} ${q.kind} ${q.group} ${q.words}`)} ` })), [quizzes]);
  const words = fold(query).split(' ').filter(Boolean);
  const shown = index
    .filter(({ q, text }) => (group === 'All' || (group === 'New' ? fresh.includes(q.id) || fresh.includes(q.family ?? '') : q.group === group)) && words.every((w) => text.includes(` ${w}`)))
    .map(({ q }) => q);
  const counts = useMemo(() => Object.fromEntries(groups.map((g) => [g, quizzes.filter((q) => q.group === g).length])), [groups, quizzes]);
  const searching = words.length > 0 || group !== 'All';
  const folded = foldFamilies(shown, words.length > 0, group !== 'All' && group !== 'New');
  // newest first in New; football keeps its own order (the biggest competitions first); everything else is A to Z
  const listed = group === 'New' ? [...folded].sort((a, b) => fresh.indexOf(a.id) - fresh.indexOf(b.id)) : group === 'Football' ? folded : [...folded].sort(byName);

  const pick = (g: Chip) => {
    setGroup(g);
    replaceUrl(`/quizzes${g === 'All' ? '' : `#${slug(g)}`}`);
    document.getElementById('quizzes')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <section id="quizzes" className="finder-wrap listpage" aria-label="Quizzes">
      <div ref={edge} className="finder-edge" aria-hidden="true" />
      <div className={`finder${stuck ? ' stuck' : ''}`}>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            input.current?.blur();
          }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
            <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          <label className="sr-only" htmlFor="quiz-search">
            Search quizzes
          </label>
          <input
            ref={input}
            id="quiz-search"
            type="search"
            placeholder="Search quizzes"
            autoComplete="off"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query ? (
            <button type="button" className="clear" aria-label="Clear search" onClick={() => setQuery('')}>
              ×
            </button>
          ) : null}
        </form>
        <div className="groupchips" role="group" aria-label="Categories">
          {(['All', 'New', ...groups] as Chip[])
            .filter((g) => g === 'All' || (g === 'New' ? fresh.length : counts[g]))
            .map((g) => (
              <button key={g} type="button" aria-pressed={group === g} onClick={() => pick(g)}>
                {g}
              </button>
            ))}
          <Link className="mixchip" prefetch={false} href="/mix">
            Mixed round ↗
          </Link>
        </div>
      </div>

      <div className="pickrow">
        <h1 className="pick">{searching ? (shown.length ? `${group === 'All' ? 'Quizzes' : group}${words.length ? ` matching “${query.trim()}”` : ''}` : 'No quiz found') : 'All quizzes'}</h1>
        {group === 'New' || group === 'Football' || !shown.length ? null : <small>A to Z</small>}
      </div>
      {shown.length ? (
        <div className="tickets mini">
          {listed.map((s) => (
            <Ticket key={s.id} id={s.id} name={s.name} kind={s.kind} theme={s.theme} folder={isFolder(s.id)} fresh={fresh.includes(s.id)} />
          ))}
        </div>
      ) : (
        <div className="card panel empty-search">
          <p>
            Nothing called <b>“{query.trim()}”</b>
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
        ) : shown.length ? (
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
