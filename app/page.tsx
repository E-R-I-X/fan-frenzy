import AboutOpener from '@/components/AboutOpener';
import Backdrop from '@/components/Backdrop';
import HubDailies from '@/components/HubDailies';
import HubQuizzes, { type QuizCard } from '@/components/HubQuizzes';
import HubStats from '@/components/HubStats';
import InstallApp from '@/components/InstallApp';
import PlayNow from '@/components/PlayNow';
import SiteHeader from '@/components/SiteHeader';
import VotePanel from '@/components/VotePanel';
import Welcome from '@/components/Welcome';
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
      <Welcome />
      <main className="band hub2">
        <div className="wrap">
          <div className="hero2">
            <div className="hero-main">
              <h1 className="mark">Fan Frenzy</h1>
              <p className="tag2">Trivia for cartoon, anime, TV, movie and football fans</p>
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
          <details className="features-more" id="about">
            <summary>About Fan Frenzy</summary>
            <div className="features">
            <p>
              <b>Solo rounds</b> 5 to 30 questions, easy to expert, never the same twice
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
              <b>Voice</b> Questions read aloud by each show&apos;s host, and you can say your answer out loud
            </p>
            <p>
              <b>Badges</b> Earn them for streaks, perfect rounds and playing every quiz
            </p>
            </div>
            <section className="card panel site-faq" aria-labelledby="faq-title">
              <h2 className="title" id="faq-title">
                Questions people ask
              </h2>
              <dl className="faq">
                <dt>Is it free?</dt>
                <dd>Yes. Every quiz, the daily challenges and live battles are free, with no sign-up.</dd>
                <dt>Where do the questions come from?</dt>
                <dd>
                  They&apos;re written for fans, from the shows and films themselves. The football questions are checked against the record books. Every
                  round starts easy and ends at expert, so there&apos;s something for new fans and for the ones who know every detail.
                </dd>
                <dt>How does the daily challenge work?</dt>
                <dd>
                  Every player gets the same 10 questions each day. You get one try, then see where you rank. Play on days in a row to build a streak. The
                  football quizzes share one football daily, and the Barbie movies share one Barbie daily.
                </dd>
                <dt>Can I challenge a friend?</dt>
                <dd>Yes. After a round, tap Challenge a friend and send the link. Your friend gets the exact same questions and sees your score to beat. You can also battle friends live.</dd>
                <dt>How do I get in touch?</dt>
                <dd>
                  Email <a href="mailto:fanfrenzytrivia@gmail.com">fanfrenzytrivia@gmail.com</a>. Spotted a wrong answer? After answering, tap Report this question
                  and it comes straight to us.
                </dd>
                <dt>Is Fan Frenzy official?</dt>
                <dd>No. It&apos;s an unofficial fan trivia game, not affiliated with the shows, studios or leagues mentioned. All the artwork is original.</dd>
              </dl>
            </section>
          </details>
          <AboutOpener />
          <p className="foot">Fan Frenzy is an unofficial fan trivia game. It is not affiliated with the shows, studios or leagues mentioned.</p>
        </div>
      </main>
    </div>
  );
}
