import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { PIP } from './host';
import { PREMIER_LEAGUE_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const premierLeague: ShowConfig = {
  id: "premier-league",
  name: "Premier League",
  kind: "Football",
  place: "the Premier League, from 1992 to 2026",
  theme: "floodlit",
  questions: PREMIER_LEAGUE_QUESTIONS,
  host: PIP,
  ranks: [
    { title: "Champion", line: "Title winners. Lift that trophy!" },
    { title: "Top Four", line: "Champions League places. So close to the title." },
    { title: "Mid-table", line: "Safe and steady. Push on next time." },
    { title: "Relegation Battle", line: "Fight back up the table. Go again!" },
  ],
  medals: ["trophy", "cleat", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
