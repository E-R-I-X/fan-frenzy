'use client';
// A thin bar across the top while the next page loads, so a tap always gets an answer straight away.
// Pages that are ready at once (most are, as links load ahead) never show it: it waits a moment first.
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/** Links that start something on the next page: show "Get ready" there, not the quiz menu (ShowApp). */
const STARTS = ['play', 'daily', 'battle', 'challenge'];

/** Starts the bar for a page change that isn't a link click (like the welcome screen's choices). */
export function startNav(href?: string): void {
  window.dispatchEvent(new CustomEvent('ff-nav', { detail: href }));
}

function markStarting(href: string) {
  try {
    const u = new URL(href, window.location.href);
    if (STARTS.some((k) => u.searchParams.has(k))) document.documentElement.setAttribute('data-starting', '');
  } catch {
    /* not a link we understand */
  }
}

export default function NavProgress() {
  const path = usePathname();
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');
  const safety = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const begin = (href: string) => {
      markStarting(href);
      setState('loading');
      clearTimeout(safety.current);
      safety.current = setTimeout(() => setState('idle'), 10000); // never stuck if a page change is cancelled
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || !a.href || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href);
      if (u.origin !== window.location.origin) return;
      // only the #part changes (like /me#restore from /me): no new page
      if (u.pathname === window.location.pathname && u.search === window.location.search) return;
      // same page, new ?part: no page load to wait for
      if (u.pathname === window.location.pathname) return;
      begin(a.href);
    };
    const onNav = (e: Event) => begin(String((e as CustomEvent).detail ?? ''));
    // capture: before the link's own handler, so the bar starts even if the page changes at once
    document.addEventListener('click', onClick, true);
    window.addEventListener('ff-nav', onNav);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('ff-nav', onNav);
    };
  }, []);

  // the new page is here: fill the bar and fade it out
  useEffect(() => {
    setState((s) => (s === 'loading' ? 'done' : s));
    const t = setTimeout(() => setState((s) => (s === 'done' ? 'idle' : s)), 400);
    return () => clearTimeout(t);
  }, [path]);

  return <div className={`navbar navbar-${state}`} aria-hidden="true" />;
}
