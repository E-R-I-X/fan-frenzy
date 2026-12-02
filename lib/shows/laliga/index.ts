import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { KIX } from './host';
import { LA_LIGA_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const laliga: ShowConfig = {
  id: "la-liga",
  name: "La Liga",
  kind: 'Football · Spain',
  place: "La Liga and the Copa del Rey",
  theme: "sunset",
  family: { id: 'football', name: 'Football' },
  questions: LA_LIGA_QUESTIONS,
  host: KIX,
  ranks: [
    { title: "Campeón", line: "Champions of Spain. Magnífico!" },
    { title: "Pichichi Contender", line: "Goals for days. Nearly the best." },
    { title: "Starting Eleven", line: "A solid player. Keep pushing." },
    { title: "Cantera Kid", line: "Every star starts in the academy. Go again!" },
  ],
  medals: ["trophy", "star", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
