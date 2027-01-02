// /dc: a quiz for each DC film and series, behind the home page's DC ticket, and the DC daily
// they share (see components/FamilyPage.tsx).
import type { Metadata } from 'next';
import FamilyPage from '@/components/FamilyPage';
import { familyInfo } from '@/lib/families';

const info = familyInfo('dc')!;

export const metadata: Metadata = {
  title: info.seoTitle,
  description: info.seoDescription,
  alternates: { canonical: '/dc' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/dc', title: 'DC quizzes · Fan Frenzy', description: info.seoDescription },
};

export default function DcPage() {
  return <FamilyPage id="dc" />;
}
