// The picture shown when someone shares /dc.
import { ogImage, OG_SIZE } from '@/lib/og';

export const alt = 'Fan Frenzy DC quizzes';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return ogImage({
    theme: 'metro',
    kicker: 'DC quizzes',
    title: 'How well do you know the DC heroes?',
    subtitle: 'Batman, Superman, The Flash and more',
    pill: 'A new DC daily every day',
  });
}
