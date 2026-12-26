// The quiz behind the home page's Play now button. It changes each day, taking turns
// between popular quizzes, so returning visitors see something new.
import { dayKey, dayNumber } from './daily';

/** The quizzes the button takes turns with, and the short names it shows. */
export const PLAY_NOW: { id: string; name: string }[] = [
  { id: 'spongebob', name: 'SpongeBob' },
  { id: 'game-shakers', name: 'Game Shakers' },
  { id: 'avatar', name: 'Avatar' },
  { id: 'attack-on-titan', name: 'Attack on Titan' },
  { id: 'premier-league', name: 'Premier League' },
  { id: 'harry-potter-philosophers-stone', name: "Philosopher's Stone" },
];

/** The day's quiz for the Play now button (days are UTC, like the daily challenge). */
export function playNowFor(day: string = dayKey()): { id: string; name: string } {
  const n = dayNumber(day);
  return PLAY_NOW[((n % PLAY_NOW.length) + PLAY_NOW.length) % PLAY_NOW.length];
}
