// "Big right now" on the home page: quizzes on what people are talking about this week.
// Each has a last day, so an old one drops off by itself. Add new ones here.
import type { ThemeId } from './types';

export interface Hot {
  href: string;
  name: string;
  why: string;
  theme: ThemeId;
  /** The last day it shows, like 2027-01-31. */
  until: string;
}

export const HOT: Hot[] = [
  { href: '/premier-league', name: 'Premier League', why: '223 questions', theme: 'floodlit', until: '2027-01-31' },
  { href: '/harry-potter', name: 'Harry Potter', why: 'All 8 films', theme: 'castle', until: '2027-02-14' },
  { href: '/avengers-doomsday', name: 'Doomsday', why: 'In cinemas', theme: 'cosmic', until: '2027-01-31' },
  { href: '/the-body', name: 'The Body', why: 'All of Season 1', theme: 'candle', until: '2027-01-31' },
];

export const hotNow = (day: string): Hot[] => HOT.filter((h) => day <= h.until);
