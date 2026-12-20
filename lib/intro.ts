// The one question a first-time visitor is asked: "What are you a fan of?"
// The answer changes the very next screen: Play now starts a quiz from that category.
// It is kept on this device only, can be skipped, and can be changed from the home page.
import { dayKey, dayNumber } from './daily';
import { load, save } from './storage';
import type { ThemeId } from './types';

export type IntroChoice = 'cartoons' | 'anime' | 'tv' | 'marvel' | 'barbie' | 'football';

export const INTRO_OPTIONS: { id: IntroChoice; label: string; hint: string; theme: ThemeId }[] = [
  { id: 'cartoons', label: 'Cartoons', hint: 'SpongeBob, Avatar and more', theme: 'sea' },
  { id: 'anime', label: 'Anime', hint: 'Attack on Titan', theme: 'wall' },
  { id: 'tv', label: 'TV', hint: 'The Vampire Diaries', theme: 'night' },
  { id: 'marvel', label: 'Marvel', hint: 'A quiz for every film', theme: 'cosmic' },
  { id: 'barbie', label: 'Barbie', hint: 'Every Barbie film', theme: 'dream' },
  { id: 'football', label: 'Football', hint: 'Premier League to the World Cup', theme: 'floodlit' },
];

/** The quizzes Play now takes turns with for each answer (ids from lib/catalog.ts). */
export const INTRO_QUIZZES: Record<IntroChoice, string[]> = {
  cartoons: ['spongebob', 'avatar', 'game-shakers', 'the-thundermans', 'victorious', 'henry-danger', 'miraculous'],
  anime: ['attack-on-titan'],
  tv: ['the-vampire-diaries'],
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
