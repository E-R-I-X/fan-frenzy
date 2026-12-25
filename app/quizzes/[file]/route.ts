// One quiz as a small file (/quizzes/spongebob.json), made when the site is built. Mixed rounds fetch only the
// quizzes they need (lib/mixload.ts), instead of every question on the site.
import { getShow, SHOWS } from '@/lib/shows';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return SHOWS.map((s) => ({ file: `${s.id}.json` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const show = getShow((await params).file.replace(/\.json$/, ''));
  return show ? Response.json(show) : new Response('Not found', { status: 404 });
}
