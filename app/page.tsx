import Backdrop from '@/components/Backdrop';
import HubDailies from '@/components/HubDailies';
import HubQuizzes, { type QuizCard } from '@/components/HubQuizzes';
import HubStats from '@/components/HubStats';
import InstallApp from '@/components/InstallApp';
import PlayNow from '@/components/PlayNow';
import SiteHeader from '@/components/SiteHeader';
import VotePanel from '@/components/VotePanel';
import type { Metadata } from 'next';
import { dailyQuizzes } from '@/lib/dailylist';
import { HOME_DESCRIPTION, HOME_TITLE } from '@/lib/seo';
import { GROUPS, groupOf, SEARCH_WORDS, SHOWS } from '@/lib/shows';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/', title: 'Fan Frenzy: daily trivia for real fans', description: HOME_DESCRIPTION },
};

export default function Hub() {
  const quizzes: QuizCard[] = SHOWS.map((s) => ({ id: s.id, name: s.name, kind: s.kind, theme: s.theme, group: groupOf(s), words: SEARCH_WORDS[s.id] ?? '', family: s.family?.id }));
  return (
    <div className="app" data-theme="hub">
      <Backdrop theme="hub" />
      <SiteHeader showLogo={false} />
      <main className="band hub2">
        <div className="wrap">
          <div className="hero2">
            <div className="hero-main">
              <h1 className="mark">Fan Frenzy</h1>
              <p className="tag2">Trivia for cartoon, anime, TV and football fans</p>
              <PlayNow />
            </div>
            <div className="hero-side">
              <HubDailies quizzes={dailyQuizzes()} />
            </div>
          </div>
          <HubQuizzes quizzes={quizzes} groups={GROUPS} />
          <div className="hubtop">
            <HubStats />
            <InstallApp />
          </div>
          <VotePanel />
          <details className="features-more">
            <summary>What you can play</summary>
            <div className="features">
            <p>
              <b>Solo rounds</b> 10 questions, easy to expert, never the same twice. Quick rounds and longer ones too
            </p>
            <p>
              <b>Daily challenge</b> Everyone gets the same 10 questions each day. Keep your streak going
            </p>
            <p>
              <b>Survival</b> Keep answering until you get three wrong
            </p>
            <p>
              <b>Live battles</b> Play friends in real time with a share link, solo or in teams
            </p>
            <p>
              <b>Voice</b> Questions read aloud by each show&apos;s host, and you can answer out loud
            </p>
            <p>
              <b>Badges</b> Earn them for streaks, perfect rounds and playing every quiz
            </p>
            </div>
          </details>
          <p className="foot">Fan Frenzy is an unofficial fan trivia game. It is not affiliated with the shows, studios or leagues mentioned.</p>
        </div>
      </main>
    </div>
  );
}
