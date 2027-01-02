import type { ShowConfig } from '../../types';
import { COLETTE } from './host';
import { EMILY_QUESTIONS } from './questions';
import { EMILY_MORE } from './more';

export const emilyInParis: ShowConfig = {
  id: 'emily-in-paris',
  name: 'Emily in Paris',
  kind: 'TV series',
  place: 'Agence Grateau',
  theme: 'bistro',
  questions: [...EMILY_QUESTIONS, ...EMILY_MORE],
  host: COLETTE,
  ranks: [
    { title: 'Toast of Paris', line: 'The whole city knows your name. Magnifique!' },
    { title: 'Front Row Guest', line: 'The best seat at the show. One more push for the top.' },
    { title: 'Café Regular', line: 'The waiter knows your order. Play again to move up.' },
    { title: 'Lost Tourist', line: 'Everyone takes a wrong turn on day one. Go again!' },
  ],
  medals: ['tower', 'macaron', 'rose'],
  pronounce: {
    Savoir: 'Sav-wahr',
    Sylvie: 'Sill-vee',
    Grateau: 'Gra-toh',
    Cadault: 'Ca-doh',
    Champère: 'Shom-pair',
    Lavaux: 'La-voh',
    Benoît: 'Ben-wah',
    Geneviève: 'Zhon-vee-ev',
    Solitano: 'Sol-ee-tah-no',
    Muratori: 'Moor-a-tor-ee',
  },
};
