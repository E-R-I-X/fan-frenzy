// What the home page's two rows show: "Big right now" (lib/hot.ts and the newest quizzes, taking turns) and
// "Jump back in" (what this player played last). Only works with names and pictures, never with questions.
import { freshOn } from './fresh';
import { hotNow } from './hot';
import type { QuizCard } from './hublist';

/** The most tickets in "Big right now". */
export const BIG_MAX = 8;
/** The most quizzes in "Jump back in". */
export const BACK_MAX = 4;

export interface PickCard {
  id: string;
  name: string;
  kind: string;
  theme: QuizCard['theme'];
}

/** The ids in "Big right now" on a day: what people are talking about and what's new, one of each in turn. */
export function bigNow(day: string): string[] {
  const hot = hotNow(day).map((h) => h.href.slice(1));
  const fresh = freshOn(day);
  const out: string[] = [];
  for (let i = 0; i < Math.max(hot.length, fresh.length); i++) {
    for (const id of [fresh[i], hot[i]]) if (id && !out.includes(id)) out.push(id);
  }
  return out.slice(0, BIG_MAX);
}

/** What to offer someone who's played before: the last quizzes first, then (for older players) the ones played most. */
export function backTo(recent: string[], per: Record<string, number>, known: (id: string) => boolean): string[] {
  const most = Object.entries(per)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
  return [...new Set([...recent, ...most])].filter(known).slice(0, BACK_MAX);
}
