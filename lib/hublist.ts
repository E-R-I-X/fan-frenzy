// The list of quizzes (/quizzes): on the full list, each family of quizzes (the football competitions, the
// Barbie movies) sits behind one folder ticket that opens the family's page. Searching shows every
// matching quiz on its own; picking a category opens small families but keeps big ones folded.
import { FAMILIES, familyInfo } from './families';
import type { Group } from './shows';
import type { ThemeId } from './types';

export interface QuizCard {
  id: string;
  name: string;
  kind: string;
  theme: ThemeId;
  group: Group;
  words: string;
  /** The quiz's family, if it has one ("football", "barbie"). */
  family?: string;
}

/** A family this size or smaller opens up when its category chip is picked and it is the whole category (football's ten do). */
export const UNFOLD_MAX = 12;

/** A to Z, without counting "The". */
export const byName = (a: { name: string }, b: { name: string }) => a.name.replace(/^The /, '').localeCompare(b.name.replace(/^The /, ''), 'en', { numeric: true });

/** Whether a ticket is a family's folder (it opens /<family> instead of a quiz). */
export const isFolder = (id: string) => FAMILIES.some((f) => f.id === id);

/**
 * The list as shown: each family folded into one ticket where its first quiz would be, unless the
 * player is searching by name (or picked a category and the family is small).
 */
export function foldFamilies(shown: QuizCard[], query: boolean, category: boolean): QuizCard[] {
  if (query) return shown;
  const sizes = new Map<string, number>();
  for (const q of shown) if (q.family) sizes.set(q.family, (sizes.get(q.family) ?? 0) + 1);
  // a category's families stay folded when it has others (Movies: Barbie, Marvel and Harry Potter side by side);
  // a category that is one family opens it up (Football shows each competition)
  const alone = new Set([...sizes.keys()].filter((f) => sizes.get(f) === shown.length));
  const out: QuizCard[] = [];
  const placed = new Set<string>();
  for (const q of shown) {
    const info = familyInfo(q.family);
    if (!info || (category && alone.has(info.id) && (sizes.get(info.id) ?? 0) <= UNFOLD_MAX)) {
      out.push(q);
      continue;
    }
    if (placed.has(info.id)) continue;
    placed.add(info.id);
    out.push({ id: info.id, name: info.name, kind: info.blurb, theme: info.theme, group: info.group, words: '', family: info.id });
  }
  return out;
}
