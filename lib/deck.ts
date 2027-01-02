// "No repeats": every question someone sees is remembered on their device,
// and it isn't dealt again until they've played every question at that difficulty.
// Half of each quiz belongs to its daily challenge and is never dealt anywhere else. A quiz in a family
// (one film, one league) gives a third to the shared daily. Small quizzes without a daily keep the third back too.
import { load, save } from './storage';
import { hashString, shuffle } from './random';
import { DAILY_MIX, perRound, ROUND_LENGTHS, ROUND_SIZE } from './scoring';
import type { Difficulty, Mode, Question } from './types';

const KEY = 'ff-seen';
const ids = new WeakMap<Question, string>();

/** Stable id for a question, made from its text. */
export function qid(q: Question): string {
  let id = ids.get(q);
  if (!id) {
    let h = 5381;
    for (let i = 0; i < q.q.length; i++) h = ((h * 33) ^ q.q.charCodeAt(i)) >>> 0;
    id = h.toString(36);
    ids.set(q, id);
  }
  return id;
}

type SeenMap = Record<string, string[]>;

export function seenSet(show: string): Set<string> {
  return new Set(load<SeenMap>(KEY, {})[show] || []);
}

function store(show: string, seen: Set<string>) {
  const all = load<SeenMap>(KEY, {});
  all[show] = [...seen];
  save(KEY, all);
}

export function markSeen(show: string, q: Question): void {
  const seen = seenSet(show);
  seen.add(qid(q));
  store(show, seen);
}

export function resetSeen(show: string): void {
  store(show, new Set());
}

export function playedCount(show: string, questions: Question[]): number {
  const seen = seenSet(show);
  return questions.filter((q) => seen.has(qid(q))).length;
}

/** A quiz outside a family needs at least this many questions before it gets a daily challenge. */
export const DAILY_MIN = 240;

/** Share of each difficulty kept for the daily: a third in a family quiz, half in a quiz with its own daily. */
export const DAILY_SHARE = 1 / 3;
export const OWN_DAILY_SHARE = 1 / 2;
const dailyCache = new WeakMap<Question[], Map<number, Set<number>>>();

/** `share` of each difficulty, picked by a fixed shuffle of the question ids. A bigger share holds all of a smaller one. */
function slice(questions: Question[], share: number): Set<number> {
  let sets = dailyCache.get(questions);
  if (!sets) dailyCache.set(questions, (sets = new Map()));
  let set = sets.get(share);
  if (set) return set;
  set = new Set<number>();
  // questions added later (`since`) are shared out on their own, so adding some never moves an old question across
  for (const since of new Set(questions.map((q) => q.since ?? '')))
    for (const d of [1, 2, 3] as Difficulty[]) {
      const level = questions
        .map((q, i) => ({ i, d: q.d, since: q.since ?? '', h: hashString(`daily|${qid(q)}`) }))
        .filter((x) => x.d === d && x.since === since)
        .sort((a, b) => a.h - b.h || a.i - b.i);
      level.slice(0, Math.round(level.length * share)).forEach((x) => set!.add(x.i));
    }
  sets.set(share, set);
  return set;
}

/** A family quiz's questions for the shared daily (and, before DAILY_TURNS, every quiz's daily questions). */
export function dailySet(questions: Question[]): Set<number> {
  return slice(questions, DAILY_SHARE);
}

/** The questions that only ever turn up in the daily. Normal play never deals them. */
export function keptForDaily(questions: Question[]): Set<number> {
  return slice(questions, questions.length >= DAILY_MIN ? OWN_DAILY_SHARE : DAILY_SHARE);
}

/** Days since 1 January 1970 (UTC). */
export function dayNumber(day: string): number {
  return Math.floor(Date.parse(`${day}T00:00:00Z`) / 86400000);
}

/** The first day dailies took turns. Before it, they reshuffled every few days and the same questions came straight back. */
export const DAILY_TURNS = dayNumber('2027-01-04');

const turnsCache = new WeakMap<Question[], Map<number, number[][]>>();

/**
 * The questions in a day's daily, by difficulty. `pool` says which questions the daily owns (its half of the quiz, or
 * every one of a family's pool). Every difficulty is a queue: each day takes its questions from
 * the front and puts them at the back, so nothing comes round again until everything else has had its turn.
 * New questions (the ones with `since`) join at the front on their day, so adding some never brings an old one back early.
 */
export function dailyTurns(questions: Question[], n: number, pool: 'own' | 'all' = 'own'): number[][] {
  let days = turnsCache.get(questions);
  if (!days) turnsCache.set(questions, (days = new Map()));
  const known = days.get(n);
  if (known) return known;
  const own = pool === 'own' ? keptForDaily(questions) : null;
  const used = pool === 'own' ? dailySet(questions) : new Set<number>(); // what dailies used before DAILY_TURNS: these go to the back
  const sets: number[][] = [[], [], []];
  ([1, 2, 3] as Difficulty[]).forEach((d, k) => {
    const level = questions
      .map((q, i) => ({ i, d: q.d, h: hashString(`daily|${qid(q)}`), from: q.since ? dayNumber(q.since) : 0 }))
      .filter((x) => x.d === d && (!own || own.has(x.i)))
      .sort((a, b) => a.h - b.h || a.i - b.i);
    const start = level.filter((x) => x.from <= DAILY_TURNS).map((x) => x.i);
    const queue = [...start.filter((i) => !used.has(i)), ...start.filter((i) => used.has(i))];
    for (let day = DAILY_TURNS; day <= n; day++) {
      if (day > DAILY_TURNS) queue.unshift(...level.filter((x) => x.from === day).map((x) => x.i));
      const turn = queue.splice(0, DAILY_MIX[k]);
      queue.push(...turn);
      if (day === n) sets[k] = turn;
    }
  });
  days.set(n, sets);
  return sets;
}

/**
 * Question indexes that can be used at a difficulty in a mode (some are multiple choice only).
 * `from` picks the questions for normal play (solo, survival, mixed rounds and battles), a family's
 * daily set, or all of them.
 */
export function eligible(questions: Question[], mode: Mode, d: Difficulty, from: 'play' | 'daily' | 'all' = 'play'): number[] {
  const daily = from === 'all' ? null : from === 'daily' ? dailySet(questions) : keptForDaily(questions);
  const out: number[] = [];
  questions.forEach((q, i) => {
    if (q.d !== d || (mode === 'type' && q.t === 0)) return;
    if (daily && daily.has(i) !== (from === 'daily')) return;
    out.push(i);
  });
  return out;
}

/** How many questions one round of this quiz can hold in this mode (the daily's share is kept apart). */
export function roundCap(questions: Question[], mode: Mode): number {
  return ([1, 2, 3] as Difficulty[]).reduce((n, d) => n + eligible(questions, mode, d).length, 0);
}

/**
 * The round length to play: the one picked, or, for a quiz too small for it (one Barbie film has about
 * 40 questions), the longest length that quiz can fill.
 */
export function fitLength(questions: Question[], mode: Mode, n: number): number {
  const cap = roundCap(questions, mode);
  if (n <= cap) return n;
  const fits = ROUND_LENGTHS.filter((l) => l <= cap);
  return fits.length ? fits[fits.length - 1] : cap;
}

/**
 * Fills a round from three pools (easy, tricky, expert), each already in the order to deal from. Each level
 * gives its share; if one runs short (a small quiz), the others make up the difference. Easy first.
 */
export function fillLevels(pools: number[][], length: number): number[] {
  const need = perRound(length);
  const taken = pools.map((p, i) => p.slice(0, need[i]));
  let short = length - taken.reduce((n, t) => n + t.length, 0);
  for (const i of [1, 2, 0]) {
    if (short <= 0) break;
    const extra = pools[i].slice(taken[i].length, taken[i].length + short);
    taken[i].push(...extra);
    short -= extra.length;
  }
  return taken.flat();
}

/** Deals a round of fresh questions, easy first. Reshuffles a difficulty only when it's used up. */
export function drawRound(show: string, questions: Question[], mode: Mode, rand: () => number = Math.random, length: number = ROUND_SIZE): number[] {
  const seen = seenSet(show);
  const n = fitLength(questions, mode, length);
  const need = perRound(n);
  const pools = ([1, 2, 3] as Difficulty[]).map((d, i) => {
    const pool = eligible(questions, mode, d);
    let fresh = pool.filter((j) => !seen.has(qid(questions[j])));
    if (fresh.length < need[i]) {
      pool.forEach((j) => seen.delete(qid(questions[j])));
      store(show, seen);
      fresh = pool;
    }
    // fresh ones first; the rest are only reached when a small quiz tops up a short level
    const isFresh = new Set(fresh);
    return [...shuffle(fresh, rand), ...shuffle(pool.filter((j) => !isFresh.has(j)), rand)];
  });
  return fillLevels(pools, n);
}

/** Survival: questions keep getting harder. A few easy ones, then tricky, then mostly expert. */
export function survivalDeck(questions: Question[], rand: () => number = Math.random): number[] {
  const [easy, tricky, expert] = ([1, 2, 3] as Difficulty[]).map((d) => shuffle(eligible(questions, 'mcq', d), rand));
  const out = [...easy.splice(0, 5), ...tricky.splice(0, 8)];
  while (tricky.length || expert.length) {
    if (expert.length) out.push(expert.shift()!);
    if (expert.length) out.push(expert.shift()!);
    if (tricky.length) out.push(tricky.shift()!);
  }
  return out.concat(easy);
}

/**
 * A mixed round across several quizzes. Questions are numbered as if the banks were joined end to end
 * (in the order given). Fresh questions come first, and the quizzes take turns, easy first.
 * `stale` says which questions to save for last (by default, ones this device has already seen).
 */
export function mixRound(
  banks: { id: string; questions: Question[] }[],
  mode: Mode,
  length: number,
  rand: () => number = Math.random,
  stale?: (bank: number, j: number) => boolean,
): number[] {
  const offsets: number[] = [];
  let at = 0;
  banks.forEach((b) => {
    offsets.push(at);
    at += b.questions.length;
  });
  const need = perRound(length);
  const out: number[] = [];
  ([1, 2, 3] as Difficulty[]).forEach((d, di) => {
    const queues = banks.map((b, bi) => {
      const seen = stale ? null : seenSet(b.id);
      const old = (j: number) => (stale ? stale(bi, j) : seen!.has(qid(b.questions[j])));
      const pool = eligible(b.questions, mode, d);
      return [...shuffle(pool.filter((j) => !old(j)), rand), ...shuffle(pool.filter(old), rand)].map((j) => j + offsets[bi]);
    });
    const order = shuffle(
      banks.map((_, i) => i),
      rand,
    );
    const picked: number[] = [];
    for (let k = 0; picked.length < need[di] && queues.some((q) => q.length); k++) {
      const q = queues[order[k % order.length]];
      if (q.length) picked.push(q.shift()!);
    }
    out.push(...shuffle(picked, rand));
  });
  return out;
}
