import type { Metadata } from 'next';
import MixApp from '@/components/MixApp';
import type { MixQuiz } from '@/lib/mixload';
import { SHOWS } from '@/lib/shows';

export const metadata: Metadata = {
  title: 'Mixed round',
  description: 'Pick your favourite quizzes and play them all in one round, each question asked by its own host.',
  alternates: { canonical: '/mix' },
};

export default function MixPage() {
  // names only: each quiz's questions are fetched when they're needed
  const quizzes: MixQuiz[] = SHOWS.map((s) => ({ id: s.id, name: s.name, theme: s.theme, family: s.family?.id, voice: s.host.voice, spoilers: s.spoilers }));
  return <MixApp quizzes={quizzes} />;
}
