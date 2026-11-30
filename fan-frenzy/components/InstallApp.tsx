'use client';
// "Install on your phone": Android/Chrome gets a real install button; iPhones get the two taps to do it.
import { useEffect, useState } from 'react';

interface InstallEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

declare global {
  interface Window {
    __ffInstall?: InstallEvent | null;
  }
}

export default function InstallApp() {
  const [evt, setEvt] = useState<InstallEvent | null>(null);
  const [state, setState] = useState<'unknown' | 'installed' | 'ios' | 'ready' | 'other'>('unknown');

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) return setState('installed');
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    // the event may have fired before this page was ready (see the script in app/layout.tsx)
    if (window.__ffInstall) {
      setEvt(window.__ffInstall);
      setState('ready');
    } else setState(ios ? 'ios' : 'other');
    const onReady = () => {
      if (window.__ffInstall) {
        setEvt(window.__ffInstall);
        setState('ready');
      }
    };
    const onInstalled = () => setState('installed');
    window.addEventListener('ff-installable', onReady);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('ff-installable', onReady);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (state === 'unknown' || state === 'installed' || state === 'other') return null;

  return (
    <div className="card panel install">
      <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
        <rect x="12" y="3" width="24" height="42" rx="5" fill="#fff4e0" stroke="currentColor" strokeWidth="3" />
        <rect x="16" y="10" width="16" height="16" rx="3" fill="#ffd23f" stroke="currentColor" strokeWidth="2.5" />
        <path d="M24 30v7M20.5 34l3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div>
        <b>Put Fan Frenzy on your home screen</b>
        {state === 'ios' ? (
          <small>
            In Safari, tap the Share button, then <b>Add to Home Screen</b>.
          </small>
        ) : (
          <small>Opens full screen like an app, straight from your phone.</small>
        )}
      </div>
      {state === 'ready' && evt ? (
        <button
          type="button"
          className="btn btn-sun"
          onClick={async () => {
            await evt.prompt();
            const { outcome } = await evt.userChoice;
            window.__ffInstall = null;
            setEvt(null);
            setState(outcome === 'accepted' ? 'installed' : 'other');
          }}
        >
          Install
        </button>
      ) : null}
    </div>
  );
}
