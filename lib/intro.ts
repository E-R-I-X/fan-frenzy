// The one question a first-time visitor is asked: "What are you a fan of?"
// The answer changes the very next screen: Play now starts a quiz from that category.
// It is kept on this device only, can be skipped, and can be changed from the home page.
import { dayKey, dayNumber } from './daily';
import { load, save } from './storage';
import type { ThemeId } from './types';

export type IntroChoice = 'cartoons' | 'anime' | 'tv' | 'marvel' | 'barbie' | 'football';

export const INTRO_OPTIONS: { id: IntroChoice; label: string; hint: string; theme: ThemeId }[] = [
  { id: 'cartoons', label: 'Cartoons', hint: 'SpongeBob and more', theme: 'sea' },
  { id: 'anime', label: 'Anime', hint: 'Naruto and more', theme: 'wall' },
  { id: 'tv', label: 'TV', hint: 'Friends and more', theme: 'night' },
  { id: 'marvel', label: 'Marvel', hint: 'A quiz for every film', theme: 'cosmic' },
  { id: 'barbie', label: 'Barbie', hint: 'Every Barbie film', theme: 'dream' },
  { id: 'football', label: 'Football', hint: 'Premier League and more', theme: 'floodlit' },
];

/** The quizzes Play now takes turns with for each answer (ids from lib/catalog.ts). */
export const INTRO_QUIZZES: Record<IntroChoice, string[]> = {
  // animated shows only: Nickelodeon's live-action shows are TV
  cartoons: ['spongebob', 'avatar', 'teen-titans-go', 'ben-10', 'miraculous', 'the-amazing-world-of-gumball', 'adventure-time'],
  anime: ['attack-on-titan', 'naruto', 'demon-slayer', 'jujutsu-kaisen', 'my-hero-academia', 'death-note', 'dragon-ball-z', 'pokemon', 'one-piece'],
  tv: ['the-vampire-diaries', 'the-originals', 'friends', 'wednesday', 'the-big-bang-theory', 'merlin', '2-broke-girls', 'greys-anatomy', 'suits', 'brooklyn-nine-nine', 'emily-in-paris', 'stranger-things', 'henry-danger', 'the-thundermans', 'victorious', 'game-shakers', 'icarly', 'drake-and-josh', 'sam-and-cat'],
  marvel: ['avengers-endgame', 'iron-man', 'the-avengers', 'spider-man-no-way-home', 'black-panther', 'thor-ragnarok', 'guardians-of-the-galaxy', 'deadpool-and-wolverine'],
  barbie: ['barbie-swan-lake', 'barbie-princess-charm-school', 'barbie-rapunzel', 'barbie-nutcracker', 'barbie-mermaidia', 'barbie-fairytopia'],
  football: ['premier-league', 'champions-league', 'la-liga', 'world-cup'],
};

/** What the visitor chose: a category, 'skip', or '' if they haven't been asked yet. */
export type IntroAnswer = IntroChoice | 'skip' | '';

const KEY = 'ff-intro';

export function isChoice(v: unknown): v is IntroChoice {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(INTRO_QUIZZES, v);
}

export function getIntro(): IntroAnswer {
  const v = load<string>(KEY, '');
  return v === 'skip' || isChoice(v) ? v : '';
}

export function setIntro(v: IntroAnswer): void {
  save(KEY, v);
}

/** The day's quiz for a category (days are UTC, like the daily challenge and Play now). */
export function introQuizFor(choice: IntroChoice, day: string = dayKey()): string {
  const list = INTRO_QUIZZES[choice];
  const n = dayNumber(day);
  return list[((n % list.length) + list.length) % list.length];
}

// ---------- Play now after the first few rounds ----------
// The welcome answer is a first guess. Once a player has played a few rounds, Play now follows what they
// actually play most, so nobody has to go back and change their answer.

/** Rounds after which Play now follows what the player plays most, not their welcome answer. */
export const SETTLE_ROUNDS = 5;

const FAMILY_CHOICE: Record<string, IntroChoice> = { marvel: 'marvel', barbie: 'barbie', football: 'football' };

/** The welcome category a quiz belongs to (a family's quizzes go with the family). */
export function categoryOf(id: string, family?: string): IntroChoice | null {
  if (family && FAMILY_CHOICE[family]) return FAMILY_CHOICE[family];
  for (const o of INTRO_OPTIONS) if (INTRO_QUIZZES[o.id].includes(id)) return o.id;
  return null;
}

/**
 * The category Play now draws from: the welcome answer for the first few rounds, then the category played
 * most (a tie goes to the welcome answer, then the order on the welcome screen). Null: today's rotation.
 */
export function playNowChoice(
  intro: IntroAnswer,
  per: Record<string, number>,
  rounds: number,
  families: Record<string, string | undefined> = {},
): IntroChoice | null {
  if (rounds >= SETTLE_ROUNDS) {
    const totals = new Map<IntroChoice, number>();
    for (const [id, n] of Object.entries(per)) {
      const c = categoryOf(id, families[id]);
      if (c && n > 0) totals.set(c, (totals.get(c) ?? 0) + n);
    }
    let best: IntroChoice | null = null;
    let most = 0;
    for (const o of INTRO_OPTIONS) {
      const n = totals.get(o.id) ?? 0;
      if (n > most || (n === most && n > 0 && o.id === intro)) {
        best = o.id;
        most = n;
      }
    }
    if (best) return best;
  }
  return isChoice(intro) ? intro : null;
}
