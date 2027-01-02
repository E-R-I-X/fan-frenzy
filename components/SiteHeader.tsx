'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Avatar from './Avatar';
import ShareSite from './ShareSite';
import { useProfile } from '@/lib/profile';
import { updateSettings, useSettings } from '@/lib/settings';

export default function SiteHeader({ showLogo = true, search = false }: { showLogo?: boolean; /** a search button (the home page, where the list isn't) */ search?: boolean }) {
  const { muted } = useSettings();
  const profile = useProfile();
  // the picture lives on this device, so only show it once we're in the browser
  const [here, setHere] = useState(false);
  useEffect(() => setHere(true), []);
  return (
    <header className="top band wrap">
      {showLogo ? (
        <Link className="logo" href="/" aria-label="Fan Frenzy home">
          Fan Frenzy
        </Link>
      ) : (
        <span />
      )}
      <div className="toptools">
      <Link className="toplink" prefetch={false} href="/quizzes">
        All quizzes
      </Link>
      <ShareSite />
      {search ? (
        <Link className="icon-btn searchbtn" prefetch={false} href="/quizzes#search" aria-label="Search quizzes">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="#ffd23f" stroke="currentColor" strokeWidth="2.6" />
            <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </Link>
      ) : null}
      <Link className="me-btn" href="/me" aria-label="Your profile">
        {here ? <Avatar name={profile.avatar} color={profile.color} size="sm" /> : <span className="av av-sm" />}
      </Link>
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
      </div>
    </header>
  );
}
