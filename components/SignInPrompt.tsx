'use client';
// On the results screen, from the first finished round: "Keep your progress safe: sign in with Google".
// "Not now" hides it for the next few rounds. Never shown once this device's save is linked.
import { useEffect, useState } from 'react';
import GoogleButton from './GoogleButton';
import InstallTip from './InstallTip';
import { getAccount, shouldAskSignIn, snoozeSignIn } from '@/lib/account';

/** The sign-in prompt when it's due, otherwise the install tip (so the two never stack). */
export default function SignInPrompt() {
  const [state, setState] = useState<'wait' | 'ask' | 'other'>('wait');
  useEffect(() => {
    if (!shouldAskSignIn()) {
      setState('other');
      return;
    }
    // already signed in (linking happens by itself): nothing to ask
    void getAccount().then((a) => setState(a ? 'other' : 'ask'));
  }, []);
  if (state === 'wait') return null;
  if (state === 'other') return <InstallTip />;
  return (
    <div className="signin-tip" role="status">
      <b>Keep your progress safe</b>
      <small>Sign in with Google and your scores, streak and badges come back on any phone.</small>
      <GoogleButton />
      <button
        type="button"
        className="intro-skip"
        onClick={() => {
          snoozeSignIn();
          setState('other');
        }}
      >
        Not now
      </button>
    </div>
  );
}
