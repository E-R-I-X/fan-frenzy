// /quizzes: every quiz, with the search and the categories. The home page only shows a few.
import type { Metadata } from 'next';
import Backdrop from '@/components/Backdrop';
import BottomNav from '@/components/BottomNav';
import HubQuizzes, { type QuizCard } from '@/components/HubQuizzes';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import { dayKey } from '@/lib/daily';
import { listData } from '@/lib/jsonld';
import { LIST_DESCRIPTION, LIST_TITLE } from '@/lib/seo';
import { GROUPS, groupOf, SEARCH_WORDS, SHOWS } from '@/lib/shows';

export const metadata: Metadata = {
  title: { absolute: LIST_TITLE },
  description: LIST_DESCRIPTION,
  alternates: { canonical: '/quizzes' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/quizzes', title: LIST_TITLE, description: LIST_DESCRIPTION },
};

export default function QuizzesPage() {
  const quizzes: QuizCard[] = SHOWS.map((s) => ({ id: s.id, name: s.name, kind: s.kind, theme: s.theme, group: groupOf(s), words: SEARCH_WORDS[s.id] ?? '', family: s.family?.id }));
  return (
    <div className="app" data-theme="hub">
      <JsonLd data={listData(SHOWS)} />
      <Backdrop theme="hub" />
      <SiteHeader />
      <main className="band hub2">
        <div className="wrap">
          <HubQuizzes quizzes={quizzes} groups={GROUPS} day={dayKey()} />
        </div>
      </main>
      <BottomNav on="quizzes" />
    </div>
  );
}
