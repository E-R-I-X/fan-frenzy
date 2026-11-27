'use client';
import Link from 'next/link';
import { updateSettings, useSettings } from '@/lib/settings';

export default function SiteHeader({ showLogo = true }: { showLogo?: boolean }) {
  const { muted } = useSettings();
  return (
    <header className="top band wrap">
      {showLogo ? (
        <Link className="logo" href="/" aria-label="Fan Frenzy home">
          Fan Frenzy
        </Link>
      ) : (
        <span />
      )}
      <button
        type="button"
        className="icon-btn"
        aria-pressed={muted}
        aria-label={muted ? 'Turn sound effects on' : 'Mute sound effects'}
        onClick={() => updateSettings({ muted: !muted })}
      >
        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h5l7-6v20l-7-6H5z" fill="#ffd23f" />
          {muted ? <path d="M22 12l7 8M29 12l-7 8" /> : <path d="M21 11c2 2.6 2 7.4 0 10M25 7.5c4 4.6 4 12.4 0 17" />}
        </svg>
      </button>
    </header>
  );
}
