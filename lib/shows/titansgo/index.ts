import type { ShowConfig } from '../../types';
import { PEP } from './host';
import { TITANS_GO_QUESTIONS } from './questions';
import { TITANSGO_MORE } from './more';

export const teenTitansGo: ShowConfig = {
  id: 'teen-titans-go',
  name: 'Teen Titans Go!',
  kind: 'Cartoon',
  place: 'Titans Tower',
  theme: 'pizza',
  questions: [...TITANS_GO_QUESTIONS, ...TITANSGO_MORE],
  host: PEP,
  ranks: [
    { title: 'Team Leader', line: 'The tower is yours. Boss the others around.' },
    { title: 'Full Titan', line: 'You have the cape. One more push for the top spot.' },
    { title: 'Sidekick', line: 'Good hero work. Another round and you get your own cape.' },
    { title: 'New Recruit', line: 'Every hero starts with sweeping the tower. Go again!' },
  ],
  medals: ['trophy', 'pizza', 'cape'],
  pronounce: {
    Azarath: 'Az-uh-rath',
    Metrion: 'Met-ree-on',
    Zinthos: 'Zin-thohs',
    Tamaran: 'Tam-uh-ran',
    Trigon: 'Try-gon',
    Silkie: 'Silky',
    Nibor: 'Nigh-bor',
    Darkseid: 'Dark-side',
    Obinray: 'Oh-bin-ray',
  },
};
