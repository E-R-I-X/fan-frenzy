import type { Rank } from './types';

/** Ranks for mixed rounds (the hosts read the title out, so scripts/voice records these for every host). */
export const MIX_RANKS: [Rank, Rank, Rank, Rank] = [
  { title: 'Channel champion', line: 'You know your stuff, whatever is on.' },
  { title: 'All-rounder', line: 'Strong on almost every channel.' },
  { title: 'Channel hopper', line: 'A bit of everything. Keep flicking.' },
  { title: 'Remote control rookie', line: 'Plenty more to watch. Go again!' },
];
