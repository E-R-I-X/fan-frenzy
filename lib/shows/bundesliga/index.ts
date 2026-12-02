import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { KIX } from './host';
import { BUNDESLIGA_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const bundesliga: ShowConfig = {
  id: "bundesliga",
  name: "Bundesliga",
  kind: 'Football · Germany',
  place: "the Bundesliga and the DFB-Pokal",
  theme: "crimson",
  family: { id: 'football', name: 'Football' },
  questions: BUNDESLIGA_QUESTIONS,
  host: KIX,
  ranks: [
    { title: "Meister", line: "Champions of Germany. Wunderbar!" },
    { title: "Torjäger", line: "A born goalscorer. Nearly there." },
    { title: "Stammspieler", line: "A regular starter. Keep it up." },
    { title: "Jugend", line: "The youth team. Go again!" },
  ],
  medals: ["trophy", "shield", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
