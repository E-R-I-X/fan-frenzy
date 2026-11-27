import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ShowApp from '@/components/ShowApp';
import { getShow, SHOWS } from '@/lib/shows';

export const dynamicParams = false;

export function generateStaticParams() {
  return SHOWS.map((s) => ({ show: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ show: string }> }): Promise<Metadata> {
  const { show } = await params;
  const s = getShow(show);
  return s ? { title: `${s.name} trivia`, description: `${s.questions.length} ${s.name} trivia questions. Solo, daily challenge and live battles.` } : {};
}

export default async function ShowPage({ params }: { params: Promise<{ show: string }> }) {
  const { show } = await params;
  if (!getShow(show)) notFound();
  return <ShowApp showId={show} />;
}
