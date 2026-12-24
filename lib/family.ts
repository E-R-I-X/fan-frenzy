// Daily challenges for families of quizzes, and the size a quiz needs before it gets its own daily.
//
// The football competitions (and later the Marvel and DC films) are a family: each has its own normal
// play, survival and battles, but they share one daily challenge and one daily leaderboard. That daily
// draws from every member's daily-only questions (a third of each, see lib/deck.ts), so it lasts for
// months and normal play still never shows a daily question.
import { dailySet } from './deck';
import type { Question, ShowConfig } from './types';

/** A quiz outside a family needs at least this many questions before it gets a daily challenge. */
export const DAILY_MIN = 240;

/** A family's name inside a sentence: common words in lower case ("football"), names as they are ("Marvel"). */
export function familyWord(name: string): string {
  return ['Football'].includes(name) ? name.toLowerCase() : name;
}

/** Where a quiz's daily challenge and daily leaderboard live: its family's id, or its own. */
export function dailyHome(show: Pick<ShowConfig, 'id' | 'family'>): string {
  return show.family?.id ?? show.id;
}

/** Whether a quiz shows a daily challenge at all. */
export function hasDaily(show: Pick<ShowConfig, 'family' | 'questions'>): boolean {
  return Boolean(show.family) || show.questions.length >= DAILY_MIN;
}

const pools = new Map<string, Question[]>();

/** Every member's daily-only questions, in a fixed order (members in the order given). */
export function familyPool(familyId: string, members: ShowConfig[]): Question[] {
  let pool = pools.get(familyId);
  if (!pool) {
    // nobody should have a new film's ending spoiled by opening the daily
    pool = members.filter((m) => !m.spoilers).flatMap((m) => {
      const set = dailySet(m.questions);
      return m.questions.filter((_, i) => set.has(i));
    });
    pools.set(familyId, pool);
  }
  return pool;
}

/**
 * The quiz that plays a family's daily challenge: the member you opened it from (its host, theme and
 * ranks), but with the family's id and name and the family's daily questions. Its questions are all
 * daily questions already, so draw its round with dailyRound(..., 'all').
 */
export function familyDailyShow(show: ShowConfig, members: ShowConfig[]): ShowConfig {
  if (!show.family) return show;
  const pronounce = Object.assign({}, ...members.map((m) => m.pronounce ?? {}));
  return { ...show, id: show.family.id, name: show.family.name, questions: familyPool(show.family.id, members), pronounce };
}
