import type { ShowConfig } from '../../types';
import { BITSY } from './host';
import { GAME_SHAKERS_S1, GAME_SHAKERS_S2, GAME_SHAKERS_S3 } from './episodes';
import { GAME_SHAKERS_QUESTIONS } from './questions';
import { GAMESHAKERS_MORE } from './more';

export const gameShakers: ShowConfig = {
  id: 'game-shakers',
  name: 'Game Shakers',
  kind: 'TV series',
  place: 'the Game Shakers office',
  theme: 'arcade',
  questions: [...GAME_SHAKERS_QUESTIONS, ...GAME_SHAKERS_S1, ...GAME_SHAKERS_S2, ...GAME_SHAKERS_S3, ...GAMESHAKERS_MORE],
  host: BITSY,
  ranks: [
    { title: 'Legend', line: 'Top of the leaderboard. Sky Whale level.' },
    { title: 'Pro Gamer', line: 'So close to the high score. Run it back!' },
    { title: 'Player', line: 'Solid run. Keep leveling up.' },
    { title: 'Newbie', line: 'Every gamer starts at level one. Press start again!' },
  ],
  medals: ['trophy', 'gamepad', 'coins'],
  pronounce: {
    Tekmoto: 'Tek-mo-toe',
    Carano: 'Kah-rah-no',
    Gimble: 'Gim-bul',
  },
};
