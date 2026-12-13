// /barbie: a quiz for every classic Barbie movie, behind the home page's Barbie Movies ticket, and the
// Barbie daily they share (see components/FamilyPage.tsx).
import type { Metadata } from 'next';
import FamilyPage from '@/components/FamilyPage';
import { familyInfo } from '@/lib/families';

const info = familyInfo('barbie')!;

export const metadata: Metadata = {
  title: info.seoTitle,
  description: info.seoDescription,
  alternates: { canonical: '/barbie' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/barbie', title: 'Barbie movie quizzes · Fan Frenzy', description: info.seoDescription },
};

export default function BarbiePage() {
  return <FamilyPage id="barbie" />;
}
