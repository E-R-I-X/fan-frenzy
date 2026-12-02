import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { BOLA } from './host';
import { EUROS_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const euros: ShowConfig = {
  id: "euros",
  name: "Euros",
  kind: 'Football · Nations',
  place: "every European Championship, from 1960 to 2024",
  theme: "continental",
  family: { id: 'football', name: 'Football' },
  questions: EUROS_QUESTIONS,
  host: BOLA,
  ranks: [
    { title: "European Champion", line: "Champions of Europe. A golden summer!" },
    { title: "Semi-finalist", line: "One step from the final. So close." },
    { title: "Knockout Round", line: "Out of the group. Keep pushing." },
    { title: "Group Stage", line: "Every campaign starts somewhere. Go again!" },
  ],
  medals: ["trophy", "star", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
