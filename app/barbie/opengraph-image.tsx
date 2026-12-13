// The picture shown when someone shares /barbie.
import { ogImage, OG_SIZE } from '@/lib/og';

export const alt = 'Fan Frenzy Barbie movie quizzes';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return ogImage({
    theme: 'dream',
    kicker: 'Barbie movie quizzes',
    title: 'How well do you know the Barbie movies?',
    subtitle: 'The Nutcracker to Video Game Hero',
    pill: '34 films · a new daily every day',
  });
}
