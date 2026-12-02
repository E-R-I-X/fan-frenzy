import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { BOLA } from './host';
import { NPFL_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const npfl: ShowConfig = {
  id: "npfl",
  name: "NPFL",
  kind: 'Football · Nigeria',
  place: "the Nigeria Premier Football League, from 1972 to today",
  theme: "eagles",
  family: { id: 'football', name: 'Football' },
  questions: NPFL_QUESTIONS,
  host: BOLA,
  ranks: [
    { title: "NPFL Champion", line: "Champions of Nigeria. Oya, celebrate!" },
    { title: "Continental Spot", line: "Africa awaits. So close to the title." },
    { title: "Mid-table", line: "Safe and steady. Push on next time." },
    { title: "Relegation Zone", line: "Fight back up the table. Go again!" },
  ],
  medals: ["trophy", "shield", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
