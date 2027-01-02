'use client';
// "Show your score": a picture of the result, ready for a WhatsApp Status or a Story (drawn by lib/scorepic.ts).
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { HostAvatar } from './HostBubble';
import ShowScene from './ShowScene';
import { logEvent } from '@/lib/analytics';
import { copyText, nativeShare, whatsappLink } from '@/lib/share';
import { drawScorePic, type PicLook, type ScorePic } from '@/lib/scorepic';
import type { ShowConfig } from '@/lib/types';

const FILE = 'fan-frenzy-score.png';

/** A drawing on the page as SVG text with a set size, which is what a canvas needs. */
function svgText(el: Element | null | undefined, w: number, h: number, outline: string): string {
  const svg = el?.querySelector('svg')?.cloneNode(true) as SVGSVGElement | undefined;
  if (!svg) throw new Error('art');
  svg.setAttribute('width', String(w));
  svg.setAttribute('height', String(h));
  // the sprites get their outlines from the page's styles (.spr in globals.css), which don't travel with them
  const set = (e: Element, o: Record<string, string>) => Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v));
  svg.querySelectorAll('.spr *').forEach((e) => {
    if (e.classList.contains('h')) set(e, { fill: 'none', stroke: '#fff', 'stroke-width': '4', opacity: '0.65', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    else set(e, { stroke: e.classList.contains('n') ? 'none' : outline, 'stroke-width': '3.5', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  });
  return new XMLSerializer().serializeToString(svg);
}

interface CardProps {
  show: ShowConfig;
  /** Anything that changes when the picture should be drawn again. */
  id: string;
  draw: (look: PicLook, art: { scene: string; host: string; faces: (string | null)[] }) => Promise<Blob>;
  /** The message and link that go with it. A solo round makes its challenge link here, the first time it's needed. */
  link: () => Promise<{ text: string; url: string } | null>;
  alt: string;
  heading?: string;
  /** What's shared when no picture can be made: "Share score". */
  button?: string;
  /** Hidden drawings of the players, one box each (empty for a player without one). */
  faces?: ReactNode[];
  what: 'score' | 'daily' | 'battle';
  page: string;
  /** The yellow button, when there's no "Challenge a friend" above it. */
  main?: boolean;
  /** No WhatsApp or Copy links, when there's a WhatsApp button just above it. */
  simple?: boolean;
}

export default function ScorePicture({ pic, ...rest }: Pick<CardProps, 'show' | 'link' | 'what' | 'page' | 'main' | 'simple'> & { pic: ScorePic }) {
  return (
    <PictureCard
      {...rest}
      id={JSON.stringify(pic)}
      draw={(look, art) => drawScorePic(pic, look, art)}
      alt={`Your result picture: ${pic.title}, ${pic.correct}${pic.survival ? ' right' : ` out of ${pic.total}`}`}
    />
  );
}

/** A small preview of the picture with its Share button (a solo score here, a battle in components/BattlePicture.tsx). */
export function PictureCard({ show, id, draw, link, alt, heading = 'Show your score', button = 'score', faces = [], what, page, main = false, simple = false }: CardProps) {
  const art = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState<{ file: File; url: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState('');

  useEffect(() => {
    let alive = true;
    // a moment after the screen appears (or the name changes), so it never holds up the result itself
    const t = setTimeout(async () => {
      try {
        const box = art.current!;
        const css = getComputedStyle(box);
        const v = (n: string, or: string) => css.getPropertyValue(n).trim() || or;
        const hub = box.closest('.app')?.getAttribute('data-theme') === 'hub';
        const blob = await draw(
          {
            ink: v('--ink', '#2b1035'),
            hi: v('--hi', '#0b74bd'),
            bg: hub ? '#ff5a3c' : v('--scene', '#14a8dd'),
            display: v('--font-display', "'Lilita One'"),
            text: v('--font-text', 'Nunito'),
          },
          { scene: svgText(box.children[0], 960, 640, v('--sprink', '#0e2a47')), host: svgText(box.children[1], 480, 480, v('--sprink', '#0e2a47')), faces: [...box.children].slice(2).map((f) => (f.querySelector('svg') ? svgText(f, 360, 360, v('--sprink', '#0e2a47')) : null)) },
        );
        if (!alive) return;
        const file = new File([blob], FILE, { type: 'image/png' });
        setCanShare(!!navigator.canShare?.({ files: [file] }));
        setReady({ file, url: URL.createObjectURL(blob) });
        setFailed(false);
      } catch {
        if (alive) setFailed(true);
      }
    }, 350);
    return () => {
      alive = false;
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  useEffect(() => () => void (ready && URL.revokeObjectURL(ready.url)), [ready]);

  const logged = (via: string) => logEvent('share', { show: show.id, info: { via, what: via === 'picture' || via === 'save' ? 'picture' : what, page } });
  const say = (s: string) => {
    setSaid(s);
    setTimeout(() => setSaid(''), 2200);
  };

  async function withLink(then: (m: { text: string; url: string }) => Promise<void> | void) {
    if (busy) return;
    setBusy(true);
    const m = await link();
    setBusy(false);
    if (m) await then(m);
    else say('Couldn’t make a link. Try again.');
  }

  function savePicture() {
    if (!ready) return;
    const a = document.createElement('a');
    a.href = ready.url;
    a.download = FILE;
    document.body.appendChild(a);
    a.click();
    a.remove();
    logged('save');
    say('Saved!');
  }

  const sharePicture = () =>
    withLink(async (m) => {
      try {
        // the link goes in the message: apps that take a picture usually ignore a separate link
        await navigator.share({ files: [ready!.file], text: `${m.text}\n${m.url}` });
        logged('picture');
      } catch (e) {
        if ((e as Error)?.name !== 'AbortError') say('Your phone didn’t allow that. Tap Save.');
      }
    });
  const shareText = () =>
    withLink(async (m) => {
      const r = await nativeShare(m.text, m.url);
      if (r === 'shared') logged('native');
      else if (!r && (await copyText(`${m.text}\n${m.url}`))) {
        logged('copy');
        say('Copied!');
      }
    });

  return (
    <div className={`showoff${failed ? ' plain' : ''}`}>
      <div ref={art} hidden>
        <div>
          <ShowScene theme={show.theme} uid="pic" />
        </div>
        <div>
          <HostAvatar avatar={show.host.avatar} />
        </div>
        {faces}
      </div>
      {failed ? null : ready ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={ready.url} width={104} height={185} alt={alt} />
      ) : (
        <span className="so-wait" />
      )}
      <div>
        <h2>{heading}</h2>
        {failed ? null : <p>Made for WhatsApp Status and Stories.</p>}
        <button type="button" className={`btn${main ? ' btn-sun' : ''}`} disabled={busy || (!ready && !failed)} onClick={failed ? shareText : canShare ? sharePicture : savePicture}>
          {busy ? 'One moment…' : failed ? `Share ${button}` : canShare || !ready ? 'Share picture' : 'Save picture'}
        </button>
        <div className="so-links">
          {canShare && ready ? (
            <button type="button" onClick={savePicture}>
              Save
            </button>
          ) : simple ? null : (
            <button type="button" onClick={() => withLink((m) => { window.open(whatsappLink(m.text, m.url), '_blank', 'noopener'); logged('whatsapp'); })}>
              WhatsApp
            </button>
          )}
          {simple ? null : <button
            type="button"
            onClick={() =>
              withLink(async (m) => {
                if (await copyText(`${m.text}\n${m.url}`)) {
                  logged('copy');
                  say('Copied!');
                }
              })
            }
          >
            Copy link
          </button>}
        </div>
        <span className="so-said" role="status">
          {said}
        </span>
      </div>
    </div>
  );
}
