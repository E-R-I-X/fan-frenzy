// Fetches the quizzes a mixed round needs, one small file each (app/quizzes/[file]/route.ts).
import { shuffle } from './random';
import type { ShowConfig, ThemeId } from './types';

/** What the mixed round page needs to list a quiz, without its questions. */
export interface MixQuiz {
  id: string;
  name: string;
  theme: ThemeId;
  family?: string;
  voice: string;
  /** Still in cinemas: players add it themselves ("Pick everything" leaves it out). */
  spoilers?: boolean;
}

/**
 * The most quizzes one round draws from. Even 30 questions take at most ten or so from each level, and the picks
 * take turns, so with more than this picked a round uses a different handful each time.
 */
export const MIX_MAX = 12;

/** The quizzes for one round, in the order they were listed. */
export function mixSample(ids: string[], rand: () => number = Math.random): string[] {
  if (ids.length <= MIX_MAX) return ids;
  const some = new Set(shuffle(ids, rand).slice(0, MIX_MAX));
  return ids.filter((id) => some.has(id));
}

const got = new Map<string, Promise<ShowConfig>>();

/** One quiz, fetched once. A failed fetch is forgotten, so the next tap tries again. */
export function loadQuiz(id: string): Promise<ShowConfig> {
  let p = got.get(id);
  if (!p) {
    p = fetch(`/quizzes/${id}.json`).then((r) => {
      if (!r.ok) throw new Error(`quiz ${id}: ${r.status}`);
      return r.json() as Promise<ShowConfig>;
    });
    got.set(id, p);
    p.catch(() => got.delete(id));
  }
  return p;
}

export const loadQuizzes = (ids: string[]): Promise<ShowConfig[]> => Promise.all(ids.map(loadQuiz));
