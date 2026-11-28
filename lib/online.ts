// Leaderboards and "Ask the crowd", stored in Supabase (see supabase/schema.sql).
import { supabase } from './supabase';
import type { Mode, RoundKind } from './types';

export interface ScoreRow {
  name: string;
  score: number;
  correct: number;
  created_at: string;
}

/** Counts how many players picked each option, for "Ask the crowd". */
export async function recordAnswer(show: string, qid: string, choice: string): Promise<void> {
  const sb = supabase();
  if (!sb) return;
  await sb.rpc('record_answer', { p_show: show, p_qid: qid, p_choice: choice.slice(0, 120) });
}

/** Votes per option for one question, or null when offline. */
export async function crowdStats(show: string, qid: string): Promise<Record<string, number> | null> {
  const sb = supabase();
  if (!sb) return null;
  const { data, error } = await sb.from('answer_stats').select('choice, votes').eq('show', show).eq('qid', qid);
  if (error || !data) return null;
  const out: Record<string, number> = {};
  for (const row of data as { choice: string; votes: number }[]) out[row.choice] = row.votes;
  return out;
}

/** Saves a player's name so GitHub can record the hosts saying it (see scripts/voice/names.ts). */
export async function rememberName(name: string): Promise<void> {
  const sb = supabase();
  const n = name.replace(/\s+/g, ' ').trim().slice(0, 20);
  if (!sb || !n) return;
  try {
    await sb.rpc('remember_name', { p_name: n });
  } catch {
    /* names are a nice extra; never break the game over them */
  }
}

export async function postScore(entry: {
  show: string;
  mode: Mode;
  kind: RoundKind;
  day?: string;
  name: string;
  score: number;
  correct: number;
}): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  void rememberName(entry.name);
  const { error } = await sb.from('scores').insert({
    show: entry.show,
    mode: entry.mode,
    kind: entry.kind,
    day: entry.kind === 'daily' ? entry.day : null,
    name: entry.name.trim().slice(0, 20),
    score: Math.round(entry.score),
    correct: entry.correct,
  });
  return !error;
}

export async function topScores(show: string, kind: RoundKind, mode: Mode, day?: string): Promise<ScoreRow[] | null> {
  const sb = supabase();
  if (!sb) return null;
  let q = sb.from('scores').select('name, score, correct, created_at').eq('show', show).eq('kind', kind).eq('mode', mode);
  if (kind === 'daily' && day) q = q.eq('day', day);
  const { data, error } = await q.order('score', { ascending: false }).order('created_at', { ascending: true }).limit(20);
  if (error || !data) return null;
  return data as ScoreRow[];
}
