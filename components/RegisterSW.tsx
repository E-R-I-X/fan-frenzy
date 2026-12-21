'use client';
import { useEffect } from 'react';
import { logEngaged, logEvent, logSession } from '@/lib/analytics';

/** Starts the offline helper (public/sw.js) on the live site. It's also what lets phones install the app. */
export default function RegisterSW() {
  useEffect(() => {
    // once per visit, for the admin dashboard; and count installs wherever they happen
    logSession();
    logEngaged();
    const onInstalled = () => logEvent('install');
    window.addEventListener('appinstalled', onInstalled);
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
    return () => window.removeEventListener('appinstalled', onInstalled);
  }, []);
  return null;
}
