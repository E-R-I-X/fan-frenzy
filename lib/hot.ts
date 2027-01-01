// "Big right now" on the home page: quizzes on what people are talking about this week.
// Each has a last day, so an old one drops off by itself. Add new ones here.
import type { ThemeId } from './types';

export interface Hot {
  href: string;
  name: string;
  theme: ThemeId;
  /** The last day it shows, like 2027-01-31. */
  until: string;
}

export const HOT: Hot[] = [
  { href: '/emily-in-paris', name: 'Emily in Paris', theme: 'bistro', until: '2027-01-31' },
  { href: '/premier-league', name: 'Premier League', theme: 'floodlit', until: '2027-01-31' },
  { href: '/harry-potter', name: 'Harry Potter', theme: 'castle', until: '2027-02-14' },
  { href: '/avengers-doomsday', name: 'Doomsday', theme: 'cosmic', until: '2027-01-31' },
];

export const hotNow = (day: string): Hot[] => HOT.filter((h) => day <= h.until);
