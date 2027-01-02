// "Battle your friends" on the home page: the links that open a battle room straight away, or join one from its code.

/** One quiz opens its own battle; a family (football, Marvel…) opens a mixed battle from all of its quizzes. */
export const battleHref = (id: string, isFamily: boolean): string => (isFamily ? `/mix?battle=new&set=${id}` : `/${id}?battle=new`);

/** The address that goes into a battle somebody else opened. join=1 skips the "Join" button for a player who already has a name. */
export const joinHref = (room: string, code: string): string => `/${room}?battle=${code}&join=1`;

/** What someone typed, as a battle code. */
export const cleanBattleCode = (s: string): string => s.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);

/** The family a mixed battle was made from, when every quiz in it is from the same one. */
export function onlyFamily(ids: string[], familyOf: (id: string) => string | undefined): string | undefined {
  const first = ids.length > 1 ? familyOf(ids[0]) : undefined;
  return first && ids.every((id) => familyOf(id) === first) ? first : undefined;
}
