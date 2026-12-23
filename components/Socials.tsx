// The bottom of the home page: the Discord server, and Fan Frenzy's other pages (lib/socials.ts).
// Drawn on the server, so the icon library never reaches the browser.
import { siDiscord, siInstagram, siTiktok, siX, siYoutube } from 'simple-icons';
import { DISCORD, SOCIALS } from '@/lib/socials';

const ICONS = { TikTok: siTiktok, Instagram: siInstagram, YouTube: siYoutube, X: siX };

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} fill="currentColor" />
    </svg>
  );
}

export default function Socials() {
  return (
    <nav className="socials" aria-label="Fan Frenzy elsewhere">
      <a className="btn btn-sun" href={DISCORD} target="_blank" rel="noopener">
        <Icon path={siDiscord.path} />
        Join us on Discord
      </a>
      <ul>
        {SOCIALS.map((s) => (
          <li key={s.name}>
            <a href={s.url} target="_blank" rel="me noopener" aria-label={`Fan Frenzy on ${s.name}`} title={s.name}>
              <Icon path={ICONS[s.name].path} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
