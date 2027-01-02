import type { ShowConfig } from '../../types';
import { WICK } from './host';
import { FROM_QUESTIONS } from './questions';
import { FROM_MORE } from './more';

export const fromShow: ShowConfig = {
  id: 'from',
  name: 'From',
  kind: 'TV series',
  place: 'Colony House',
  theme: 'lantern',
  questions: [...FROM_QUESTIONS, ...FROM_MORE],
  host: WICK,
  ranks: [
    { title: 'Sheriff', line: 'The town trusts you. Keep the lights on.' },
    { title: 'Talisman Keeper', line: 'You kept everyone safe. One more push for the top.' },
    { title: 'Colony House Regular', line: 'You know where the blankets are. Play again to move up.' },
    { title: 'New Arrival', line: 'You only just drove in. Go again before dark!' },
  ],
  medals: ['lantern', 'shield', 'tree'],
  pronounce: {
    Anghkooey: 'Ang-koo-ee',
    Khatri: 'Kah-tree',
    Tabitha: 'Tab-ith-a',
    Cromenockle: 'Crom-en-ock-ul',
    Kavanaugh: 'Kav-an-aw',
    Marielle: 'Mar-ee-ell',
  },
};
