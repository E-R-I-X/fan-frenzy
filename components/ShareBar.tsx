'use client';
// Share a score: the phone's share sheet, WhatsApp, or copy to paste anywhere.
import { useState } from 'react';
import { WhatsAppIcon } from './Icons';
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
