import type { Question } from '../types';

/** Questions added to a live quiz: half go to the daily (at the front of its queue on `since`), half to normal play. */
export function added(since: string, questions: Question[]): Question[] {
  return questions.map((q) => ({ ...q, since }));
}
