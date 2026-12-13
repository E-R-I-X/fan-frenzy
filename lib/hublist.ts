// The home page's quiz list: on the full list, the football quizzes sit behind one Football ticket
// that opens /football. Searching, or picking a category, shows every matching quiz on its own.
import type { Group } from './shows';
import type { ThemeId } from './types';

export interface QuizCard {
  id: string;
  name: string;
  kind: string;
  theme: ThemeId;
  group: Group;
  words: string;
}

/** The Football ticket's id: it opens /football instead of a quiz. */
export const FOOTBALL_FOLDER = 'football';

export const isFootball = (q: Pick<QuizCard, 'kind'>) => q.kind.startsWith('Football');

/** The list as shown: football folded into one ticket, at the end, unless the player is searching or filtering. */
export function foldFootball(shown: QuizCard[], searching: boolean): QuizCard[] {
  if (searching || !shown.some(isFootball)) return shown;
  return [
    ...shown.filter((q) => !isFootball(q)),
    { id: FOOTBALL_FOLDER, name: 'Football', kind: '10 competitions · Premier League to the World Cup', theme: 'floodlit', group: 'Football', words: '' },
  ];
}
