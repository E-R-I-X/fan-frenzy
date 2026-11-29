'use client';
// Live head-to-head battles over Supabase Realtime (no database tables needed).
// The player who creates the battle is the "host": their device deals the questions,
// collects everyone's answers and announces results. Everyone else just plays.
import { useEffect, useReducer, useRef } from 'react';
import type { RealtimeChannel } from '@supabase/supabase-js';
import HostBubble from './HostBubble';
import Options from './Options';
import TimerFrame, { RING } from './TimerFrame';
import { FlameIcon, SpeechIcon, spokenQuestion } from './Game';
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

interface Player {
  pid: string;
  name: string;
  color: string;
  host: boolean;
  at: number;
}
interface Spec {
  qids: string[];
  opts: string[][];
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
      const hostHere = s.players.some((p) => p.host);
      if (hostHere) s.hostSeen = true;
      if (!s.isHost && s.hostSeen && !hostHere) s.hostGone = true;
      rerender();
    });

    ch.on('broadcast', { event: 'spec' }, ({ payload }) => {
      s.spec = payload as Spec;
      s.totals = {};
      s.reveal = null;
      s.lateJoin = false;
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
      const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]);
      const tie = ranked.length > 1 && ranked[0][1] === ranked[1][1];
      s.host = tie ? line(show.host.battle.tie) : line(show.host.battle.win, { name: nameOf(ranked[0]?.[0] || '') });
      sfx.fanfare();
      rerender();
      if (getSettings().read) speak(s.host);
    });

    ch.on('broadcast', { event: 'lobby' }, () => {
      timer.stop();
      s.spec = null;
      s.totals = {};
      s.reveal = null;
      s.lateJoin = false;
      s.phase = 'lobby';
      s.host = line(show.host.battle.lobby);
      rerender();
    });

    ch.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        await ch.track({ pid: s.pid, name, color: s.color, host: asHost, at: Date.now() });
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
    Object.assign(s, { phase: 'setup', code: '', isHost: false, players: [], spec: null, reveal: null, totals: {}, hostSeen: false, hostGone: false, lateJoin: false, error });
    rerender();
  }

  // ---------- host logic ----------
  function hostStart() {
    const qids: string[] = [];
    const opts: string[][] = [];
    const need = perRound(getSettings().length);
    ([1, 2, 3] as Difficulty[]).forEach((d, k) => {
      for (const idx of shuffle(eligible(show.questions, 'mcq', d)).slice(0, need[k])) {
        const q = show.questions[idx];
        qids.push(qid(q));
        opts.push(shuffle([q.a, ...q.w]));
      }
    });
    H.spec = { qids, opts };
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

  function rematch() {
    clearTimeout(H.timer);
    send('lobby', {});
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
    const canStart = s.isHost && s.players.length >= 2;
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
            <h3>Players ({s.players.length})</h3>
            <ul className="players">
              {s.players.map((p) => (
                <li key={p.pid}>
                  <i style={{ background: p.color }} />
                  <span>
                    {p.name}
                    {p.pid === s.pid ? ' (you)' : ''}
                  </span>
                  {p.host ? <small>Host</small> : null}
                </li>
              ))}
            </ul>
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
                {canStart ? 'Start the battle' : 'Waiting for a friend to join…'}
              </button>
            ) : (
              <p className="note">Waiting for the host to start…</p>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (s.phase === 'ended') {
    const top = ranked[0];
    return (
      <section className="band">
        <div className="wrap narrow">
          <HostBubble host={show.host} text={s.host} />
          <div className="card panel">
            <h2 className="title">Final scores</h2>
            <ol className="podium">
              {ranked.map((p, n) => (
                <li key={p.pid} className={p.pid === top?.pid ? 'win' : ''}>
                  <span className="place">{n + 1}</span>
                  <i style={{ background: p.color }} />
                  <span className="who">
                    {p.name}
                    {p.pid === s.pid ? ' (you)' : ''}
                  </span>
                  <b>{(s.totals[p.pid] || 0).toLocaleString('en-US')}</b>
                </li>
              ))}
            </ol>
            <div className="row">
              {s.isHost ? (
                <button type="button" className="btn btn-sun" onClick={rematch}>
                  Rematch
                </button>
              ) : (
                <p className="note">The host can start a rematch.</p>
              )}
              <button type="button" className="btn" onClick={() => { leave(); onExit(); }}>
                Leave battle
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ready / question / reveal
  const q = s.phase === 'ready' ? undefined : question(s.i);
  const opts = s.spec && s.phase !== 'ready' ? s.spec.opts[s.i] : [];
  const total = s.spec?.qids.length || 10;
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
        </div>

        <HostBubble host={show.host} text={s.host} />

        {s.phase === 'ready' || !q ? (
          <div className="card panel center">
            <h2 className="title">Get ready!</h2>
            <p>{total} questions · 15 seconds each · fastest right answer gets a bonus</p>
          </div>
        ) : (
          <div className="stage battle">
            <div className="side">
              <TimerFrame theme={show.theme} sprite={q.p} secs={timer.secs} hurry={timer.hurry && s.phase === 'question'} reading={false} ringRef={ringRef} />
              <ol className="scoreboard" aria-label="Scores">
                {ranked.map((p) => {
                  const gain = s.reveal?.gains[p.pid];
                  const pickNow = s.reveal?.picks[p.pid];
                  return (
                    <li key={p.pid}>
                      <i style={{ background: p.color }} />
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
