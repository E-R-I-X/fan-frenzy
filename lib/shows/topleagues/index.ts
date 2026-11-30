import type { ShowConfig } from '../../types';
import { FOOTBALL_SAY } from '../footballspeak';
import { KIX } from './host';
import { TOP_LEAGUES_QUESTIONS } from './questions';
import { SPOKEN } from './spoken';

export const topLeagues: ShowConfig = {
  id: "top-leagues",
  name: "Europe's Top Leagues",
  kind: "Football",
  place: "La Liga, Serie A, the Bundesliga and Ligue 1",
  theme: "golden",
  questions: TOP_LEAGUES_QUESTIONS,
  host: KIX,
  ranks: [
    { title: "Legend", line: "A legend of the European game." },
    { title: "Star Player", line: "First name on the team sheet." },
    { title: "Regular", line: "A solid starter. Keep it up." },
    { title: "Youth Team", line: "Every star starts young. Go again!" },
  ],
  medals: ["trophy", "shirt", "ball"],
  pronounce: { ...FOOTBALL_SAY, ...SPOKEN },
};
