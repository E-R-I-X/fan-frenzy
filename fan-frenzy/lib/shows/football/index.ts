import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { BOLA } from './host';
import { FOOTBALL_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const footballQuiz: ShowConfig = {
  id: "football",
  name: "Football Knowledge",
  kind: "Football",
  place: "World Cups, the Euros, AFCON, the Ballon d'Or and the Laws of the Game",
  theme: "pitch",
  questions: FOOTBALL_QUESTIONS,
  host: BOLA,
  ranks: [
    { title: "Ballon d'Or", line: "The best player on the planet." },
    { title: "World Class", line: "Top of the game. Nearly the best." },
    { title: "Squad Player", line: "A useful player. Keep learning." },
    { title: "Academy", line: "Every legend starts in the academy. Go again!" },
  ],
  medals: ["star", "globe", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
