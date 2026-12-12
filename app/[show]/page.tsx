import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ShowApp from '@/components/ShowApp';
import { quizDescription, quizTitle } from '@/lib/seo';
import { getShow, SHOWS } from '@/lib/shows';

export const dynamicParams = false;

export function generateStaticParams() {
  return SHOWS.map((s) => ({ show: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ show: string }> }): Promise<Metadata> {
  const { show } = await params;
  const s = getShow(show);
  if (!s) return {};
  const description = quizDescription(s);
  return {
    title: quizTitle(s),
    description,
    alternates: { canonical: `/${s.id}` },
    openGraph: { type: 'website', siteName: 'Fan Frenzy', url: `/${s.id}`, title: `${s.name} quiz · Fan Frenzy`, description },
  };
}

export default async function ShowPage({ params }: { params: Promise<{ show: string }> }) {
  const { show } = await params;
  if (!getShow(show)) notFound();
  return <ShowApp showId={show} />;
}
