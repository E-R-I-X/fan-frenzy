import type { ShowConfig } from '../../types';
import { EMBER } from './host';
import { AVATAR_QUESTIONS } from './questions';
import { AVATAR_BOOK1, AVATAR_BOOK2, AVATAR_BOOK3 } from './episodes';
import { AVATAR_MORE } from './more';

export const avatar: ShowConfig = {
  id: 'avatar',
  name: 'Avatar: The Last Airbender',
  kind: 'Cartoon',
  place: 'the Four Nations',
  theme: 'scroll',
  questions: [...AVATAR_QUESTIONS, ...AVATAR_BOOK1, ...AVATAR_BOOK2, ...AVATAR_BOOK3, ...AVATAR_MORE],
  host: EMBER,
  ranks: [
    { title: 'Grandmaster', line: 'All four nations bow to your knowledge.' },
    { title: 'Master', line: 'Masterful. A little more training and you are a grandmaster.' },
    { title: 'Apprentice', line: 'Solid training. Another round will sharpen your skills.' },
    { title: 'Novice', line: 'Every master starts as a novice. Go again!' },
  ],
  medals: ['trophy', 'lotus', 'teacup'],
  // How the recorded voice should say names it might trip over.
  pronounce: {
    Aang: 'Ahng',
    Iroh: 'Eye-roh',
    Toph: 'Toff',
    Ozai: 'Oh-zye',
    'Agni Kai': 'Ahg-nee Kye',
    Kyoshi: 'Kee-oh-shee',
    Yue: 'Yway',
    'Pai Sho': 'Pie Show',
    'Ba Sing Se': 'Bah Sing Say',
    'Dai Li': 'Dye Lee',
    Gyatso: 'Gee-yaht-so',
    Sozin: 'Soh-zin',
    Kuei: 'Kway',
    Zhao: 'Jow',
    'Xin Fu': 'Shin Foo',
    Huu: 'Hoo',
    'Wan Shi Tong': 'Wahn Shee Tong',
    'Hei Bai': 'Hay Bye',
    Tui: 'Too-ee',
    'Jeong Jeong': 'Jung Jung',
    Mai: 'My',
    Laogai: 'Lao-guy',
    Gaoling: 'Gow-ling',
    'Yon Rha': 'Yon Rah',
    Yangchen: 'Yahng-chen',
    Kuruk: 'Koo-rook',
    Kya: 'Kee-ah',
    Zei: 'Zay',
    Omashu: 'Oh-mah-shoo',
    Azulon: 'Ah-zoo-lon',
  },
};
