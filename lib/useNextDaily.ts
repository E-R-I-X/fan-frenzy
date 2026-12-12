'use client';
// "6h 12m" until the next daily challenge, kept up to date while the page is open.
import { useEffect, useState } from 'react';
import { untilTomorrow } from './daily';

export function useNextDaily(): string | null {
  const [wait, setWait] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setWait(untilTomorrow());
    tick();
    const t = window.setInterval(tick, 30000);
    return () => window.clearInterval(t);
  }, []);
  return wait;
}
