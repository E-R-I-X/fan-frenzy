'use client';
// The home page's quiz list: a search bar and category chips that stay at the top while you scroll,
// the quizzes you play most, and compact cards so a long list still fits on a phone screen.
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import ShowScene from './ShowScene';
import { playerStats } from '@/lib/badges';
import type { Group } from '@/lib/shows';
import type { ThemeId } from '@/lib/types';

export interface QuizCard {
  id: string;
  name: string;
  kind: string;
  theme: ThemeId;
  group: Group;
  words: string;
}

const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

export default function HubQuizzes({ quizzes, groups }: { quizzes: QuizCard[]; groups: Group[] }) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<Group | 'All'>('All');
  const [mine, setMine] = useState<string[]>([]);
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

  // the quizzes this device plays most, for a quick way back in
  useEffect(() => {
    const per = playerStats().per;
    setMine(
      quizzes
        .filter((q) => per[q.id])
        .sort((a, b) => per[b.id] - per[a.id])
        .slice(0, 4)
        .map((q) => q.id),
    );
  }, [quizzes]);

  const index = useMemo(() => quizzes.map((q) => ({ q, text: ` ${fold(`${q.name} ${q.kind} ${q.group} ${q.words}`)} ` })), [quizzes]);
  const words = fold(query).split(' ').filter(Boolean);
  const shown = index
    .filter(({ q, text }) => (group === 'All' || q.group === group) && words.every((w) => text.includes(` ${w}`)))
    .map(({ q }) => q);
  const counts = useMemo(() => Object.fromEntries(groups.map((g) => [g, quizzes.filter((q) => q.group === g).length])), [groups, quizzes]);
  const searching = words.length > 0 || group !== 'All';

  const pick = (g: Group | 'All') => {
    setGroup(g);
    document.getElementById('quizzes')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <section id="quizzes" className="finder-wrap" aria-label="Quizzes">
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
          {(['All', ...groups] as (Group | 'All')[])
            .filter((g) => g === 'All' || counts[g])
            .map((g) => (
              <button key={g} type="button" aria-pressed={group === g} onClick={() => pick(g)}>
                {g}
              </button>
            ))}
        </div>
      </div>

      {!searching ? (
        <Link className="mixbanner" href="/mix">
          <span className="mixart" aria-hidden="true">
            {quizzes.slice(0, 4).map((s, i) => (
              <span key={s.id} className="mixtile" style={{ gridArea: `t${i}` }}>
                <ShowScene theme={s.theme} uid={`mix-${s.id}`} />
              </span>
            ))}
          </span>
          <span className="tb">
            <b>Mixed round</b>
            <small>Pick your favourites and play them all at once, or try mixed survival</small>
          </span>
          <span className="go">Play</span>
        </Link>
      ) : null}

      {!searching && mine.length ? (
        <div className="mine">
          <h2 className="sub">Jump back in</h2>
          <div className="minechips">
            {mine.map((id) => {
              const q = quizzes.find((x) => x.id === id)!;
              return (
                <Link key={id} href={`/${id}`} className="minechip">
                  <span className="dot" aria-hidden="true">
                    <ShowScene theme={q.theme} uid={`mine-${id}`} />
                  </span>
                  {q.name}
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}

      <h2 className="pick">{searching ? (shown.length ? `${group === 'All' ? 'Quizzes' : group}${words.length ? ` matching “${query.trim()}”` : ''}` : 'No quiz found') : 'Pick a quiz'}</h2>
      {shown.length ? (
        <div className="tickets mini">
          {shown.map((s) => (
            <Link key={s.id} className="ticket" href={`/${s.id}`}>
              <span className="art">
                <ShowScene theme={s.theme} uid={`ticket-${s.id}`} />
              </span>
              <span className="tb">
                <b>{s.name}</b>
                <small>{s.kind}</small>
              </span>
            </Link>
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
            <a className="btn btn-sun" href="#vote-title">
              Ask for it in the vote
            </a>
          </div>
        </div>
      )}

    </section>
  );
}
