'use client';
// Keeps the back button and the site's own Home and Back links in step (lib/nav.ts). On every page, draws nothing.
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { flags, goUp, seedHome } from '@/lib/nav';

export default function BackNav() {
  const router = useRouter();
  useEffect(() => {
    let seeded = false;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
      const up = a && plain && !e.defaultPrevented && a.target !== '_blank' && a.matches('.logo, .pill.back, .up');
      if (up && goUp(a.href, (to) => router.replace(to))) return e.preventDefault();
      if (!seeded) {
        seeded = true;
        if (seedHome()) router.prefetch('/');
      }
    };
    const onPop = (e?: Event) => {
      if (!flags().ffHome) return;
      e?.stopImmediatePropagation();
      router.replace('/');
    };
    onPop(); // reloaded on the stand-in
    // capture: before the link itself, which leaves the tap alone once it's been dealt with
    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onPop, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onPop, true);
    };
  }, [router]);
  return null;
}
