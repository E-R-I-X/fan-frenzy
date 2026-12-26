import type { Metadata } from 'next';
import Link from 'next/link';
import Backdrop from '@/components/Backdrop';
import EmailLink from '@/components/EmailLink';
import { BackIcon } from '@/components/Icons';
import SiteHeader from '@/components/SiteHeader';
import { CONTACT_EMAIL } from '@/lib/homefaq';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What Fan Frenzy keeps when you play, why, and how to have it deleted.',
  alternates: { canonical: '/privacy' },
};

const Email = () => <EmailLink user={CONTACT_EMAIL.split('@')[0]} host={CONTACT_EMAIL.split('@')[1]} />;

export default function Privacy() {
  return (
    <div className="app" data-theme="hub">
      <Backdrop theme="hub" />
      <SiteHeader />
      <main className="band">
        <div className="wrap">
          <Link className="pill back" href="/">
            <BackIcon /> All quizzes
          </Link>
          <article className="card panel privacy">
            <h1 className="title">Privacy</h1>
            <p className="lead">
              You can play without an account. We don&apos;t ask for your email, phone number or real name, we don&apos;t show ads, and we don&apos;t sell anything about you.
            </p>

            <h2>Other players can see</h2>
            <ul>
              <li>The name and picture you choose, on leaderboards, challenges and battles</li>
              <li>Your scores, streaks and badges</li>
            </ul>
            <p className="nickname-tip">
              <b>Don&apos;t use your full name.</b> A nickname is best.
            </p>

            <h2>Only we can see</h2>
            <ul>
              <li>
                <b>How the site is used:</b> which quizzes are played, scores, and which link brought you here. It&apos;s tied to a random number on your phone, not to your name.
              </li>
              <li>
                <b>Reports and suggestions</b> you send us
              </li>
            </ul>

            <h2>Only if you turn it on</h2>
            <ul>
              <li>
                <b>Daily reminders:</b> we keep the address your browser gives us for sending them. Turn them off and it&apos;s deleted.
              </li>
              <li>
                <b>Saving your progress:</b> we keep a copy of your scores and badges so you can move to a new phone.
              </li>
              <li>
                <b>Saying your answers:</b> your browser turns your voice into text. In some browsers, Google or Apple does this. We never receive or keep the sound.
              </li>
            </ul>

            <h2>Who helps us run it</h2>
            <p>Vercel and Cloudflare deliver the site, and Supabase stores the scores. Like any website, they see your internet address when you visit.</p>

            <h2>Deleting your information</h2>
            <p>
              We keep it while Fan Frenzy is running. To have yours deleted, email <Email /> with the name you play under, and we&apos;ll do it within 30 days. Clearing this site&apos;s data in your browser removes what&apos;s on your phone.
            </p>

            <h2>Under 18?</h2>
            <p>Ask a parent or guardian before you play, and pick a nickname. Parents can email us to have a child&apos;s information deleted.</p>

            <p className="small">Fan Frenzy is run by one developer in Nigeria. Last updated 26 December 2026.</p>
          </article>
        </div>
      </main>
    </div>
  );
}
