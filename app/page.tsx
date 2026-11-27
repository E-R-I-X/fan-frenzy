import Link from 'next/link';
import Backdrop from '@/components/Backdrop';
import SeaScene from '@/components/SeaScene';
import SiteHeader from '@/components/SiteHeader';
import { COMING_SOON, SHOWS } from '@/lib/shows';

export default function Hub() {
  return (
    <div className="app" data-theme="hub">
      <Backdrop theme="hub" />
      <SiteHeader showLogo={false} />
      <main className="band">
        <div className="wrap">
          <div className="poster">
            <h1 className="mark">Fan Frenzy</h1>
            <p className="tag">Trivia for cartoon, movie and TV fans</p>
          </div>
          <h2 className="pick">Pick a show</h2>
          <div className="tickets">
            {SHOWS.map((s) => (
              <Link key={s.id} className="ticket" href={`/${s.id}`}>
                <span className="art">{s.theme === 'sea' ? <SeaScene uid={`ticket-${s.id}`} /> : null}</span>
                <span className="tb">
                  <b>{s.name}</b>
                  <small>
                    {s.questions.length} questions · {s.kind}
                  </small>
                  <span className="go">Play</span>
                </span>
              </Link>
            ))}
            {COMING_SOON.map((t) => (
              <div key={t} className="ticket locked" aria-label={`${t}, coming soon`}>
                <span className="art">
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <rect x="8" y="17" width="24" height="18" rx="4" fill="#ffd23f" stroke="#fff4e0" strokeWidth="3" />
                    <path d="M13 17v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#fff4e0" strokeWidth="3" />
                  </svg>
                </span>
                <span className="tb">
                  <b>{t}</b>
                  <small>Coming soon</small>
                </span>
              </div>
            ))}
          </div>
          <div className="features">
            <p><b>Solo rounds</b> 10 questions, easy to expert, never the same twice</p>
            <p><b>Daily challenge</b> Everyone gets the same 10 questions each day</p>
            <p><b>Live battles</b> Play friends in real time with a share link</p>
            <p><b>Voice</b> Questions read aloud, and you can answer out loud</p>
          </div>
          <p className="foot">Fan-made trivia. Not affiliated with any studio, network or show.</p>
        </div>
      </main>
    </div>
  );
}
