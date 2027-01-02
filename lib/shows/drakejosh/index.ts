import type { ShowConfig } from '../../types';
import { RIFF } from './host';
import { DRAKEJOSH_QUESTIONS } from './questions';

export const drakeAndJosh: ShowConfig = {
  id: 'drake-and-josh',
  name: 'Drake & Josh',
  kind: 'TV series',
  place: "the boys, the Premiere and all of Megan's pranks",
  theme: 'street',
  questions: DRAKEJOSH_QUESTIONS,
  host: RIFF,
  ranks: [
    { title: "Rock Legend", line: "Every single one! Encore! Encore!" },
    { title: "Headliner", line: "So nearly perfect. One more tune!" },
    { title: "Band Member", line: "Good gig! Snack, then again!" },
    { title: "Garage Band", line: "Every band starts somewhere. Try again!" },
  ],
  medals: ["trophy", "star", "gamepad"],
  pronounce: {
    "Hayfer": "Hay-fer",
    "Dubois": "Doo-bwah",
    "Blonowitz": "Blon-oh-wits",
    "Ramirez": "Ruh-meer-ez",
    "Yooka": "Yoo-kuh",
    "Tiberius": "Ty-beer-ee-us",
    "Doheny": "Doh-hee-nee",
    "Demonator": "Dee-mun-ay-ter",
    "Belleview": "Bell-vyoo",
    "Oprah": "Oh-pruh",
    "Corey": "Kor-ee",
    "El Camino": "El Kuh-mee-no",
    "Scagliotti": "Skal-ee-oh-tee",
    "Yvette": "Ee-vet",
    "Winchill": "Wind-chill",
    "Hervey": "Her-vee",
    "Audrey": "Aw-dree",
  },
};
