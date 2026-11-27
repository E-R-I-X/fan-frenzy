// The scripted quizmaster: picks a fitting line for each moment, never the same line twice in a row.
import type { HostPack } from './types';

const lastUsed = new WeakMap<string[], number>();

export function line(pool: string[], vars: Record<string, string | number> = {}, rand: () => number = Math.random): string {
  if (!pool.length) return '';
  let i = Math.floor(rand() * pool.length);
  if (pool.length > 1 && i === lastUsed.get(pool)) i = (i + 1) % pool.length;
  lastUsed.set(pool, i);
  return pool[i].replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : ''));
}

export function greeting(h: HostPack, now: Date = new Date()): string {
  const hr = now.getHours();
  const pool = hr < 5 ? h.greet.night : hr < 12 ? h.greet.morning : hr < 17 ? h.greet.afternoon : hr < 22 ? h.greet.evening : h.greet.night;
  return line(pool);
}

export function leadLine(h: HostPack, d: 1 | 2 | 3, idx: number, total: number): string {
  if (idx === total - 1) return line(h.lead.last);
  if (idx === Math.floor(total / 2)) return line(h.lead.halfway);
  return line(d === 1 ? h.lead.easy : d === 2 ? h.lead.tricky : h.lead.expert);
}

export interface Reaction {
  ok: boolean;
  timeout: boolean;
  skipped: boolean;
  close: boolean;
  streak: number;
  prevStreak: number;
  /** Wrong answers in a row before this one. */
  wrongRun: number;
  secsTaken: number;
  total: number;
  lifeline: boolean;
  answer: string;
}

export function reactLine(h: HostPack, r: Reaction): string {
  const v = { answer: r.answer, streak: r.streak };
  if (r.ok) {
    if (r.streak >= 7) return line(h.correct.streak7, v);
    if (r.streak === 5) return line(h.correct.streak5, v);
    if (r.streak === 3) return line(h.correct.streak3, v);
    if (r.lifeline) return line(h.correct.lifeline, v);
    if (r.secsTaken <= 3) return line(h.correct.fast, v);
    if (r.total - r.secsTaken <= 3) return line(h.correct.buzzer, v);
    if (r.wrongRun >= 2) return line(h.correct.comeback, v);
    return line(h.correct.normal, v);
  }
  if (r.timeout) return line(h.wrong.timeout, v);
  if (r.skipped) return line(h.wrong.skipped, v);
  if (r.prevStreak >= 3) return line(h.wrong.streakBroken, { ...v, streak: r.prevStreak });
  if (r.close) return line(h.wrong.close, v);
  return line(h.wrong.normal, v);
}

export function resultLine(h: HostPack, rank: 0 | 1 | 2 | 3, correct: number, total: number): string {
  if (correct === total) return line(h.results.perfect, { correct, total });
  if (correct === 0) return line(h.results.zero, { correct, total });
  return line(h.results.ranks[rank], { correct, total });
}
