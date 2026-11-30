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
import ShareBar from './ShareBar';
import Switch from './Switch';
import Options from './Options';
import TimerFrame, { RING } from './TimerFrame';
import { FlameIcon, SpeechIcon, spokenQuestion } from './Game';
import { recordBattleWin, type Badge } from '@/lib/badges';
import { eligible, qid } from '@/lib/deck';
import { burst } from '@/lib/fx';
import { fitting, line, leadLine } from '@/lib/host';
import { recordAnswer, rememberName } from '@/lib/online';
import { randomId, shuffle } from '@/lib/random';
import { battlePoints, perRound, ROUND_LENGTHS } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { sfx } from '@/lib/sfx';
import { hush, say } from '@/lib/speech';
import { onlineReady, supabase } from '@/lib/supabase';
import { useCountdown } from '@/lib/useCountdown';
import type { Difficulty, Question, ShowConfig } from '@/lib/types';

const DURATION = 15000;
const REVEAL_PAUSE = 4500;
const COLORS = ['#ff6b5b', '#ffd23f', '#2fd8a6', '#8fd3ff', '#e879c6', '#ff9f43', '#a3e635', '#c4b5fd'];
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
}
interface Spec {
  qids: string[];
  opts: string[][];
  /** Team battles: who was on which team when it started. */
  teams?: Record<string, Team>;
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
  badges: Badge[];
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

function makeCode() {
  let c = '';
  for (let i = 0; i < 4; i++) c += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return c;
}

export default function Battle({ show, initialCode, onExit }: { show: ShowConfig; initialCode?: string; onExit: () => void }) {
  const settings = useSettings();
  const ringRef = useRef<SVGCircleElement>(null);
  const timer = useCountdown(ringRef, RING);
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const chRef = useRef<RealtimeChannel | null>(null);
  const qStart = useRef(0);
  const joinCheck = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // host-only bookkeeping
  const H = useRef({
    idx: -1,
    revealed: -1,
    answers: {} as Record<string, { choice: string; ms: number }>,
    totals: {} as Record<string, number>,
    spec: null as Spec | null,
    timer: undefined as ReturnType<typeof setTimeout> | undefined,
    // questions already played in this battle, so a rematch deals new ones
    played: new Set<string>(),
  }).current;
  const byId = useRef<Map<string, Question> | null>(null);
  if (!byId.current) byId.current = new Map(show.questions.map((q) => [qid(q), q]));

  const stateRef = useRef<State | null>(null);
  if (!stateRef.current) {
    const pid = randomId(12);
    stateRef.current = {
      pid,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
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
      badges: [],
    };
  }
  const s = stateRef.current;

  const send = (event: string, payload: object) => {
    void chRef.current?.send({ type: 'broadcast', event, payload });
  };

  const question = (i: number): Question | undefined => (s.spec ? byId.current!.get(s.spec.qids[i]) : undefined);
  const nameOf = (pid: string) => s.players.find((p) => p.pid === pid)?.name || 'Someone';
  // for lines with a player's name: a name not recorded yet is read as "Player 2" and so on
  const speak = (text: string) => say(text, undefined, { names: s.players.map((p) => p.name) });

  /** Tells everyone our name, team and (for the host) whether it's a team battle. */
  function track() {
    void chRef.current?.track({ pid: s.pid, name: s.name.trim().slice(0, 20), color: s.color, host: s.isHost, at: s.at, team: s.myTeam, teams: s.isHost ? s.teamsOn : undefined });
  }

  function joinTeam(t: Team) {
    if (s.myTeam === t) return;
    s.myTeam = t;
    rerender();
    track();
  }

  function setTeams(on: boolean) {
    s.teamsOn = on;
    if (on && !s.myTeam) s.myTeam = 'red';
    rerender();
    track();
  }

  // ---------- connecting ----------
  function connect(code: string, asHost: boolean) {
    const sb = supabase();
    if (!sb) return;
    const name = s.name.trim().slice(0, 20);
    if (!name) {
      s.error = 'Type your name first.';
      rerender();
      return;
    }
    updateSettings({ name });
    void rememberName(name);
    s.error = '';
    s.code = code;
    s.isHost = asHost;
    s.phase = 'connecting';
    s.hostSeen = asHost;
    rerender();
    const ch = sb.channel(`ff-${show.id}-${code}`, { config: { presence: { key: s.pid }, broadcast: { self: true } } });
    chRef.current = ch;

    ch.on('presence', { event: 'sync' }, () => {
      const st = ch.presenceState() as unknown as Record<string, Player[]>;
      s.players = Object.values(st)
        .map((arr) => arr[0])
        .filter(Boolean)
        .sort((a, b) => a.at - b.at);
      const hostP = s.players.find((p) => p.host);
      if (hostP) s.hostSeen = true;
      if (!s.isHost && s.hostSeen && !hostP) s.hostGone = true;
      if (!s.isHost) s.teamsOn = !!hostP?.teams;
      // a team battle and we haven't picked a team: alternate by joining order (host Red, next Blue, …)
      if (s.teamsOn && !s.myTeam && s.phase !== 'connecting') {
        const n = s.players.findIndex((p) => p.pid === s.pid);
        s.myTeam = n % 2 === 1 ? 'blue' : 'red';
        track();
      }
      rerender();
    });

    ch.on('broadcast', { event: 'spec' }, ({ payload }) => {
      s.spec = payload as Spec;
      s.totals = {};
      s.reveal = null;
      s.lateJoin = false;
      s.wants = new Set();
      s.badges = [];
      s.phase = 'ready';
      s.host = line(fitting(show.host.start.battle, s.spec.qids.length));
      sfx.go();
      rerender();
      if (getSettings().read) say(s.host);
    });

    ch.on('broadcast', { event: 'q' }, ({ payload }) => {
      const { i } = payload as { i: number };
      if (!s.spec) {
        s.lateJoin = true;
        rerender();
        return;
      }
      const q = question(i);
      if (!q) return;
      s.i = i;
      s.picked = null;
      s.answered = new Set();
      s.reveal = null;
      s.phase = 'question';
      s.host = leadLine(show.host, q.d, i, s.spec.qids.length);
      qStart.current = performance.now();
      timer.begin(DURATION / 1000, () => rerender());
      rerender();
      if (getSettings().read) say(`${s.host} ${spokenQuestion(q, s.spec.opts[i], 'mcq')}`);
    });

    ch.on('broadcast', { event: 'a' }, ({ payload }) => {
      const a = payload as { i: number; pid: string; choice: string; ms: number };
      if (a.i === s.i) {
        s.answered.add(a.pid);
        rerender();
      }
      if (s.isHost) hostCollect(a);
    });

    ch.on('broadcast', { event: 'reveal' }, ({ payload }) => {
      const r = payload as Reveal;
      if (!s.spec) return;
      timer.stop();
      hush();
      s.reveal = r;
      s.totals = r.totals;
      s.phase = 'reveal';
      const q = question(r.i);
      const mine = r.picks[s.pid];
      if (mine === r.correct) {
        sfx.ok();
        burst(document.querySelector('.opt.right'));
      } else sfx.bad();
      const right = Object.values(r.picks).filter((p) => p === r.correct).length;
      const everyone = Object.keys(r.picks).length;
      s.host =
        right === 0
          ? line(show.host.battle.nobody, { answer: q?.a || r.correct })
          : right === everyone && everyone > 1
            ? line(show.host.battle.everyone, { name: nameOf(r.fastest || '') })
            : line(show.host.battle.first, { name: nameOf(r.fastest || '') });
      rerender();
      if (getSettings().read) speak(s.host);
    });

    ch.on('broadcast', { event: 'end' }, ({ payload }) => {
      const { totals } = payload as { totals: Record<string, number> };
      if (!s.spec) return;
      timer.stop();
      s.totals = totals;
      s.phase = 'ended';
      const teams = teamScores(s.spec, totals);
      let won = false;
      if (teams) {
        const tie = teams.red === teams.blue;
        const best: Team = teams.red > teams.blue ? 'red' : 'blue';
        s.host = tie ? line(show.host.battle.tie) : line(show.host.battle.win, { name: TEAMS[best].name });
        won = !tie && s.spec.teams?.[s.pid] === best;
      } else {
        const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]);
        const tie = ranked.length > 1 && ranked[0][1] === ranked[1][1];
        s.host = tie ? line(show.host.battle.tie) : line(show.host.battle.win, { name: nameOf(ranked[0]?.[0] || '') });
        won = !tie && ranked[0]?.[0] === s.pid && (ranked[0]?.[1] || 0) > 0;
      }
      if (won) s.badges = recordBattleWin();
      sfx.fanfare();
      rerender();
      if (getSettings().read) speak(s.host);
    });

    ch.on('broadcast', { event: 'rematch-please' }, ({ payload }) => {
      const { pid } = payload as { pid: string };
      s.wants.add(pid);
      rerender();
    });

    ch.on('broadcast', { event: 'lobby' }, () => {
      timer.stop();
      s.spec = null;
      s.totals = {};
      s.reveal = null;
      s.lateJoin = false;
      s.wants = new Set();
      s.badges = [];
      s.phase = 'lobby';
      s.host = line(show.host.battle.lobby);
      rerender();
    });

    ch.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        s.at = Date.now();
        track();
        s.phase = 'lobby';
        rerender();
        if (!asHost) {
          joinCheck.current = setTimeout(() => {
            if (!s.hostSeen) {
              leave(`No battle found with code ${code}. Check the code and try again.`);
            }
          }, 5000);
        }
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        leave('Could not connect to the battle server. Check your internet and try again.');
      }
    });
  }

  function leave(error = '') {
    clearTimeout(H.timer);
    clearTimeout(joinCheck.current);
    timer.stop();
    hush();
    const ch = chRef.current;
    chRef.current = null;
    if (ch) {
      void ch.unsubscribe();
      supabase()?.removeChannel(ch);
    }
    Object.assign(s, { phase: 'setup', code: '', isHost: false, players: [], spec: null, reveal: null, totals: {}, hostSeen: false, hostGone: false, lateJoin: false, error, teamsOn: false, myTeam: undefined, wants: new Set(), badges: [] });
    H.played.clear();
    rerender();
  }

  // ---------- host logic ----------
  function hostStart() {
    const qids: string[] = [];
    const opts: string[][] = [];
    const need = perRound(getSettings().length);
    ([1, 2, 3] as Difficulty[]).forEach((d, k) => {
      // questions not played yet in this battle come first
      const pool = shuffle(eligible(show.questions, 'mcq', d));
      const fresh = pool.filter((i) => !H.played.has(qid(show.questions[i])));
      const used = pool.filter((i) => H.played.has(qid(show.questions[i])));
      for (const idx of [...fresh, ...used].slice(0, need[k])) {
        const q = show.questions[idx];
        qids.push(qid(q));
        opts.push(shuffle([q.a, ...q.w]));
      }
    });
    qids.forEach((id) => H.played.add(id));
    H.spec = { qids, opts };
    if (s.teamsOn) H.spec.teams = Object.fromEntries(s.players.map((p) => [p.pid, p.team ?? 'red']));
    H.totals = Object.fromEntries(s.players.map((p) => [p.pid, 0]));
    H.revealed = -1;
    send('spec', H.spec);
    clearTimeout(H.timer);
    H.timer = setTimeout(() => hostQuestion(0), 2600);
  }

  function hostQuestion(i: number) {
    H.idx = i;
    H.answers = {};
    send('q', { i, dur: DURATION });
    clearTimeout(H.timer);
    H.timer = setTimeout(() => hostReveal(i), DURATION + 1200);
  }

  function hostCollect(a: { i: number; pid: string; choice: string; ms: number }) {
    if (a.i !== H.idx || H.answers[a.pid] || H.revealed === a.i) return;
    H.answers[a.pid] = { choice: a.choice, ms: a.ms };
    const active = s.players.map((p) => p.pid);
    if (active.length && active.every((p) => H.answers[p])) {
      clearTimeout(H.timer);
      H.timer = setTimeout(() => hostReveal(a.i), 700);
    }
  }

  function hostReveal(i: number) {
    if (!H.spec || H.revealed === i) return;
    H.revealed = i;
    const q = byId.current!.get(H.spec.qids[i]);
    if (!q) return;
    const right = Object.entries(H.answers).filter(([, v]) => v.choice === q.a);
    const fastest = right.length ? right.reduce((a, b) => (b[1].ms < a[1].ms ? b : a))[0] : null;
    const gains: Record<string, number> = {};
    for (const [pid, v] of right) {
      gains[pid] = battlePoints(v.ms, DURATION, pid === fastest);
      H.totals[pid] = (H.totals[pid] || 0) + gains[pid];
    }
    const picks: Record<string, string | null> = {};
    for (const p of s.players) {
      picks[p.pid] = H.answers[p.pid]?.choice ?? null;
      if (!(p.pid in H.totals)) H.totals[p.pid] = 0;
    }
    send('reveal', { i, correct: q.a, picks, gains, totals: { ...H.totals }, fastest });
    clearTimeout(H.timer);
    H.timer = setTimeout(() => {
      if (i < H.spec!.qids.length - 1) hostQuestion(i + 1);
      else send('end', { totals: { ...H.totals } });
    }, REVEAL_PAUSE);
  }

  /** Same players, new questions, straight away. */
  function rematch() {
    clearTimeout(H.timer);
    hostStart();
  }

  function backToLobby() {
    clearTimeout(H.timer);
    send('lobby', {});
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
    if (q) void recordAnswer(show.id, qid(q), choice).catch(() => {});
    rerender();
  }

  useEffect(() => {
    return () => {
      clearTimeout(H.timer);
      clearTimeout(joinCheck.current);
      hush();
      const ch = chRef.current;
      chRef.current = null;
      if (ch) {
        void ch.unsubscribe();
        supabase()?.removeChannel(ch);
      }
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

  const shareUrl = typeof window !== 'undefined' && s.code ? `${window.location.origin}/${show.id}?battle=${s.code}` : '';
  const ranked = [...s.players].sort((a, b) => (s.totals[b.pid] || 0) - (s.totals[a.pid] || 0));
  const myTotal = s.totals[s.pid] || 0;

  if (s.phase === 'setup' || s.phase === 'connecting') {
    return (
      <section className="band">
        <div className="wrap narrow">
          <button type="button" className="pill back" onClick={onExit}>
            <BackIcon /> Back
          </button>
          <HostBubble host={show.host} text={s.host} />
          <div className="card panel">
            <h2 className="title">Battle a friend</h2>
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
                      s.codeInput = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
                      rerender();
                    }}
                  />
                  <button type="submit" className="btn" disabled={s.phase === 'connecting'}>
                    Join
                  </button>
                </div>
              </form>
            </div>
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
      <li key={p.pid}>
        <i style={{ background: p.color }} />
        <span>
          {p.name}
          {p.pid === s.pid ? ' (you)' : ''}
        </span>
        {p.host ? <small>Host</small> : null}
      </li>
    );
    return (
      <section className="band">
        <div className="wrap narrow">
          <button type="button" className="pill back" onClick={() => leave()}>
            <BackIcon /> Leave
          </button>
          <HostBubble host={show.host} text={s.lateJoin ? 'This battle has already started. You will play in the next round!' : s.host} />
          <div className="card panel lobby">
            <p className="code-label">Battle code</p>
            <p className="code">{s.code}</p>
            <div className="row center">
              <button
                type="button"
                className="btn"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(shareUrl);
                    s.copied = true;
                    rerender();
                    setTimeout(() => {
                      s.copied = false;
                      rerender();
                    }, 1800);
                  } catch {
                    /* clipboard blocked */
                  }
                }}
              >
                {s.copied ? 'Link copied!' : 'Copy invite link'}
              </button>
              {typeof navigator !== 'undefined' && 'share' in navigator ? (
                <button
                  type="button"
                  className="btn"
                  onClick={() => navigator.share({ title: 'Fan Frenzy battle', text: `Battle me on ${show.name} trivia! Code ${s.code}`, url: shareUrl }).catch(() => {})}
                >
                  Share
                </button>
              ) : null}
            </div>
            {s.isHost ? (
              <Switch
                id="teams-toggle"
                label="Play in teams"
                note="Team Red against Team Blue. Each team scores the average of its players' points."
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
              <div className="lengths" role="group" aria-label="Questions in this battle">
                <span>Questions</span>
                <div>
                  {ROUND_LENGTHS.map((n) => (
                    <button key={n} type="button" aria-pressed={settings.length === n} onClick={() => updateSettings({ length: n })}>
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            {s.isHost ? (
              <button type="button" className="btn btn-sun big" disabled={!canStart} onClick={hostStart}>
                {canStart ? 'Start the battle' : s.players.length < 2 ? 'Waiting for a friend to join…' : 'Each team needs a player'}
              </button>
            ) : (
              <p className="note">{s.teamsOn ? 'Team battle! Pick your team, then wait for the host to start.' : 'Waiting for the host to start…'}</p>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (s.phase === 'ended') {
    const top = ranked[0];
    const teams = teamScores(s.spec, s.totals);
    const winTeam: Team | null = teams && teams.red !== teams.blue ? (teams.red > teams.blue ? 'red' : 'blue') : null;
    const medal = (n: number) => ['🥇', '🥈', '🥉'][n] ?? `${n + 1}.`;
    const shareLines = teams
      ? [
          `⚔️ Fan Frenzy team battle · ${show.name}`,
          `🟥 ${TEAMS.red.name} ${teams.red.toLocaleString('en-US')} · 🟦 ${TEAMS.blue.name} ${teams.blue.toLocaleString('en-US')}`,
          winTeam ? `${TEAMS[winTeam].name} wins!` : "It's a draw!",
        ]
      : [`⚔️ Fan Frenzy battle · ${show.name}`, ...ranked.slice(0, 5).map((p, n) => `${medal(n)} ${p.name} ${(s.totals[p.pid] || 0).toLocaleString('en-US')}`)];
    const wanting = s.players.filter((p) => s.wants.has(p.pid));
    return (
      <section className="band">
        <div className="wrap narrow">
          <HostBubble host={show.host} text={s.host} />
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
                  <i style={{ background: teams && s.spec?.teams?.[p.pid] ? TEAMS[s.spec.teams[p.pid]].color : p.color }} />
                  <span className="who">
                    {p.name}
                    {p.pid === s.pid ? ' (you)' : ''}
                  </span>
                  <b>{(s.totals[p.pid] || 0).toLocaleString('en-US')}</b>
                </li>
              ))}
            </ol>
            <BadgeToast badges={s.badges} />
            {wanting.length ? (
              <p className="note">
                {wanting.map((p) => (p.pid === s.pid ? 'You' : p.name)).join(', ')} {wanting.length === 1 && wanting[0].pid !== s.pid ? 'wants' : 'want'} a rematch!
              </p>
            ) : null}
            <div className="row">
              {s.isHost ? (
                <>
                  <button type="button" className="btn btn-sun" disabled={s.players.length < 2} onClick={rematch}>
                    Rematch
                  </button>
                  <button type="button" className="btn" onClick={backToLobby}>
                    Change teams or length
                  </button>
                </>
              ) : (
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
            <ShareBar text={shareLines.join('\n')} path={`/${show.id}`} label="Share the result" />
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

        <HostBubble host={show.host} text={s.host} />

        {s.phase === 'ready' || !q ? (
          <div className="card panel center">
            <h2 className="title">Get ready!</h2>
            <p>{total} questions · 15 seconds each · fastest right answer gets a bonus</p>
            {s.spec?.teams?.[s.pid] ? <p>You&apos;re on <b>{TEAMS[s.spec.teams[s.pid]].name}</b>.</p> : null}
          </div>
        ) : (
          <div className="stage battle">
            <div className="side">
              <TimerFrame theme={show.theme} sprite={q.p} secs={timer.secs} hurry={timer.hurry && s.phase === 'question'} reading={false} ringRef={ringRef} />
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
                    <li key={p.pid}>
                      <i style={{ background: s.spec?.teams?.[p.pid] ? TEAMS[s.spec.teams[p.pid]].color : p.color }} />
                      <span className="who">
                        {p.name}
                        {p.pid === s.pid ? ' (you)' : ''}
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
                <button type="button" className="say" aria-label="Read this question aloud" onClick={() => say(spokenQuestion(q, opts, 'mcq'))}>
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

export function BackIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4l-6 6 6 6" />
    </svg>
  );
}
