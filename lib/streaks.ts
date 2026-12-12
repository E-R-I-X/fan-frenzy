// Daily challenges across the site, and each one's streak, for the home page and the quiz pages.
// Nothing here changes how the daily works: a streak is read from the daily results already kept on
// the device (one per quiz per day, see lib/daily.ts), and the overall streak and badges stay in lib/badges.ts.
import { dailyResult, dayKey, dayNumber } from './daily';
import { dailyHome, familyWord, hasDaily } from './family';
import { SHOWS } from './shows';
import type { RoundResult, ThemeId } from './types';

export interface DailyQuiz {
  /** Where the daily lives: the quiz's id, or its family's ("football"). */
  home: string;
  /** The quiz page to open it from. */
  id: string;
  /** Its name in a sentence: "SpongeBob", "Avatar", "football". */
  name: string;
  theme: ThemeId;
}

/** A quiz's name without its subtitle: "Avatar: The Last Airbender" → "Avatar". */
export function shortName(name: string): string {
  const short = name.split(':')[0].trim();
  return short === 'SpongeBob SquarePants' ? 'SpongeBob' : short;
}

/** A name after "today's" or "your": "The Vampire Diaries" → "Vampire Diaries". */
export function dailyLabel(name: string): string {
  return name.replace(/^The\s+/i, '');
}

/** Most played first (from the dashboard), so new players see the popular dailies before the rest. */
const POPULAR = ['spongebob', 'game-shakers', 'avatar', 'attack-on-titan', 'the-vampire-diaries', 'football', 'henry-danger', 'the-thundermans', 'victorious', 'miraculous', 'barbie'];

let cache: DailyQuiz[] | null = null;

/** Every daily challenge on the site, once each (the football quizzes share one), most popular first. */
export function dailyQuizzes(): DailyQuiz[] {
  if (!cache) {
    const seen = new Map<string, DailyQuiz>();
    for (const s of SHOWS) {
      if (!hasDaily(s)) continue;
      const home = dailyHome(s);
      if (seen.has(home)) continue;
      seen.set(home, { home, id: s.id, name: s.family ? familyWord(s.family.name) : shortName(s.name), theme: s.theme });
    }
    const rank = (h: string) => {
      const i = POPULAR.indexOf(h);
      return i < 0 ? POPULAR.length : i;
    };
    cache = [...seen.values()].sort((a, b) => rank(a.home) - rank(b.home));
  }
  return cache;
}

/** The day before (YYYY-MM-DD). */
export function dayBefore(day: string): string {
  return new Date((dayNumber(day) - 1) * 86400000).toISOString().slice(0, 10);
}

/**
 * Days in a row this quiz's daily has been played, counting today if it's done, otherwise up to
 * yesterday (a streak stays alive until the day ends). `played` is for tests.
 */
export function quizStreak(home: string, today: string = dayKey(), played: (home: string, day: string) => boolean = (h, d) => !!dailyResult(h, d)): number {
  let day = played(home, today) ? today : dayBefore(today);
  let n = 0;
  while (n < 1000 && played(home, day)) {
    n++;
    day = dayBefore(day);
  }
  return n;
}

export interface DailyStatus extends DailyQuiz {
  /** Today's result, if this daily has been played today. */
  today: RoundResult | null;
  streak: number;
}

/** Every daily with today's result and its streak, in the order the home page shows them. */
export function dailyStatuses(day: string = dayKey(), playedBefore: Record<string, number> = {}): DailyStatus[] {
  const all = dailyQuizzes().map((q) => ({ ...q, today: dailyResult(q.home, day), streak: quizStreak(q.home, day) }));
  // streaks first (longest first), then dailies played before, then the most popular
  const order = (s: DailyStatus) => (s.streak ? 0 : playedBefore[s.id] || playedBefore[s.home] ? 1 : 2);
  return all
    .map((s, i) => ({ s, i }))
    .sort((a, b) => order(a.s) - order(b.s) || b.s.streak - a.s.streak || a.i - b.i)
    .map(({ s }) => s);
}
