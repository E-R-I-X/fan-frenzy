// The picture shown when someone shares /football.
import { ogImage, OG_SIZE } from '@/lib/og';

export const alt = 'Fan Frenzy football quizzes';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return ogImage({
    theme: 'floodlit',
    kicker: 'Football quizzes',
    title: 'How well do you know football?',
    subtitle: 'Premier League to the NPFL and the World Cup',
    pill: '10 competitions · a new daily every day',
  });
}
