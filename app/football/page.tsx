// /football: the ten football quizzes behind the home page's Football ticket, and the football daily
// they share (see components/FamilyPage.tsx).
import type { Metadata } from 'next';
import FamilyPage from '@/components/FamilyPage';
import { familyInfo } from '@/lib/families';

const info = familyInfo('football')!;

export const metadata: Metadata = {
  title: info.seoTitle,
  description: info.seoDescription,
  alternates: { canonical: '/football' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/football', title: 'Football quizzes · Fan Frenzy', description: info.seoDescription },
};

export default function FootballPage() {
  return <FamilyPage id="football" />;
}
