import type { ShowConfig } from '../../types';
import { KESTREL } from './host';
import { AOT_QUESTIONS } from './questions';
import { AOT_S1, AOT_S2, AOT_S3, AOT_FINAL } from './episodes';
import { AOT_MORE } from './more';

export const aot: ShowConfig = {
  id: 'attack-on-titan',
  name: 'Attack on Titan',
  kind: 'Anime',
  place: 'inside the Walls and beyond',
  theme: 'wall',
  questions: [...AOT_QUESTIONS, ...AOT_S1, ...AOT_S2, ...AOT_S3, ...AOT_FINAL, ...AOT_MORE],
  host: KESTREL,
  ranks: [
    { title: 'Commander', line: 'You could lead the Survey Corps.' },
    { title: 'Captain', line: 'Elite squad material. One more push to command.' },
    { title: 'Scout', line: 'A solid scout. Keep training beyond the Walls.' },
    { title: 'Cadet', line: 'Every soldier starts in training camp. Go again!' },
  ],
  medals: ['trophy', 'shield', 'key'],
  // How the recorded voice should say names it might trip over.
  pronounce: {
    Eren: 'Ehren',
    Mikasa: 'Mee-kah-sah',
    Levi: 'Lee-vye',
    Hange: 'Hahn-jee',
    Zoë: 'Zoe',
    Shiganshina: 'Shee-gahn-shee-nah',
    Paradis: 'Pah-rah-dee',
    Eldians: 'El-dee-ans',
    Eldian: 'El-dee-an',
    Eldia: 'El-dee-ah',
    Bertholdt: 'Bert-holt',
    Tatakae: 'Tah-tah-kah-eh',
    Ymir: 'Yeemeer',
    Zeke: 'Zeek',
    Grisha: 'Gree-sha',
    Pieck: 'Peek',
    Onyankopon: 'Oh-nyahn-ko-pon',
    Hizuru: 'Hee-zoo-roo',
    Kiyomi: 'Kee-yo-mee',
    Azumabito: 'Ah-zoo-mah-bee-to',
    Liberio: 'Lee-beh-ree-oh',
    Odiha: 'Oh-dee-hah',
    Utgard: 'Oot-gard',
    Stohess: 'Sto-hess',
    Ragako: 'Rah-gah-ko',
    Orvud: 'Or-vood',
    Floch: 'Flock',
    Porco: 'Por-ko',
    Galliard: 'Gal-yard',
    Oluo: 'Oh-loo-oh',
    Xaver: 'Zah-ver',
  },
};
