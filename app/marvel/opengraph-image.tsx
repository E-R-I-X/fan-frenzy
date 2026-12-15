// The picture shown when someone shares /marvel.
import { ogImage, OG_SIZE } from '@/lib/og';

export const alt = 'Fan Frenzy Marvel movie quizzes';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return ogImage({
    theme: 'cosmic',
    kicker: 'Marvel movie quizzes',
    title: 'How well do you know the Marvel movies?',
    subtitle: 'A quiz for every film, more on the way',
    pill: 'A new Marvel daily every day',
  });
}
