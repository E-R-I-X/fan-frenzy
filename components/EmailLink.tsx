'use client';
// The contact address as a link. It's put together in the browser: Cloudflare rewrites any address it finds in a page
// and adds a script to every visit to undo that, which slows the page down.
import { useEffect, useState } from 'react';

export default function EmailLink({ user, host }: { user: string; host: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready)
    return (
      <span>
        {user} at {host}
      </span>
    );
  const address = `${user}@${host}`;
  return <a href={`mailto:${address}`}>{address}</a>;
}
