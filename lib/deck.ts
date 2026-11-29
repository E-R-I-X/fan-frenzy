// "No repeats": every question someone sees is remembered on their device,
// and it isn't dealt again until they've played every question at that difficulty.
import { load, save } from './storage';
import { shuffle } from './random';
import { perRound, ROUND_SIZE } from './scoring';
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

/** Question indexes that can be used at a difficulty in a mode (some are multiple choice only). */
export function eligible(questions: Question[], mode: Mode, d: Difficulty): number[] {
  const out: number[] = [];
  questions.forEach((q, i) => {
    if (q.d === d && (mode !== 'type' || q.t !== 0)) out.push(i);
  });
  return out;
}

/** Deals a round of fresh questions, easy first. Reshuffles a difficulty only when it's used up. */
export function drawRound(show: string, questions: Question[], mode: Mode, rand: () => number = Math.random, length: number = ROUND_SIZE): number[] {
  const seen = seenSet(show);
  const round: number[] = [];
  const need = perRound(length);
  ([1, 2, 3] as Difficulty[]).forEach((d, i) => {
    const pool = eligible(questions, mode, d);
    let fresh = pool.filter((j) => !seen.has(qid(questions[j])));
    if (fresh.length < need[i]) {
      pool.forEach((j) => seen.delete(qid(questions[j])));
      store(show, seen);
      fresh = pool;
    }
    round.push(...shuffle(fresh, rand).slice(0, need[i]));
  });
  return round;
}
