'use client';
// When the server couldn't read a challenge (no database set up, or it didn't answer in time), the
// browser looks it up and opens it on its quiz's page, or says the link doesn't work.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Backdrop from './Backdrop';
import SiteHeader from './SiteHeader';
import { loadChallenge } from '@/lib/challenge-online';
import { QUIZ_LIST } from '@/lib/catalog';

export default function ChallengeFallback({ code }: { code: string | null }) {
  const [state, setState] = useState<'loading' | 'missing'>(code ? 'loading' : 'missing');
  useEffect(() => {
    if (!code) return;
    loadChallenge(code).then((r) => {
      if (r && typeof r === 'object' && QUIZ_LIST.some((q) => q.id === r.challenge.show)) window.location.replace(`/${r.challenge.show}?challenge=${code}`);
      else setState('missing');
    });
  }, [code]);
  return (
    <div className="app" data-theme="hub">
      <Backdrop theme="hub" />
      <SiteHeader />
      <main className="band">
        <div className="wrap narrow">
          <div className="card panel">
            {state === 'loading' ? (
              <p className="note">Loading the challenge…</p>
            ) : (
              <>
                <h1 className="title">That challenge link doesn&apos;t work</h1>
                <p>Check the link with the friend who sent it, or play a quiz instead.</p>
                <Link className="btn btn-sun up" href="/">
                  Pick a quiz
                </Link>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
