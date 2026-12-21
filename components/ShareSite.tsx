'use client';
// The share button in the header: share Fan Frenzy (or the quiz you're on) without playing first.
// Phones get their own share menu; elsewhere a small box offers WhatsApp and Copy link.
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { logEvent } from '@/lib/analytics';
import { QUIZ_LIST } from '@/lib/catalog';
import { familyInfo } from '@/lib/families';
import { copyText, nativeShare, shareUrl, whatsappLink } from '@/lib/share';

const SITE_TEXT = 'Free fan trivia: SpongeBob, Marvel, Harry Potter, football and more. Come play with me! 🎉';

/** What to share from a page: the quiz or family you're on, otherwise the whole site. */
export function shareFor(pathname: string): { text: string; path: string; what: string } {
  const id = pathname.replace(/^\/+|\/+$/g, '').split('/')[0] ?? '';
  const quiz = QUIZ_LIST.find((q) => q.id === id);
  if (quiz) return { text: `Try the ${quiz.name} quiz on Fan Frenzy! Free, easy to expert. 🎉`, path: `/${id}?src=share`, what: 'quiz' };
  const fam = id ? familyInfo(id) : undefined;
  if (fam) return { text: `${fam.name} quizzes on Fan Frenzy: ${fam.blurb}. Come play! 🎉`, path: `/${id}?src=share`, what: 'family' };
  return { text: SITE_TEXT, path: '/?src=share', what: 'site' };
}

export default function ShareSite() {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const { text, path, what } = shareFor(pathname);
  const logged = (via: string) => logEvent('share', { info: { via, what, page: pathname.slice(0, 40) } });

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  async function share() {
    const url = shareUrl(path);
    const r = await nativeShare(text, url, 'Fan Frenzy');
    if (r === 'shared') logged('native');
    else if (r === false) setOpen((o) => !o);
  }

  return (
    <div className="share-site" ref={box}>
      <button type="button" className="icon-btn" aria-label={what === 'site' ? 'Share Fan Frenzy' : 'Share this quiz'} aria-expanded={open} onClick={share}>
        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 15H6v13h20V15h-2" fill="#ffd23f" />
          <path d="M16 4v16M10 10l6-6 6 6" />
        </svg>
      </button>
      {open ? (
        <div className="sharepop card" role="dialog" aria-label={what === 'site' ? 'Share Fan Frenzy' : 'Share this quiz'}>
          <b>{what === 'site' ? 'Share Fan Frenzy' : 'Share this quiz'}</b>
          <pre className="share-preview">{`${text}\n${shareUrl(path).replace(/^https?:\/\//, '').replace(/\?src=share$/, '')}`}</pre>
          <div className="row">
            <a className="btn btn-sun" href={whatsappLink(text, shareUrl(path))} target="_blank" rel="noopener noreferrer" onClick={() => logged('whatsapp')}>
              WhatsApp
            </a>
            <button
              type="button"
              className="btn"
              onClick={async () => {
                if (await copyText(`${text}\n${shareUrl(path)}`)) {
                  logged('copy');
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }
              }}
            >
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
