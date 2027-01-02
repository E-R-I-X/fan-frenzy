import type { ShowConfig } from '../../types';
import { DRIZZLE } from './host';
import { WEDNESDAY_QUESTIONS } from './questions';

export const wednesday: ShowConfig = {
  id: 'wednesday',
  name: 'Wednesday',
  kind: 'TV series',
  place: "Nevermore Academy",
  theme: 'gloom',
  questions: WEDNESDAY_QUESTIONS,
  host: DRIZZLE,
  ranks: [
    { title: "Queen of Gloom", line: "You know every secret. It is almost frightening." },
    { title: "Night Detective", line: "One clue short of everything. Try once more." },
    { title: "Outcast", line: "You fit right in by not fitting in. Play again." },
    { title: "Normie", line: "Wander the dark halls a little longer. Go again!" },
  ],
  medals: ["spider", "candle", "book"],
  pronounce: {
    "Morticia": "Mor-tish-uh",
    "Nevermore": "Never-more",
    "Bianca": "Bee-ahn-kuh",
    "Françoise": "Fron-swahz",
    "Ophelia": "Oh-feel-ee-uh",
    "Caliban": "Kal-ih-ban",
    "Iago": "Ee-ah-goh",
    "Kinbott": "Kin-bot",
    "Luis Guzmán": "Loo-ees Gooz-man",
    "Poe": "Poh",
    "Rotwood": "Rot-wood",
    "Buscemi": "Boo-sem-ee",
    "Agnes": "Ag-niss",
    "Xavier": "Zay-vee-er",
  },
};
