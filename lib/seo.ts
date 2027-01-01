// Page titles and descriptions for search engines and link previews.
import { hasDaily } from './family';
import type { ShowConfig } from './types';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://fan-frenzy-2.vercel.app').replace(/\/+$/, '');

export const HOME_TITLE = 'Free Fan Trivia Quizzes: Marvel, Barbie, SpongeBob, Anime and Football | Fan Frenzy';
export const HOME_DESCRIPTION =
  'Free trivia for fans of cartoons, anime, TV, Marvel, Harry Potter, Barbie and football. A daily for every quiz, rounds from easy to expert, and live battles.';

/** "SpongeBob SquarePants Quiz: Free Trivia Questions" (the layout adds "| Fan Frenzy"). */
export function quizTitle(show: Pick<ShowConfig, 'name'>): string {
  return `${show.name} Quiz: Free Trivia Questions`;
}

/** One sentence per quiz, 140 to 160 characters, that mentions the daily challenge if the quiz has one. */
export function quizDescription(show: Pick<ShowConfig, 'name' | 'place' | 'kind' | 'family' | 'questions'>): string {
  const football = show.kind.startsWith('Football');
  const basketball = show.kind.startsWith('Basketball');
  const book = show.kind.startsWith('Book');
  const film = /\bmovie\b/i.test(show.kind);
  const family = show.kind.startsWith('Marvel movie') ? 'Marvel' : show.kind.startsWith('Harry Potter movie') ? 'Harry Potter' : 'Barbie';
  const play = football
    ? "Take today's football daily, play solo or battle a friend live."
    : film
    ? `Take today's ${family} daily, play solo or battle a friend live.`
    : hasDaily(show)
    ? "Take today's daily challenge, play solo or battle a friend live."
    : 'Play solo, mix it with other quizzes or battle a friend live.';
  const nations = show.kind.endsWith('Nations');
  const tries = nations
    ? [
        `Free ${show.name} quiz on ${show.place}: finals, goals and records. ${play}`,
        `Free ${show.name} quiz: finals, famous goals, squads and records, easy to expert. ${play}`,
        `Free ${show.name} quiz: finals, goals and records. ${play} No sign-up.`,
      ]
    : football
    ? [
        `Free ${show.name} quiz on ${show.place}: headline matches, transfers and records. ${play}`,
        `Free ${show.name} quiz: headline matches, transfers, academies and records. ${play}`,
        `Free ${show.name} quiz on ${show.place}. ${play}`,
        `Free ${show.name} quiz: big matches, transfers and records, easy to expert. ${play} No sign-up.`,
      ]
    : basketball
    ? [
        `Free ${show.name} quiz: teams, champions, legends and records, easy to expert. ${play}`,
        `Free ${show.name} quiz: teams, champions, legends and records, easy to expert. ${play} No sign-up.`,
      ]
    : [
        `Free ${show.name} quiz with questions from ${show.place}, easy to expert. ${play}`,
        `Free ${show.name} quiz with questions from ${show.place}, easy to expert. ${play} No sign-up.`,
        `Free ${show.name} quiz with questions from ${show.place}. ${play}`,
        `Free ${show.name} quiz, easy to expert, all from the ${film ? 'film' : book ? 'book' : 'show'}. ${play} No sign-up.`,
        `Free ${show.name} quiz, easy to expert. ${play} No sign-up.`,
        `Free ${show.name} quiz. ${play}`,
      ];
  const fits = tries.find((t) => t.length >= 140 && t.length <= 160);
  if (fits) return fits;
  const under = tries.filter((t) => t.length <= 160).sort((a, b) => b.length - a.length)[0];
  return under ?? `${tries[tries.length - 1].slice(0, 157)}...`;
}
