// Challenge a friend: saving challenges and results in Supabase (see supabase/v12.sql).
// Kept apart from lib/challenge.ts so the round-building logic can be tested without a database.
import { marksOf, newCode, rememberMade, type Challenge, type ChallengeEntry } from './challenge';
import { qid } from './deck';
import { supabase } from './supabase';
import type { Question, RoundResult } from './types';

/** Makes a challenge from a finished solo round. Returns its code, or null if it couldn't be saved. */
export async function createChallenge(r: RoundResult, questions: Question[], name: string, profileId: string | null): Promise<string | null> {
  const sb = supabase();
  if (!sb || r.seed == null || r.kind !== 'solo' || r.log.length < 5) return null;
  const row = {
    show: r.show,
    mode: r.mode,
    qids: r.log.map((l) => qid(questions[l.qi])),
    seed: r.seed,
    name: name.trim().slice(0, 20),
    profile_id: profileId,
    score: Math.round(r.score),
    correct: r.correct,
    total: r.log.length,
    marks: marksOf(r.log),
  };
  for (let tries = 0; tries < 4; tries++) {
    const code = newCode();
    const { error } = await sb.from('challenges').insert({ ...row, code });
    if (!error) {
      rememberMade({ code, show: r.show, at: new Date().toISOString(), score: row.score, correct: row.correct, total: row.total });
      return code;
    }
    // 23505 = that code is taken; anything else won't fix itself by trying again
    if ((error as { code?: string }).code !== '23505') return null;
  }
  return null;
}

/** A challenge and everyone who has taken it, best first. 'missing' if there's no such challenge. */
export async function loadChallenge(code: string): Promise<{ challenge: Challenge; entries: ChallengeEntry[] } | 'missing' | null> {
  const sb = supabase();
  if (!sb) return null;
  const { data, error } = await sb.from('challenges').select('*').eq('code', code).limit(1);
  if (error) return null;
  const challenge = (data as Challenge[] | null)?.[0];
  if (!challenge) return 'missing';
  const res = await sb
    .from('challenge_results')
    .select('name, profile_id, score, correct, total, marks, created_at')
    .eq('code', code)
    .order('score', { ascending: false })
    .order('created_at', { ascending: true })
    .limit(50);
  return { challenge: { ...challenge, seed: Number(challenge.seed) }, entries: (res.data as ChallengeEntry[] | null) ?? [] };
}

export async function postChallengeResult(code: string, e: Omit<ChallengeEntry, 'created_at'>): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  const { error } = await sb.from('challenge_results').insert({ code, ...e, name: e.name.trim().slice(0, 20) });
  return !error;
}
