'use client';
// The first-visit welcome screen on the home page: "What are you a fan of?" One tap picks a category and
// starts a 10-question round from it. Shown before the page is drawn (lib/firstpaint.ts), so it never
// flashes; reopened from Play now's "Change" link. Each choice is a real link, so a tap works even
// before the page has finished loading.
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ShowScene from './ShowScene';
import { startNav } from './NavProgress';
import { QUIZ_NAMES } from '@/lib/catalog';
import { INTRO_OPTIONS, INTRO_QUIZZES, introQuizFor, setIntro, type IntroChoice } from '@/lib/intro';
import { onlineReady } from '@/lib/supabase';

/** Play now's "Change" link opens the welcome screen again with this. */
export function openWelcome(): void {
  document.documentElement.setAttribute('data-welcome', '');
  window.dispatchEvent(new Event('ff-welcome'));
}

const href = (id: IntroChoice) => `/${introQuizFor(id)}?play=10&fan=${id}`;
/** Before the page is running in the browser: the category's first quiz (the same on the server and in the browser). */
const firstHref = (id: IntroChoice) => `/${INTRO_QUIZZES[id][0]}?play=10&fan=${id}`;

export default function Welcome() {
  const router = useRouter();
  const [picked, setPicked] = useState<IntroChoice | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [open, setOpen] = useState(false);
  // links are built for today in the browser (the page itself may have been built days ago)
  const [today, setToday] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setToday(true);
    const sync = () => {
      const on = document.documentElement.hasAttribute('data-welcome');
      setOpen(on);
      if (on) {
        back.current = document.activeElement as HTMLElement | null;
        // focus the card itself (not a choice, which would look pre-picked), so keyboards and screen readers start here
        requestAnimationFrame(() => card.current?.focus({ preventScroll: true }));
      }
    };
    sync();
    window.addEventListener('ff-welcome', sync);
    return () => {
      window.removeEventListener('ff-welcome', sync);
      // leaving the home page (a choice was picked, or "Played before?"): the page behind was locked
      // from scrolling while the welcome screen was open, so unlock it, or the next page can't scroll
      document.documentElement.removeAttribute('data-welcome');
    };
  }, []);

  const close = useCallback(() => {
    setLeaving(true);
    setTimeout(() => {
      document.documentElement.removeAttribute('data-welcome');
      setLeaving(false);
      setOpen(false);
      back.current?.focus?.({ preventScroll: true });
    }, 220);
  }, []);

  const skip = useCallback(() => {
    setIntro('skip');
    window.dispatchEvent(new Event('ff-intro'));
    close();
  }, [close]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') skip();
      // keep Tab inside the welcome screen while it's open
      if (e.key === 'Tab' && card.current) {
        const all = [...card.current.querySelectorAll<HTMLElement>('a, button')];
        const first = all[0];
        const last = all[all.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, skip]);

  const pick = (e: React.MouseEvent, id: IntroChoice) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // opening in a new tab: let the link do it
    e.preventDefault();
    if (picked) return;
    const to = href(id);
    setIntro(id);
    setPicked(id);
    router.prefetch(to);
    // a moment to see the choice land, then on to the quiz
    setTimeout(() => {
      startNav(to);
      router.push(to);
    }, 380);
  };

  const pickedName = picked ? QUIZ_NAMES[introQuizFor(picked)] : '';

  return (
    <div className={`welcome${leaving ? ' leaving' : ''}${picked ? ' going' : ''}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title" aria-describedby="welcome-sub" hidden={!open && today ? true : undefined}>
      <div className="welcome-card" ref={card} tabIndex={-1}>
        <p className="welcome-hi" aria-hidden="true">
          <span className="welcome-mark">Fan Frenzy</span>
        </p>
        <div className="welcome-head">
          <h2 id="welcome-title" className="welcome-title">
            What are you a fan of?
          </h2>
          <p id="welcome-sub" className="welcome-sub" aria-live="polite">
            {picked ? (
              <>
                Starting <b>{pickedName}</b>…
              </>
            ) : (
              'Pick one and your first quiz starts right away'
            )}
          </p>
        </div>
        <div className="welcome-grid">
          {INTRO_OPTIONS.map((o, n) => (
            <Link
              key={o.id}
              href={today ? href(o.id) : firstHref(o.id)}
              prefetch={false}
              className={`wtile${picked === o.id ? ' picked' : ''}`}
              style={{ '--i': n } as React.CSSProperties}
              onPointerDown={() => router.prefetch(href(o.id))}
              onClick={(e) => pick(e, o.id)}
              aria-disabled={picked && picked !== o.id ? true : undefined}
            >
              <span className="wtile-art" aria-hidden="true">
                <ShowScene theme={o.theme} uid={`welcome-${o.id}`} bare />
              </span>
              <span className="wtile-label">
                <b>{o.label}</b>
                <small>{o.hint}</small>
              </span>
              <span className="wtile-tick" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
        <div className="welcome-foot">
          <button type="button" className="welcome-skip" onClick={skip} disabled={Boolean(picked)}>
            I&apos;ll look around first
          </button>
          {onlineReady ? (
            <Link className="welcome-back" href="/me#restore" onClick={() => setIntro('skip')}>
              Played before? Get your progress back
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
