'use client';
// Live head-to-head battles over Supabase Realtime (no database tables needed).
// The player who creates the battle is the "host": their device deals the questions,
// collects everyone's answers and announces results. Everyone else just plays.
// Battles can be every player for themselves, or two teams (Red and Blue). A team's score is the
// average of its players' points, so a team of three can play a team of two fairly.
import { useEffect, useReducer, useRef, type CSSProperties } from 'react';
import type { RealtimeChannel } from '@supabase/supabase-js';
import BadgeToast from './BadgeToast';
import HostBubble from './HostBubble';
import BattlePicture from './BattlePicture';
import Switch from './Switch';
import Options from './Options';
import TimerFrame, { RING } from './TimerFrame';
import { FlameIcon, SpeechIcon, spokenQuestion } from './Game';
import Avatar from './Avatar';
import { logEvent } from '@/lib/analytics';
import { recordBattleEnd, type Badge } from '@/lib/badges';
import { avatarColor, getProfile, queueSync } from '@/lib/profile';
import { eligible, fillLevels, fitLength, mixRound, qid, roundCap } from '@/lib/deck';
import { burst } from '@/lib/fx';
import { fitting, line, leadLine } from '@/lib/host';
import { recordAnswer } from '@/lib/online';
import { randomId, shuffle } from '@/lib/random';
import { battlePoints, ROUND_LENGTHS } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { sfx } from '@/lib/sfx';
import { hush, preloadVoicePacks, say, setVoicePack } from '@/lib/speech';
import { load, save } from '@/lib/storage';
import { BackIcon, WhatsAppIcon } from './Icons';
import { findBattle, openDoor } from '@/lib/battlefind';
import type { BattlePicData } from '@/lib/battlepic';
import { cleanBattleCode, joinHref, onlyFamily } from '@/lib/battlepicks';
import { familyInfo } from '@/lib/families';
import { copyText, nativeShare, whatsappLink } from '@/lib/share';
import { shortName } from '@/lib/streaks';
import { onlineReady } from '@/lib/supabase';
import { battleClient } from '@/lib/supabase-full';
import { forgetBattle, savedBattle, SESSION_KEY } from '@/lib/battlesave';
import { useCountdown } from '@/lib/useCountdown';
import type { Difficulty, Question, ShowConfig, ThemeId } from '@/lib/types';

const DURATION = 15000;
const REVEAL_PAUSE = 4500;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

type Team = 'red' | 'blue';
const TEAMS: Record<Team, { name: string; color: string }> = {
  red: { name: 'Team Red', color: '#ff5c5c' },
  blue: { name: 'Team Blue', color: '#4aa8ff' },
};

interface Player {
  pid: string;
  name: string;
  color: string;
  host: boolean;
  at: number;
  team?: Team;
  /** Set by the host: this battle is played in teams. */
  teams?: boolean;
  /** Set by the host of a mixed battle: the quizzes in it. */
  mix?: string[];
  /** The player's profile picture. */
  av?: string;
  /** Set by the host: how many questions the battle will have. */
  len?: number;
}
interface Spec {
  /** Set when only some of the room play this round (a rematch some players turned down). */
  only?: string[];
  qids: string[];
  opts: string[][];
  /** Team battles: who was on which team when it started. */
  teams?: Record<string, Team>;
  /** Mixed battles: the quiz each question comes from. */
  shows?: string[];
}
interface Reveal {
  i: number;
  correct: string;
  picks: Record<string, string | null>;
  gains: Record<string, number>;
  totals: Record<string, number>;
  fastest: string | null;
}
type Phase = 'setup' | 'connecting' | 'lobby' | 'ready' | 'question' | 'reveal' | 'ended';

interface State {
  pid: string;
  color: string;
  name: string;
  codeInput: string;
  code: string;
  isHost: boolean;
  phase: Phase;
  players: Player[];
  spec: Spec | null;
  i: number;
  picked: string | null;
  answered: Set<string>;
  reveal: Reveal | null;
  totals: Record<string, number>;
  host: string;
  error: string;
  hostSeen: boolean;
  hostGone: boolean;
  lateJoin: boolean;
  copied: boolean;
  at: number;
  teamsOn: boolean;
  myTeam: Team | undefined;
  wants: Set<string>;
  /** The host's chosen number of questions, as players in the lobby see it. */
  hostLen?: number;
  /** Host: a rematch invite is out; who has said yes and no. */
  rematch: { yes: Set<string>; no: Set<string> } | null;
  /** Player: the host has invited everyone to a rematch of this many questions. */
  invite: { by: string; n: number } | null;
  inviteAnswer: 'yes' | 'no' | null;
  /** Host: why the last rematch didn't start. */
  rematchMsg: string;
  badges: Badge[];
  /** Mixed battles: the quizzes picked by the host. */
  mix: string[];
  /** Everyone in the battle, including players who dropped out a moment ago. */
  roster: Record<string, Player>;
  /** Players who dropped out, and since when. */
  away: Record<string, number>;
  /** Connected at least once. */
  joined: boolean;
  reconnecting: boolean;
}

/** Each team's score: the average of its players' points. */
function teamScores(spec: Spec | null, totals: Record<string, number>): Record<Team, number> | null {
  if (!spec?.teams) return null;
  const out = { red: 0, blue: 0 } as Record<Team, number>;
  (['red', 'blue'] as Team[]).forEach((t) => {
    const ids = Object.keys(spec.teams!).filter((pid) => spec.teams![pid] === t);
    out[t] = ids.length ? Math.round(ids.reduce((n, pid) => n + (totals[pid] || 0), 0) / ids.length) : 0;
  });
  return out;
}

/** Players who drop out (switching apps, a weak signal) keep their place this long. */
const GRACE = 120000;

interface HostState {
  spec: Spec | null;
  totals: Record<string, number>;
  idx: number;
  revealed: number;
  played: string[];
  ended: boolean;
  lastReveal: Reveal | null;
  qAt: number;
}

/** What's kept on the device so a player (or the host) can come back after the page is closed or reloaded. */
export interface Saved {
  room: string;
  code: string;
  pid: string;
  name: string;
  color: string;
  isHost: boolean;
  at: number;
  team?: Team;
  teamsOn: boolean;
  mix: string[];
  savedAt: number;
  hostState?: HostState;
}

/** Everything a player needs to catch up after reconnecting. */
interface Snapshot {
  for: string | null;
  spec: Spec | null;
  totals: Record<string, number>;
  i: number;
  phase: 'lobby' | 'ready' | 'question' | 'reveal' | 'ended';
  reveal: Reveal | null;
  /** Milliseconds left on an open question. */
  left: number;
}

/** Puts ?battle=CODE in the address, so reopening the page (or the browser reloading it) goes straight back in. */
function setBattleParam(code: string | null) {
  try {
    const url = new URL(window.location.href);
    if (code) url.searchParams.set('battle', code);
    else url.searchParams.delete('battle');
    url.searchParams.delete('join');
    window.history.replaceState(window.history.state, '', url);
  } catch {
    /* not available */
  }
}

function makeCode() {
  let c = '';
  for (let i = 0; i < 4; i++) c += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return c;
}

/**
 * `show` is the quiz, or for a mixed battle a config with id 'mix'. In a mixed battle the host passes
 * the quizzes they picked in `mixIds`; players who join learn them from the host.
 */
export default function Battle({
  show,
  initialCode,
  start = false,
  onExit,
  mixIds = [],
  onTheme,
  allShows = [],
}: {
  show: ShowConfig;
  initialCode?: string;
  /** Open a new battle room straight away ("Battle your friends" on the home page). */
  start?: boolean;
  onExit: () => void;
  mixIds?: string[];
  /** Every quiz, for mixed battles (the mixed round page passes them; a quiz page only needs its own). */
  allShows?: ShowConfig[];
  onTheme?: (theme: ThemeId | 'hub') => void;
}) {
  const settings = useSettings();
  const room = show.id;
  const isMix = room === 'mix';
  const ringRef = useRef<SVGCircleElement>(null);
  const timer = useCountdown(ringRef, RING);
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const chRef = useRef<RealtimeChannel | null>(null);
  /** The host's side of joining by code alone (lib/battlefind.ts). */
  const doorRef = useRef<RealtimeChannel | null>(null);
  const qStart = useRef(0);
  const joinCheck = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const retry = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ticker = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const hiddenAt = useRef(0);
  const wake = useRef<WakeLockSentinel | null>(null);
  // host-only bookkeeping
  const H = useRef({
    idx: -1,
    revealed: -1,
    answers: {} as Record<string, { choice: string; ms: number }>,
    totals: {} as Record<string, number>,
    spec: null as Spec | null,
    timer: undefined as ReturnType<typeof setTimeout> | undefined,
    // questions already played in this battle ("show|qid"), so a rematch deals new ones
    played: new Set<string>(),
    ended: false,
    lastReveal: null as Reveal | null,
    qAt: 0,
  }).current;
  // every question this battle could use, by "show|qid"
  const lookup = useRef<Map<string, Question> | null>(null);
  if (!lookup.current) {
    const m = new Map<string, Question>();
    for (const sh of isMix ? allShows : [show]) for (const q of sh.questions) m.set(`${sh.id}|${qid(q)}`, q);
    lookup.current = m;
  }

  const stateRef = useRef<State | null>(null);
  if (!stateRef.current) {
    stateRef.current = {
      pid: randomId(12),
      // the colour of your profile picture, so you look the same everywhere
      color: avatarColor(getProfile().color),
      name: getSettings().name,
      codeInput: (initialCode || '').toUpperCase().slice(0, 4),
      code: '',
      isHost: false,
      phase: 'setup',
      players: [],
      spec: null,
      i: 0,
      picked: null,
      answered: new Set(),
      reveal: null,
      totals: {},
      host: line(show.host.battle.lobby),
      error: '',
      hostSeen: false,
      hostGone: false,
      lateJoin: false,
      copied: false,
      at: 0,
      teamsOn: false,
      myTeam: undefined,
      wants: new Set(),
      rematch: null,
      invite: null,
      inviteAnswer: null,
      rematchMsg: '',
      badges: [],
      mix: mixIds,
      roster: {},
      away: {},
      joined: false,
      reconnecting: false,
    };
  }
  const s = stateRef.current;

  const send = (event: string, payload: object) => {
    void chRef.current?.send({ type: 'broadcast', event, payload });
  };

  const byId = (id: string) => allShows.find((x) => x.id === id);
  /** The quiz a question comes from (always this quiz, except in mixed battles). */
  const ownerId = (spec: Spec | null, i: number) => spec?.shows?.[i] ?? (isMix ? '' : show.id);
  const owner = (i: number): ShowConfig => (isMix ? (byId(ownerId(s.spec, i)) ?? home()) : show);
  /** Who hosts the lobby and the final scores: in a mixed battle, the first quiz picked. */
  const home = (): ShowConfig => (isMix ? (byId(s.mix[0]) ?? show) : show);
  const specQuestion = (spec: Spec | null, i: number): Question | undefined => (spec ? lookup.current!.get(`${ownerId(spec, i)}|${spec.qids[i]}`) : undefined);
  const question = (i: number) => specQuestion(s.spec, i);
  const nameOf = (pid: string) => s.players.find((p) => p.pid === pid)?.name || 'Someone';
  const isAway = (pid: string) => !!s.away[pid];
  /** The number of questions the host has picked (a small quiz caps it). */
  const battleLen = () => (isMix ? getSettings().length : fitLength(show.questions, 'mcq', getSettings().length));
  /** Whether a player is in the round being played (team battles list their teams; rematches their joiners). */
  const inRound = (spec: Spec | null, pid: string) => (spec?.teams ? pid in spec.teams : !spec?.only || spec.only.includes(pid));

  /** Reads a line in a quiz host's voice. Lines with names read an unrecorded name as "Player 2" and so on. */
  function speakAs(from: ShowConfig, text: string) {
    if (!getSettings().read) return;
    if (isMix) setVoicePack(from.host.voice);
    say(text, undefined, { names: s.players.map((p) => p.name) });
  }

  /** Tells everyone our name, team and (for the host) whether it's a team battle and which quizzes are mixed. */
  function track() {
    void chRef.current?.track({
      pid: s.pid,
      name: s.name.trim().slice(0, 20),
      color: s.color,
      host: s.isHost,
      at: s.at,
      team: s.myTeam,
      teams: s.isHost ? s.teamsOn : undefined,
      mix: s.isHost && isMix ? s.mix : undefined,
      av: getProfile().avatar,
      len: s.isHost ? battleLen() : undefined,
    });
  }

  function persist() {
    if (!s.code) return;
    const saved: Saved = {
      room,
      code: s.code,
      pid: s.pid,
      name: s.name.trim().slice(0, 20),
      color: s.color,
      isHost: s.isHost,
      at: s.at,
      team: s.myTeam,
      teamsOn: s.teamsOn,
      mix: s.mix,
      savedAt: Date.now(),
      hostState: s.isHost
        ? { spec: H.spec, totals: H.totals, idx: H.idx, revealed: H.revealed, played: [...H.played], ended: H.ended, lastReveal: H.lastReveal, qAt: H.qAt }
        : undefined,
    };
    save(SESSION_KEY, saved);
  }

  function joinTeam(t: Team) {
    if (s.myTeam === t) return;
    s.myTeam = t;
    rerender();
    track();
    persist();
  }

  function setTeams(on: boolean) {
    s.teamsOn = on;
    if (on && !s.myTeam) s.myTeam = 'red';
    rerender();
    track();
    persist();
  }

  // ---------- keeping the phone awake and the connection alive ----------
  async function keepAwake() {
    try {
      if (wake.current || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
      const lock = await navigator.wakeLock.request('screen');
      wake.current = lock;
      lock.addEventListener('release', () => {
        if (wake.current === lock) wake.current = null;
      });
    } catch {
      /* not allowed (low battery and so on) */
    }
  }

  function letSleep() {
    const lock = wake.current;
    wake.current = null;
    void lock?.release().catch(() => {});
  }

  function dropChannel() {
    const ch = chRef.current;
    chRef.current = null;
    if (ch) {
      void ch.unsubscribe();
      battleClient()?.removeChannel(ch);
    }
    if (doorRef.current) void battleClient()?.removeChannel(doorRef.current);
    doorRef.current = null;
  }

  /** After a dropped connection: try again (only while the page is on screen). */
  function scheduleReconnect(delay = 2500) {
    clearTimeout(retry.current);
    retry.current = setTimeout(() => {
      if (!s.code || s.phase === 'setup') return;
      if (String(chRef.current?.state) === 'joined' && !s.reconnecting) return;
      if (document.visibilityState === 'hidden') return;
      connect(s.code, s.isHost, true);
    }, delay);
  }

  /** Players who drop out stay listed (as "away") for a while, so they can come straight back. */
  function updateRoster(present: Player[] | null) {
    const now = Date.now();
    if (present) {
      const here = new Set(present.map((p) => p.pid));
      for (const p of present) {
        s.roster[p.pid] = p;
        delete s.away[p.pid];
      }
      for (const pid of Object.keys(s.roster)) if (!here.has(pid) && !s.away[pid]) s.away[pid] = now;
    }
    for (const [pid, since] of Object.entries(s.away))
      if (now - since > GRACE) {
        delete s.away[pid];
        delete s.roster[pid];
      }
    s.players = Object.values(s.roster).sort((a, b) => a.at - b.at);
    const hostP = s.players.find((p) => p.host);
    if (hostP) s.hostSeen = true;
    if (!s.isHost && s.hostSeen && !hostP) s.hostGone = true;
    if (!s.isHost && hostP) {
      s.teamsOn = !!hostP.teams;
      s.hostLen = hostP.len;
      if (hostP.mix?.length) s.mix = hostP.mix;
    }
    // a team battle and we haven't picked a team: alternate by joining order (host Red, next Blue, …)
    if (s.teamsOn && !s.myTeam && s.joined) {
      const n = s.players.findIndex((p) => p.pid === s.pid);
      s.myTeam = n % 2 === 1 ? 'blue' : 'red';
      track();
      persist();
    }
  }

  // ---------- what everyone's screen does ----------
  function openQuestion(i: number, leftMs: number, quiet: boolean) {
    const q = question(i);
    if (!q || !s.spec) return;
    const from = owner(i);
    s.i = i;
    s.picked = null;
    s.answered = new Set();
    s.reveal = null;
    s.phase = 'question';
    s.lateJoin = false;
    s.host = leadLine(from.host, q.d, i, s.spec.qids.length);
    qStart.current = performance.now() - (DURATION - leftMs);
    timer.begin(leftMs / 1000, () => rerender());
    onTheme?.(from.theme);
    rerender();
    if (!quiet) speakAs(from, `${s.host} ${spokenQuestion(q, s.spec.opts[i], 'mcq')}`);
  }

  function applyReveal(r: Reveal, quiet: boolean) {
    if (!s.spec) return;
    timer.stop();
    if (!quiet) hush();
    s.reveal = r;
    s.i = r.i;
    s.totals = r.totals;
    s.phase = 'reveal';
    const q = question(r.i);
    const from = owner(r.i);
    onTheme?.(from.theme);
    const right = Object.values(r.picks).filter((p) => p === r.correct).length;
    const everyone = Object.keys(r.picks).length;
    s.host =
      right === 0
        ? line(from.host.battle.nobody, { answer: q?.a || r.correct })
        : right === everyone && everyone > 1
          ? line(from.host.battle.everyone, { name: nameOf(r.fastest || '') })
          : line(from.host.battle.first, { name: nameOf(r.fastest || '') });
    rerender();
    if (quiet) return;
    if (r.picks[s.pid] === r.correct) {
      sfx.ok();
      burst(document.querySelector('.opt.right'));
    } else sfx.bad();
    speakAs(from, s.host);
  }

  function showEnd(totals: Record<string, number>, quiet: boolean) {
    if (!s.spec) return;
    timer.stop();
    s.totals = totals;
    s.phase = 'ended';
    s.lateJoin = false;
    const from = home();
    onTheme?.(from.theme);
    const teams = teamScores(s.spec, totals);
    let won = false;
    if (teams) {
      const tie = teams.red === teams.blue;
      const best: Team = teams.red > teams.blue ? 'red' : 'blue';
      s.host = tie ? line(from.host.battle.tie) : line(from.host.battle.win, { name: TEAMS[best].name });
      won = !tie && s.spec.teams?.[s.pid] === best;
    } else {
      const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]);
      const tie = ranked.length > 1 && ranked[0][1] === ranked[1][1];
      s.host = tie ? line(from.host.battle.tie) : line(from.host.battle.win, { name: nameOf(ranked[0]?.[0] || '') });
      won = !tie && ranked[0]?.[0] === s.pid && (ranked[0]?.[1] || 0) > 0;
    }
    if (!quiet) {
      s.badges = recordBattleEnd(won);
      queueSync();
      logEvent('battle_end', { show: room, mode: 'mcq', n: Object.keys(totals).length, score: totals[s.pid] || 0, won, info: { teams: !!teams } });
    }
    rerender();
    if (quiet) return;
    sfx.fanfare();
    speakAs(from, s.host);
  }

  function toLobby() {
    timer.stop();
    s.rematch = null;
    s.invite = null;
    s.inviteAnswer = null;
    s.rematchMsg = '';
    s.spec = null;
    s.totals = {};
    s.reveal = null;
    s.lateJoin = false;
    s.wants = new Set();
    s.badges = [];
    s.phase = 'lobby';
    s.host = line(home().host.battle.lobby);
    onTheme?.('hub');
    rerender();
  }

  // ---------- connecting ----------
  function connect(code: string, asHost: boolean, resume = false) {
    const sb = battleClient();
    if (!sb) return;
    const name = s.name.trim().slice(0, 20);
    if (!name) {
      s.error = 'Type your name first.';
      rerender();
      return;
    }
    if (!resume) {
      updateSettings({ name });
      s.hostSeen = asHost;
      s.phase = 'connecting';
      logEvent(asHost ? 'battle_host' : 'battle_join', { show: room });
    } else if (s.phase === 'setup') s.phase = 'connecting';
    s.error = '';
    s.code = code;
    s.isHost = asHost;
    s.hostGone = false;
    s.reconnecting = resume;
    rerender();
    dropChannel();
    setBattleParam(code);
    persist();
    if (isMix) preloadVoicePacks([...new Set(s.mix.map((id) => byId(id)?.host.voice).filter((v): v is string => !!v))]);

    const ch = sb.channel(`ff-${room}-${code}`, { config: { presence: { key: s.pid }, broadcast: { self: true } } });
    chRef.current = ch;
    const mine = () => chRef.current === ch;

    ch.on('presence', { event: 'sync' }, () => {
      if (!mine()) return;
      const st = ch.presenceState() as unknown as Record<string, Player[]>;
      updateRoster(Object.values(st).map((arr) => arr[0]).filter(Boolean));
      // someone who left can't answer a rematch invite
      if (s.isHost && s.rematch) checkRematch();
      rerender();
    });

    ch.on('broadcast', { event: 'spec' }, ({ payload }) => {
      if (!mine()) return;
      s.spec = payload as Spec;
      if (s.spec.shows?.length) preloadVoicePacks([...new Set(s.spec.shows.map((id) => byId(id)?.host.voice).filter((v): v is string => !!v))]);
      s.totals = {};
      s.reveal = null;
      s.lateJoin = !inRound(s.spec, s.pid);
      s.wants = new Set();
      s.rematch = null;
      s.invite = null;
      s.inviteAnswer = null;
      s.rematchMsg = '';
      s.badges = [];
      s.phase = s.lateJoin ? 'lobby' : 'ready';
      s.host = line(fitting(home().host.start.battle, s.spec.qids.length));
      sfx.go();
      rerender();
      speakAs(home(), s.host);
    });

    ch.on('broadcast', { event: 'q' }, ({ payload }) => {
      if (!mine()) return;
      const { i } = payload as { i: number };
      if (!s.spec || s.lateJoin || !inRound(s.spec, s.pid)) {
        s.lateJoin = true;
        rerender();
        return;
      }
      openQuestion(i, DURATION, false);
    });

    ch.on('broadcast', { event: 'a' }, ({ payload }) => {
      if (!mine()) return;
      const a = payload as { i: number; pid: string; choice: string; ms: number };
      if (a.i === s.i) {
        s.answered.add(a.pid);
        rerender();
      }
      if (s.isHost) hostCollect(a);
    });

    ch.on('broadcast', { event: 'reveal' }, ({ payload }) => {
      if (mine()) applyReveal(payload as Reveal, false);
    });

    ch.on('broadcast', { event: 'end' }, ({ payload }) => {
      if (mine()) showEnd((payload as { totals: Record<string, number> }).totals, false);
    });

    ch.on('broadcast', { event: 'rematch-invite' }, ({ payload }) => {
      if (!mine() || s.isHost) return;
      const r = payload as { pid: string; n: number };
      s.invite = { by: nameOf(r.pid), n: r.n };
      s.inviteAnswer = null;
      rerender();
    });

    ch.on('broadcast', { event: 'rematch-answer' }, ({ payload }) => {
      if (!mine() || !s.isHost || !s.rematch) return;
      const r = payload as { pid: string; yes: boolean };
      (r.yes ? s.rematch.yes : s.rematch.no).add(r.pid);
      (r.yes ? s.rematch.no : s.rematch.yes).delete(r.pid);
      checkRematch();
    });

    ch.on('broadcast', { event: 'rematch-cancel' }, () => {
      if (!mine() || s.isHost) return;
      s.invite = null;
      s.inviteAnswer = null;
      rerender();
    });

    ch.on('broadcast', { event: 'rematch-please' }, ({ payload }) => {
      if (!mine()) return;
      s.wants.add((payload as { pid: string }).pid);
      rerender();
    });

    ch.on('broadcast', { event: 'lobby' }, () => {
      if (mine()) toLobby();
    });

    // someone (re)connected and wants to catch up
    ch.on('broadcast', { event: 'sync-please' }, ({ payload }) => {
      if (mine() && s.isHost) send('state', snapshot((payload as { pid: string }).pid));
    });

    ch.on('broadcast', { event: 'state' }, ({ payload }) => {
      if (!mine() || s.isHost) return;
      const st = payload as Snapshot;
      if (st.for && st.for !== s.pid) return;
      if (!st.spec || st.phase === 'lobby') {
        if (s.phase !== 'lobby' || s.lateJoin) toLobby();
        return;
      }
      const inIt = st.spec.teams ? s.pid in st.spec.teams : s.pid in st.totals;
      if (!inIt) {
        // joined after the start: play in the next round
        s.lateJoin = true;
        if (s.phase === 'connecting') s.phase = 'lobby';
        rerender();
        return;
      }
      s.spec = st.spec;
      s.totals = st.totals;
      if (st.phase === 'ended') showEnd(st.totals, true);
      else if (st.phase === 'reveal' && st.reveal) applyReveal(st.reveal, true);
      else if (st.phase === 'question' && st.left > 2000) {
        if (s.phase !== 'question' || s.i !== st.i) openQuestion(st.i, st.left, true);
      } else if (s.phase !== 'question') {
        s.phase = 'ready';
        s.i = st.i;
        rerender();
      }
    });

    // a code from a different quiz's battle: go to that one instead of saying there's nothing there
    if (!asHost && !resume)
      void findBattle(sb, code, 5500).then((found) => {
        if (mine() && !s.hostSeen && typeof found === 'object' && found.room !== room) {
          forgetBattle();
          window.location.assign(joinHref(found.room, code));
        }
      });

    ch.subscribe((status) => {
      if (!mine()) return;
      if (status === 'SUBSCRIBED') {
        const first = !s.joined;
        s.joined = true;
        s.reconnecting = false;
        if (!s.at) s.at = Date.now();
        track();
        persist();
        void keepAwake();
        if (s.phase === 'connecting') s.phase = 'lobby';
        if (s.isHost) {
          doorRef.current ??= openDoor(sb, code, room);
          if (!first || resume) hostResume();
        } else send('sync-please', { pid: s.pid });
        if (first && !asHost) {
          clearTimeout(joinCheck.current);
          joinCheck.current = setTimeout(
            () => {
              if (s.hostSeen) return;
              if (resume) leave('That battle has finished.');
              else leave(`No battle found with code ${code}. Check the code and try again.`);
            },
            resume ? 20000 : 6000,
          );
        }
        clearInterval(ticker.current);
        ticker.current = setInterval(() => {
          updateRoster(null);
          persist();
          rerender();
        }, 5000);
        rerender();
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        if (!s.joined) {
          if (status !== 'CLOSED') leave('Could not connect to the battle server. Check your internet and try again.');
          return;
        }
        // we were in the battle: keep our place and try again
        s.reconnecting = true;
        rerender();
        scheduleReconnect();
      }
    });
  }

  /** Leaves the battle for good (the Leave buttons). */
  function leave(error = '') {
    clearTimeout(H.timer);
    clearTimeout(joinCheck.current);
    clearTimeout(retry.current);
    clearInterval(ticker.current);
    timer.stop();
    hush();
    letSleep();
    dropChannel();
    forgetBattle();
    setBattleParam(null);
    Object.assign(s, {
      phase: 'setup',
      code: '',
      isHost: false,
      players: [],
      spec: null,
      reveal: null,
      totals: {},
      hostSeen: false,
      hostGone: false,
      lateJoin: false,
      error,
      teamsOn: false,
      myTeam: undefined,
      wants: new Set(),
      badges: [],
      roster: {},
      away: {},
      joined: false,
      reconnecting: false,
      at: 0,
    });
    Object.assign(H, { idx: -1, revealed: -1, answers: {}, totals: {}, spec: null, ended: false, lastReveal: null, qAt: 0 });
    H.played.clear();
    onTheme?.('hub');
    rerender();
  }

  // ---------- host logic ----------
  function snapshot(forPid: string | null): Snapshot {
    const phase: Snapshot['phase'] = !H.spec ? 'lobby' : H.ended ? 'ended' : H.idx < 0 ? 'ready' : H.revealed === H.idx ? 'reveal' : 'question';
    return {
      for: forPid,
      spec: H.spec,
      totals: { ...H.totals },
      i: Math.max(0, H.idx),
      phase,
      reveal: phase === 'reveal' ? H.lastReveal : null,
      left: phase === 'question' ? Math.max(0, DURATION - (Date.now() - H.qAt)) : 0,
    };
  }

  /** The host came back (reconnected, or reopened the page): bring everyone up to date and carry on. */
  function hostResume() {
    clearTimeout(H.timer);
    if (!H.spec || H.ended) {
      send('state', snapshot(null));
      if (H.spec && H.ended) {
        s.spec = H.spec;
        showEnd(H.totals, true);
      }
      return;
    }
    s.spec = H.spec;
    s.totals = { ...H.totals };
    if (H.idx >= 0 && H.revealed === H.idx) {
      // between questions: show the last answer again, then the next question
      send('state', snapshot(null));
      if (H.lastReveal) applyReveal(H.lastReveal, true);
      H.timer = setTimeout(() => (H.idx < H.spec!.qids.length - 1 ? hostQuestion(H.idx + 1) : hostEnd()), REVEAL_PAUSE);
    } else {
      // a question was open (or about to be): ask it again with a fresh clock
      hostQuestion(Math.max(0, H.idx));
    }
  }

  function hostStart(only?: Set<string>) {
    const playing = only ? s.players.filter((p) => only.has(p.pid)) : s.players;
    const qids: string[] = [];
    const opts: string[][] = [];
    const shows: string[] = [];
    const length = isMix ? getSettings().length : fitLength(show.questions, 'mcq', getSettings().length);
    if (isMix) {
      const banks = s.mix.map(byId).filter((b): b is ShowConfig => !!b);
      const offsets = banks.map((_, k) => banks.slice(0, k).reduce((n, b) => n + b.questions.length, 0));
      const ids = mixRound(banks, 'mcq', length, Math.random, (b, j) => H.played.has(`${banks[b].id}|${qid(banks[b].questions[j])}`));
      for (const g of ids) {
        const b = offsets.findLastIndex((o) => g >= o);
        const q = banks[b].questions[g - offsets[b]];
        shows.push(banks[b].id);
        qids.push(qid(q));
        opts.push(shuffle([q.a, ...q.w]));
      }
    } else {
      // questions not played yet in this battle come first; a small quiz tops up a short level from the others
      const used = (i: number) => H.played.has(`${show.id}|${qid(show.questions[i])}`);
      const pools = ([1, 2, 3] as Difficulty[]).map((d) => {
        const pool = shuffle(eligible(show.questions, 'mcq', d));
        return [...pool.filter((i) => !used(i)), ...pool.filter(used)];
      });
      for (const idx of fillLevels(pools, length)) {
        const q = show.questions[idx];
        qids.push(qid(q));
        opts.push(shuffle([q.a, ...q.w]));
      }
    }
    qids.forEach((id, k) => H.played.add(`${isMix ? shows[k] : show.id}|${id}`));
    H.spec = { qids, opts };
    if (isMix) H.spec.shows = shows;
    if (s.teamsOn) H.spec.teams = Object.fromEntries(playing.map((p) => [p.pid, p.team ?? 'red']));
    else if (only) H.spec.only = playing.map((p) => p.pid);
    H.totals = Object.fromEntries(playing.map((p) => [p.pid, 0]));
    H.idx = -1;
    H.revealed = -1;
    H.ended = false;
    H.lastReveal = null;
    send('spec', H.spec);
    persist();
    logEvent('battle_start', { show: room, mode: 'mcq', n: playing.length, info: { teams: !!s.teamsOn, mix: isMix, questions: qids.length } });
    clearTimeout(H.timer);
    H.timer = setTimeout(() => hostQuestion(0), 2600);
  }

  function hostQuestion(i: number) {
    H.idx = i;
    H.answers = {};
    H.qAt = Date.now();
    send('q', { i, dur: DURATION });
    persist();
    clearTimeout(H.timer);
    H.timer = setTimeout(() => hostReveal(i), DURATION + 1200);
  }

  function hostCollect(a: { i: number; pid: string; choice: string; ms: number }) {
    if (a.i !== H.idx || H.answers[a.pid] || H.revealed === a.i) return;
    H.answers[a.pid] = { choice: a.choice, ms: a.ms };
    // don't wait for players who have dropped out
    const active = s.players.filter((p) => !isAway(p.pid) && inRound(H.spec, p.pid)).map((p) => p.pid);
    if (active.length && active.every((p) => H.answers[p])) {
      clearTimeout(H.timer);
      H.timer = setTimeout(() => hostReveal(a.i), 700);
    }
  }

  function hostReveal(i: number) {
    if (!H.spec || H.revealed === i) return;
    const q = specQuestion(H.spec, i);
    if (!q) return;
    H.revealed = i;
    const right = Object.entries(H.answers).filter(([, v]) => v.choice === q.a);
    const fastest = right.length ? right.reduce((a, b) => (b[1].ms < a[1].ms ? b : a))[0] : null;
    const gains: Record<string, number> = {};
    for (const [pid, v] of right) {
      gains[pid] = battlePoints(v.ms, DURATION, pid === fastest);
      H.totals[pid] = (H.totals[pid] || 0) + gains[pid];
    }
    const picks: Record<string, string | null> = {};
    for (const p of s.players) {
      if (!inRound(H.spec, p.pid)) continue;
      picks[p.pid] = H.answers[p.pid]?.choice ?? null;
      if (!(p.pid in H.totals)) H.totals[p.pid] = 0;
    }
    H.lastReveal = { i, correct: q.a, picks, gains, totals: { ...H.totals }, fastest };
    send('reveal', H.lastReveal);
    persist();
    clearTimeout(H.timer);
    H.timer = setTimeout(() => {
      if (i < H.spec!.qids.length - 1) hostQuestion(i + 1);
      else hostEnd();
    }, REVEAL_PAUSE);
  }

  function hostEnd() {
    H.ended = true;
    send('end', { totals: { ...H.totals } });
    persist();
  }

  /** Asks everyone for a rematch; it starts once they've all answered (see checkRematch). */
  function rematch() {
    if (s.rematch) return;
    s.rematch = { yes: new Set([s.pid]), no: new Set() };
    s.rematchMsg = '';
    send('rematch-invite', { pid: s.pid, n: battleLen() });
    rerender();
    checkRematch();
  }

  /** Host: start the rematch once every player still here has answered; cancel it if under two said yes. */
  function checkRematch() {
    const r = s.rematch;
    if (!r) return;
    const here = s.players.filter((p) => !isAway(p.pid));
    // a player who asked for a rematch has already said yes
    for (const p of here) if (s.wants.has(p.pid) && !r.no.has(p.pid)) r.yes.add(p.pid);
    if (here.some((p) => !r.yes.has(p.pid) && !r.no.has(p.pid))) {
      rerender();
      return;
    }
    const yes = new Set(here.filter((p) => r.yes.has(p.pid)).map((p) => p.pid));
    s.rematch = null;
    if (yes.size >= 2) {
      clearTimeout(H.timer);
      hostStart(yes);
      return;
    }
    const said = here.filter((p) => r.no.has(p.pid)).map((p) => p.name);
    s.rematchMsg = `${said.join(' and ') || 'Nobody'} said no thanks, so there's no rematch this time.`;
    send('rematch-cancel', {});
    rerender();
  }

  function cancelRematch() {
    s.rematch = null;
    send('rematch-cancel', {});
    rerender();
  }

  function answerInvite(yes: boolean) {
    s.inviteAnswer = yes ? 'yes' : 'no';
    send('rematch-answer', { pid: s.pid, yes });
    rerender();
  }

  function backToLobby() {
    clearTimeout(H.timer);
    H.spec = null;
    H.ended = false;
    H.idx = -1;
    H.revealed = -1;
    send('lobby', {});
    persist();
  }

  function askRematch() {
    if (s.wants.has(s.pid)) return;
    send('rematch-please', { pid: s.pid });
  }

  // ---------- playing ----------
  function pick(choice: string) {
    if (s.picked || s.phase !== 'question' || !s.spec) return;
    s.picked = choice;
    sfx.lock();
    const q = question(s.i);
    send('a', { i: s.i, pid: s.pid, choice, ms: Math.round(performance.now() - qStart.current) });
    if (q) void recordAnswer(owner(s.i).id, qid(q), choice).catch(() => {});
    rerender();
  }

  useEffect(() => {
    // came back to a battle this device was in (the page was closed, reloaded or reopened)
    const saved = savedBattle(room);
    if (saved && !start && (!initialCode || initialCode.toUpperCase() === saved.code)) {
      Object.assign(s, {
        pid: saved.pid,
        color: saved.color,
        name: saved.name,
        isHost: saved.isHost,
        at: saved.at,
        myTeam: saved.team,
        teamsOn: saved.teamsOn,
        mix: saved.mix?.length ? saved.mix : s.mix,
        hostSeen: saved.isHost,
      });
      const hs = saved.hostState;
      if (saved.isHost && hs) {
        Object.assign(H, { spec: hs.spec, totals: hs.totals, idx: hs.idx, revealed: hs.revealed, ended: hs.ended, lastReveal: hs.lastReveal, qAt: hs.qAt });
        H.played = new Set(hs.played);
      }
      connect(saved.code, saved.isHost, true);
    }
    // typed the code on the home page: straight in, for a player who already has a name
    else if (initialCode?.length === 4 && s.name.trim() && !getSettings().autoName && new URLSearchParams(window.location.search).has('join')) connect(initialCode.toUpperCase(), false);
    // a new room opens at once, unless friends wouldn't know who it is: then the name is asked for first
    if (start && s.name.trim() && !getSettings().autoName) connect(makeCode(), true);

    const onVisible = () => {
      if (document.visibilityState === 'hidden') {
        hiddenAt.current = Date.now();
        return;
      }
      if (!s.code) return;
      void keepAwake();
      const away = hiddenAt.current ? Date.now() - hiddenAt.current : 0;
      hiddenAt.current = 0;
      // after a while in the background the connection is usually stale: make a fresh one straight away
      if (away > 15000) connect(s.code, s.isHost, true);
      else scheduleReconnect(3000);
    };
    const onOnline = () => s.code && scheduleReconnect(500);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onOnline);
    window.addEventListener('pageshow', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('pageshow', onVisible);
      clearTimeout(H.timer);
      clearTimeout(joinCheck.current);
      clearTimeout(retry.current);
      clearInterval(ticker.current);
      hush();
      letSleep();
      // leaving this screen without pressing Leave keeps the battle saved, so it can be rejoined
      dropChannel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- screens ----------
  if (!onlineReady) {
    return (
      <section className="band">
        <div className="wrap narrow">
          <div className="card panel">
            <h2 className="title">Battles need Supabase</h2>
            <p>Live battles use a free Supabase project. Add your Supabase URL and key to the site&apos;s environment variables (see the README), then redeploy.</p>
            <button type="button" className="btn btn-sun" onClick={onExit}>
              Back
            </button>
          </div>
        </div>
      </section>
    );
  }

  const shareUrl = typeof window !== 'undefined' && s.code ? `${window.location.origin}/${room}?battle=${s.code}` : '';
  const family = isMix ? familyInfo(onlyFamily(s.mix, (id) => byId(id)?.family?.id)) : undefined;
  const title = family ? family.name : isMix ? 'Mixed battle' : show.name;
  const canNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const inviteText = isMix && !family ? 'Battle me in a Fan Frenzy mixed round! ⚔️ Tap to join:' : `Battle me on ${family ? family.word : shortName(show.name)} trivia in Fan Frenzy! ⚔️ Tap to join:`;
  const hostP = s.players.find((p) => p.host);
  const banner = s.reconnecting ? (
    <p className="conn" role="status">
      Reconnecting…
    </p>
  ) : !s.isHost && hostP && isAway(hostP.pid) ? (
    <p className="conn" role="status">
      Waiting for {hostP.name} to come back…
    </p>
  ) : null;
  const awayTag = (p: Player) => (isAway(p.pid) ? <small className="awaytag">away</small> : null);
  const ranked = [...s.players].sort((a, b) => (s.totals[b.pid] || 0) - (s.totals[a.pid] || 0));
  const myTotal = s.totals[s.pid] || 0;

  if (s.phase === 'connecting' && s.reconnecting) {
    return (
      <section className="band">
        <div className="wrap narrow">
          <HostBubble host={home().host} text={s.host} />
          <div className="card panel center">
            <h2 className="title">Rejoining battle {s.code}…</h2>
            <p>Hang on, you&apos;re keeping your place.</p>
            <button type="button" className="btn" onClick={() => leave()}>
              Leave battle
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (s.phase === 'setup' || s.phase === 'connecting') {
    return (
      <section className="band">
        <div className="wrap narrow">
          <button type="button" className="pill back" onClick={onExit}>
            <BackIcon /> Back
          </button>
          <HostBubble host={home().host} text={s.host} />
          <div className="card panel">
            <h2 className="title">Battle your friends</h2>
            <p>Everyone gets the same question at the same moment. Right answers score, the fastest right answer scores extra.</p>
            <label className="field" htmlFor="battle-name">
              <span>Your name</span>
              <input
                id="battle-name"
                value={s.name}
                maxLength={20}
                autoComplete="nickname"
                placeholder="e.g. Toyo"
                onChange={(e) => {
                  s.name = e.target.value;
                  rerender();
                }}
              />
            </label>
            {start ? (
              <button
                type="button"
                className="btn btn-sun big"
                disabled={s.phase === 'connecting' || !s.name.trim()}
                onClick={() => {
                  updateSettings({ autoName: false });
                  connect(makeCode(), true);
                }}
              >
                Open the battle room
              </button>
            ) : initialCode?.length === 4 && !s.error ? (
              // came from a friend's invite: one button, not a choice
              <button
                type="button"
                className="btn btn-sun big"
                disabled={s.phase === 'connecting' || !s.name.trim()}
                onClick={() => {
                  updateSettings({ autoName: false });
                  connect(initialCode.toUpperCase(), false);
                }}
              >
                Join battle {initialCode.toUpperCase()}
              </button>
            ) : (
              <div className="split">
                <div>
                  <h3>Start a new battle</h3>
                  <button type="button" className="btn btn-sun" disabled={s.phase === 'connecting'} onClick={() => connect(makeCode(), true)}>
                    Create battle
                  </button>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (s.codeInput.length === 4) connect(s.codeInput, false);
                    else {
                      s.error = 'Battle codes have 4 letters.';
                      rerender();
                    }
                  }}
                >
                  <h3>Join with a code</h3>
                  <div className="row">
                    <label className="sr" htmlFor="battle-code">
                      Battle code
                    </label>
                    <input
                      id="battle-code"
                      className="code-input"
                      value={s.codeInput}
                      maxLength={4}
                      autoCapitalize="characters"
                      placeholder="ABCD"
                      onChange={(e) => {
                        s.codeInput = cleanBattleCode(e.target.value);
                        rerender();
                      }}
                    />
                    <button type="submit" className="btn" disabled={s.phase === 'connecting'}>
                      Join
                    </button>
                  </div>
                </form>
              </div>
            )}
            {s.phase === 'connecting' ? <p className="note">Connecting…</p> : null}
            {s.error ? <p className="error">{s.error}</p> : null}
          </div>
        </div>
      </section>
    );
  }

  if (s.hostGone) {
    return (
      <section className="band">
        <div className="wrap narrow">
          <div className="card panel">
            <h2 className="title">The host left</h2>
            <p>The player who started this battle has gone. Start a new one to keep playing.</p>
            <button type="button" className="btn btn-sun" onClick={() => leave()}>
              New battle
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (s.phase === 'lobby' || s.lateJoin) {
    const teamOf = (p: Player): Team => p.team ?? 'red';
    const bothTeams = s.players.some((p) => teamOf(p) === 'red') && s.players.some((p) => teamOf(p) === 'blue');
    const canStart = s.isHost && s.players.length >= 2 && (!s.teamsOn || bothTeams);
    const playerRow = (p: Player) => (
      <li key={p.pid} className={isAway(p.pid) ? 'away' : ''}>
        <Dot p={p} bg={p.color} />
        <span>
          {p.name}
          {p.pid === s.pid ? ' (you)' : ''}
        </span>
        {p.host ? <small>Host</small> : null}
        {awayTag(p)}
      </li>
    );
    return (
      <section className="band">
        <div className="wrap narrow">
          <button type="button" className="pill back" onClick={() => leave()}>
            <BackIcon /> Leave
          </button>
          <HostBubble host={home().host} text={s.lateJoin ? 'This battle has already started. You will play in the next round!' : s.host} />
          {banner}
          <div className="card panel lobby">
            <p className="code-label">Battle code</p>
            <p className="code">{s.code}</p>
            {isMix && s.mix.length ? (
              <p className="mixlist">
                <b>Quizzes in this battle:</b> {family ? `every ${family.word} quiz` : s.mix.map((id) => byId(id)?.name).filter(Boolean).join(', ')}
              </p>
            ) : null}
            <a className={`btn big${s.players.length < 2 ? ' btn-sun' : ''}`} href={whatsappLink(inviteText, shareUrl)} target="_blank" rel="noopener noreferrer" onClick={() => logEvent('share', { show: room, info: { via: 'whatsapp', what: 'battle' } })}>
              <WhatsAppIcon size={26} /> Invite on WhatsApp
            </a>
            <p className="asname center">
              <button
                type="button"
                className="linkbtn"
                onClick={async () => {
                  const r = await nativeShare(inviteText, shareUrl, 'Fan Frenzy battle');
                  if (r === 'cancelled') return;
                  if (!r && !(await copyText(shareUrl))) return;
                  logEvent('share', { show: room, info: { via: r ? 'native' : 'copy', what: 'battle' } });
                  if (r) return;
                  s.copied = true;
                  rerender();
                  setTimeout(() => {
                    s.copied = false;
                    rerender();
                  }, 1800);
                }}
              >
                {s.copied ? 'Link copied!' : canNative ? 'other apps' : 'copy the link'}
              </button>
            </p>
            {s.isHost ? (
              <Switch
                id="teams-toggle"
                label="Play in teams"
                note="Team Red against Team Blue"
                checked={s.teamsOn}
                onChange={setTeams}
              />
            ) : null}
            {s.teamsOn ? (
              <div className="teams">
                {(['red', 'blue'] as Team[]).map((t) => {
                  const members = s.players.filter((p) => teamOf(p) === t);
                  return (
                    <div key={t} className="teamcol" style={{ '--team': TEAMS[t].color } as CSSProperties}>
                      <h3>
                        {TEAMS[t].name} ({members.length})
                      </h3>
                      <ul className="players">{members.map(playerRow)}</ul>
                      {s.myTeam !== t ? (
                        <button type="button" className="btn" onClick={() => joinTeam(t)}>
                          Join {TEAMS[t].name}
                        </button>
                      ) : (
                        <p className="note">You&apos;re on this team</p>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                <h3>Players ({s.players.length})</h3>
                <ul className="players">{s.players.map(playerRow)}</ul>
              </>
            )}
            {s.isHost ? (
              <div className="bt-len">
                <b id="bt-len-label">How many questions?</b>
                <div className="lengths" role="group" aria-labelledby="bt-len-label">
                  <div>
                    {ROUND_LENGTHS.filter((n) => isMix || n <= roundCap(show.questions, 'mcq')).map((n) => (
                      <button
                        key={n}
                        type="button"
                        aria-pressed={battleLen() === n}
                        onClick={() => {
                          updateSettings({ length: n });
                          // friends in the lobby see the new number
                          setTimeout(track, 0);
                        }}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : s.hostLen ? (
              <p className="bt-count">
                <b>{s.hostLen} questions</b> · the host picks
              </p>
            ) : null}
            {s.isHost ? (
              <button type="button" className="btn btn-sun big" disabled={!canStart} onClick={() => hostStart()}>
                {canStart ? `Start the battle · ${battleLen()} questions` : s.players.length < 2 ? 'Waiting for a friend to join…' : 'Each team needs a player'}
              </button>
            ) : (
              <p className="note">{s.teamsOn ? 'Team battle! Pick your team, then wait for the host to start.' : 'Waiting for the host to start…'}</p>
            )}
          </div>
          <PointsCard />
        </div>
      </section>
    );
  }

  if (s.phase === 'ended') {
    const top = ranked[0];
    const teams = teamScores(s.spec, s.totals);
    const winTeam: Team | null = teams && teams.red !== teams.blue ? (teams.red > teams.blue ? 'red' : 'blue') : null;
    const played = ranked.filter((p) => p.pid in s.totals);
    const names = (t: Team) => played.filter((p) => s.spec?.teams?.[p.pid] === t).map((p) => p.name).join(', ');
    const result: BattlePicData = {
      title: family ? family.name.replace(/ Movies$/, '') : isMix ? 'Mixed' : shortName(show.name),
      teams: !!teams,
      faces: teams
        ? (['red', 'blue'] as Team[]).sort((x, y) => teams[y] - teams[x]).map((t) => ({ name: TEAMS[t].name, score: teams[t], color: TEAMS[t].color, who: names(t) }))
        : played.map((p) => ({ name: p.name, score: s.totals[p.pid] || 0, color: p.color, av: p.av })),
    };
    const wanting = s.players.filter((p) => s.wants.has(p.pid));
    return (
      <section className="band">
        <div className="wrap narrow">
          <HostBubble host={home().host} text={s.host} />
          {banner}
          <div className="card panel">
            <h2 className="title">Final scores</h2>
            {teams ? (
              <ol className="teamresult">
                {(['red', 'blue'] as Team[])
                  .sort((a, b) => teams[b] - teams[a])
                  .map((t) => (
                    <li key={t} className={winTeam === t ? 'win' : ''} style={{ '--team': TEAMS[t].color } as CSSProperties}>
                      <span className="who">
                        {TEAMS[t].name}
                        {s.spec?.teams?.[s.pid] === t ? <small>Your team</small> : null}
                      </span>
                      <b>{teams[t].toLocaleString('en-US')}</b>
                    </li>
                  ))}
              </ol>
            ) : null}
            {teams ? <p className="note teamnote">Team scores are the average points per player.</p> : null}
            <ol className="podium">
              {ranked.map((p, n) => (
                <li key={p.pid} className={!teams && p.pid === top?.pid ? 'win' : ''}>
                  <span className="place">{n + 1}</span>
                  <Dot p={p} bg={teams && s.spec?.teams?.[p.pid] ? TEAMS[s.spec.teams[p.pid]].color : p.color} />
                  <span className="who">
                    {p.name}
                    {p.pid === s.pid ? ' (you)' : ''}
                  </span>
                  <b>{(s.totals[p.pid] || 0).toLocaleString('en-US')}</b>
                </li>
              ))}
            </ol>
            <BadgeToast badges={s.badges} />
            {wanting.length && !s.rematch && !s.invite ? (
              <p className="note">
                {wanting.map((p) => (p.pid === s.pid ? 'You' : p.name)).join(', ')} {wanting.length === 1 && wanting[0].pid !== s.pid ? 'wants' : 'want'} a rematch!
              </p>
            ) : null}
            {s.isHost && s.rematch ? (
              <div className="rm-invite" role="status">
                <b>Rematch asked for</b>
                <ul className="rm-ready">
                  {s.players
                    .filter((p) => !isAway(p.pid))
                    .map((p) => {
                      const yes = s.rematch!.yes.has(p.pid) || (s.wants.has(p.pid) && !s.rematch!.no.has(p.pid));
                      const no = s.rematch!.no.has(p.pid);
                      return (
                        <li key={p.pid}>
                          <span className={yes ? 'ok' : no ? 'nope' : 'wait'} aria-hidden="true">
                            {yes ? '✓' : no ? '✗' : '…'}
                          </span>{' '}
                          {p.pid === s.pid ? `${p.name} (you)` : yes ? `${p.name} is in` : no ? `${p.name} said no thanks` : `${p.name} is deciding`}
                        </li>
                      );
                    })}
                </ul>
                <span>It starts as soon as everyone has answered. Anyone who says no thanks sits it out.</span>
              </div>
            ) : null}
            {!s.isHost && s.invite && s.inviteAnswer !== 'no' ? (
              <div className="rm-invite" role="alertdialog" aria-label="Rematch invite">
                <b>{s.invite.by} wants a rematch!</b>
                <span>
                  Same players, new questions · {s.invite.n} questions
                </span>
                {s.inviteAnswer === 'yes' ? (
                  <span>You&apos;re in! Waiting for the others…</span>
                ) : (
                  <div className="row">
                    <button type="button" className="btn btn-sun" onClick={() => answerInvite(true)}>
                      Join the rematch
                    </button>
                    <button type="button" className="btn" onClick={() => answerInvite(false)}>
                      No thanks
                    </button>
                  </div>
                )}
              </div>
            ) : null}
            {!s.isHost && s.inviteAnswer === 'no' ? <p className="note">You&apos;re sitting this rematch out.</p> : null}
            {s.isHost && s.rematchMsg && !s.rematch ? <p className="note">{s.rematchMsg}</p> : null}
            <div className="row">
              {s.isHost ? (
                s.rematch ? (
                  <button type="button" className="btn" onClick={cancelRematch}>
                    Cancel rematch
                  </button>
                ) : (
                  <>
                    <button type="button" className="btn btn-sun" disabled={s.players.length < 2} onClick={rematch}>
                      Rematch
                    </button>
                    <button type="button" className="btn" onClick={backToLobby}>
                      Change teams or length
                    </button>
                  </>
                )
              ) : s.invite ? null : (
                <button type="button" className="btn btn-sun" disabled={s.wants.has(s.pid)} onClick={askRematch}>
                  {s.wants.has(s.pid) ? 'Asked for a rematch' : 'Ask for a rematch'}
                </button>
              )}
              <button
                type="button"
                className="btn"
                onClick={() => {
                  leave();
                  onExit();
                }}
              >
                Leave battle
              </button>
            </div>
            <BattlePicture show={home()} data={result} page={`/${family ? family.id : room}`} />
          </div>
        </div>
      </section>
    );
  }

  // ready / question / reveal
  const q = s.phase === 'ready' ? undefined : question(s.i);
  const opts = s.spec && s.phase !== 'ready' ? s.spec.opts[s.i] : [];
  const total = s.spec?.qids.length || 10;
  const liveTeams = teamScores(s.spec, s.totals);
  return (
    <section className="band">
      <div className="wrap">
        <div className="hud">
          <button type="button" className="pill" onClick={() => leave()}>
            Leave
          </button>
          <div className="dots" data-many={total > 15 ? '' : undefined} aria-label={`Question ${s.i + 1} of ${total}`}>
            {Array.from({ length: total }, (_, k) => (
              <i key={k} className={k < s.i || (k === s.i && s.phase === 'reveal') ? 'ok' : k === s.i && s.phase === 'question' ? 'now' : ''} />
            ))}
          </div>
          <button
            type="button"
            className={`pill${settings.read ? ' on' : ''}`}
            aria-pressed={settings.read}
            aria-label="Read questions aloud"
            onClick={() => {
              updateSettings({ read: !settings.read });
              if (settings.read) hush();
            }}
          >
            <SpeechIcon />
            <span className="rl">Read aloud</span>
          </button>
          <div className="pill">
            You <b>{myTotal.toLocaleString('en-US')}</b>
          </div>
          {s.spec?.teams?.[s.pid] ? (
            <div className="pill teampill" style={{ '--team': TEAMS[s.spec.teams[s.pid]].color } as CSSProperties}>
              {TEAMS[s.spec.teams[s.pid]].name}
            </div>
          ) : null}
        </div>

        <HostBubble host={q ? owner(s.i).host : home().host} text={s.host} />
        {banner}

        {s.phase === 'ready' || !q ? (
          <div className="card panel center">
            <h2 className="title">Get ready!</h2>
            <p>
              {total} questions · 15 seconds each · fastest right answer gets a bonus
              {isMix ? ' · each question asked by its own host' : ''}
            </p>
            {s.spec?.teams?.[s.pid] ? <p>You&apos;re on <b>{TEAMS[s.spec.teams[s.pid]].name}</b>.</p> : null}
          </div>
        ) : (
          <div className="stage battle">
            <div className="side">
              <TimerFrame theme={owner(s.i).theme} sprite={q.p} secs={timer.secs} hurry={timer.hurry && s.phase === 'question'} reading={false} ringRef={ringRef} />
              {liveTeams ? (
                <div className="teamstrip" aria-label="Team scores">
                  {(['red', 'blue'] as Team[]).map((t) => (
                    <span key={t} style={{ '--team': TEAMS[t].color } as CSSProperties}>
                      {TEAMS[t].name} <b>{liveTeams[t].toLocaleString('en-US')}</b>
                    </span>
                  ))}
                </div>
              ) : null}
              <ol className="scoreboard" aria-label="Scores">
                {ranked.map((p) => {
                  const gain = s.reveal?.gains[p.pid];
                  const pickNow = s.reveal?.picks[p.pid];
                  return (
                    <li key={p.pid} className={isAway(p.pid) ? 'away' : ''}>
                      <Dot p={p} bg={s.spec?.teams?.[p.pid] ? TEAMS[s.spec.teams[p.pid]].color : p.color} />
                      <span className="who">
                        {p.name}
                        {p.pid === s.pid ? ' (you)' : ''}
                        {awayTag(p)}
                      </span>
                      {s.phase === 'question' ? <small>{s.answered.has(p.pid) ? 'Locked in' : 'Thinking…'}</small> : null}
                      {s.phase === 'reveal' ? <small className={gain ? 'up' : ''}>{gain ? `+${gain}` : pickNow ? 'Wrong' : 'No answer'}</small> : null}
                      <b>{(s.totals[p.pid] || 0).toLocaleString('en-US')}</b>
                      {s.reveal?.fastest === p.pid ? <FlameIcon /> : null}
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="qcard card">
              <div className="qhead">
                <h2 className="qtext">{q.q}</h2>
                <button type="button" className="say" aria-label="Read this question aloud" onClick={() => {
                    if (isMix) setVoicePack(owner(s.i).host.voice);
                    say(spokenQuestion(q, opts, 'mcq'));
                  }}>
                  <SpeechIcon />
                </button>
              </div>
              <Options
                opts={opts}
                correct={s.reveal?.correct}
                picked={s.phase === 'reveal' ? (s.reveal?.picks[s.pid] ?? null) : s.picked}
                reveal={s.phase === 'reveal'}
                disabled={s.phase === 'reveal' || timer.secs === 0}
                onPick={(o) => pick(o)}
              />
              <p className="note">
                {s.phase === 'question'
                  ? s.picked
                    ? 'Locked in! Waiting for everyone else…'
                    : timer.secs === 0
                      ? "Time's up!"
                      : 'Fastest right answer wins a bonus.'
                  : s.i === total - 1
                    ? 'Final scores coming up…'
                    : 'Next question coming up…'}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/** A player's picture in the lobby and scoreboards (a plain dot for players on older versions). */
function Dot({ p, bg }: { p: Player; bg: string }) {
  return p.av ? <Avatar name={p.av} color={bg} size="xs" /> : <i style={{ background: bg }} />;
}

/** In the lobby: how battle points work (lib/scoring.ts battlePoints). */
function PointsCard() {
  return (
    <div className="card panel">
      <h2 className="sub">How points work</h2>
      <ul className="bt-rules">
        <li>
          <span aria-hidden="true">✅</span>
          <b>Right answer</b>
          <em>100</em>
        </li>
        <li>
          <span aria-hidden="true">⚡</span>
          <b>Faster answer</b>
          <em>up to +100</em>
        </li>
        <li>
          <span aria-hidden="true">🔥</span>
          <b>First to get it right</b>
          <em>+50</em>
        </li>
        <li>
          <span aria-hidden="true">❌</span>
          <b>Wrong or too slow</b>
          <em>0</em>
        </li>
      </ul>
      <p className="note">Answer right and fast. The quickest right answer on each question gets the bonus.</p>
    </div>
  );
}
