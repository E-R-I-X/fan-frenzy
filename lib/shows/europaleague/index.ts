import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { JULES } from './host';
import { EUROPA_LEAGUE_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const europaleague: ShowConfig = {
  id: "europa-league",
  name: "Europa League",
  kind: 'Football · Europe',
  place: "the Europa League and the UEFA Cup, from 1972 to today",
  theme: "amber",
  family: { id: 'football', name: 'Football' },
  questions: EUROPA_LEAGUE_QUESTIONS,
  host: JULES,
  ranks: [
    { title: "Europa Champion", line: "Winners of Europe on Thursday nights. Brilliant!" },
    { title: "Finalist", line: "So close. Next year is yours." },
    { title: "Quarter-finalist", line: "A good run. Keep going." },
    { title: "Group Stage", line: "Every run starts somewhere. Go again!" },
  ],
  medals: ["trophy", "star", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
