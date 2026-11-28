import type { ShowConfig } from '../../types';
import { EMBER } from './host';
import { AVATAR_QUESTIONS } from './questions';

export const avatar: ShowConfig = {
  id: 'avatar',
  name: 'Avatar: The Last Airbender',
  kind: 'Cartoon',
  place: 'the Four Nations',
  theme: 'scroll',
  questions: AVATAR_QUESTIONS,
  host: EMBER,
  ranks: [
    { title: 'Grandmaster', line: 'All four nations bow to your knowledge.' },
    { title: 'Master', line: 'Masterful. A little more training and you are a grandmaster.' },
    { title: 'Apprentice', line: 'Solid training. Another round will sharpen your skills.' },
    { title: 'Novice', line: 'Every master starts as a novice. Go again!' },
  ],
  medals: ['trophy', 'lotus', 'teacup'],
};
