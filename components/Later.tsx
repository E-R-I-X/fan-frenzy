'use client';
// Screens most rounds never open: their code arrives when they're opened, so a game can start sooner on a slow connection.
// (The results screen isn't one of them: a round must be able to finish if the connection drops.)
import dynamic from 'next/dynamic';

function Wait() {
  return (
    <p className="card panel later" role="status">
      Loading…
    </p>
  );
}

const FRESH_KEY = 'ff-fresh-at';

/**
 * Still nothing after a second try. The page may be a saved copy from before an update (public/sw.js), whose files
 * aren't on the site any more: open the page again, once, to get the new version.
 */
function freshStart(err: unknown): never {
  try {
    if (navigator.onLine && Date.now() - Number(sessionStorage.getItem(FRESH_KEY) || 0) > 60000) {
      sessionStorage.setItem(FRESH_KEY, String(Date.now()));
      window.location.reload();
    }
  } catch {
    /* no storage: show the error as usual */
  }
  throw err;
}

/** One more try after a moment, for weak connections. */
function load<T>(get: () => Promise<T>): () => Promise<T> {
  return () => get().catch(() => new Promise<T>((ok, no) => setTimeout(() => get().then(ok, no), 1200)).catch(freshStart));
}

export const Battle = dynamic(load(() => import('./Battle')), { loading: Wait });
export const MixBattle = dynamic(load(() => import('./MixBattle')), { loading: Wait });
export const Leaderboard = dynamic(load(() => import('./Leaderboard')), { loading: Wait });
export const ChallengeIntro = dynamic(load(() => import('./Challenge').then((m) => m.ChallengeIntro)), { loading: Wait });
