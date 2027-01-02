import type { ShowConfig } from '../../types';
import { BEAM } from './host';
import { KPOP_QUESTIONS } from './questions';

export const kpopDemonHunters: ShowConfig = {
  id: 'kpop-demon-hunters',
  name: 'KPop Demon Hunters',
  kind: 'Animated movie',
  place: "Huntrix, the Saja Boys and the Honmoon",
  theme: 'concert',
  questions: KPOP_QUESTIONS,
  host: BEAM,
  ranks: [
    { title: "Headliner", line: "Every note perfect. The whole stadium is singing." },
    { title: "Chart Topper", line: "So close to number one. One more song!" },
    { title: "Rising Idol", line: "A lovely debut. Rehearse and go again." },
    { title: "Trainee", line: "Every star starts in the practice room. Try again!" },
  ],
  medals: ["trophy", "mic", "star"],
  pronounce: {
    "Huntrix": "Hun-tricks",
    "Rumi": "Roo-mee",
    "Jinu": "Jee-noo",
    "Saja": "Sah-jah",
    "Gwi-Ma": "Gwee-mah",
    "Honmoon": "Hon-moon",
    "Saingeom": "Sah-in-gum",
    "Gokdo": "Gohk-doh",
    "Shinkal": "Shin-kahl",
    "Norigae": "No-ree-gay",
    "Maknae": "Mahk-nay",
    "Mi-yeong": "Mee-yung",
    "jeoseung": "Juh-sung",
    "Hanbok": "Hahn-bohk",
    "bipa": "Bee-pah",
    "Ramyeon": "Rahm-yun",
    "Namsan": "Nahm-sahn",
    "Celine": "Seh-leen",
  },
};
