// /football: the ten football quizzes behind the home page's Football ticket, and the football daily
// they share. The quizzes are listed here on the server, so the page doesn't download any questions.
import type { Metadata } from 'next';
import Link from 'next/link';
import Backdrop from '@/components/Backdrop';
import FootballDaily from '@/components/FootballDaily';
import { BackIcon } from '@/components/Icons';
import ShowScene from '@/components/ShowScene';
import SiteHeader from '@/components/SiteHeader';
import { SHOWS } from '@/lib/shows';

const description =
  'Ten free football quizzes: Premier League, La Liga, Serie A, Bundesliga, Ligue 1, NPFL, Champions League, Europa League, Euros and World Cup, plus a daily.';

export const metadata: Metadata = {
  title: 'Football Quizzes: Premier League, Champions League, NPFL and More',
  description,
  alternates: { canonical: '/football' },
  openGraph: { type: 'website', siteName: 'Fan Frenzy', url: '/football', title: 'Football quizzes · Fan Frenzy', description },
};

export default function FootballPage() {
  const comps = SHOWS.filter((s) => s.kind.startsWith('Football')).map((s) => ({ id: s.id, name: s.name, place: s.kind.replace(/^Football · /, ''), theme: s.theme }));
  return (
    <div className="app" data-theme="floodlit">
      <Backdrop theme="floodlit" />
      <SiteHeader />
      <main className="band">
        <div className="wrap fb-wrap">
          <Link className="pill back" href="/">
            <BackIcon /> All quizzes
          </Link>
          <div className="fb-head">
            <h1 className="title">Football</h1>
            <p>Ten competitions. Pick one, or take today&apos;s football daily: 10 questions from all of them.</p>
          </div>
          <FootballDaily first={comps[0]?.id ?? 'premier-league'} />
          <div className="tickets mini">
            {comps.map((s) => (
              <Link key={s.id} className="ticket" href={`/${s.id}`}>
                <span className="art">
                  <ShowScene theme={s.theme} uid={`fb-${s.id}`} />
                </span>
                <span className="tb">
                  <b>{s.name}</b>
                  <small>{s.place}</small>
                </span>
              </Link>
            ))}
          </div>
          <p className="foot">Fan Frenzy is an unofficial fan trivia game. It is not affiliated with the leagues or clubs mentioned.</p>
        </div>
      </main>
    </div>
  );
}
