import type { ShowConfig } from '../../types';
import { ZAP } from './host';
import { THUNDERMANS_S1, THUNDERMANS_S2, THUNDERMANS_S3, THUNDERMANS_S4 } from './episodes';
import { THUNDERMANS_QUESTIONS } from './questions';
import { THUNDERMANS_MORE } from './more';

export const thundermans: ShowConfig = {
  id: 'the-thundermans',
  name: 'The Thundermans',
  kind: 'TV series',
  place: 'Hiddenville',
  theme: 'hero',
  questions: [...THUNDERMANS_QUESTIONS, ...THUNDERMANS_S1, ...THUNDERMANS_S2, ...THUNDERMANS_S3, ...THUNDERMANS_S4, ...THUNDERMANS_MORE],
  host: ZAP,
  ranks: [
    { title: 'Superhero', line: 'Hero League material. The city is safe.' },
    { title: 'Hero', line: 'Powerful stuff. One step from super.' },
    { title: 'Sidekick', line: 'A trusty sidekick. Keep training.' },
    { title: 'Civilian', line: 'Powers still loading. Go again!' },
  ],
  medals: ['trophy', 'bolt', 'cape'],
  pronounce: {
    Colosso: 'Koh-loss-oh',
    Kickbutt: 'Kick-butt',
    Hiddenville: 'Hidden-vill',
    Metroburg: 'Metro-burg',
    Evilman: 'Eevil-man',
    Blobbin: 'Blob-in',
    Electress: 'Ee-lek-tress',
    Malvezium: 'Mal-vee-zee-um',
    Balfour: 'Bal-for',
    Phoebe: 'Fee-bee',
    Lucius: 'Loo-shus',
    Trumbo: 'Trum-bo',
  },
};
