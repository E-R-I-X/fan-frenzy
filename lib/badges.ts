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
  { id: 'first', name: 'Kick-off', how: 'Finish your first round', icon: 'clapper' },
  { id: 'perfect', name: 'Perfect', how: 'Get every answer right in a round of 10 or more', icon: 'ring' },
  { id: 'flawless', name: 'Flawless', how: 'Get every answer right in a round of 20 or more', icon: 'mirror' },
  { id: 'onfire', name: 'On fire', how: 'Get 10 answers right in a row', icon: 'candle' },
  { id: 'quickdraw', name: 'Quick draw', how: 'Get 5 answers right in one round, each in 3 seconds or less', icon: 'plane' },
  // these three were for straight answers until v19; they keep their ids so badges already earned stay
  { id: 'brainbox', name: 'Brainbox', how: 'Get 8 or more right in a round of 10, with no lifelines', icon: 'book' },
  { id: 'nohelp', name: 'No help needed', how: 'Get every answer right in a round of 10 or more, with no lifelines', icon: 'key' },
  { id: 'wordsmith', name: 'Know-it-all', how: 'Answer 500 questions correctly', icon: 'pencil' },
  { id: 'expert', name: 'Expert', how: 'Answer 25 expert questions correctly', icon: 'magnifier' },
  { id: 'professor', name: 'Professor', how: 'Answer 100 expert questions correctly', icon: 'scroll' },
  { id: 'century', name: 'Century', how: 'Answer 100 questions correctly', icon: 'goblet' },
  { id: 'thousand', name: 'Thousand club', how: 'Answer 1,000 questions correctly', icon: 'coins' },
  { id: 'daily3', name: 'Regular', how: 'Play the daily challenge 3 days in a row', icon: 'lantern' },
  { id: 'daily7', name: 'Week streak', how: 'Play the daily challenge 7 days in a row', icon: 'hourglass' },
  { id: 'daily30', name: 'Month streak', how: 'Play the daily challenge 30 days in a row', icon: 'castle' },
  { id: 'dailyfan', name: 'Daily devotee', how: 'Play 50 daily challenges', icon: 'map' },
  { id: 'surfer', name: 'Channel surfer', how: 'Play 5 different quizzes', icon: 'screen' },
  { id: 'superfan', name: 'Superfan', how: 'Play every quiz on the site (any one football quiz and any one Barbie movie count)', icon: 'tower' },
  { id: 'devoted', name: 'Devoted', how: 'Finish 25 rounds of the same quiz', icon: 'flower' },
  { id: 'rounds50', name: 'Season ticket', how: 'Finish 50 rounds', icon: 'train' },
  { id: 'marathon', name: 'Marathon', how: 'Finish a round of 30 questions', icon: 'boot' },
  { id: 'football', name: 'Football fan', how: 'Finish 10 football rounds, in any competition', icon: 'cleat' },
  { id: 'globetrotter', name: 'Globetrotter', how: 'Play all ten football quizzes', icon: 'globe' },
  { id: 'naija', name: 'Naija ball', how: 'Finish 5 NPFL rounds', icon: 'stadium' },
  { id: 'unstoppable', name: 'Unstoppable', how: 'Get 20 answers right in a row', icon: 'car' },
  { id: 'lightning', name: 'Lightning', how: 'Get 10 answers right in one round, each in 3 seconds or less', icon: 'cloud' },
  { id: 'nightowl', name: 'Night owl', how: 'Finish a round between midnight and 5am', icon: 'tree' },
  { id: 'earlybird', name: 'Early bird', how: 'Finish a round between 5am and 7am', icon: 'teacup' },
  { id: 'collector', name: 'Collector', how: 'Earn 20 other badges', icon: 'net' },
  { id: 'survivor', name: 'Survivor', how: 'Reach 15 correct answers in survival', icon: 'shield' },
  { id: 'unbreakable', name: 'Unbreakable', how: 'Reach 30 correct answers in survival', icon: 'anchor' },
  { id: 'ironwill', name: 'Iron will', how: 'Reach 50 correct answers in survival', icon: 'mountain' },
  { id: 'mixer', name: 'Mix master', how: 'Finish a mixed round', icon: 'note' },
  { id: 'mixsurvivor', name: 'All-rounder', how: 'Reach 15 correct answers in mixed survival', icon: 'wheel' },
  { id: 'champion', name: 'Champion', how: 'Win a live battle', icon: 'medal' },
  { id: 'battles10', name: 'Battle-hardened', how: 'Play 10 live battles', icon: 'sword' },
  { id: 'trophies', name: 'Trophy cabinet', how: 'Win 10 live battles', icon: 'bigcup' },
  { id: 'challenger', name: 'Challenger', how: 'Send a friend a challenge link', icon: 'phone' },
  { id: 'giantkiller', name: 'Giant killer', how: "Beat a friend's challenge", icon: 'rock' },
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
  /** The last quizzes played, newest first (not mixed rounds). */
  recent: string[];
  /** Straight answers (typed or said) that were right. */
  typed: number;
  /** Challenge links sent. */
  challenges: number;
}

const KEY = 'ff-stats';

/** The football quizzes, plus 'football' for the shared football daily challenge. */
export const FOOTBALL_IDS = ['premier-league', 'champions-league', 'la-liga', 'serie-a', 'bundesliga', 'ligue-1', 'npfl', 'europa-league', 'euros', 'world-cup', 'football'];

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
    recent: s.recent ?? [],
    typed: s.typed ?? 0,
    challenges: s.challenges ?? 0,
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
export function recordRound(r: RoundResult, questions: { d: number }[], played: string[], allShows: { id: string; family?: string | { id: string } }[], mix = false, now?: Date): Badge[] {
  const s = stats();
  const fresh: Badge[] = [];
  s.shows = [...new Set([...s.shows, ...played])];
  s.correct += r.correct;
  s.rounds += 1;
  s.answered += r.log.length;
  s.bestStreak = Math.max(s.bestStreak, r.bestStreak);
  for (const id of played) s.per[id] = (s.per[id] || 0) + 1;
  if (!mix) s.recent = [...new Set([...played, ...s.recent])].slice(0, 6);
  s.expert += r.log.filter((l) => l.ok && questions[l.qi]?.d === 3).length;
  if (r.mode === 'type') s.typed += r.correct;
  if (r.kind === 'daily' && r.day && !s.days.includes(r.day)) s.days = [...s.days, r.day].slice(-400);

  const survival = r.kind === 'survival';
  const perfect = r.correct === r.total && !survival;
  award(s, 'first', fresh);
  if (r.total >= 10 && perfect) award(s, 'perfect', fresh);
  if (r.total >= 20 && perfect) award(s, 'flawless', fresh);
  if (r.bestStreak >= 10) award(s, 'onfire', fresh);
  if (r.log.filter((l) => l.ok && l.secs <= 3).length >= 5) award(s, 'quickdraw', fresh);
  const noLifelines = r.log.every((l) => !l.lifeline);
  if (!survival && r.total === 10 && r.correct >= 8 && noLifelines) award(s, 'brainbox', fresh);
  if (r.total >= 10 && perfect && noLifelines) award(s, 'nohelp', fresh);
  if (s.correct >= 500) award(s, 'wordsmith', fresh);
  if (s.expert >= 25) award(s, 'expert', fresh);
  if (s.expert >= 100) award(s, 'professor', fresh);
  if (s.correct >= 100) award(s, 'century', fresh);
  if (s.correct >= 1000) award(s, 'thousand', fresh);
  const streak = dailyStreak(s.days);
  if (streak >= 3) award(s, 'daily3', fresh);
  if (streak >= 7) award(s, 'daily7', fresh);
  if (streak >= 30) award(s, 'daily30', fresh);
  if (s.days.length >= 50) award(s, 'dailyfan', fresh);
  if (s.shows.length >= 5) award(s, 'surfer', fresh);
  // a family (football, the Barbie movies) counts once: playing any of its quizzes covers it
  const home = new Map(allShows.map((x) => [x.id, (typeof x.family === 'string' ? x.family : x.family?.id) ?? x.id]));
  const playedHomes = new Set(s.shows.map((id) => home.get(id) ?? id));
  if (allShows.length && [...new Set(home.values())].every((h) => playedHomes.has(h))) award(s, 'superfan', fresh);
  if (Math.max(0, ...Object.values(s.per)) >= 25) award(s, 'devoted', fresh);
  if (s.rounds >= 50) award(s, 'rounds50', fresh);
  if (r.total >= 30 && !survival) award(s, 'marathon', fresh);
  if (FOOTBALL_IDS.reduce((n, id) => n + (s.per[id] ?? 0), 0) >= 10) award(s, 'football', fresh);
  if (FOOTBALL_IDS.filter((id) => id !== 'football').every((id) => s.shows.includes(id))) award(s, 'globetrotter', fresh);
  if ((s.per.npfl ?? 0) >= 5) award(s, 'naija', fresh);
  if (r.bestStreak >= 20) award(s, 'unstoppable', fresh);
  if (r.log.filter((l) => l.ok && l.secs <= 3).length >= 10) award(s, 'lightning', fresh);
  const hour = (now ?? new Date()).getHours();
  if (hour < 5) award(s, 'nightowl', fresh);
  if (hour >= 5 && hour < 7) award(s, 'earlybird', fresh);
  if (survival && r.correct >= 15) award(s, 'survivor', fresh);
  if (survival && r.correct >= 30) award(s, 'unbreakable', fresh);
  if (survival && r.correct >= 50) award(s, 'ironwill', fresh);
  if (mix) award(s, 'mixer', fresh);
  if (mix && survival && r.correct >= 15) award(s, 'mixsurvivor', fresh);
  if (Object.keys(s.earned).filter((id) => id !== 'collector').length >= 20) award(s, 'collector', fresh);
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
  if (s.battles >= 10) award(s, 'battles10', fresh);
  if (s.wins >= 10) award(s, 'trophies', fresh);
  save(KEY, s);
  return fresh;
}

/** Records a challenge link you sent. */
export function recordChallengeMade(): Badge[] {
  const s = stats();
  const fresh: Badge[] = [];
  s.challenges += 1;
  award(s, 'challenger', fresh);
  save(KEY, s);
  return fresh;
}

/** Records how you did against a friend's challenge. */
export function recordChallengePlayed(won: boolean): Badge[] {
  const s = stats();
  const fresh: Badge[] = [];
  if (won) award(s, 'giantkiller', fresh);
  save(KEY, s);
  return fresh;
}

/** Badge pictures this device has unlocked for its profile. */
export function unlockedPictures(earned: Record<string, string> = stats().earned): string[] {
  return BADGES.filter((b) => earned[b.id]).map((b) => b.icon);
}

/** Records a battle win. */
export function recordBattleWin(): Badge[] {
  return recordBattleEnd(true);
}
