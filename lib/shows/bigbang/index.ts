import type { ShowConfig } from '../../types';
import { QUARK } from './host';
import { BIG_BANG_QUESTIONS } from './questions';

export const bigBangTheory: ShowConfig = {
  id: 'the-big-bang-theory',
  name: 'The Big Bang Theory',
  kind: 'TV series',
  place: "Pasadena",
  theme: 'lab',
  questions: BIG_BANG_QUESTIONS,
  host: QUARK,
  ranks: [
    { title: "Prize Winner", line: "Every answer checked and proven. Take a bow." },
    { title: "Professor", line: "So close to the big prize. One more test." },
    { title: "Lab Partner", line: "Good work in the lab. Play again to move up." },
    { title: "New Student", line: "Every genius has a first day. Go again!" },
  ],
  medals: ["atom", "star", "medal"],
  pronounce: {
    "Koothrappali": "Koo-thruh-pah-lee",
    "Hofstadter": "Hoff-stat-er",
    "Wolowitz": "Woh-loh-wits",
    "Rostenkowski": "Ross-ten-cow-skee",
    "Rajesh": "Rah-jesh",
    "Galecki": "Guh-leck-ee",
    "Cuoco": "Kwoh-koh",
    "Nayyar": "Nye-er",
    "Bialik": "Bee-ah-lick",
    "Vexillology": "Veck-sill-ol-oh-jee",
    "Theremin": "Theh-ruh-min",
    "Soyuz": "Soy-yooz",
    "Nimoy": "Nee-moy",
    "Asymmetry": "Ay-sim-uh-tree",
  },
};
