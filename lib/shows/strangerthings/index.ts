import type { ShowConfig } from '../../types';
import { STATIC } from './host';
import { ST_S1, ST_S2, ST_S3, ST_S4, ST_S5 } from './seasons';
import { STRANGER_THINGS_QUESTIONS } from './questions';
import { STRANGERTHINGS_MORE } from './more';

export const strangerThings: ShowConfig = {
  id: 'stranger-things',
  name: 'Stranger Things',
  kind: 'TV series',
  place: 'Hawkins',
  theme: 'upside',
  questions: [...STRANGER_THINGS_QUESTIONS, ...ST_S1, ...ST_S2, ...ST_S3, ...ST_S4, ...ST_S5, ...STRANGERTHINGS_MORE],
  host: STATIC,
  ranks: [
    { title: 'Hero of Hawkins', line: 'You saved the town. The whole party salutes you.' },
    { title: 'Party Leader', line: 'You know Hawkins inside out. One step from hero.' },
    { title: 'Party Member', line: 'A solid member of the party. Rewatch a season and come back.' },
    { title: 'New Kid', line: 'Every hero was the new kid once. Go again!' },
  ],
  medals: ['trophy', 'bolt', 'star'],
  pronounce: {
    Demogorgon: 'Dee-mo-gor-gon',
    Demogorgons: 'Dee-mo-gor-gons',
    Demodogs: 'Dee-mo-dogs',
    Demobats: 'Dee-mo-bats',
    Vecna: 'Vek-na',
    Hargrove: 'Har-grove',
    Munson: 'Mun-son',
    Kali: 'Kah-lee',
    Camazotz: 'Kam-a-zots',
    Turnbow: 'Turn-bow',
    Mirkwood: 'Murk-wood',
    Brimborn: 'Brim-born',
    Pennhurst: 'Pen-hurst',
    Lenora: 'Leh-nor-a',
    Grigori: 'Grih-gor-ee',
    Alexei: 'A-lex-ay',
    Dmitri: 'Dih-mee-tree',
    Melvald: 'Mel-vald',
    WSQK: 'W S Q K',
    Faberge: 'Fab-er-zhay',
    Scoops: 'Scoops',
  },
};
