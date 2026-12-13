// A challenge link: /c/K7Q2MX. The server reads who made it, so the link's preview in WhatsApp or X
// shows their name and score, then the quiz page opens straight on the challenge.
import type { Metadata } from 'next';
import ChallengeFallback from '@/components/ChallengeFallback';
import ShowApp from '@/components/ShowApp';
import { cleanCode } from '@/lib/challenge';
import { fetchChallengeMeta } from '@/lib/challenge-server';
import { familyDailyShow } from '@/lib/family';
import { familyOf, getShow } from '@/lib/shows';

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const c = await fetchChallengeMeta(code);
  const s = c ? getShow(c.show) : undefined;
  if (!c || !s) return { title: 'A Fan Frenzy challenge', robots: { index: false, follow: false } };
  const title = `${c.name} scored ${c.correct}/${c.total} on ${s.name}. Can you beat it?`;
  const description = `Same ${c.total} questions, same order. Free fan trivia, no sign-up.`;
  return {
    title: { absolute: title },
    description,
    // challenges are for friends, not for search results
    robots: { index: false, follow: false },
    openGraph: { title, description, url: `/c/${c.code}`, type: 'website', siteName: 'Fan Frenzy' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ChallengePage({ params }: Props) {
  const { code } = await params;
  const clean = cleanCode(code);
  const c = clean ? await fetchChallengeMeta(clean) : null;
  const s = c ? getShow(c.show) : undefined;
  if (!clean || !c || !s) return <ChallengeFallback code={clean} />;
  return (
    <ShowApp
      show={s}
      daily={s.family ? familyDailyShow(s, familyOf(s.family.id)) : undefined}
      challengeCode={clean}
      preview={{ name: c.name, correct: c.correct, total: c.total }}
    />
  );
}
