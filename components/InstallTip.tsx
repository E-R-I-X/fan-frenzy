'use client';
// After a player's second finished round: a small tip to put Fan Frenzy on their home screen.
// Android/Chrome gets an Install button; iPhones get the two taps to do it. Closing it hides it for 14 days.
import { useEffect, useState } from 'react';
import { logEvent } from '@/lib/analytics';
import { playerStats } from '@/lib/badges';
import { load, save } from '@/lib/storage';

const SNOOZE_KEY = 'ff-install-tip-until';
const SNOOZE_DAYS = 14;

export default function InstallTip() {
  const [state, setState] = useState<'hidden' | 'ready' | 'ios'>('hidden');

  useEffect(() => {
    const standalone = window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone || playerStats().rounds < 2) return;
    if (Date.now() < load<number>(SNOOZE_KEY, 0)) return;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const pick = () => (window.__ffInstall ? 'ready' : ios ? 'ios' : 'hidden');
    const s = pick();
    setState(s);
    if (s !== 'hidden') logEvent('install_prompt_shown', { info: { how: s } });
    const onReady = () => setState((now) => (now === 'hidden' ? (logEvent('install_prompt_shown', { info: { how: 'ready' } }), 'ready') : now));
    window.addEventListener('ff-installable', onReady);
    return () => window.removeEventListener('ff-installable', onReady);
  }, []);

  if (state === 'hidden') return null;

  const close = () => {
    save(SNOOZE_KEY, Date.now() + SNOOZE_DAYS * 86400000);
    setState('hidden');
  };

  return (
    <div className="card installtip" role="status">
      <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
        <rect x="12" y="3" width="24" height="42" rx="5" fill="#fff4e0" stroke="currentColor" strokeWidth="3" />
        <rect x="16" y="10" width="16" height="16" rx="3" fill="#ffd23f" stroke="currentColor" strokeWidth="2.5" />
        <path d="M24 30v7M20.5 34l3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div>
        <b>Add Fan Frenzy to your home screen</b>
        {state === 'ios' ? (
          <small>
            Tap the Share button, then <b>Add to Home Screen</b>. Your daily is one tap away.
          </small>
        ) : (
          <small>Your daily is one tap away, full screen like an app.</small>
        )}
      </div>
      {state === 'ready' ? (
        <button
          type="button"
          className="btn btn-sun"
          onClick={async () => {
            const evt = window.__ffInstall;
            if (!evt) return close();
            await evt.prompt();
            const { outcome } = await evt.userChoice;
            window.__ffInstall = null;
            if (outcome === 'accepted') setState('hidden');
            else close();
          }}
        >
          Install
        </button>
      ) : null}
      <button type="button" className="sb-close" aria-label="Not now" onClick={close}>
        ×
      </button>
    </div>
  );
}
