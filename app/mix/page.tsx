import type { Metadata } from 'next';
import MixApp from '@/components/MixApp';

export const metadata: Metadata = {
  title: 'Mixed round',
  description: 'Pick your favourite quizzes and play them all in one round, each question asked by its own host.',
  alternates: { canonical: '/mix' },
};

export default function MixPage() {
  return <MixApp />;
}
