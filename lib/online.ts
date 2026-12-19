// Leaderboards and "Ask the crowd", stored in Supabase (see supabase/schema.sql).
import { supabase } from './supabase';
import { bestPerPlayer, type ScoreRow } from './boards';
import type { Mode, RoundKind } from './types';

export type { ScoreRow } from './boards';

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
  profileId?: string | null;
  /** a nickname we made up for them: don't ask the hosts to record it */
  autoName?: boolean;
}): Promise<boolean> {
  const sb = supabase();
  if (!sb || entry.kind === 'challenge') return false;
  if (!entry.autoName) void rememberName(entry.name);
  const row = {
    show: entry.show,
    mode: entry.mode,
    kind: entry.kind,
    day: entry.kind === 'daily' ? entry.day : null,
    name: entry.name.trim().slice(0, 20),
    score: Math.round(entry.score),
    correct: entry.correct,
  };
  const withProfile: typeof row & { profile_id?: string } = entry.profileId ? { ...row, profile_id: entry.profileId } : row;
  let { error } = await sb.from('scores').insert(withProfile);
  // databases set up before v12 have no profile_id column yet: post the score without it
  if (error && entry.profileId) ({ error } = await sb.from('scores').insert(row));
  return !error;
}

export async function topScores(show: string, kind: RoundKind, mode: Mode, day?: string): Promise<ScoreRow[] | null> {
  const sb = supabase();
  if (!sb) return null;
  const run = async (cols: string) => {
    let q = sb.from('scores').select(cols).eq('show', show).eq('kind', kind).eq('mode', mode);
    if (kind === 'daily' && day) q = q.eq('day', day);
    return q.order('score', { ascending: false }).order('created_at', { ascending: true }).limit(100);
  };
  let { data, error } = await run('name, score, correct, created_at, profile_id');
  // before v12.sql has been run there's no profile_id column
  if (error) ({ data, error } = await run('name, score, correct, created_at'));
  if (error || !data) return null;
  return bestPerPlayer(data as unknown as ScoreRow[]).slice(0, 20);
}



export type ReportReason = 'wrong' | 'unclear' | 'typo' | 'other';

/** Sends a private report about a question (only you can read them, in the Supabase dashboard). */
export async function reportQuestion(r: { show: string; qid: string; question: string; reason: ReportReason; note?: string }): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  const note = (r.note || '').trim().slice(0, 300);
  const { error } = await sb.from('question_reports').insert({ show: r.show, qid: r.qid, question: r.question.slice(0, 400), reason: r.reason, note: note || null });
  return !error;
}

export interface ShowVote {
  id: string;
  name: string;
  votes: number;
}

export async function showVotes(): Promise<ShowVote[] | null> {
  const sb = supabase();
  if (!sb) return null;
  const { data, error } = await sb.from('show_votes').select('id, name, votes').order('votes', { ascending: false }).order('name');
  if (error || !data) return null;
  return data as ShowVote[];
}

export async function voteShow(id: string): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  const { error } = await sb.rpc('vote_show', { p_id: id });
  return !error;
}

/** A show that isn't on the list. Kept private. */
export async function suggestShow(name: string): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  const n = name.trim().replace(/\s+/g, ' ').slice(0, 60);
  if (n.length < 2) return false;
  const { error } = await sb.from('show_suggestions').insert({ name: n });
  return !error;
}
