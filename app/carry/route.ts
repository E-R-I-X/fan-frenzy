// /carry: brings a player's progress from the old address to the new one (lib/carry.ts).
import { carryPage, OLD_URL } from '@/lib/carry';
import { SITE_URL } from '@/lib/seo';

export function GET(): Response {
  return new Response(carryPage(OLD_URL, SITE_URL), {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}
