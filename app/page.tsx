import Link from 'next/link';
import Backdrop from '@/components/Backdrop';
import FootballTicket from '@/components/FootballTicket';
import HubStats from '@/components/HubStats';
import InstallApp from '@/components/InstallApp';
import ShowScene from '@/components/ShowScene';
import SiteHeader from '@/components/SiteHeader';
import VotePanel from '@/components/VotePanel';
import { SHOWS } from '@/lib/shows';

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function Hub() {
  const tv = SHOWS.filter((s) => s.kind !== 'Football');
  const football = SHOWS.filter((s) => s.kind === 'Football').map((s) => ({ id: s.id, name: s.name, place: capital(s.place), theme: s.theme }));
  return (
    <div className="app" data-theme="hub">
      <Backdrop theme="hub" />
      <SiteHeader showLogo={false} />
      <main className="band">
        <div className="wrap">
          <div className="poster">
            <h1 className="mark">Fan Frenzy</h1>
            <p className="tag">Trivia for cartoon, movie, TV and football fans</p>
          </div>
          <div className="hubtop">
            <HubStats />
            <InstallApp />
          </div>
          <h2 className="pick">Pick a quiz</h2>
          <div className="tickets">
            {tv.map((s) => (
              <Link key={s.id} className="ticket" href={`/${s.id}`}>
                <span className="art">
                  <ShowScene theme={s.theme} uid={`ticket-${s.id}`} />
                </span>
                <span className="tb">
                  <b>{s.name}</b>
                  <small>{s.kind}</small>
                  <span className="go">Play</span>
                </span>
              </Link>
            ))}
            <FootballTicket quizzes={football} />
            <Link className="ticket mix-ticket" href="/mix">
              <span className="art mixart" aria-hidden="true">
                {tv.slice(0, 4).map((s, i) => (
                  <span key={s.id} className="mixtile" style={{ gridArea: `t${i}` }}>
                    <ShowScene theme={s.theme} uid={`mix-${s.id}`} />
                  </span>
                ))}
              </span>
              <span className="tb">
                <b>Mixed round</b>
                <small>Pick your favourites and play them all at once</small>
                <span className="go">Play</span>
              </span>
            </Link>
          </div>
          <VotePanel />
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
              <b>Voice</b> Questions read aloud by each show&apos;s host, and you can answer out loud
            </p>
            <p>
              <b>Badges</b> Earn them for streaks, perfect rounds and playing every quiz
            </p>
          </div>
          <p className="foot">Fan-made trivia. Not affiliated with any studio, network, show, league or club.</p>
        </div>
      </main>
    </div>
  );
}
