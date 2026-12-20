'use client';
// On the profile page: your save code (to get your progress back after clearing the browser or on a
// new phone), and a box to restore from a code. See lib/cloudsave.ts.
import { useEffect, useState } from 'react';
import GoogleButton from './GoogleButton';
import { getAccount, googleSignIn, isLinkedHere, linkAfterSignIn, linkHere, signOut, type Account, type LinkResult } from '@/lib/account';
import { applyRestore, backupNow, fetchSave, formatCode, getSaveState, looksLikeCode, onSaveState, type SaveState } from '@/lib/cloudsave';
import { onlineReady } from '@/lib/supabase';

function ago(at: number): string {
  const s = Math.max(0, Math.round((Date.now() - at) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} ${h === 1 ? 'hour' : 'hours'} ago`;
  const d = Math.round(h / 24);
  return `${d} ${d === 1 ? 'day' : 'days'} ago`;
}

export default function SaveCard({ rounds }: { rounds: number }) {
  const [state, setState] = useState<SaveState | null>(null);
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState('');
  const [step, setStep] = useState<'idle' | 'looking' | 'confirm' | 'restoring'>('idle');
  const [found, setFound] = useState<Record<string, unknown> | null>(null);
  const [msg, setMsg] = useState('');
  const [account, setAccount] = useState<Account | null>(null);
  const [link, setLink] = useState<'idle' | 'working' | 'linked' | 'error'>('idle');
  const [choice, setChoice] = useState<Extract<LinkResult, { kind: 'choose' }> | null>(null);

  // Google sign-in: back from Google (or signed in earlier but not linked yet) → link this save
  useEffect(() => {
    if (!googleSignIn) return;
    let live = true;
    void (async () => {
      const a = await getAccount();
      if (!live) return;
      setAccount(a);
      const back = new URLSearchParams(window.location.search).has('signedin');
      if (back) {
        window.history.replaceState(null, '', '/me');
        document.getElementById('restore')?.scrollIntoView({ block: 'start' });
      }
      if (!a) return;
      if (isLinkedHere() && !back) {
        setLink('linked');
        return;
      }
      setLink('working');
      const r = await linkAfterSignIn();
      if (!live) return;
      if (r.kind === 'choose') {
        // a fresh device just takes the saved progress; otherwise the player picks
        if (r.hereRounds === 0) {
          applyRestore(r.saved, r.code);
          return;
        }
        setChoice(r);
        setLink('idle');
      } else {
        setLink(r.kind === 'linked' ? 'linked' : 'error');
      }
    })();
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    setState(getSaveState());
    const off = onSaveState(() => setState(getSaveState()));
    // a player with progress but no code yet (or an old copy) gets one straight away on this page
    const s = getSaveState();
    if (rounds > 0 && (!s || Date.now() - s.at > 60000)) void backupNow();
    return () => {
      off();
    };
  }, [rounds]);

  if (!onlineReady) return null;

  const copy = async () => {
    if (!state) return;
    try {
      await navigator.clipboard.writeText(formatCode(state.code));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the code is on screen to copy by hand */
    }
  };

  const look = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    if (!looksLikeCode(input)) {
      setMsg('A save code has 12 letters and numbers, like K7QM-3XRP-9TDA.');
      return;
    }
    if (state && formatCode(input) === formatCode(state.code)) {
      setMsg("That's the code for this device. Your progress is already here.");
      return;
    }
    setStep('looking');
    const r = await fetchSave(input);
    if (r.result === 'ok' && r.data) {
      setFound(r.data);
      setStep('confirm');
      return;
    }
    setStep('idle');
    setMsg(r.result === 'not-found' ? "We couldn't find that code. Check it and try again." : "Couldn't reach the server. Check your connection and try again.");
  };

  const foundRounds = (found?.['ff-stats'] as { rounds?: number } | undefined)?.rounds ?? 0;

  return (
    <div className="card panel savecard" id="restore">
      <h2 className="sub">Save your progress</h2>
      {googleSignIn ? (
        <div className="account">
          {choice ? (
            <>
              <p>
                This Google account already has saved progress: <b>{choice.savedRounds} {choice.savedRounds === 1 ? 'round' : 'rounds'}</b>. This
                device has <b>{choice.hereRounds} {choice.hereRounds === 1 ? 'round' : 'rounds'}</b>. Which do you want to keep?
              </p>
              <div className="row">
                <button type="button" className="btn" onClick={() => applyRestore(choice.saved, choice.code)}>
                  Use the saved progress
                </button>
                <button
                  type="button"
                  className="pill"
                  onClick={async () => {
                    setChoice(null);
                    setLink('working');
                    setLink((await linkHere(true)) ? 'linked' : 'error');
                  }}
                >
                  Keep this device&apos;s
                </button>
              </div>
            </>
          ) : account ? (
            <>
              <p>
                {link === 'working'
                  ? 'Linking your progress to Google…'
                  : link === 'error'
                    ? "Signed in, but we couldn't link your progress yet. We'll try again after your next round."
                    : link === 'linked'
                      ? `Linked to ${account.email}. Sign in with Google on any phone to get your progress back.`
                      : `Signed in as ${account.email}.`}
              </p>
              <button
                type="button"
                className="pill"
                onClick={async () => {
                  await signOut();
                  setAccount(null);
                  setLink('idle');
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <p>Sign in with Google and your progress comes back on any phone, no code needed.</p>
              <GoogleButton />
            </>
          )}
        </div>
      ) : null}
      {state ? (
        <>
          <p className="save-lead">Your save code</p>
          <div className="save-code-row">
            <code className="save-code">{formatCode(state.code)}</code>
            <button type="button" className="pill" onClick={copy}>
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="note">
            Saved online {ago(state.at)}. Screenshot or copy this code: if you clear your browser or change phones, type it below to get
            everything back. Keep it private, as anyone with it can load your progress.
          </p>
        </>
      ) : (
        <p className="note">
          {rounds > 0 ? 'Saving your progress online…' : 'Play a round and your progress will be saved online, with a code to get it back.'}
        </p>
      )}

      <h3 className="save-sub">Got a save code?</h3>
      {step === 'confirm' ? (
        <div className="save-confirm">
          <p>
            Found it: <b>{foundRounds} {foundRounds === 1 ? 'round' : 'rounds'} played</b>. Restoring replaces the progress on this device
            {rounds > 0 ? ` (${rounds} ${rounds === 1 ? 'round' : 'rounds'})` : ''}.
          </p>
          <div className="row">
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (!found) return;
                setStep('restoring');
                applyRestore(found, input);
              }}
            >
              Restore
            </button>
            <button
              type="button"
              className="pill"
              onClick={() => {
                setStep('idle');
                setFound(null);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <form className="save-form" onSubmit={look}>
          <label className="sr-only" htmlFor="save-code-input">
            Save code
          </label>
          <input
            id="save-code-input"
            className="code-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your 12-letter code"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={20}
          />
          <button type="submit" className="btn" disabled={step !== 'idle' || !input.trim()}>
            {step === 'looking' ? 'Looking…' : step === 'restoring' ? 'Restoring…' : 'Restore'}
          </button>
        </form>
      )}
      {msg ? (
        <p className="note save-msg" role="status">
          {msg}
        </p>
      ) : null}
    </div>
  );
}
