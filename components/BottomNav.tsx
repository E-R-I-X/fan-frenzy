// The bar at the bottom of the screen on phones: Home, All quizzes and Me. It's on the pages you choose from, never
// during a game. On laptops the same links are in the header (components/SiteHeader.tsx).
import Link from 'next/link';
import type { ReactNode } from 'react';

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

const TABS: { id: 'home' | 'quizzes' | 'me'; name: string; href: string; icon: ReactNode }[] = [
  { id: 'home', name: 'Home', href: '/', icon: <path {...line} d="M4 11.5 12 4l8 7.5M6.5 10v9.5h11V10M10.5 19.5v-5h3v5" /> },
  {
    id: 'quizzes',
    name: 'All quizzes',
    href: '/quizzes',
    icon: (
      <g {...line}>
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
      </g>
    ),
  },
  { id: 'me', name: 'Me', href: '/me', icon: <path {...line} d="M12 12.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20c.6-3.8 3.6-5.5 7.5-5.5s6.900 1.700 7.5 5.5" /> },
];

/** `on` is the tab this page belongs to, if it is one of the three pages themselves. */
export default function BottomNav({ on }: { on?: 'home' | 'quizzes' | 'me' }) {
  return (
    <nav className="botnav" aria-label="Main">
      {TABS.map((t) => (
        // "up" on Home: goes back to it when it's behind this page, instead of stacking another one (lib/nav.ts)
        <Link key={t.id} prefetch={false} href={t.href} className={t.id === 'home' ? 'up' : undefined} aria-current={on === t.id ? 'page' : undefined}>
          <i>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              {t.icon}
            </svg>
          </i>
          {t.name}
        </Link>
      ))}
    </nav>
  );
}
