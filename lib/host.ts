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

// Some lines only make sense in a 10-question round ("Ten questions, three levels", "Five down, five to go",
// "A perfect ten!"). For other round lengths they're left out. The lines themselves are already recorded.
const TEN_ONLY = /\bten\b|five down|five to go/i;
const trimmed = new WeakMap<string[], string[]>();

/** The lines in a pool that suit a round of `total` questions. */
export function fitting(pool: string[], total: number = 10): string[] {
  if (total === 10) return pool;
  let out = trimmed.get(pool);
  if (!out) {
    const ok = pool.filter((t) => !TEN_ONLY.test(t));
    out = ok.length ? ok : pool;
    trimmed.set(pool, out);
  }
  return out;
}

export function greeting(h: HostPack, now: Date = new Date(), total: number = 10): string {
  const hr = now.getHours();
  const pool = hr < 5 ? h.greet.night : hr < 12 ? h.greet.morning : hr < 17 ? h.greet.afternoon : hr < 22 ? h.greet.evening : h.greet.night;
  return line(fitting(pool, total));
}

export function leadLine(h: HostPack, d: 1 | 2 | 3, idx: number, total: number): string {
  if (idx === total - 1) return line(fitting(h.lead.last, total));
  if (idx === Math.floor(total / 2)) return line(fitting(h.lead.halfway, total));
  return line(fitting(d === 1 ? h.lead.easy : d === 2 ? h.lead.tricky : h.lead.expert, total));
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

/**
 * Survival has no set number of questions, so the host skips lines like "7 out of 10".
 * Big numbers aren't recorded, so past 30 right the host skips the count too.
 */
export function survivalLine(h: HostPack, rank: 0 | 1 | 2 | 3, correct: number): string {
  const pool = correct === 0 ? h.results.zero : h.results.ranks[rank];
  const ok = pool.filter((t) => !t.includes('{total}') && (correct <= 30 || !t.includes('{correct}')));
  return line(fitting(ok.length ? ok : pool, 1e9), { correct, total: correct });
}

export function resultLine(h: HostPack, rank: 0 | 1 | 2 | 3, correct: number, total: number): string {
  if (correct === total) return line(fitting(h.results.perfect, total), { correct, total });
  if (correct === 0) return line(fitting(h.results.zero, total), { correct, total });
  return line(fitting(h.results.ranks[rank], total), { correct, total });
}
