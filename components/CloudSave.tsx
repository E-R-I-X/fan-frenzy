'use client';
import { useEffect } from 'react';

/** Starts the cloud save on every page (lib/cloudsave.ts). Loaded after the page, so it never slows it down. */
export default function CloudSave() {
  useEffect(() => {
    void import('@/lib/cloudsave').then((m) => m.startCloudSave());
    void import('@/lib/account').then((m) => m.startAccount());
  }, []);
  return null;
}
