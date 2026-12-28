// "Battle your friends" on the home page: the quizzes to choose from, and the links that open a battle room straight away.
import type { ThemeId } from './types';

export interface BattlePick {
  href: string;
  name: string;
  theme: ThemeId;
}

/** One quiz opens its own battle; a family (football, Marvel…) opens a mixed battle from all of its quizzes. */
export const battleHref = (id: string, isFamily: boolean): string => (isFamily ? `/mix?battle=new&set=${id}` : `/${id}?battle=new`);

/** The family a mixed battle was made from, when every quiz in it is from the same one. */
export function onlyFamily(ids: string[], familyOf: (id: string) => string | undefined): string | undefined {
  const first = ids.length > 1 ? familyOf(ids[0]) : undefined;
  return first && ids.every((id) => familyOf(id) === first) ? first : undefined;
}
