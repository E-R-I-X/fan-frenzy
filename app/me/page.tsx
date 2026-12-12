import type { Metadata } from 'next';
import ProfileApp from '@/components/ProfileApp';

export const metadata: Metadata = {
  title: 'Your profile',
  description: 'Your Fan Frenzy picture, numbers, badges and challenges.',
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return <ProfileApp />;
}
