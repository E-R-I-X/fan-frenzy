import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { KIX } from './host';
import { SERIE_A_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const seriea: ShowConfig = {
  id: "serie-a",
  name: "Serie A",
  kind: 'Football · Italy',
  place: "Serie A and the Coppa Italia",
  theme: "azure",
  family: { id: 'football', name: 'Football' },
  questions: SERIE_A_QUESTIONS,
  host: KIX,
  ranks: [
    { title: "Scudetto Winner", line: "Champions of Italy. Bravissimo!" },
    { title: "Capocannoniere", line: "Top scorer material. So close." },
    { title: "Regista", line: "You run the game. Keep it up." },
    { title: "Primavera", line: "The youth team. Go again!" },
  ],
  medals: ["trophy", "shield", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
