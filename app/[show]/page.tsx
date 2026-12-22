import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import ShowApp from '@/components/ShowApp';
import { quizData } from '@/lib/jsonld';
import { quizDescription, quizTitle } from '@/lib/seo';
import { familyDailyShow } from '@/lib/family';
import { familyOf, getShow, SHOWS } from '@/lib/shows';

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
  const s = getShow(show);
  if (!s) notFound();
  // only this quiz's questions (and, for football, the shared daily's) go to the browser
  return (
    <>
      <JsonLd data={quizData(s)} />
      <ShowApp show={s} daily={s.family ? familyDailyShow(s, familyOf(s.family.id)) : undefined} />
    </>
  );
}
