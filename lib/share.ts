// Sharing: the phone's share sheet, WhatsApp and copy. The result picture is in lib/scorepic.ts.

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
