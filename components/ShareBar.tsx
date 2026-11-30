'use client';
// Share a score: the phone's share sheet, WhatsApp, or copy to paste anywhere.
import { useState } from 'react';
import { logEvent } from '@/lib/analytics';
import { copyText, nativeShare, shareUrl, whatsappLink } from '@/lib/share';

export default function ShareBar({ text, path, label = 'Share your score', what = 'score' }: { text: string; path: string; label?: string; what?: string }) {
  const logged = (via: string) => logEvent('share', { info: { via, what, page: path.split('?')[0].slice(0, 40) } });
  const [copied, setCopied] = useState(false);
  const url = shareUrl(path);
  const canNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <div className="share">
      <h2 className="sub">{label}</h2>
      <pre className="share-preview" aria-label="What will be shared">
        {text}
      </pre>
      <div className="row">
        {canNative ? (
          <button type="button" className="btn btn-sun" onClick={async () => (await nativeShare(text, url)) === 'shared' && logged('native')}>
            <ShareIcon /> Share
          </button>
        ) : null}
        <a className="btn wa" href={whatsappLink(text, url)} target="_blank" rel="noopener noreferrer" onClick={() => logged('whatsapp')}>
          <WhatsAppIcon /> WhatsApp
        </a>
        <button
          type="button"
          className="btn"
          onClick={async () => {
            if (await copyText(`${text}\n${url}`)) {
              logged('copy');
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }
          }}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12M7 8l5-5 5 5" />
      <path d="M5 13v6h14v-6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="#25d366" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8.6 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .5-.1.6l-.6.7c-.1.2-.2.3 0 .6.7 1.2 1.6 2.1 2.9 2.8.3.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.4.5 0 .5-.2 1.3-.9 1.7-.6.4-1.6.6-3.6-.3-2.4-1.1-3.9-3.4-4.2-3.9-.3-.5-.9-1.5-.9-2.6 0-1 .5-1.5.7-1.7z" fill="#fff" />
    </svg>
  );
}
