import type { ShowConfig } from '../../types';
import { PULSE } from './host';
import { GREYS_QUESTIONS } from './questions';

export const greysAnatomy: ShowConfig = {
  id: 'greys-anatomy',
  name: "Grey's Anatomy",
  kind: 'TV series',
  place: "the doctors, the patients and the hospital in Seattle",
  theme: 'ward',
  questions: GREYS_QUESTIONS,
  host: PULSE,
  ranks: [
    { title: "Chief of Surgery", line: "Every answer spot on. The whole hospital is clapping!" },
    { title: "Star Surgeon", line: "So steady. One more round and you run the place!" },
    { title: "Resident", line: "A good shift. Grab a coffee and go again." },
    { title: "New Intern", line: "Everyone has a first day. Scrub in again!" },
  ],
  medals: ["heart", "trophy", "star"],
  pronounce: {
    "Yang": "Yahng",
    "Karev": "Kuh-rev",
    "Izzie": "Izzy",
    "Zola": "Zoh-luh",
    "Ndugu": "En-doo-goo",
    "Duquette": "Doo-ket",
    "Callie": "Cally",
    "Calliope": "Kuh-lie-oh-pee",
    "Kepner": "Kep-ner",
    "DeLuca": "Deh-loo-kuh",
    "Koracick": "Kor-uh-sick",
    "Yasuda": "Yah-soo-duh",
    "Cerone": "Seh-roh-nee",
    "Psapp": "Sap",
    "Heigl": "High-gul",
  },
};
