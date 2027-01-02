'use client';
// Finding a quiz on a big family page (/marvel, /barbie): a search bar and group chips that stay at the top, one
// group at a time, six films first and the rest behind one button. The tickets are drawn on the server and
// passed in, so this only decides which ones show and how.
import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { fold } from '@/lib/fold';

/** How many show before "Show all". */
const FIRST = 6;

export interface BrowseGroup {
  title: string;
  /** Its chip: a shorter name. */
  chip: string;
  items: { id: string; words: string; card: ReactNode }[];
}

export default function FamilyBrowse({ family, placeholder, noun, groups }: { family: string; placeholder: string; noun: string; groups: BrowseGroup[] }) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState(groups[0]?.chip ?? '');
  const [all, setAll] = useState(false);
  const [stuck, setStuck] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const edge = useRef<HTMLDivElement>(null);
  const key = `ff-browse-${family}`;

  useEffect(() => {
    const el = edge.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // coming back from a quiz: the same group and search, and all its films if they were showing
  useEffect(() => {
    try {
      const was = JSON.parse(sessionStorage.getItem(key) || 'null') as { group?: string; query?: string; all?: boolean } | null;
      if (!was) return;
      if (groups.some((g) => g.chip === was.group)) setGroup(was.group!);
      if (was.query) setQuery(was.query);
      if (was.all) setAll(true);
    } catch {
      /* storage blocked */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const remember = () => {
    try {
      sessionStorage.setItem(key, JSON.stringify({ group, query, all }));
    } catch {
      /* storage blocked */
    }
  };

  const index = useMemo(() => groups.map((g) => ({ ...g, items: g.items.map((i) => ({ ...i, text: ` ${fold(i.words)} ` })) })), [groups]);
  const words = fold(query).split(' ').filter(Boolean);
  const searching = words.length > 0;
  // Every ticket stays in the page and the rest are only hidden, so search engines still find a link to each quiz.
  const list = index.map((g) => {
    const items = g.items.map((i, n) => ({
      ...i,
      on: searching ? words.every((w) => i.text.includes(` ${w}`)) : g.chip === group && (all || n < FIRST),
    }));
    return { ...g, items, on: items.some((i) => i.on) };
  });
  const found = list.some((g) => g.on);

  const pick = (chip: string) => {
    setGroup(chip);
    setAll(false);
    setQuery('');
    if (edge.current && edge.current.getBoundingClientRect().top < 0) edge.current.scrollIntoView({ block: 'start' });
  };

  // the button goes away, so the keyboard carries on from the first film it revealed
  const showAll = (e: MouseEvent<HTMLButtonElement>) => {
    const next = e.currentTarget.previousElementSibling?.children[FIRST]?.querySelector('a');
    flushSync(() => setAll(true));
    next?.focus({ preventScroll: true });
  };

  return (
    <div className="fam-browse">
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
          <label className="sr-only" htmlFor="fam-search">
            {placeholder}
          </label>
          <input ref={input} id="fam-search" type="search" placeholder={placeholder} autoComplete="off" enterKeyHint="search" value={query} onChange={(e) => setQuery(e.target.value)} />
          {query ? (
            <button type="button" className="clear" aria-label="Clear search" onClick={() => setQuery('')}>
              ×
            </button>
          ) : null}
        </form>
        <div className="groupchips" role="group" aria-label="Groups">
          {groups.map(({ chip: c }) => (
            <button key={c} type="button" aria-pressed={!searching && group === c} onClick={() => pick(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div onClickCapture={remember}>
        {list.map((g) => (
          <section key={g.title} className="fam-section" aria-label={g.title} hidden={!g.on}>
            {searching ? <h2 className="fam-title">{g.title}</h2> : null}
            <div className="tickets mini">
              {g.items.map((i) => (
                <div key={i.id} className="cell" hidden={!i.on}>
                  {i.card}
                </div>
              ))}
            </div>
            {!searching && !all && g.items.length > FIRST ? (
              <button type="button" className="btn fam-more" onClick={showAll}>
                Show all {g.items.length} {noun}
              </button>
            ) : null}
          </section>
        ))}
        {!found ? (
          <div className="card panel empty-search">
            <p>
              Nothing called <b>“{query.trim()}”</b> here.
            </p>
            <button type="button" className="btn" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
