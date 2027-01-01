import type { ShowConfig } from '../../types';
import { STRETCH } from './host';
import { NBA_QUESTIONS } from './questions';

export const nba: ShowConfig = {
  id: 'nba',
  name: 'NBA',
  kind: 'Basketball',
  place: 'the NBA',
  theme: 'court',
  questions: NBA_QUESTIONS,
  host: STRETCH,
  ranks: [
    { title: "Hall of Famer", line: "Hang your shirt from the ceiling. You earned it." },
    { title: "All-Star", line: "Everybody voted for you. One more push for the top." },
    { title: "Starter", line: "You belong in the first five. Play again to move up." },
    { title: "Rookie", line: "Every legend had a first season. Go again!" },
  ],
  medals: ["trophy", "hoopball", "star"],
  pronounce: {
    "Giannis Antetokounmpo": "Yah-nis Ah-deh-toh-koon-boh",
    "Jokić": "Yoh-kitch",
    "Dončić": "Don-chitch",
    "Olajuwon": "Oh-lah-joo-won",
    "Gilgeous-Alexander": "Gil-jus Alexander",
    "Nowitzki": "Noh-vit-skee",
    "Wembanyama": "Wem-bahn-yah-mah",
    "Mutombo": "Moo-tom-boh",
    "Embiid": "Em-beed",
    "Ujiri": "Oo-jee-ree",
  },
};
