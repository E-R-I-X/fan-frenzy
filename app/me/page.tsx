import type { Metadata } from 'next';
import ProfileApp from '@/components/ProfileApp';
import { dailyQuizzes } from '@/lib/dailylist';

export const metadata: Metadata = {
  title: 'Your profile',
  description: 'Your Fan Frenzy picture, numbers, badges and challenges.',
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  // the dailies a reminder can point to (turning reminders on from here picks one)
  return <ProfileApp dailies={dailyQuizzes().map(({ home, id, name }) => ({ home, id, name }))} />;
}
