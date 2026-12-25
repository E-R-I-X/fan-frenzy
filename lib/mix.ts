import type { Rank, ShowConfig } from './types';

/** Ranks for mixed rounds (the hosts read the title out, so scripts/voice records these for every host). */
export const MIX_RANKS: [Rank, Rank, Rank, Rank] = [
  { title: 'Channel champion', line: 'You know your stuff, whatever is on.' },
  { title: 'All-rounder', line: 'Strong on almost every channel.' },
  { title: 'Channel hopper', line: 'A bit of everything. Keep flicking.' },
  { title: 'Remote control rookie', line: 'Plenty more to watch. Go again!' },
];

/** A stand-in quiz for mixed rounds and battles (id 'mix'), hosted by the first quiz picked. */
export function mixConfig(picked: ShowConfig[], fallback: ShowConfig = picked[0]): ShowConfig {
  const first = picked[0] ?? fallback;
  return { ...first, id: 'mix', name: 'Mixed round', kind: 'Mix', place: 'all your picks', questions: picked.flatMap((s) => s.questions), ranks: MIX_RANKS, medals: ['trophy', 'star', 'screen'] };
}
