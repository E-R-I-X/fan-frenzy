// Every daily challenge on the site, for the home page. This reads the quizzes, so it runs on the
// server and the page hands the short list to the browser.
import { dailyHome, familyWord, hasDaily } from './family';
import { SHOWS } from './shows';
import { shortName, type DailyQuiz } from './streaks';

/** Most played first (from the dashboard), so new players see the popular dailies before the rest. */
const POPULAR = ['spongebob', 'game-shakers', 'avatar', 'attack-on-titan', 'one-piece', 'naruto', 'demon-slayer', 'jujutsu-kaisen', 'my-hero-academia', 'death-note', 'dragon-ball-z', 'pokemon', 'ben-10', 'friends', 'wednesday', 'game-of-thrones', 'money-heist', 'squid-game', 'greys-anatomy', 'bridgerton', 'suits', 'brooklyn-nine-nine', 'the-big-bang-theory', 'prison-break', 'merlin', '2-broke-girls', 'wwe', 'teen-titans-go', 'the-amazing-world-of-gumball', 'adventure-time', 'the-vampire-diaries', 'the-originals', 'emily-in-paris', 'from', 'football', 'nba', 'icarly', 'drake-and-josh', 'henry-danger', 'the-thundermans', 'victorious', 'miraculous', 'barbie', 'marvel', 'dc', 'harry-potter', 'stranger-things', 'sam-and-cat'];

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

