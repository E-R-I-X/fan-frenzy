// "Share your score": a short message with a row of ✅/❌ (no spoilers) and a link back to the quiz.
import type { LogEntry } from './types';


/** One square per question, ten to a row. */
export function grid(log: LogEntry[]): string {
  const marks = log.map((l) => (l.ok ? '🟩' : '🟥'));
  const rows: string[] = [];
  for (let i = 0; i < marks.length; i += 10) rows.push(marks.slice(i, i + 10).join(''));
  return rows.join('\n');
}

export function shareText(o: { title: string; score: number; correct: number; total: number; log: LogEntry[]; survival?: boolean }): string {
  const points = `${o.score.toLocaleString('en-US')} points`;
  const lines = [
    `🎉 Fan Frenzy · ${o.title}`,
    o.survival ? `${o.correct} right before I ran out of lives · ${points}` : `${o.correct}/${o.total} correct · ${points}`,
  ];
  if (o.log.length && o.log.length <= 40) lines.push(grid(o.log));
  return lines.join('\n');
}

/** A link to a page on this site, using whatever address the player is on. */
export function shareUrl(path: string): string {
  const origin = typeof window === 'undefined' ? '' : window.location.origin;
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

/** The phone's share sheet when there is one, otherwise false. */
export async function nativeShare(text: string, url: string, title?: string): Promise<'shared' | 'cancelled' | false> {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return false;
  try {
    await navigator.share(title ? { title, text, url } : { text, url });
    return 'shared';
  } catch (e) {
    return (e as Error)?.name === 'AbortError' ? 'cancelled' : false;
  }
}

export function whatsappLink(text: string, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
