// The picture shown for a challenge link: who challenged you, their score, and the quiz.
import { ogImage, OG_SIZE } from '@/lib/og';
import { fetchChallengeMeta } from '@/lib/challenge-server';
import { getShow } from '@/lib/shows';

export const alt = 'A Fan Frenzy challenge';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const c = await fetchChallengeMeta(code);
  const s = c ? getShow(c.show) : undefined;
  if (!c || !s) {
    return ogImage({ theme: 'hub', kicker: 'Challenge', title: 'A friend challenged you', subtitle: 'Same questions, can you beat them?', pill: 'Play free · No sign-up' });
  }
  return ogImage({
    theme: s.theme,
    kicker: 'Challenge',
    title: `${c.name} scored ${c.correct}/${c.total}`,
    subtitle: `on ${s.name}`,
    pill: 'Can you beat it?',
  });
}
