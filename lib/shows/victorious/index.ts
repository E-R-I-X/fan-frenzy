import type { ShowConfig } from '../../types';
import { ENCORE } from './host';
import { VICTORIOUS_S1, VICTORIOUS_S2, VICTORIOUS_S3 } from './episodes';
import { VICTORIOUS_QUESTIONS } from './questions';
import { VICTORIOUS_MORE } from './more';

export const victorious: ShowConfig = {
  id: 'victorious',
  name: 'Victorious',
  kind: 'TV series',
  place: 'Hollywood Arts',
  theme: 'stage',
  questions: [...VICTORIOUS_QUESTIONS, ...VICTORIOUS_S1, ...VICTORIOUS_S2, ...VICTORIOUS_S3, ...VICTORIOUS_MORE],
  host: ENCORE,
  ranks: [
    { title: 'Superstar', line: 'Standing ovation. Make it shine!' },
    { title: 'Lead Role', line: 'Star quality. One more bow to the top.' },
    { title: 'Understudy', line: 'Nearly in the spotlight. Keep rehearsing.' },
    { title: 'Chorus', line: 'Every star starts in the chorus. Go again!' },
  ],
  medals: ['trophy', 'mic', 'star'],
  pronounce: {
    Sikowitz: 'Sick-oh-wits',
    Trina: 'Tree-nah',
    André: 'On-dray',
    Andre: 'On-dray',
    Sinjin: 'Sin-jin',
    Nozu: 'No-zoo',
    Dokie: 'Doh-kee',
    Thornesmith: 'Thorn-smith',
    Leibowitz: 'Lee-bo-wits',
    Divertisimo: 'Dee-ver-tee-see-mo',
    Yerba: 'Yair-ba',
    Dubois: 'Doo-bwah',
    Ponnie: 'Pon-ee',
    Wanko: 'Wank-oh',
    Jarold: 'Jair-old',
    Yotally: 'Yo-tally',
    Togurt: 'Toe-gurt',
  },
};
