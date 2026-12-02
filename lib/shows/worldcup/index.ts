import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { BOLA } from './host';
import { WORLD_CUP_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const worldcup: ShowConfig = {
  id: "world-cup",
  name: "World Cup",
  kind: 'Football · Nations',
  place: "every World Cup, from 1930 to 2026",
  theme: "golden",
  family: { id: 'football', name: 'Football' },
  questions: WORLD_CUP_QUESTIONS,
  host: BOLA,
  ranks: [
    { title: "World Champion", line: "The best on the planet. Lift the trophy!" },
    { title: "Finalist", line: "So close to football heaven." },
    { title: "Knockout Round", line: "Out of the group. Keep pushing." },
    { title: "Group Stage", line: "Every campaign starts somewhere. Go again!" },
  ],
  medals: ["trophy", "globe", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
