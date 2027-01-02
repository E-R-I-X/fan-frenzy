import type { ShowConfig } from '../../types';
import { GADGET } from './host';
import { HENRY_DANGER_S1, HENRY_DANGER_S2, HENRY_DANGER_S3, HENRY_DANGER_S5 } from './episodes';
import { HENRY_DANGER_QUESTIONS } from './questions';
import { HENRYDANGER_MORE } from './more';

export const henryDanger: ShowConfig = {
  id: 'henry-danger',
  name: 'Henry Danger',
  kind: 'TV series',
  place: 'Swellview',
  theme: 'lair',
  questions: [...HENRY_DANGER_QUESTIONS, ...HENRY_DANGER_S1, ...HENRY_DANGER_S2, ...HENRY_DANGER_S3, ...HENRY_DANGER_S5, ...HENRYDANGER_MORE],
  host: GADGET,
  ranks: [
    { title: 'Captain', line: 'Indestructible knowledge. Swellview salutes you.' },
    { title: 'Kid Hero', line: 'Top sidekick. Almost a captain.' },
    { title: 'Sidekick', line: 'Good work, sidekick. Keep training.' },
    { title: 'Rookie', line: 'Up the tube and try again!' },
  ],
  medals: ['trophy', 'mask', 'bolt'],
  pronounce: {
    Swellview: 'Swell-view',
    Schwoz: 'Shwoz',
    Minyak: 'Min-yak',
    Frankini: 'Fran-kee-nee',
    Drex: 'Drecks',
    Frittleman: 'Fritt-el-man',
    Shapen: 'Shay-pen',
    Halley: 'Hal-ee',
    Astoria: 'As-tor-ee-a',
    Fibberton: 'Fib-er-ton',
    Corbit: 'Kor-bit',
    Chapa: 'Chah-pah',
    Bose: 'Bohz',
    Noelle: 'No-el',
    Veronika: 'Ver-on-ika',
    Chica: 'Chee-ka',
    Dunlop: 'Dun-lop',
  },
};
