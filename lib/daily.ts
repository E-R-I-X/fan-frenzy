// Daily challenge: the same 10 questions, in the same order, for everyone on the same (UTC) day.
import { eligible } from './deck';
import { hashString, mulberry32, shuffle } from './random';
import { PER_ROUND } from './scoring';
import { load, save } from './storage';
import type { Difficulty, Question, RoundResult } from './types';

export function dayKey(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function dailyRound(showId: string, questions: Question[], day: string): { ids: number[]; opts: string[][] } {
  const rand = mulberry32(hashString(`${showId}|${day}`));
  const ids: number[] = [];
  ([1, 2, 3] as Difficulty[]).forEach((d, i) => {
    ids.push(...shuffle(eligible(questions, 'mcq', d), rand).slice(0, PER_ROUND[i]));
  });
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
