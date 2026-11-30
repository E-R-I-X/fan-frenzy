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
 */
export function mixRound(banks: { id: string; questions: Question[] }[], mode: Mode, length: number, rand: () => number = Math.random): number[] {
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
      const seen = seenSet(b.id);
      const pool = eligible(b.questions, mode, d);
      const fresh = pool.filter((j) => !seen.has(qid(b.questions[j])));
      const stale = pool.filter((j) => seen.has(qid(b.questions[j])));
      return [...shuffle(fresh, rand), ...shuffle(stale, rand)].map((j) => j + offsets[bi]);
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
