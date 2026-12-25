import type { ShowConfig } from '../../types';
import { BEA } from './host';
import { THE_BODY_QUESTIONS } from './questions';

export const theBody: ShowConfig = {
  id: 'the-body',
  name: 'The Body',
  kind: 'TV series',
  place: 'the dance team, the secrets and one Halloween night',
  theme: 'candle',
  questions: THE_BODY_QUESTIONS,
  host: BEA,
  ranks: [
    { title: 'Captain', line: 'You could lead this team. Not a step out of place.' },
    { title: 'Front Row', line: 'So close to captain. One more run-through.' },
    { title: 'Understudy', line: 'You know the moves. Rewatch an episode and come back.' },
    { title: 'New Girl', line: 'Everyone auditions once. Go again!' },
  ],
  medals: ['trophy', 'star', 'moon'],
  pronounce: {
    Anya: 'On-ya',
    Elise: 'Eh-leese',
    Lisbeth: 'Liz-beth',
    Zakaria: 'Zack-a-ree-a',
    Bogic: 'Bo-gitch',
    Boustany: 'Boo-sta-nee',
    Meszaros: 'Meh-zar-os',
    Wylie: 'Why-lee',
    Nnamdi: 'Nam-dee',
    Asomugha: 'Ah-so-mwah',
    Shauna: 'Shaw-na',
    Theresa: 'Teh-ree-sa',
  },
};
