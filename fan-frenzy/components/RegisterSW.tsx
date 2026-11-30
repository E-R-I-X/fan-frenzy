'use client';
import { useEffect } from 'react';

/** Starts the offline helper (public/sw.js) on the live site. It's also what lets phones install the app. */
export default function RegisterSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return null;
}
