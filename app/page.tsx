import { Fragment, type ReactNode } from 'react';
import AboutOpener from '@/components/AboutOpener';
import Backdrop from '@/components/Backdrop';
import BattleNow from '@/components/BattleNow';
import BottomNav from '@/components/BottomNav';
import EmailLink from '@/components/EmailLink';
import HotRow from '@/components/HotRow';
import HubDailies from '@/components/HubDailies';
import InstallApp from '@/components/InstallApp';
import JsonLd from '@/components/JsonLd';
import JumpBack from '@/components/JumpBack';
import Socials from '@/components/Socials';
import PlayNow from '@/components/PlayNow';
import SiteHeader from '@/components/SiteHeader';
import Welcome from '@/components/Welcome';
import type { Metadata } from 'next';
import Link from 'next/link';
import { dailyQuizzes } from '@/lib/dailylist';
import { CONTACT_EMAIL, HOME_FAQ } from '@/lib/homefaq';
import { ADDED } from '@/lib/fresh';
import { HOT } from '@/lib/hot';
import { dayKey } from '@/lib/daily';
import { foldFamilies, type QuizCard } from '@/lib/hublist';
import { homeData } from '@/lib/jsonld';
import { HOME_DESCRIPTION, HOME_TITLE } from '@/lib/seo';
import type { PickCard } from '@/lib/picks';
import { GROUPS, groupOf, SEARCH_WORDS, SHOWS } from '@/lib/shows';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/', title: 'Fan Frenzy: daily trivia for real fans', description: HOME_DESCRIPTION },
};

/** An answer with the email address as a link. */
function withEmailLink(text: string): ReactNode {
  const [before, after] = text.split(CONTACT_EMAIL);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <EmailLink user={CONTACT_EMAIL.split('@')[0]} host={CONTACT_EMAIL.split('@')[1]} />
      {after}
    </>
  );
}

export default function Hub() {
  // the battle sheet and Jump back in get the very same list, so it's only sent once
  const quizzes: QuizCard[] = SHOWS.map((s) => ({ id: s.id, name: s.name, kind: s.kind, theme: s.theme, group: groupOf(s), words: SEARCH_WORDS[s.id] ?? '', family: s.family?.id }));
  const tickets = foldFamilies(quizzes, false, false);
  // pictures for the two rows: any quiz (or family) that could show in them
  const slim = ({ id, name, kind, theme }: PickCard): PickCard => ({ id, name, kind, theme });
  const rowIds = new Set([...ADDED.map((a) => a.id), ...HOT.map((t) => t.href.slice(1))]);
  const rowCards = [...new Map([...tickets, ...quizzes].map((c) => [c.id, c])).values()].filter((c) => rowIds.has(c.id)).map(slim);
  return (
    <div className="app" data-theme="hub">
      <JsonLd data={homeData()} />
      <Backdrop theme="hub" />
      <SiteHeader showLogo={false} search />
      <Welcome />
      <main className="band hub2">
        <div className="wrap">
          <div className="hero2">
            <div className="hero-main">
              <h1 className="mark">Fan Frenzy</h1>
              <p className="tag2">Trivia for cartoon, anime, TV, movie and football fans</p>
              <PlayNow />
              <BattleNow quizzes={quizzes} groups={GROUPS} />
            </div>
            <div className="hero-side">
              <HubDailies quizzes={dailyQuizzes()} />
            </div>
          </div>
          <InstallApp place="top" />
          <JumpBack cards={quizzes} />
          <HotRow cards={rowCards} day={dayKey()} />
          <Link className="btn btn-sun seeall" prefetch={false} href="/quizzes">
            See all quizzes
          </Link>
          <div className="hubtop">
            <InstallApp place="bottom" />
          </div>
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
                {HOME_FAQ.map((f) => (
                  <Fragment key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>{withEmailLink(f.a)}</dd>
                  </Fragment>
                ))}
              </dl>
            </section>
          </details>
          <AboutOpener />
          <Socials />
          <p className="foot">Fan Frenzy is an unofficial fan trivia game. It is not affiliated with the shows, studios or leagues mentioned. <Link prefetch={false} href="/privacy">Privacy</Link></p>
        </div>
      </main>
      <BottomNav on="home" />
    </div>
  );
}
