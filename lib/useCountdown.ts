'use client';
// Countdown that drives the timer ring directly (no re-render every frame) and pauses while the tab is hidden.
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { sfx } from './sfx';

export function useCountdown(ringRef: RefObject<SVGCircleElement | null>, ringLength: number) {
  const raf = useRef(0);
  const startAt = useRef(0);
  const total = useRef(15);
  const left = useRef(15);
  const lastSec = useRef(15);
  const pausedAt = useRef(0);
  const running = useRef(false);
  const onEnd = useRef<() => void>(() => {});
  const tick = useRef<() => void>(() => {});
  const [secs, setSecs] = useState(15);
  const [hurry, setHurry] = useState(false);

  tick.current = () => {
    left.current = Math.max(0, total.current - (performance.now() - startAt.current) / 1000);
    const el = ringRef.current;
    if (el) el.style.strokeDashoffset = String(ringLength * (1 - left.current / total.current));
    const s = Math.ceil(left.current);
    if (s !== lastSec.current) {
      lastSec.current = s;
      setSecs(s);
      if (s <= 5 && s > 0) sfx.tick();
    }
    setHurry(left.current <= 5);
    if (left.current <= 0) {
      running.current = false;
      raf.current = 0;
      onEnd.current();
      return;
    }
    raf.current = requestAnimationFrame(() => tick.current());
  };

  const stop = useCallback(() => {
    running.current = false;
    cancelAnimationFrame(raf.current);
    raf.current = 0;
  }, []);

  /** Shows a full ring without starting the clock (used while a question is read out). */
  const reset = useCallback(
    (seconds: number) => {
      stop();
      total.current = seconds;
      left.current = seconds;
      lastSec.current = seconds;
      setSecs(seconds);
      setHurry(false);
      const el = ringRef.current;
      if (el) el.style.strokeDashoffset = '0';
    },
    [ringRef, stop],
  );

  const begin = useCallback(
    (seconds: number, whenDone: () => void) => {
      reset(seconds);
      onEnd.current = whenDone;
      startAt.current = performance.now();
      pausedAt.current = 0;
      running.current = true;
      tick.current();
    },
    [reset],
  );

  const remaining = useCallback(() => left.current, []);

  useEffect(() => {
    const onVis = () => {
      if (!running.current) return;
      if (document.hidden) {
        pausedAt.current = performance.now();
        cancelAnimationFrame(raf.current);
      } else if (pausedAt.current) {
        startAt.current += performance.now() - pausedAt.current;
        pausedAt.current = 0;
        tick.current();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return { secs, hurry, begin, stop, reset, remaining };
}
