// Reading a challenge on the server, for /c/CODE pages: their title and preview picture show the
// challenger's name and score in WhatsApp, X and Telegram. Uses only the public (publishable) key,
// and only reads what anyone opening the link can already see.
import { cleanCode } from './challenge';

export interface ChallengeMeta {
  code: string;
  show: string;
  name: string;
  correct: number;
  total: number;
  score: number;
  mode: string;
}

export async function fetchChallengeMeta(raw: string): Promise<ChallengeMeta | null> {
  const code = cleanCode(raw);
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!code || !url || !key) return null;
  try {
    const res = await fetch(`${url.replace(/\/+$/, '')}/rest/v1/challenges?code=eq.${code}&select=code,show,name,correct,total,score,mode&limit=1`, {
      headers: { apikey: key, Accept: 'application/json' },
      // a challenge never changes once it's made
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as ChallengeMeta[];
    const c = rows[0];
    return c && typeof c.show === 'string' ? { ...c, correct: Number(c.correct), total: Number(c.total), score: Number(c.score) } : null;
  } catch {
    return null;
  }
}
