import type { ShowConfig } from '../../types';
import { REMY } from './host';
import { ORIGINALS_QUESTIONS } from './questions';

export const theOriginals: ShowConfig = {
  id: 'the-originals',
  name: 'The Originals',
  kind: 'TV series',
  place: "the Mikaelsons, the French Quarter and the Hollow",
  theme: 'jazz',
  questions: ORIGINALS_QUESTIONS,
  host: REMY,
  ranks: [
    { title: "King of the Quarter", line: "Every single one! The whole city bows to you!" },
    { title: "Noble Sibling", line: "So nearly perfect. One more dance?" },
    { title: "Honoured Guest", line: "A very good evening. Supper, then again?" },
    { title: "New in Town", line: "Every legend starts somewhere. Come back soon!" },
  ],
  medals: ["crown", "moon", "mask"],
  pronounce: {
    "Mikaelson": "Michael-son",
    "Niklaus": "Nick-louse",
    "Klaus": "Klowss",
    "Elijah": "Ee-lie-juh",
    "Rebekah": "Ruh-beck-uh",
    "Kol": "Coal",
    "Freya": "Fray-uh",
    "Davina": "Duh-vee-nuh",
    "Deveraux": "Dev-er-oh",
    "Labonair": "Lab-oh-nair",
    "Genevieve": "Jen-uh-veev",
    "Celeste": "Suh-lest",
    "Aurora": "Uh-roar-uh",
    "Inadu": "In-uh-doo",
    "Keelin": "Kee-lin",
    "Antoinette": "An-twuh-net",
    "Bayou": "By-oo",
    "Strix": "Stricks",
    "Aya": "Eye-uh",
    "Storyville": "Story-vil",
    "Chambre de Chasse": "Shom-bruh duh shass",
    "Belize": "Buh-leez",
  },
};
