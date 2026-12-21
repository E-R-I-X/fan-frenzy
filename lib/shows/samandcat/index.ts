import type { ShowConfig } from '../../types';
import { SPRINKLES } from './host';
import { SAM_AND_CAT_EPISODES } from './episodes';
import { SAM_AND_CAT_QUESTIONS } from './questions';

export const samAndCat: ShowConfig = {
  id: 'sam-and-cat',
  name: 'Sam & Cat',
  kind: 'TV series',
  place: "Nona's apartment",
  theme: 'sitter',
  questions: [...SAM_AND_CAT_QUESTIONS, ...SAM_AND_CAT_EPISODES],
  host: SPRINKLES,
  ranks: [
    { title: 'Super Sitter', line: 'The best babysitter in town. Cherry on top!' },
    { title: 'Head Sitter', line: 'Seriously sweet. One step from the top.' },
    { title: 'Sitter', line: 'A solid sitter. Watch an episode and come back.' },
    { title: 'New Sitter', line: 'Every sitter starts somewhere. Go again!' },
  ],
  medals: ['trophy', 'cupcake', 'star'],
  pronounce: {
    Nona: 'Noh-na',
    Goomer: 'Goo-mer',
    Corleone: 'Cor-lee-oh-nee',
    Puckett: 'Puck-it',
    Zakappa: 'Za-kap-a',
    Dilben: 'Dil-ben',
    Opee: 'Oh-pee',
    Poober: 'Poo-ber',
    Bibble: 'Bib-ul',
    Sikowitz: 'Sick-oh-wits',
    Dershlit: 'Dersh-lit',
    Papperman: 'Pap-er-man',
    Lumpatious: 'Lum-pay-shus',
    Oxnard: 'Ox-nard',
    Baberaham: 'Babe-ra-ham',
    DeVille: 'Deh-vil',
    Dillsen: 'Dill-sen',
  },
};
