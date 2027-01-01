import type { ShowConfig } from '../../types';
import { AYO } from './host';
import { COBAB_QUESTIONS } from './questions';

export const childrenOfBloodAndBone: ShowConfig = {
  id: 'children-of-blood-and-bone',
  name: 'Children of Blood and Bone',
  kind: 'Book',
  place: 'Orïsha',
  theme: 'lagoon',
  questions: COBAB_QUESTIONS,
  host: AYO,
  ranks: [
    { title: 'Chosen One', line: 'Magic remembers you. So will Orïsha.' },
    { title: 'Maji', line: 'Your power is awake. One more push for the top.' },
    { title: 'Divîner', line: 'The magic is in there somewhere. Play again to wake it.' },
    { title: 'New Arrival', line: 'You only just walked through the gates. Go again!' },
  ],
  medals: ['lantern', 'gem', 'scroll'],
  // the quiz follows the book to its end, and the film arrives on 15 January 2027
  spoilers: true,
  pronounce: {
    Zélie: 'Zay-lee',
    Tzain: 'Zane',
    Amari: 'A-mar-ee',
    Inan: 'Ee-nahn',
    Saran: 'Sa-rahn',
    Orïsha: 'Oh-ree-sha',
    divîner: 'div-ee-ner',
    maji: 'mah-jee',
    kosidán: 'koh-see-dahn',
    Ibeji: 'Ee-beh-jee',
    Oya: 'Aw-yah',
    Yemọja: 'Yeh-maw-jah',
    Sàngó: 'Shahn-go',
    Chândomblé: 'Shahn-dom-blay',
    lionaire: 'lion-air',
    Nailah: 'Nah-ee-lah',
    Agba: 'Ahg-bah',
  },
};
