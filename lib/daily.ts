// Daily challenge: the same 10 questions, in the same order, for everyone on the same (UTC) day.
// They come from the half of the quiz that belongs to the daily (see lib/deck.ts), which no other mode uses. They take
// turns, so a question only comes back when every other daily question at its difficulty has been used.
import { DAILY_TURNS, dailyTurns, dayNumber, eligible } from './deck';
import { hashString, mulberry32, shuffle } from './random';
import { PER_ROUND } from './scoring';
import { load, save } from './storage';
import type { Difficulty, Question, RoundResult } from './types';

export function dayKey(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export { dayNumber };

/** `from` is 'daily' for one quiz, or 'all' when every question passed in is a daily question already (a family's pool). */
export function dailyRound(showId: string, questions: Question[], day: string, from: 'daily' | 'all' = 'daily'): { ids: number[]; opts: string[][] } {
  const n = dayNumber(day);
  const ids: number[] = [];
  if (n >= DAILY_TURNS) ids.push(...dailyTurns(questions, n, from === 'all' ? 'all' : 'own').flat());
  else ([1, 2, 3] as Difficulty[]).forEach((d, i) => {
    const pool = eligible(questions, 'mcq', d, from).filter((i) => !questions[i].since); // so adding questions didn't change a daily that had already started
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
