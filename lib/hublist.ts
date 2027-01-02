// The list of quizzes (/quizzes): on the full list, each family of quizzes (the football competitions, the
// Barbie movies) sits behind one folder ticket that opens the family's page. Searching shows every
// matching quiz on its own; picking a category opens small families but keeps big ones folded.
// "Battle your friends" (components/BattleNow.tsx) chooses from the same list, with the same search and rows.
import { fold } from './fold';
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

/** The chips above the list. */
export type Chip = Group | 'All' | 'New';
/** A chip in the address (/quizzes#anime). */
export const chipSlug = (c: Chip): string => c.toLowerCase().replace(/[^a-z]+/g, '-');

/** The words each quiz can be found by, worked out once. */
export const searchIndex = (quizzes: QuizCard[]): { q: QuizCard; text: string }[] => quizzes.map((q) => ({ q, text: ` ${fold(`${q.name} ${q.kind} ${q.group} ${q.words}`)} ` }));

const isFresh = (q: QuizCard, fresh: string[]) => fresh.includes(q.id) || fresh.includes(q.family ?? '');
/** Newest first in New; football keeps its own order (the biggest competitions first); everything else is A to Z. */
const inOrder = (list: QuizCard[], chip: Chip, fresh: string[]) => (chip === 'New' ? [...list].sort((a, b) => fresh.indexOf(a.id) - fresh.indexOf(b.id)) : chip === 'Football' ? list : [...list].sort(byName));

/** The tickets for what's typed and the chip that's on. */
export function findQuizzes(index: { q: QuizCard; text: string }[], query: string, chip: Chip, fresh: string[]): QuizCard[] {
  const words = fold(query).split(' ').filter(Boolean);
  const shown = index.filter(({ q, text }) => (chip === 'All' || (chip === 'New' ? isFresh(q, fresh) : q.group === chip)) && words.every((w) => text.includes(` ${w}`))).map(({ q }) => q);
  return inOrder(foldFamilies(shown, words.length > 0, chip !== 'All' && chip !== 'New'), chip, fresh);
}

/** A category with fewer tickets than this joins the row above it, so no row holds a lonely ticket. */
export const ROW_MIN = 3;

export interface QuizRow {
  title: string;
  /** What "See all" opens. A row shared by two categories shows everything already, so it has none. */
  chip: Chip | null;
  list: QuizCard[];
}

/** Every quiz in rows that slide sideways: the new ones, then a row for each category. */
export function quizRows(quizzes: QuizCard[], groups: Group[], fresh: string[]): QuizRow[] {
  const rows: QuizRow[] = [];
  for (const chip of ['New', ...groups] as Chip[]) {
    const mine = quizzes.filter((q) => (chip === 'New' ? isFresh(q, fresh) : q.group === chip));
    if (!mine.length) continue;
    const list = inOrder(foldFamilies(mine, false, chip !== 'New'), chip, fresh);
    // a category that's one opened family (football) starts with the family itself, for everything at once
    const info = chip === 'New' ? undefined : familyInfo(mine[0].family);
    if (info && mine.length > 1 && !list.some((q) => q.id === info.id) && mine.every((q) => q.family === info.id)) list.unshift({ id: info.id, name: info.name, kind: info.blurb, theme: info.theme, group: info.group, words: '', family: info.id });
    const last = rows[rows.length - 1];
    if (chip !== 'New' && list.length < ROW_MIN && last && last.chip !== 'New') {
      last.title = `${last.title} and ${chip.toLowerCase()}`;
      last.chip = null;
      last.list.push(...list);
    } else rows.push({ title: chip, chip, list });
  }
  return rows;
}
