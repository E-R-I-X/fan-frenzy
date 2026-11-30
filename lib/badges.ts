// Badges and the daily streak. Everything is kept on the player's device (no account needed).
import { dayKey } from './daily';
import { load, save } from './storage';
import type { RoundResult, ShowConfig } from './types';

export interface Badge {
  id: string;
  name: string;
  /** How to earn it. */
  how: string;
  /** Picture from lib/sprites.ts */
  icon: string;
}

export const BADGES: Badge[] = [
  { id: 'first', name: 'Kick-off', how: 'Finish your first round', icon: 'star' },
  { id: 'perfect', name: 'Perfect', how: 'Get every answer right in a round of 10 or more', icon: 'crown' },
  { id: 'onfire', name: 'On fire', how: 'Get 10 answers right in a row', icon: 'flame' },
  { id: 'brainbox', name: 'Brainbox', how: 'Score 8 or more in a straight-answer round of 10', icon: 'book' },
  { id: 'expert', name: 'Expert', how: 'Answer 25 expert questions correctly', icon: 'gem' },
  { id: 'century', name: 'Century', how: 'Answer 100 questions correctly', icon: 'goblet' },
  { id: 'daily3', name: 'Regular', how: 'Play the daily challenge 3 days in a row', icon: 'lantern' },
  { id: 'daily7', name: 'Week streak', how: 'Play the daily challenge 7 days in a row', icon: 'trophy' },
  { id: 'daily30', name: 'Month streak', how: 'Play the daily challenge 30 days in a row', icon: 'moon' },
  { id: 'surfer', name: 'Channel surfer', how: 'Play 5 different quizzes', icon: 'screen' },
  { id: 'superfan', name: 'Superfan', how: 'Play every quiz on the site', icon: 'heart' },
  { id: 'football', name: 'Football fan', how: 'Finish a round on all four football quizzes', icon: 'ball' },
  { id: 'survivor', name: 'Survivor', how: 'Reach 15 correct answers in survival', icon: 'shield' },
  { id: 'unbreakable', name: 'Unbreakable', how: 'Reach 30 correct answers in survival', icon: 'bolt' },
  { id: 'mixer', name: 'Mix master', how: 'Finish a mixed round', icon: 'note' },
  { id: 'champion', name: 'Champion', how: 'Win a live battle', icon: 'medal' },
];

interface Stats {
  /** Quizzes played (show ids). */
  shows: string[];
  correct: number;
  expert: number;
  /** Days the daily challenge was played (YYYY-MM-DD). */
  days: string[];
  /** Badge id → day earned. */
  earned: Record<string, string>;
  /** Rounds finished (any kind except battles). */
  rounds: number;
  /** Questions answered in those rounds. */
  answered: number;
  /** Longest run of right answers in one round. */
  bestStreak: number;
  /** Live battles finished, and won. */
  battles: number;
  wins: number;
  /** Rounds finished per quiz (a mixed round counts for each quiz in it). */
  per: Record<string, number>;
}

const KEY = 'ff-stats';
const FOOTBALL = ['premier-league', 'champions-league', 'top-leagues', 'football'];

function stats(): Stats {
  const s = load<Partial<Stats>>(KEY, {});
  return {
    shows: s.shows ?? [],
    correct: s.correct ?? 0,
    expert: s.expert ?? 0,
    days: s.days ?? [],
    earned: s.earned ?? {},
    rounds: s.rounds ?? 0,
    answered: s.answered ?? 0,
    bestStreak: s.bestStreak ?? 0,
    battles: s.battles ?? 0,
    wins: s.wins ?? (s.earned?.champion ? 1 : 0),
    per: s.per ?? {},
  };
}

/** Everything kept about this player's games (for the profile page). */
export function playerStats(): Readonly<Stats> {
  return stats();
}

export function earnedBadges(): Record<string, string> {
  return stats().earned;
}

/** Days in a row with a daily challenge played, ending today (or yesterday, if today isn't played yet). */
export function dailyStreak(days: string[] = stats().days, today: string = dayKey()): number {
  const set = new Set(days);
  const back = (d: string) => dayKey(new Date(new Date(`${d}T12:00:00Z`).getTime() - 86400000));
  let d = set.has(today) ? today : back(today);
  let n = 0;
  while (set.has(d)) {
    n++;
    d = back(d);
  }
  return n;
}

function award(s: Stats, id: string, fresh: Badge[]) {
  if (s.earned[id]) return;
  s.earned[id] = dayKey();
  const b = BADGES.find((x) => x.id === id);
  if (b) fresh.push(b);
}

/**
 * Records a finished round and returns any badges earned for the first time.
 * `played` lists the shows the questions came from (more than one in a mixed round).
 */
export function recordRound(r: RoundResult, questions: { d: number }[], played: string[], allShows: ShowConfig[], mix = false): Badge[] {
  const s = stats();
  const fresh: Badge[] = [];
  s.shows = [...new Set([...s.shows, ...played])];
  s.correct += r.correct;
  s.rounds += 1;
  s.answered += r.log.length;
  s.bestStreak = Math.max(s.bestStreak, r.bestStreak);
  for (const id of played) s.per[id] = (s.per[id] || 0) + 1;
  s.expert += r.log.filter((l) => l.ok && questions[l.qi]?.d === 3).length;
  if (r.kind === 'daily' && r.day && !s.days.includes(r.day)) s.days = [...s.days, r.day].slice(-400);

  award(s, 'first', fresh);
  if (r.total >= 10 && r.correct === r.total && r.kind !== 'survival') award(s, 'perfect', fresh);
  if (r.bestStreak >= 10) award(s, 'onfire', fresh);
  if (r.mode === 'type' && r.total === 10 && r.correct >= 8) award(s, 'brainbox', fresh);
  if (s.expert >= 25) award(s, 'expert', fresh);
  if (s.correct >= 100) award(s, 'century', fresh);
  const streak = dailyStreak(s.days);
  if (streak >= 3) award(s, 'daily3', fresh);
  if (streak >= 7) award(s, 'daily7', fresh);
  if (streak >= 30) award(s, 'daily30', fresh);
  if (s.shows.length >= 5) award(s, 'surfer', fresh);
  if (allShows.every((x) => s.shows.includes(x.id))) award(s, 'superfan', fresh);
  if (FOOTBALL.every((id) => s.shows.includes(id))) award(s, 'football', fresh);
  if (r.kind === 'survival' && r.correct >= 15) award(s, 'survivor', fresh);
  if (r.kind === 'survival' && r.correct >= 30) award(s, 'unbreakable', fresh);
  if (mix) award(s, 'mixer', fresh);
  save(KEY, s);
  return fresh;
}

/** Records a finished live battle, and returns the Champion badge if it's the first win. */
export function recordBattleEnd(won: boolean): Badge[] {
  const s = stats();
  const fresh: Badge[] = [];
  s.battles += 1;
  if (won) {
    s.wins += 1;
    award(s, 'champion', fresh);
  }
  save(KEY, s);
  return fresh;
}

/** Records a battle win. */
export function recordBattleWin(): Badge[] {
  return recordBattleEnd(true);
}
