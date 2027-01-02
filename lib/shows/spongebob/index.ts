import type { ShowConfig } from '../../types';
import { LUMI } from './host';
import { SPONGEBOB_QUESTIONS } from './questions';
import { SPONGEBOB_S1, SPONGEBOB_S2, SPONGEBOB_S3, SPONGEBOB_S4, SPONGEBOB_S5, SPONGEBOB_S6 } from './episodes';
import { SPONGEBOB_MORE } from './more';

export const spongebob: ShowConfig = {
  id: 'spongebob',
  name: 'SpongeBob SquarePants',
  kind: 'Cartoon',
  place: 'Bikini Bottom',
  theme: 'sea',
  questions: [...SPONGEBOB_QUESTIONS, ...SPONGEBOB_S1, ...SPONGEBOB_S2, ...SPONGEBOB_S3, ...SPONGEBOB_S4, ...SPONGEBOB_S5, ...SPONGEBOB_S6, ...SPONGEBOB_MORE],
  host: LUMI,
  ranks: [
    { title: 'Ocean legend', line: 'Bikini Bottom should name a street after you.' },
    { title: 'Deep-sea detective', line: 'Sharp. A couple more and you are a legend.' },
    { title: 'Reef rookie', line: 'Solid start. Another round will sharpen you up.' },
    { title: 'Barnacle beginner', line: 'Every legend starts on the seabed. Go again!' },
  ],
  medals: ['trophy', 'crown', 'shell'],
};
