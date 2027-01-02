import type { ShowConfig } from '../../types';
import { ZIB } from './host';
import { BEN_10_QUESTIONS } from './questions';

export const ben10: ShowConfig = {
  id: 'ben-10',
  name: 'Ben 10',
  kind: 'Cartoon',
  place: "the Rust Bucket",
  theme: 'road',
  questions: BEN_10_QUESTIONS,
  host: ZIB,
  ranks: [
    { title: "Hero of the Galaxy", line: "Every alien, every answer. Earth is safe." },
    { title: "Space Cadet", line: "So close to hero level. One more trip!" },
    { title: "Road Tripper", line: "Good driving. Fill up and go again." },
    { title: "New Passenger", line: "Climb aboard. The next trip will be better." },
  ],
  medals: ["star", "hourglass", "robot"],
  pronounce: {
    "XLR8": "Accelerate",
    "Vilgax": "Vill-gax",
    "Azmuth": "Az-muth",
    "Zs'Skayr": "Skair",
    "Petrosapien": "Pet-roh-say-pee-en",
    "Kineceleran": "Kin-eh-sell-er-an",
    "Galvan": "Gal-van",
    "Humungousaur": "Hew-mung-oh-sore",
    "Revonnahgander": "Reh-von-uh-gan-der",
    "Ek Chuah": "Eck Choo-ah",
    "Snare-oh": "Snair-oh",
    "S.A.M.": "Sam",
    "Xylene": "Zigh-leen",
    "Verdona": "Ver-doh-nah",
  },
};
