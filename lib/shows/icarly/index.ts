import type { ShowConfig } from '../../types';
import { BLIP } from './host';
import { ICARLY_QUESTIONS } from './questions';

export const iCarly: ShowConfig = {
  id: 'icarly',
  name: 'iCarly',
  kind: 'TV series',
  place: 'the iCarly studio',
  theme: 'webcam',
  questions: ICARLY_QUESTIONS,
  host: BLIP,
  ranks: [
    { title: "Star of the Show", line: "Everybody is watching, and you were brilliant." },
    { title: "Co-host", line: "The show would not be the same without you. Nearly top billing." },
    { title: "Camera Crew", line: "You catch nearly everything. Play again to move up." },
    { title: "New Viewer", line: "Welcome to the show. Subscribe and go again!" },
  ],
  medals: ["star", "mic", "clapper"],
  pronounce: {
    "iCarly": "eye Carly",
    "Gibby": "Gih-bee",
    "Nevel": "Neh-vul",
    "Lewbert": "Loo-bert",
    "iGoodbye": "eye goodbye",
    "T-Bo": "Tee Bo",
    "Halfoween": "Haff-oh-ween",
  },
};
