import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { KIX } from './host';
import { LIGUE_1_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const ligue1: ShowConfig = {
  id: "ligue-1",
  name: "Ligue 1",
  kind: 'Football · France',
  place: "Ligue 1 and the Coupe de France",
  theme: "riviera",
  family: { id: 'football', name: 'Football' },
  questions: LIGUE_1_QUESTIONS,
  host: KIX,
  ranks: [
    { title: "Champion de France", line: "The best in France. Magnifique!" },
    { title: "Meilleur Buteur", line: "Top scorer material. So close." },
    { title: "Titulaire", line: "A regular starter. Keep it up." },
    { title: "Centre de Formation", line: "The academy. Go again!" },
  ],
  medals: ["trophy", "star", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
