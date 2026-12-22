// The picture shown when someone shares /harry-potter.
import { ogImage, OG_SIZE } from '@/lib/og';

export const alt = 'Fan Frenzy Harry Potter film quizzes';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return ogImage({
    theme: 'castle',
    kicker: 'Harry Potter quizzes',
    title: 'How well do you know the Harry Potter films?',
    subtitle: 'A quiz for all eight films',
    pill: 'A new Harry Potter daily every day',
  });
}
