import type { ShowConfig } from '../../types';
import { CLANK } from './host';
import { THRONES_QUESTIONS } from './questions';

export const gameOfThrones: ShowConfig = {
  id: 'game-of-thrones',
  name: 'Game of Thrones',
  kind: 'TV series',
  place: "Westeros",
  theme: 'frost',
  questions: THRONES_QUESTIONS,
  host: CLANK,
  ranks: [
    { title: "Ruler of the Realm", line: "Everyone bends the knee. You know the whole story." },
    { title: "Hand of the Ruler", line: "The throne is one step away. Try once more." },
    { title: "Sworn Knight", line: "You fight well. Play again to move up." },
    { title: "Stable Hand", line: "Great songs start in small places. Go again!" },
  ],
  medals: ["crown", "sword", "dragon"],
  pronounce: {
    "Daenerys": "Duh-nair-iss",
    "Targaryen": "Tar-gair-ee-en",
    "Cersei": "Sur-see",
    "Tyrion": "Teer-ee-un",
    "Jaime": "Jay-mee",
    "Arya": "Ar-ya",
    "Sansa": "San-suh",
    "Dracarys": "Druh-kar-iss",
    "Khaleesi": "Kuh-lee-see",
    "Westeros": "West-er-oss",
    "Melisandre": "Mel-ih-san-druh",
    "Ygritte": "Ee-grit",
    "Meereen": "Meer-een",
    "Missandei": "Miss-an-day",
    "Brienne": "Bree-en",
    "Viserion": "Vih-sair-ee-un",
    "Rhaegal": "Ray-gull",
    "Rhaegar": "Ray-gar",
    "Valyrian": "Vuh-leer-ee-an",
    "Jaqen": "Jack-en",
    "Petyr": "Pee-ter",
    "Baelish": "Bay-lish",
  },
};
