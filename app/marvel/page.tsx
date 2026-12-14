// /marvel: a quiz for every Marvel movie, behind the home page's Marvel Movies ticket, and the Marvel daily
// they share (see components/FamilyPage.tsx).
import type { Metadata } from 'next';
import FamilyPage from '@/components/FamilyPage';
import { familyInfo } from '@/lib/families';

const info = familyInfo('marvel')!;

export const metadata: Metadata = {
  title: info.seoTitle,
  description: info.seoDescription,
  alternates: { canonical: '/marvel' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/marvel', title: 'Marvel movie quizzes · Fan Frenzy', description: info.seoDescription },
};

export default function MarvelPage() {
  return <FamilyPage id="marvel" />;
}
