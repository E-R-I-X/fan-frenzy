import type { ShowConfig } from '../../types';
import { GLAZE } from './host';
import { B99_QUESTIONS } from './questions';

export const brooklynNineNine: ShowConfig = {
  id: 'brooklyn-nine-nine',
  name: 'Brooklyn Nine-Nine',
  kind: 'TV series',
  place: "the squad, the cases and the Halloween heists",
  theme: 'station',
  questions: B99_QUESTIONS,
  host: GLAZE,
  ranks: [
    { title: "Captain", line: "Every case closed. The whole squad is cheering!" },
    { title: "Top Detective", line: "So close to a clean sheet. One more case!" },
    { title: "Officer", line: "Solid work out there. Snack, then again." },
    { title: "Rookie", line: "Everybody starts behind a desk. Try again!" },
  ],
  medals: ["medal", "trophy", "star"],
  pronounce: {
    "Peralta": "Puh-rahl-tuh",
    "Santiago": "San-tee-ah-go",
    "Linetti": "Lih-net-ee",
    "Gina": "Jee-nuh",
    "Diaz": "Dee-ahs",
    "Nikolaj": "Nik-oh-lie",
    "Genevieve": "Jen-uh-veev",
    "Wuntch": "Wunch",
    "Pimento": "Pih-men-toh",
    "Figgis": "Fig-iss",
    "Stentley": "Stent-lee",
    "Jocelyn": "Joss-lin",
    "Seamus": "Shay-muss",
    "Mirabel": "Mee-rah-bel",
    "Mantzoukas": "Man-zoo-kus",
    "Noice": "Noyce",
    "Columbia": "Kuh-lum-bee-uh",
  },
};
