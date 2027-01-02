export type Difficulty = 1 | 2 | 3;
export type Mode = 'mcq' | 'type';
export type RoundKind = 'solo' | 'daily' | 'survival' | 'challenge';
export type ThemeId = 'sea' | 'scroll' | 'wall' | 'dream' | 'night' | 'arcade' | 'hero' | 'cosmic' | 'stage' | 'lair' | 'paris' | 'castle' | 'upside' | 'candle' | 'sitter' | 'pizza' | 'bistro' | 'lantern' | 'lagoon' | 'voyage' | 'bamboo' | 'webcam' | 'court' | 'cafe' | 'frost' | 'lab' | 'yard' | 'gloom' | 'vault' | 'lake' | 'road' | 'wisteria' | 'diner' | 'arena' | 'concert' | 'charm' | 'crater' | 'metro' | 'play' | 'trail' | 'ward' | 'garden' | 'station' | 'silly' | 'jazz' | 'academy' | 'study' | 'kingdom' | 'street' | 'office' | FootballTheme;
/** The football quizzes share a stadium picture; each competition gets its own sky and colours. */
export type FootballTheme = 'floodlit' | 'starnight' | 'golden' | 'pitch' | 'sunset' | 'azure' | 'crimson' | 'riviera' | 'eagles' | 'amber' | 'continental';

export interface Question {
  d: Difficulty;
  q: string;
  a: string;
  alt?: string[];
  w: string[];
  p: string;
  f?: string;
  t?: 0;
  /** The day a question was added to a quiz that was already live ('2027-01-09'): it goes to the front of the daily's queue. */
  since?: string;
}

export interface Rank {
  title: string;
  line: string;
}

/** Everything the scripted host can say. {answer}, {streak}, {name}, {score}, {correct}, {total} are filled in. */
export interface HostPack {
  name: string;
  /** Which drawing appears beside the speech bubble (see components/HostAvatar.tsx). */
  avatar: 'lumi' | 'ember' | 'kestrel' | 'glimmer' | 'corvin' | 'bitsy' | 'zap' | 'encore' | 'gadget' | 'mimi' | 'pip' | 'jules' | 'kix' | 'bola' | 'spark' | 'quill' | 'static' | 'sprinkles' | 'bea' | 'pep' | 'colette' | 'wick' | 'ayo' | 'pinch' | 'mochi' | 'blip' | 'stretch' | 'mugsy' | 'clank' | 'quark' | 'digby' | 'drizzle' | 'tick' | 'nib' | 'zib' | 'ayame' | 'buttercup' | 'dinger' | 'beam' | 'mamo' | 'bao' | 'ledge' | 'rollo' | 'ruck' | 'pulse' | 'duchess' | 'glaze' | 'oddie' | 'remy' | 'tiffin' | 'blot' | 'wobble' | 'riff' | 'windsor';
  /** The recorded voice that reads for this host (a Kokoro voice id, see scripts/voice). */
  voice: string;
  greet: { morning: string[]; afternoon: string[]; evening: string[]; night: string[] };
  start: { solo: string[]; daily: string[]; battle: string[] };
  lead: { easy: string[]; tricky: string[]; expert: string[]; halfway: string[]; last: string[] };
  correct: {
    normal: string[];
    fast: string[];
    buzzer: string[];
    streak3: string[];
    streak5: string[];
    streak7: string[];
    comeback: string[];
    lifeline: string[];
  };
  wrong: { normal: string[]; close: string[]; timeout: string[]; skipped: string[]; streakBroken: string[] };
  lifeline: { fifty: string[]; crowd: string[]; crowdEmpty: string[]; hint: string[] };
  results: { perfect: string[]; zero: string[]; ranks: [string[], string[], string[], string[]] };
  battle: { lobby: string[]; first: string[]; nobody: string[]; everyone: string[]; win: string[]; tie: string[] };
}

export interface ShowConfig {
  id: string;
  name: string;
  kind: string;
  place: string;
  theme: ThemeId;
  questions: Question[];
  host: HostPack;
  /** Best to worst. */
  ranks: [Rank, Rank, Rank, Rank];
  /** Sprites for the results medal: top rank, second rank, everyone else. */
  medals: [string, string, string];
  /** Respellings that help the recorded voice say names, e.g. { Aang: 'Ahng' }. Only changes the recordings. */
  pronounce?: Record<string, string>;
  /**
   * Quizzes in a family (the football competitions, later the Marvel and DC films) share one daily
   * challenge and one daily leaderboard, drawn from all of their daily questions.
   */
  family?: { id: string; name: string };
  /**
   * Still in cinemas: the quiz page warns about spoilers, and its questions stay out of the family's daily and
   * out of "pick all" in mixed rounds. Take this off once people have had a couple of months to see it.
   */
  spoilers?: boolean;
}

export interface LogEntry {
  qi: number;
  given: string;
  ok: boolean;
  pts: number;
  secs: number;
  lifeline: boolean;
}

export interface RoundResult {
  show: string;
  mode: Mode;
  kind: RoundKind;
  day?: string;
  score: number;
  correct: number;
  total: number;
  bestStreak: number;
  log: LogEntry[];
  /** Solo rounds: the seed that shuffled the options, so a friend can get the very same round. */
  seed?: number;
  /** Challenge rounds: the challenge's code. */
  challenge?: string;
}
