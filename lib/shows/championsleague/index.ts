import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { JULES } from './host';
import { CHAMPIONS_LEAGUE_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const championsleague: ShowConfig = {
  id: "champions-league",
  name: "Champions League",
  kind: 'Football · Europe',
  place: "the European Cup and Champions League, from 1956 to today",
  theme: "starnight",
  family: { id: 'football', name: 'Football' },
  questions: CHAMPIONS_LEAGUE_QUESTIONS,
  host: JULES,
  ranks: [
    { title: "European Champion", line: "Kings of Europe. Lift the cup!" },
    { title: "Finalist", line: "So close to glory. Next year is yours." },
    { title: "Knockout Stage", line: "A strong run. Keep pushing." },
    { title: "League Phase", line: "The journey starts here. Go again!" },
  ],
  medals: ["bigcup", "star", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
