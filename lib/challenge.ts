// "Challenge a friend": after a solo round you get a link. Whoever opens it plays the very same
// questions, in the same order, with the options in the same order, and sees how they did against you.
// Challenges and everyone's results are kept in Supabase (see supabase/v12.sql).
import { qid } from './deck';
import { hashString, mulberry32, shuffle } from './random';
import { load, save } from './storage';
import type { LogEntry, Mode, Question } from './types';

export interface Challenge {
  code: string;
  show: string;
  mode: Mode;
  qids: string[];
  seed: number;
  name: string;
  profile_id: string | null;
  score: number;
  correct: number;
  total: number;
  /** '1' for each right answer, '0' for each wrong one, in question order. */
  marks: string;
  created_at: string;
}

export interface ChallengeEntry {
  name: string;
  profile_id: string | null;
  score: number;
  correct: number;
  total: number;
  marks: string;
  created_at: string;
}

/** A fresh seed for shuffling a round's options. */
export function roundSeed(): number {
  return Math.floor(Math.random() * 2147483647);
}

/** The options for one question, always in the same order for the same seed. */
export function seededOpts(q: Question, seed: number): string[] {
  return shuffle([q.a, ...q.w], mulberry32(hashString(`${seed}|${qid(q)}`)));
}

export function marksOf(log: LogEntry[]): string {
  return log.map((l) => (l.ok ? '1' : '0')).join('');
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function newCode(rand: () => number = Math.random): string {
  let out = '';
  for (let i = 0; i < 6; i++) out += CODE_CHARS[Math.floor(rand() * CODE_CHARS.length)];
  return out;
}

export function cleanCode(raw: string | null | undefined): string | null {
  const c = (raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return /^[A-Z0-9]{6}$/.test(c) ? c : null;
}

/** A challenge on its quiz's page, for links inside the site. */
export function challengePath(show: string, code: string): string {
  return `/${show}?challenge=${code}`;
}

/**
 * The link you send a friend. /c/CODE pages show a preview picture with your score in WhatsApp and X,
 * and `src` tells the dashboard whether it came from "Challenge a friend" or "Share your score".
 */
export function challengeLink(code: string, src: 'challenge' | 'share' = 'challenge'): string {
  return `/c/${code}?src=${src}`;
}

/** The name on a challenge when the player hasn't set one. */
export const FAN_NAME = 'A Fan Frenzy fan';

/**
 * Finds a challenge's questions in this version of the quiz. Questions that have since been removed
 * are skipped; `positions` says where each remaining question was in the original challenge.
 */
export function resolveChallenge(questions: Question[], c: Pick<Challenge, 'qids' | 'seed'>): { ids: number[]; opts: string[][]; positions: number[] } {
  const index = new Map<string, number>();
  questions.forEach((q, i) => index.set(qid(q), i));
  const ids: number[] = [];
  const positions: number[] = [];
  c.qids.forEach((id, pos) => {
    const i = index.get(id);
    if (i != null) {
      ids.push(i);
      positions.push(pos);
    }
  });
  return { ids, opts: ids.map((i) => seededOpts(questions[i], c.seed)), positions };
}

// ---------------- kept on this device ----------------

export interface Made {
  code: string;
  show: string;
  at: string;
  score: number;
  correct: number;
  total: number;
}

const MADE = 'ff-challenges';
const DONE = 'ff-challenges-done';

export function madeChallenges(): Made[] {
  return load<Made[]>(MADE, []);
}

export function rememberMade(m: Made) {
  save(MADE, [m, ...madeChallenges().filter((x) => x.code !== m.code)].slice(0, 50));
}

export function isMine(code: string): boolean {
  return madeChallenges().some((m) => m.code === code);
}

export function playedChallenge(code: string): ChallengeEntry | null {
  return load<Record<string, ChallengeEntry>>(DONE, {})[code] ?? null;
}

export function rememberPlayed(code: string, e: ChallengeEntry): void {
  const all = load<Record<string, ChallengeEntry>>(DONE, {});
  all[code] = e;
  const keys = Object.keys(all);
  if (keys.length > 100) delete all[keys[0]];
  save(DONE, all);
}

/** Who did better: 1 if a beat b, -1 if b beat a, 0 for a tie. Points decide, then right answers. */
export function compare(a: { score: number; correct: number }, b: { score: number; correct: number }): 1 | -1 | 0 {
  if (a.score !== b.score) return a.score > b.score ? 1 : -1;
  if (a.correct !== b.correct) return a.correct > b.correct ? 1 : -1;
  return 0;
}
