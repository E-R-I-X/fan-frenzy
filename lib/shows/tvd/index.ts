import type { ShowConfig } from '../../types';
import { CORVIN } from './host';
import { TVD_S1, TVD_S2, TVD_S3, TVD_S4, TVD_S5, TVD_S6, TVD_S7, TVD_S8 } from './episodes';
import { TVD_QUESTIONS } from './questions';
import { TVD_MORE } from './more';

export const tvd: ShowConfig = {
  id: 'the-vampire-diaries',
  name: 'The Vampire Diaries',
  kind: 'TV series',
  place: 'Mystic Falls',
  theme: 'night',
  questions: [...TVD_QUESTIONS, ...TVD_S1, ...TVD_S2, ...TVD_S3, ...TVD_S4, ...TVD_S5, ...TVD_S6, ...TVD_S7, ...TVD_S8, ...TVD_MORE],
  host: CORVIN,
  ranks: [
    { title: 'Original', line: 'Ancient, powerful and unforgettable.' },
    { title: 'Founding Family', line: 'Mystic Falls royalty. Nearly Original.' },
    { title: 'Local', line: 'You know the town. Keep digging into its secrets.' },
    { title: 'Newcomer', line: 'Just arrived in Mystic Falls. Go again!' },
  ],
  medals: ['trophy', 'ring', 'candle'],
  pronounce: {
    Salvatore: 'Sal-vah-tor-ay',
    Mikaelson: 'Mih-kale-son',
    Mikael: 'Mih-kale',
    Qetsiyah: 'Ket-see-ah',
    Katerina: 'Kat-er-ee-nah',
    Petrova: 'Peh-tro-vah',
    Giuseppe: 'Joo-zep-ee',
    Esther: 'Ester',
    Seline: 'Seh-leen',
    Isobel: 'Izz-oh-bel',
    Alaric: 'Al-uh-rick',
  },
};
