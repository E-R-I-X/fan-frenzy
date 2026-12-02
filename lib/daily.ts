// Daily challenge: the same 10 questions, in the same order, for everyone on the same (UTC) day.
// They come from the daily set (a third of each show, see lib/deck.ts), which no other mode uses.
// The set is worked through without repeats; when it runs out it's reshuffled and starts again.
import { eligible } from './deck';
import { hashString, mulberry32, shuffle } from './random';
import { PER_ROUND } from './scoring';
import { load, save } from './storage';
import type { Difficulty, Question, RoundResult } from './types';

export function dayKey(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

/** Days since 1 January 1970 (UTC). */
export function dayNumber(day: string): number {
  return Math.floor(Date.parse(`${day}T00:00:00Z`) / 86400000);
}

/** `from` is 'daily' for one quiz, or 'all' when every question passed in is a daily question already (a family's pool). */
export function dailyRound(showId: string, questions: Question[], day: string, from: 'daily' | 'all' = 'daily'): { ids: number[]; opts: string[][] } {
  const n = dayNumber(day);
  const ids: number[] = [];
  ([1, 2, 3] as Difficulty[]).forEach((d, i) => {
    const pool = eligible(questions, 'mcq', d, from);
    const need = PER_ROUND[i];
    // how many days one pass through this difficulty's daily questions lasts
    const days = Math.max(1, Math.floor(pool.length / need));
    const order = shuffle(pool, mulberry32(hashString(`${showId}|${d}|${Math.floor(n / days)}`)));
    const pick = order.slice((n % days) * need, (n % days) * need + need);
    for (const x of order) if (pick.length < need && !pick.includes(x)) pick.push(x);
    ids.push(...pick);
  });
  const rand = mulberry32(hashString(`${showId}|${day}`));
  const opts = ids.map((i) => shuffle([questions[i].a, ...questions[i].w], rand));
  return { ids, opts };
}

const key = (show: string, day: string) => `ff-daily-${show}-${day}`;

export function dailyResult(show: string, day: string): RoundResult | null {
  return load<RoundResult | null>(key(show, day), null);
}

export function saveDailyResult(r: RoundResult): void {
  if (r.day) save(key(r.show, r.day), r);
}

/** "5h 12m" until the next challenge. */
export function untilTomorrow(now: Date = new Date()): string {
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  const mins = Math.max(1, Math.round((next - now.getTime()) / 60000));
  const h = Math.floor(mins / 60);
  return h ? `${h}h ${mins % 60}m` : `${mins}m`;
}
