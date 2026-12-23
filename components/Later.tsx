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

/** One more try after a moment, for weak connections. */
function load<T>(get: () => Promise<T>): () => Promise<T> {
  return () => get().catch(() => new Promise<T>((ok, no) => setTimeout(() => get().then(ok, no), 1200)));
}

export const Battle = dynamic(load(() => import('./Battle')), { loading: Wait });
export const Leaderboard = dynamic(load(() => import('./Leaderboard')), { loading: Wait });
export const ChallengeIntro = dynamic(load(() => import('./Challenge').then((m) => m.ChallengeIntro)), { loading: Wait });
