// The phone's back button. What it should always do, wherever a player came from:
//   in a game       → "Tap again to quit" first, then the quiz's page (never out of the site, never a lost daily)
//   results, boards → the quiz's page
//   the quiz's page → where they came from; from a reminder or a shared link, the home page
//   the home page   → out, not back into a quiz they've left
// The screens inside a quiz are one step of history above its page ({ ffIn: true }).
// A home step is only put underneath when there's nothing at all to go back to (a page opened from a notification or an app).
// Someone who came from Google goes straight back to Google.
import { useEffect, useRef } from 'react';

interface Flags {
  /** A screen inside a quiz: a game, results, a leaderboard, a battle. */
  ffIn?: boolean;
  /** A stand-in for the home page, under a page that was opened on its own. */
  ffHome?: boolean;
}

/** Which step is the stand-in home page (this tab only). */
const HOME_KEY = 'ff-home-step';

interface Entry {
  key: string;
  url: string | null;
  index: number;
}
interface NavigationLike {
  entries(): Entry[];
  currentEntry: Entry | null;
  traverseTo(key: string): unknown;
}

export const flags = (): Flags => {
  const s = (window.history.state ?? {}) as Flags;
  return { ...(s.ffIn ? { ffIn: true } : {}), ...(s.ffHome ? { ffHome: true } : {}) };
};

/** Changes the address without adding a step, keeping what this step is. (Next's router adds its own part.) */
export function replaceUrl(url: string): void {
  window.history.replaceState(flags(), '', url);
}

/** The nearest earlier step on this page of the site, if there is one. */
export function stepBehind(entries: Entry[], current: number, path: string): Entry | null {
  for (let i = entries.length - 1; i >= 0; i--) {
    const e = entries[i];
    if (e.index < current && e.url && new URL(e.url).pathname === path) return e;
  }
  return null;
}

function behind(path: string): { nav: NavigationLike; entry: Entry } | null {
  const nav = (window as unknown as { navigation?: NavigationLike }).navigation;
  if (!nav?.currentEntry) return null;
  const entries = nav.entries();
  const at = nav.currentEntry.index;
  let entry = stepBehind(entries, at, path);
  if (!entry && path === '/') {
    try {
      const key = window.sessionStorage.getItem(HOME_KEY);
      entry = entries.find((e) => e.key === key && e.index < at) ?? null;
    } catch {
      /* storage blocked */
    }
  }
  return entry ? { nav, entry } : null;
}

/** Puts the home page under a page that was opened on its own. Browsers only count steps made after a tap, so this waits for one. */
export function seedHome(): boolean {
  if (window.history.length > 1 || window.location.pathname === '/' || window.location.pathname.startsWith('/admin')) return false;
  const here = window.location.href;
  const f = flags();
  // it keeps this page's address until it's reached: then components/BackNav.tsx swaps in the home page
  window.history.replaceState({ ffHome: true } satisfies Flags, '', window.location.pathname);
  try {
    const nav = (window as unknown as { navigation?: NavigationLike }).navigation;
    if (nav?.currentEntry) window.sessionStorage.setItem(HOME_KEY, nav.currentEntry.key);
  } catch {
    /* storage blocked: the Home link takes this page's place instead */
  }
  window.history.pushState(f, '', here);
  return true;
}

/**
 * For links up to a page (Home, All quizzes, All Marvel films): goes back to it if it's behind, so it isn't
 * stacked on top of the quiz just left. Otherwise takes this page's place. Returns false to let the link work as usual.
 */
export function goUp(href: string, replace: (href: string) => void): boolean {
  const to = new URL(href, window.location.href);
  if (to.origin !== window.location.origin || to.search || to.hash || to.pathname === window.location.pathname) return false;
  const b = behind(to.pathname);
  if (b) {
    leaving = true;
    b.nav.traverseTo(b.entry.key);
    return true;
  }
  if (flags().ffIn) {
    // step out of the game first, then swap the quiz's page for this one
    leaving = true;
    const swap = (e: PopStateEvent) => {
      e.stopImmediatePropagation();
      replace(to.pathname);
    };
    window.addEventListener('popstate', swap, { once: true, capture: true });
    window.history.back();
  } else replace(to.pathname);
  return true;
}

/** On the way to another page: the quiz being left shouldn't ask "Tap again to quit". */
let leaving = false;

type Guard = () => boolean;
let guard: Guard | null = null;

/** While mounted, a game gets asked before the back button leaves it. `ask` returns true to stay. */
export function useBackGuard(ask: Guard): void {
  const ref = useRef(ask);
  useEffect(() => {
    ref.current = ask;
  });
  useEffect(() => {
    const g = () => ref.current();
    guard = g;
    return () => {
      if (guard === g) guard = null;
    };
  }, []);
}

/**
 * Keeps a quiz page's screens and the back button together. `inside` is true on every screen but the page's own;
 * `base` is the page's address. Returns `leave`, to call when a button on screen goes back to the page.
 */
export function useInnerScreens(inside: boolean, base: string, onLeave: () => void): () => void {
  const inRef = useRef(inside);
  const leaveRef = useRef(onLeave);
  const pending = useRef(false);
  useEffect(() => {
    leaveRef.current = onLeave;
  });

  const enter = () => {
    if (!inRef.current || flags().ffIn || pending.current || window.location.pathname === '/') return;
    const here = window.location.href;
    window.history.replaceState(flags(), '', base);
    window.history.pushState({ ffIn: true } satisfies Flags, '', here);
  };

  useEffect(() => {
    inRef.current = inside;
    if (!inside) return;
    // straight after a tap, or (for a game a link started) at the first one
    if ((navigator as { userActivation?: { isActive: boolean } }).userActivation?.isActive) enter();
    const tap = () => enter();
    document.addEventListener('click', tap);
    return () => document.removeEventListener('click', tap);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inside]);

  useEffect(() => {
    leaving = false;
    const onPop = (e: PopStateEvent) => {
      pending.current = false;
      if (leaving || flags().ffHome || window.location.pathname !== base) return;
      // still on this page: nothing for Next's router to load. (Left to it, a page opened by a link like ?daily=1
      // is loaded again from scratch, and the game with it.)
      e.stopImmediatePropagation();
      if (flags().ffIn) {
        // forward again to a game that's over
        if (!inRef.current) window.history.back();
        return;
      }
      replaceUrl(base); // tells the router which address this is
      if (!inRef.current) return;
      if (guard?.()) window.history.forward();
      else if (inRef.current) {
        inRef.current = false;
        leaveRef.current();
      }
    };
    // capture: before the router's own listener
    window.addEventListener('popstate', onPop, true);
    // back on this page from another one, or reloaded: the game or results that were here are gone, so drop their step
    const t = setTimeout(() => {
      if (flags().ffIn && !inRef.current && window.location.pathname === base) window.history.back();
    }, 50);
    return () => {
      window.removeEventListener('popstate', onPop, true);
      clearTimeout(t);
    };
  }, [base]);

  return () => {
    inRef.current = false;
    if (flags().ffIn && !pending.current) {
      pending.current = true;
      window.history.back();
    } else if (!pending.current && (window.location.search || window.location.pathname !== base) && window.location.pathname !== '/') replaceUrl(base);
  };
}
