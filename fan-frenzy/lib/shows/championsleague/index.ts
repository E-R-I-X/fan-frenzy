import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { JULES } from './host';
import { CHAMPIONS_LEAGUE_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const championsLeague: ShowConfig = {
  id: "champions-league",
  name: "Champions League",
  kind: "Football",
  place: "European Cup and Champions League finals, from 1956 to 2026",
  theme: "starnight",
  questions: CHAMPIONS_LEAGUE_QUESTIONS,
  host: JULES,
  ranks: [
    { title: "European Champion", line: "Kings of Europe. Lift the cup!" },
    { title: "Finalist", line: "So close to glory. Next year is yours." },
    { title: "Knockout Stage", line: "A strong run. Keep pushing." },
    { title: "League Phase", line: "The journey starts here. Go again!" },
  ],
  medals: ["bigcup", "medal", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
