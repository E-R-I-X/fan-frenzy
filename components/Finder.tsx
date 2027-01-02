'use client';
// The search box, the category chips and the sliding rows, shared by /quizzes and the "Battle your friends" sheet.
import type { ReactNode, Ref } from 'react';
import Ticket from './Ticket';
import { chipSlug, isFolder, type Chip, type QuizCard, type QuizRow } from '@/lib/hublist';

export function SearchBox({ id, value, onChange, inputRef }: { id: string; value: string; onChange: (v: string) => void; inputRef?: Ref<HTMLInputElement> }) {
  return (
    <form
      className="search"
      role="search"
      onSubmit={(e) => {
        // the list is already there: just put the keyboard away
        e.preventDefault();
        (document.activeElement as HTMLElement | null)?.blur();
      }}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <label className="sr-only" htmlFor={id}>
        Search quizzes
      </label>
      <input ref={inputRef} id={id} type="search" placeholder="Search quizzes" autoComplete="off" enterKeyHint="search" value={value} onChange={(e) => onChange(e.target.value)} />
      {value ? (
        <button type="button" className="clear" aria-label="Clear search" onClick={() => onChange('')}>
          ×
        </button>
      ) : null}
    </form>
  );
}

export function Chips({ chips, on, pick, children }: { chips: Chip[]; on: Chip; pick: (c: Chip) => void; children?: ReactNode }) {
  return (
    <div className="groupchips" role="group" aria-label="Categories">
      {chips.map((g) => (
        <button key={g} type="button" aria-pressed={on === g} onClick={() => pick(g)}>
          {g}
        </button>
      ))}
      {children}
    </div>
  );
}

/** Tickets that open a quiz, or whatever `href` says (a battle on it). */
export function Tickets({ list, fresh, href, uid = '', slide = false }: { list: QuizCard[]; fresh: string[]; href?: (q: QuizCard) => string; uid?: string; slide?: boolean }) {
  return (
    <div className={`tickets mini${slide ? ' slide' : ''}`}>
      {list.map((q) => (
        <Ticket key={q.id} id={q.id} uid={`${uid}${q.id}`} name={q.name} kind={q.kind} theme={q.theme} folder={isFolder(q.id)} fresh={fresh.includes(q.id)} href={href?.(q)} />
      ))}
    </div>
  );
}

/** One row per category. With `seeAll` "See all" is a button; without it, a link to the category on /quizzes. */
export function Rows({ rows, fresh, href, uid = '', seeAll }: { rows: QuizRow[]; fresh: string[]; href?: (q: QuizCard) => string; uid?: string; seeAll?: (c: Chip) => void }) {
  return (
    <div className="qrows">
      {rows.map((r) => (
        <section key={r.title} className="homerow" aria-labelledby={`row-${uid}${chipSlug(r.title as Chip)}`}>
          <div className="rowhead">
            <h2 id={`row-${uid}${chipSlug(r.title as Chip)}`}>{r.title}</h2>
            {!r.chip ? null : seeAll ? (
              <button type="button" aria-label={`See all: ${r.title}`} onClick={() => seeAll(r.chip!)}>
                See all
              </button>
            ) : (
              <a href={`#${chipSlug(r.chip)}`} aria-label={`See all: ${r.title}`}>
                See all
              </a>
            )}
          </div>
          <Tickets list={r.list} fresh={fresh} href={href} uid={`${uid}${chipSlug(r.title as Chip)}-`} slide />
        </section>
      ))}
    </div>
  );
}
