// Leaderboard rows, and how a board picks each player's best.

export interface ScoreRow {
  name: string;
  score: number;
  correct: number;
  created_at: string;
  profile_id?: string | null;
  /** questions in the round (Classic board) */
  total?: number;
  /** the daily's day (Best dailies board) */
  day?: string | null;
}

/** Each player once, with their best score (rows come best first). Old rows without a profile all stay. */
export function bestPerPlayer(rows: ScoreRow[]): ScoreRow[] {
  const seen = new Set<string>();
  return rows.filter((r) => {
    if (!r.profile_id) return true;
    if (seen.has(r.profile_id)) return false;
    seen.add(r.profile_id);
    return true;
  });
}
