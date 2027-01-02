import type { ShowConfig } from '../../types';
import { ODDIE } from './host';
import { GUMBALL_QUESTIONS } from './questions';

export const gumball: ShowConfig = {
  id: 'the-amazing-world-of-gumball',
  name: 'The Amazing World of Gumball',
  kind: 'Cartoon',
  place: "Elmore, the Wattersons and the whole class",
  theme: 'silly',
  questions: GUMBALL_QUESTIONS,
  host: ODDIE,
  ranks: [
    { title: "Legend of Elmore", line: "Every single one! The sun is clapping!" },
    { title: "Class Star", line: "So nearly perfect. One more silly round!" },
    { title: "Troublemaker", line: "Good wobbling! Go again!" },
    { title: "New Kid", line: "Everyone starts a bit odd. Try again!" },
  ],
  medals: ["trophy", "star", "bubbles"],
  pronounce: {
    "Anais": "Uh-nay-iss",
    "Watterson": "Wot-er-son",
    "Simian": "Sim-ee-un",
    "Bobert": "Bob-ert",
    "Masami": "Muh-sah-mee",
    "Ocho": "Oh-choh",
    "Teri": "Terry",
    "Jojo": "Joh-joh",
    "Jötunheim": "Yoh-tun-hime",
    "Needlemeyer": "Nee-dul-my-er",
    "Corneille": "Kor-nay",
    "Finkleheimer": "Fin-kul-high-mer",
    "Senicourt": "Sen-ee-kor",
    "Azrael": "Az-ray-el",
    "Yoshida": "Yoh-shee-duh",
    "Sluzzle": "Sluz-ul",
    "Bocquelet": "Bock-lay",
    "Dodj": "Dodge",
    "Daar": "Dare",
  },
};
