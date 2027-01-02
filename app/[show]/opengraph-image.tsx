// The picture shown when someone shares a quiz page: the quiz's name in its own colours.
import { hasDaily } from '@/lib/family';
import { ogImage, OG_SIZE } from '@/lib/og';
import { getShow, SHOWS } from '@/lib/shows';

export const alt = 'A Fan Frenzy quiz';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return SHOWS.map((s) => ({ show: s.id }));
}

export default async function Image({ params }: { params: Promise<{ show: string }> }) {
  const { show } = await params;
  const s = getShow(show);
  return ogImage({
    theme: s?.theme ?? 'hub',
    kicker: s?.kind.startsWith('Football') ? 'Football quiz' : s?.kind.startsWith('Basketball') ? 'Basketball quiz' : s?.family?.id === 'barbie' ? 'Barbie movie quiz' : s?.family?.id === 'marvel' ? 'Marvel movie quiz' : s?.family?.id === 'dc' ? 'DC quiz' : s?.family?.id === 'harry-potter' ? 'Harry Potter film quiz' : 'Fan quiz',
    title: s ? `${s.name} quiz` : 'Fan Frenzy quiz',
    subtitle: s && !hasDaily(s) ? 'Easy to expert · solo or live battles' : 'Easy to expert · a new daily every day',
    pill: 'How well do you know it? Play free',
  });
}
