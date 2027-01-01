// "Big right now" on the home page: quizzes on what people are talking about this week.
// Each has a last day, so an old one drops off by itself. Add new ones here.
import type { ThemeId } from './types';

export interface Hot {
  href: string;
  name: string;
  theme: ThemeId;
  /** The first day it shows, if it should wait for a release. */
  from?: string;
  /** The last day it shows, like 2027-01-31. */
  until: string;
}

export const HOT: Hot[] = [
  { href: '/children-of-blood-and-bone', name: 'Children of Blood and Bone', theme: 'lagoon', until: '2027-02-21' },
  { href: '/emily-in-paris', name: 'Emily in Paris', theme: 'bistro', until: '2027-01-31' },
  { href: '/premier-league', name: 'Premier League', theme: 'floodlit', until: '2027-01-31' },
  { href: '/avengers-doomsday', name: 'Doomsday', theme: 'cosmic', until: '2027-01-31' },
  // these two take over in February: One Piece has a new series out on the 4th
  { href: '/one-piece', name: 'One Piece', theme: 'voyage', from: '2027-02-01', until: '2027-03-07' },
  { href: '/harry-potter', name: 'Harry Potter', theme: 'castle', from: '2027-02-01', until: '2027-02-28' },
];

export const hotNow = (day: string): Hot[] => HOT.filter((h) => (!h.from || day >= h.from) && day <= h.until);
