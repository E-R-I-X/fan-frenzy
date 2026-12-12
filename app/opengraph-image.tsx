// The picture shown when someone shares the home page in WhatsApp, X, Telegram or Facebook.
import { ogImage, OG_SIZE } from '@/lib/og';

export const alt = 'Fan Frenzy: daily trivia for real fans';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return ogImage({
    theme: 'hub',
    title: 'Daily trivia for real fans',
    subtitle: 'Cartoons · Anime · TV · Movies · Football',
    pill: '10 questions · Free · No sign-up',
  });
}
