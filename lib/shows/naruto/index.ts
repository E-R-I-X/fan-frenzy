import type { ShowConfig } from '../../types';
import { MOCHI } from './host';
import { NARUTO_QUESTIONS } from './questions';

export const naruto: ShowConfig = {
  id: 'naruto',
  name: 'Naruto',
  kind: 'Anime',
  place: 'the Hidden Leaf',
  theme: 'bamboo',
  questions: NARUTO_QUESTIONS,
  host: MOCHI,
  ranks: [
    { title: "Hokage", line: "The whole village looks up to you." },
    { title: "Jonin", line: "An elite ninja. One more push for the top job." },
    { title: "Chunin", line: "You passed the exams. Play again to move up." },
    { title: "Academy Student", line: "Every Hokage started in this classroom. Go again!" },
  ],
  medals: ["scroll", "star", "fan"],
  pronounce: {
    "Naruto": "Nah-roo-toh",
    "Hokage": "Hoh-kah-geh",
    "Sasuke": "Sahs-keh",
    "Sakura": "Sah-koo-rah",
    "Kakashi": "Kah-kah-shee",
    "Itachi": "Ee-tah-chee",
    "Jiraiya": "Jih-rye-ah",
    "Orochimaru": "Oh-roh-chee-mah-roo",
    "Tsunade": "Soo-nah-deh",
    "Uchiha": "Oo-chee-ha",
    "Akatsuki": "Ah-kaht-skee",
    "Shikamaru": "Shee-kah-mah-roo",
    "Rasengan": "Rah-sen-gahn",
    "Chidori": "Chee-doh-ree",
    "Sharingan": "Shah-reen-gahn",
    "Gaara": "Gah-rah",
    "Jinchuriki": "Jin-choo-ree-kee",
    "Hinata": "Hee-nah-tah",
  },
};
