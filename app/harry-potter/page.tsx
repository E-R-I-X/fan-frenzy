// /harry-potter: a quiz for every Harry Potter film, behind the home page's Harry Potter ticket, and the Harry Potter daily
// they share (see components/FamilyPage.tsx).
import type { Metadata } from 'next';
import FamilyPage from '@/components/FamilyPage';
import { familyInfo } from '@/lib/families';

const info = familyInfo('harry-potter')!;

export const metadata: Metadata = {
  title: info.seoTitle,
  description: info.seoDescription,
  alternates: { canonical: '/harry-potter' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/harry-potter', title: 'Harry Potter quizzes · Fan Frenzy', description: info.seoDescription },
};

export default function HarryPotterPage() {
  return <FamilyPage id="harry-potter" />;
}
