import type { ShowConfig } from '../../types';
import { PINCH } from './host';
import { ONE_PIECE_QUESTIONS } from './questions';
import { ONEPIECE_MORE } from './more';

export const onePiece: ShowConfig = {
  id: 'one-piece',
  name: 'One Piece',
  kind: 'Anime',
  place: 'the Grand Line',
  theme: 'voyage',
  questions: [...ONE_PIECE_QUESTIONS, ...ONEPIECE_MORE],
  host: PINCH,
  ranks: [
    { title: 'Captain', line: 'The whole sea knows your name.' },
    { title: 'First Mate', line: 'The crew would follow you anywhere. One more push for the top.' },
    { title: 'Deckhand', line: 'You know your ropes. Play again to move up.' },
    { title: 'Castaway', line: 'Every great sailor starts on a small raft. Go again!' },
  ],
  medals: ['crown', 'ship', 'map'],
  pronounce: {
    Nami: 'Nah-mee',
    Usopp: 'Oo-sop',
    Zoro: 'Zoh-roh',
    Sanji: 'Sahn-jee',
    Jinbe: 'Jin-bay',
    Alabasta: 'Al-a-bas-ta',
    Wano: 'Wah-no',
    Skypiea: 'Sky-pee-a',
    Poneglyphs: 'Pon-eh-gliffs',
    Haki: 'Hah-kee',
    Dressrosa: 'Dress-roh-za',
    Katakuri: 'Kah-tah-koo-ree',
    Doflamingo: 'Doh-fla-min-go',
  },
};
