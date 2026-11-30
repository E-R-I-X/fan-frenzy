'use client';
// Pops up when you earn a badge for the first time.
import Sprite from './Sprite';
import type { Badge } from '@/lib/badges';

export default function BadgeToast({ badges }: { badges: Badge[] }) {
  if (!badges.length) return null;
  return (
    <div className="badge-new" role="status">
      <h2 className="sub">{badges.length === 1 ? 'New badge!' : `${badges.length} new badges!`}</h2>
      <ul className="badge-list">
        {badges.map((b) => (
          <li key={b.id} className="got">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <Sprite name={b.icon} />
            </svg>
            <div>
              <b>{b.name}</b>
              <small>{b.how}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
