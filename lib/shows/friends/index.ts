import type { ShowConfig } from '../../types';
import { MUGSY } from './host';
import { FRIENDS_QUESTIONS } from './questions';

export const friends: ShowConfig = {
  id: 'friends',
  name: 'Friends',
  kind: 'TV series',
  place: "the coffee house",
  theme: 'cafe',
  questions: FRIENDS_QUESTIONS,
  host: MUGSY,
  ranks: [
    { title: "Best Seat on the Sofa", line: "Everyone saves it for you. You know it all." },
    { title: "One of the Gang", line: "You belong here. One more push for the best seat." },
    { title: "Regular", line: "The staff know your order. Play again to move up." },
    { title: "New in Town", line: "Welcome to the city. Sit down and go again!" },
  ],
  medals: ["bigcup", "heart", "star"],
  pronounce: {
    "Tribbiani": "Trib-ee-ah-nee",
    "Ramoray": "Ram-oh-ray",
    "Phalange": "Fuh-lanj",
    "Buffay": "Boo-fay",
    "Unagi": "Oo-nah-gee",
    "Ichiban": "Ee-chee-bahn",
    "Ursula": "Ur-suh-luh",
  },
};
