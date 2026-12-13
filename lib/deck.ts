// "No repeats": every question someone sees is remembered on their device,
// and it isn't dealt again until they've played every question at that difficulty.
// A third of each show's questions are kept for the daily challenge and never dealt anywhere else.
import { load, save } from './storage';
import { hashString, shuffle } from './random';
import { perRound, ROUND_LENGTHS, ROUND_SIZE } from './scoring';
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

/** Share of each difficulty kept for the daily challenge. */
export const DAILY_SHARE = 1 / 3;
const dailyCache = new WeakMap<Question[], Set<number>>();

/**
 * The questions kept for the daily challenge: a third of each difficulty, picked by a fixed shuffle
 * of the question ids. Adding questions to a show only moves a few in or out.
 */
export function dailySet(questions: Question[]): Set<number> {
  let set = dailyCache.get(questions);
  if (set) return set;
  set = new Set<number>();
  for (const d of [1, 2, 3] as Difficulty[]) {
    const level = questions
      .map((q, i) => ({ i, d: q.d, h: hashString(`daily|${qid(q)}`) }))
      .filter((x) => x.d === d)
      .sort((a, b) => a.h - b.h || a.i - b.i);
    level.slice(0, Math.round(level.length * DAILY_SHARE)).forEach((x) => set!.add(x.i));
  }
  dailyCache.set(questions, set);
  return set;
}

/**
 * Question indexes that can be used at a difficulty in a mode (some are multiple choice only).
 * `from` picks the questions for normal play (solo, survival, mixed rounds and battles), the daily
 * challenge's own set, or all of them.
 */
export function eligible(questions: Question[], mode: Mode, d: Difficulty, from: 'play' | 'daily' | 'all' = 'play'): number[] {
  const daily = from === 'all' ? null : dailySet(questions);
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
