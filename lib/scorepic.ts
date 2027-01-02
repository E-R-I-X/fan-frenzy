// The result picture: a tall ticket (1080 × 1920, the size of a WhatsApp Status or an Instagram Story) with the quiz's own
// art, the score, the rank and the host asking "Can you beat me?". Drawn on the phone itself, so nothing is uploaded.
// The art comes from the page's own drawings (components/ScorePicture.tsx hands them over as SVG text).

export const PIC = { w: 1080, h: 1920 };

export interface ScorePic {
  /** The quiz, e.g. "SpongeBob SquarePants" or "Premier League daily". */
  title: string;
  correct: number;
  total: number;
  /** Survival rounds have no fixed length, so they show how many were right. */
  survival?: boolean;
  points: number;
  marks: boolean[];
  rank: string;
  /** The player's name, or nothing to say "My rank". */
  name?: string;
}

/** What the picture says, worked out apart from the drawing so it can be tested. */
export function picWords(p: ScorePic): { big: string; small: string; rank: string; ask: string; dots: boolean[]; points: string } {
  const perfect = !p.survival && p.total > 0 && p.correct === p.total;
  const name = (p.name ?? '').trim();
  return {
    big: String(p.correct),
    small: p.survival ? ' right' : `/${p.total}`,
    rank: `${name ? `${name}’s` : 'My'} rank: ${p.rank}`,
    // nobody can beat ten out of ten
    ask: perfect ? 'Can you match me?' : 'Can you beat me?',
    // one circle per question up to 20; longer rounds show their points instead
    dots: p.marks.length <= 20 ? p.marks : [],
    points: `${p.points.toLocaleString('en-US')} points`,
  };
}

/** The message that goes with the picture, for apps that keep it. */
export function picCaption(o: { title: string; correct: number; total: number; survival?: boolean; same: 'daily' | 'challenge' | null }): string {
  const got = o.survival ? `I got ${o.correct} right in ${o.title} survival on Fan Frenzy.` : `I got ${o.correct}/${o.total} on ${o.title} in Fan Frenzy.`;
  const dare = !o.survival && o.correct === o.total ? 'match' : 'beat';
  return `${got} ${o.same === 'daily' ? `Same questions for everyone today. Can you ${dare} me?` : o.same === 'challenge' ? `Same ${o.total} questions. Can you ${dare} me?` : `Can you ${dare} me?`}`;
}

export interface PicLook {
  ink: string;
  hi: string;
  bg: string;
  display: string;
  text: string;
}

/** A little lighter, for every other ray. */
export function lighter(hex: string, by = 0.1): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `#${[n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.round(c + (255 - c) * by).toString(16).padStart(2, '0')).join('')}`;
}

/** Splits a title at the space nearest its middle. */
export function twoLines(t: string): [string, string] {
  const spaces = [...t.matchAll(/ /g)].map((m) => m.index);
  if (!spaces.length) return [t, ''];
  const at = spaces.reduce((a, b) => (Math.abs(b - t.length / 2) < Math.abs(a - t.length / 2) ? b : a));
  return [t.slice(0, at), t.slice(at + 1)];
}

function svgImage(svg: string): Promise<HTMLImageElement> {
  return new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => no(new Error('art'));
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });
}

/** The first font in a list like "'Lilita One', 'Lilita One Fallback'". */
export const firstFont = (list: string): string => list.split(',')[0].trim();

/**
 * Waits for one of the site's fonts. Only the first in its list: the backup next/font adds is Arial from the device, which
 * most Android phones don't have, and asking for a missing one is an error. A slow font never stops the picture either.
 */
async function fontReady(weight: number, list: string): Promise<void> {
  try {
    await Promise.race([document.fonts.load(`${weight} 60px ${firstFont(list)}`), new Promise((ok) => setTimeout(ok, 4000))]);
  } catch {
    /* drawn in whatever font is there */
  }
}

/** The ticket in the middle. */
const T = { x: 95, y: 405, w: 890, h: 1120, r: 60 };

export interface Canvas {
  c: CanvasRenderingContext2D;
  /** Draws a rounded box's outline, to fill or stroke. */
  box: (x: number, y: number, bw: number, bh: number, r: number) => void;
  /** Sets the biggest font size that fits, and gives it back. */
  fit: (s: string, size: number, max: number, font: (n: number) => string) => number;
  disp: (n: number) => string;
  body: (n: number) => string;
  /** Loads a drawing (SVG text). */
  image: (svg: string) => Promise<HTMLImageElement>;
  /** The tear line, the host with a question, and the address. Gives back the finished picture. */
  finish: (ask: string) => Promise<Blob>;
}

/** What every picture shares: the rays, the name, the ticket with the quiz's art on top (artH tall), and the bottom. */
export async function ticketCanvas(look: PicLook, art: { scene: string; host: string }, artH = 335): Promise<Canvas> {
  const { ink, bg, display, text } = look;
  const [scene, host] = await Promise.all([
    svgImage(art.scene),
    svgImage(art.host),
    fontReady(400, display),
    fontReady(900, text),
  ]);
  const cv = document.createElement('canvas');
  cv.width = PIC.w;
  cv.height = PIC.h;
  const c = cv.getContext('2d');
  if (!c) throw new Error('canvas');

  const box = (x: number, y: number, bw: number, bh: number, r: number) => {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + bw, y, x + bw, y + bh, r);
    c.arcTo(x + bw, y + bh, x, y + bh, r);
    c.arcTo(x, y + bh, x, y, r);
    c.arcTo(x, y, x + bw, y, r);
    c.closePath();
  };
  const fit = (s: string, size: number, max: number, font: (n: number) => string) => {
    let n = size;
    c.font = font(n);
    while (n > 24 && c.measureText(s).width > max) c.font = font((n -= 2));
    return n;
  };
  const disp = (n: number) => `400 ${n}px ${display}`;
  const body = (n: number) => `900 ${n}px ${text}`;

  // rays
  c.fillStyle = bg;
  c.fillRect(0, 0, PIC.w, PIC.h);
  c.fillStyle = lighter(bg);
  for (let a = 0; a < 20; a++) {
    c.beginPath();
    c.moveTo(540, 730);
    c.arc(540, 730, 1500, ((a * 18 + 9) * Math.PI) / 180, ((a * 18 + 18) * Math.PI) / 180);
    c.fill();
  }

  // the name of the site
  c.lineJoin = 'round';
  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  c.font = disp(92);
  c.lineWidth = 20;
  c.strokeStyle = ink;
  c.strokeText('Fan Frenzy', 540, 310);
  c.strokeText('Fan Frenzy', 540, 302);
  c.fillStyle = '#ffd23f';
  c.fillText('Fan Frenzy', 540, 302);

  // the ticket: shadow, paper, art
  c.fillStyle = ink;
  box(T.x - 5, T.y + 15, T.w + 10, T.h + 10, T.r + 5);
  c.fill();
  c.fillStyle = '#fff';
  box(T.x, T.y, T.w, T.h, T.r);
  c.fill();
  c.save();
  box(T.x, T.y, T.w, T.h, T.r);
  c.clip();
  c.beginPath();
  c.rect(T.x, T.y, T.w, artH - 5);
  c.clip();
  // the drawings are 3 wide by 2 tall: show the middle of one
  c.drawImage(scene, T.x, T.y - Math.round(((T.w * 2) / 3 - artH + 6) / 2), T.w, (T.w * 2) / 3);
  c.restore();
  c.lineWidth = 10;
  c.strokeStyle = ink;
  c.beginPath();
  c.moveTo(T.x, T.y + artH);
  c.lineTo(T.x + T.w, T.y + artH);
  c.stroke();
  box(T.x, T.y, T.w, T.h, T.r);
  c.stroke();

  const finish = (ask: string): Promise<Blob> => {
    // the tear line, with a bite out of each side
    c.lineWidth = 9;
    c.setLineDash([26, 14]);
    c.beginPath();
    c.moveTo(T.x + 46, 1362);
    c.lineTo(T.x + T.w - 46, 1362);
    c.stroke();
    c.setLineDash([]);
    for (const side of [0, 1]) {
      const cx = side ? T.x + T.w + 5 : T.x - 5;
      c.beginPath();
      c.arc(cx, 1362, 37, side ? Math.PI / 2 : -Math.PI / 2, side ? -Math.PI / 2 : Math.PI / 2);
      c.closePath();
      c.fillStyle = bg;
      c.fill();
      c.lineWidth = 10;
      c.beginPath();
      c.arc(cx, 1362, 37, side ? Math.PI / 2 : -Math.PI / 2, side ? -Math.PI / 2 : Math.PI / 2);
      c.stroke();
    }

    c.fillStyle = ink;
    fit(ask, 72, 540, disp);
    c.fillText(ask, 680, 1462);
    c.drawImage(host, 60, 1320, 330, 330);

    // the address, big enough to read and type
    c.font = disp(62);
    const uw = c.measureText('fanfrenzy.tech').width + 104;
    const ux = 985 - uw;
    c.fillStyle = ink;
    box(ux - 4, 1604, uw + 8, 114, 57);
    c.fill();
    c.fillStyle = '#ffd23f';
    box(ux, 1595, uw, 106, 53);
    c.fill();
    c.lineWidth = 9;
    c.stroke();
    c.fillStyle = ink;
    c.fillText('fanfrenzy.tech', ux + uw / 2, 1669);

    return new Promise((ok, no) => cv.toBlob((x) => (x ? ok(x) : no(new Error('png'))), 'image/png'));
  };
  return { c, box, fit, disp, body, image: svgImage, finish };
}

export async function drawScorePic(p: ScorePic, look: PicLook, art: { scene: string; host: string }): Promise<Blob> {
  const { ink, hi } = look;
  const { c, fit, disp, body, finish } = await ticketCanvas(look, art);
  const w = picWords(p);

  // the quiz, the score, the rank
  c.fillStyle = ink;
  if (fit(p.title, 70, 800, disp) >= 50) c.fillText(p.title, 540, 838);
  else {
    // long film names go on two lines
    const lines = twoLines(p.title);
    fit(lines[0].length > lines[1].length ? lines[0] : lines[1], 52, 800, disp);
    c.fillText(lines[0], 540, 806);
    c.fillText(lines[1], 540, 864);
  }
  let n = 300;
  const widths = () => {
    c.font = disp(n);
    const a = c.measureText(w.big).width;
    c.font = disp(n / 2);
    return [a, c.measureText(w.small).width];
  };
  let [a, b] = widths();
  while (a + b > 780 && n > 120) {
    n -= 10;
    [a, b] = widths();
  }
  c.textAlign = 'left';
  const x0 = 540 - (a + b) / 2;
  c.font = disp(n);
  c.fillStyle = hi;
  c.fillText(w.big, x0, 1125);
  c.font = disp(n / 2);
  c.fillStyle = ink;
  c.fillText(w.small, x0 + a, 1125);
  c.textAlign = 'center';
  // a long name and a long rank: leave out the word "rank" so both stay readable
  const rank = fit(w.rank, 46, 810, body) >= 36 ? w.rank : w.rank.replace('’s rank:', ':');
  fit(rank, 46, 810, body);
  c.fillText(rank, 540, 1212);

  // right and wrong, without giving anything away
  if (w.dots.length) {
    const rows = w.dots.length > 10 ? [w.dots.slice(0, 10), w.dots.slice(10)] : [w.dots];
    const size = rows.length > 1 ? 46 : 64;
    const gap = rows.length > 1 ? 10 : 12;
    rows.forEach((row, ri) => {
      const left = 540 - (row.length * size + (row.length - 1) * gap) / 2;
      const cy = (rows.length > 1 ? 1262 : 1287) + ri * (size + 6);
      row.forEach((ok, i) => {
        const cx = left + i * (size + gap) + size / 2;
        const k = size / 64;
        c.beginPath();
        c.arc(cx, cy, size / 2 - 3.5 * k, 0, Math.PI * 2);
        c.fillStyle = ok ? '#2fd8a6' : '#ff8f80';
        c.fill();
        c.lineWidth = 7 * k;
        c.stroke();
        c.lineCap = 'round';
        c.beginPath();
        if (ok) {
          c.moveTo(cx - 12 * k, cy + 1 * k);
          c.lineTo(cx - 4 * k, cy + 9 * k);
          c.lineTo(cx + 12 * k, cy - 9 * k);
        } else {
          c.moveTo(cx - 9 * k, cy - 9 * k);
          c.lineTo(cx + 9 * k, cy + 9 * k);
          c.moveTo(cx + 9 * k, cy - 9 * k);
          c.lineTo(cx - 9 * k, cy + 9 * k);
        }
        c.stroke();
        c.lineCap = 'butt';
      });
    });
  } else {
    c.fillStyle = ink;
    c.font = disp(58);
    c.fillText(w.points, 540, 1306);
  }

  return finish(w.ask);
}
