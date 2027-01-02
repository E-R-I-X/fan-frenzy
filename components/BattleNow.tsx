'use client';
// "Battle your friends" on the home page: join a battle from its code, or pick a quiz and a battle room opens ready to
// invite people. The quizzes are in the same rows as /quizzes, with the same search.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Chips, Rows, SearchBox, Tickets } from './Finder';
import { playerStats } from '@/lib/badges';
import { battleHref, cleanBattleCode, joinHref } from '@/lib/battlepicks';
import { dayKey } from '@/lib/daily';
import { familyInfo } from '@/lib/families';
import { fold } from '@/lib/fold';
import { freshOn } from '@/lib/fresh';
import { findQuizzes, isFolder, quizRows, searchIndex, type Chip, type QuizCard } from '@/lib/hublist';
import { backTo } from '@/lib/picks';
import type { Group } from '@/lib/shows';
import { onlineReady } from '@/lib/supabase';

const href = (q: QuizCard) => battleHref(q.id, isFolder(q.id));

export default function BattleNow({ quizzes, groups }: { quizzes: QuizCard[]; groups: Group[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open) return;
    const d = box.current;
    d?.showModal();
    // the page behind stays where it is
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);
  if (!onlineReady) return null;
  return (
    <>
      <button type="button" className="btn battlenow" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <BattleIcon />
        <span>Battle your friends</span>
      </button>
      {open ? (
        <dialog
          ref={box}
          className="bpick"
          aria-labelledby="bpick-title"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            // a tap on the dark part closes it
            if (e.target === e.currentTarget) box.current?.close();
          }}
        >
          <div className="bpick-in">
            <div className="bpick-head">
              <h2 id="bpick-title">Battle your friends</h2>
              <button type="button" className="bpick-x" aria-label="Close" onClick={() => box.current?.close()}>
                ×
              </button>
            </div>
            <JoinBox quizzes={quizzes} />
            <PickBox quizzes={quizzes} groups={groups} />
          </div>
        </dialog>
      ) : null}
    </>
  );
}

/** Four letters from a friend's battle room. Finds which quiz it's on, then goes straight in. */
function JoinBox({ quizzes }: { quizzes: QuizCard[] }) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function join() {
    if (busy) return;
    if (code.length !== 4) return setError('Battle codes have 4 letters.');
    setBusy(true);
    setError('');
    try {
      // the live part is big, so it only loads when someone joins
      const [{ battleClient }, { findBattle }] = await Promise.all([import('@/lib/supabase-full'), import('@/lib/battlefind')]);
      const sb = battleClient();
      const found = sb ? await findBattle(sb, code) : 'offline';
      if (typeof found === 'object' && (found.room === 'mix' || quizzes.some((q) => q.id === found.room))) return window.location.assign(joinHref(found.room, code));
      setError(found === 'offline' ? 'Could not connect. Check your internet and try again.' : `No battle found with code ${code}. Check the letters, and that your friend’s battle is still open.`);
    } catch {
      setError('Could not connect. Check your internet and try again.');
    }
    setBusy(false);
  }

  return (
    <form
      className="joinbox"
      onSubmit={(e) => {
        e.preventDefault();
        void join();
      }}
    >
      <label htmlFor="join-code">Got a code? Join the battle</label>
      <div>
        <input
          id="join-code"
          className="code-input"
          value={code}
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="ABCD"
          aria-describedby="join-said"
          onChange={(e) => {
            setCode(cleanBattleCode(e.target.value));
            setError('');
          }}
        />
        <button type="submit" className="btn" disabled={busy}>
          {busy ? 'Looking…' : 'Join'}
        </button>
      </div>
      <p id="join-said" role="status">
        {error}
      </p>
    </form>
  );
}

function PickBox({ quizzes, groups }: { quizzes: QuizCard[]; groups: Group[] }) {
  const [query, setQuery] = useState('');
  const [chip, setChip] = useState<Chip>('All');
  const top = useRef<HTMLHeadingElement>(null);
  const fresh = useMemo(() => freshOn(dayKey()), []);
  const index = useMemo(() => searchIndex(quizzes), [quizzes]);
  const rows = useMemo(() => {
    const s = playerStats();
    const by = new Map(quizzes.map((q) => [q.id, q]));
    const back = backTo(s.recent, s.per, (id) => by.has(id)).map((id) => by.get(id)!);
    return [...(back.length ? [{ title: 'Jump back in', chip: null, list: back }] : []), ...quizRows(quizzes, groups, fresh)];
  }, [quizzes, groups, fresh]);
  const chips = (['All', 'New', ...groups] as Chip[]).filter((g) => g === 'All' || (g === 'New' ? fresh.length : quizzes.some((q) => q.group === g)));
  const typed = query.trim();
  const found = typed || chip !== 'All' ? findQuizzes(index, query, chip, fresh) : null;
  // "marvel" finds every Marvel film, and first of all a battle on all of them
  const words = fold(typed).split(' ').filter(Boolean);
  const whole = typed && found ? [...new Set(found.map((q) => q.family))].flatMap((f) => familyInfo(f) ?? []).filter((f) => words.every((w) => ` ${fold(f.name)} `.includes(` ${w}`))) : [];
  const list = found ? [...whole.map((f) => ({ id: f.id, name: f.name, kind: f.blurb, theme: f.theme, group: f.group, words: '', family: f.id })), ...found] : [];
  const pick = (c: Chip) => {
    setChip(c);
    top.current?.scrollIntoView({ block: 'start' });
  };

  return (
    <>
      <h3 ref={top}>Or start a new one</h3>
      <SearchBox id="battle-search" value={query} onChange={setQuery} />
      <Chips chips={chips} on={chip} pick={pick} />
      {!found ? (
        <Rows rows={rows} fresh={fresh} href={href} uid="b-" seeAll={pick} />
      ) : list.length ? (
        <Tickets list={list} fresh={fresh} href={href} uid="b-" />
      ) : (
        <p className="bpick-none">
          No quiz called <b>“{typed}”</b>
          {chip === 'All' ? '' : ` in ${chip}`} yet.
        </p>
      )}
    </>
  );
}

function BattleIcon() {
  return (
    <svg viewBox="0 0 40 32" width="38" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="11" cy="10" r="6" fill="#ff5c5c" />
      <path d="M2 28c0-6 4-9 9-9s9 3 9 9z" fill="#ff5c5c" />
      <circle cx="29" cy="10" r="6" fill="#4aa8ff" />
      <path d="M20 28c0-6 4-9 9-9s9 3 9 9z" fill="#4aa8ff" />
    </svg>
  );
}
