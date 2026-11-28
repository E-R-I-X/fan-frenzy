import type { ShowConfig } from '../../types';
import { LUMI } from './host';
import { SPONGEBOB_QUESTIONS } from './questions';

export const spongebob: ShowConfig = {
  id: 'spongebob',
  name: 'SpongeBob SquarePants',
  kind: 'Cartoon',
  place: 'Bikini Bottom',
  theme: 'sea',
  questions: SPONGEBOB_QUESTIONS,
  host: LUMI,
  ranks: [
    { title: 'Ocean legend', line: 'Bikini Bottom should name a street after you.' },
    { title: 'Deep-sea detective', line: 'Sharp. A couple more and you are a legend.' },
    { title: 'Reef rookie', line: 'Solid start. Another round will sharpen you up.' },
    { title: 'Barnacle beginner', line: 'Every legend starts on the seabed. Go again!' },
  ],
  medals: ['trophy', 'crown', 'shell'],
};
