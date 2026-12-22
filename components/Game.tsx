'use client';
// A solo, daily or survival round: a timer, lifelines, the host, read-aloud and voice answers.
// Mixed rounds pass ownerOf, so each question is hosted (and read) by its own show's host.
import { useEffect, useReducer, useRef } from 'react';
import AnswerSheet, { type SheetInfo } from './AnswerSheet';
import HostBubble from './HostBubble';
import MicButton from './MicButton';
import Options from './Options';
import ReportQuestion from './ReportQuestion';
import TimerFrame, { RING } from './TimerFrame';
import { useBackGuard } from '@/lib/nav';
import { checkAnswer, hintOf, isClose, matchSpokenOption } from '@/lib/answer';
import { markSeen, qid } from '@/lib/deck';
import { burst, shake } from '@/lib/fx';
import { fitting, leadLine, line, reactLine } from '@/lib/host';
import { crowdStats, recordAnswer } from '@/lib/online';
import { shuffle } from '@/lib/random';
import { bonusLeft, DIFFICULTY_NAMES, MODES, multiplier, points } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { sfx } from '@/lib/sfx';
import { canListen, hush, listen, preloadSpeech, say, setVoicePack } from '@/lib/speech';
import { onlineReady } from '@/lib/supabase';
import { useCountdown } from '@/lib/useCountdown';
import { spokenQuestion } from '@/lib/voice-keys';
import type { LogEntry, Mode, RoundKind, RoundResult, ShowConfig } from '@/lib/types';

interface Props {
  show: ShowConfig;
  mode: Mode;
  kind: RoundKind;
  ids: number[];
  fixedOpts?: string[][];
  day?: string;
  onFinish: (r: RoundResult) => void;
  onQuit: () => void;
  /** Mixed rounds: which show a question comes from. */
  ownerOf?: (qi: number) => ShowConfig;
  /** Told when each question starts (mixed rounds change the scenery to match). */
  onQuestion?: (i: number) => void;
}

/** Wrong answers allowed in survival mode. */
export const LIVES = 3;

type Phase = 'intro' | 'live' | 'answered';

interface State {
  idx: number;
  phase: Phase;
  opts: string[];
  removed: number[];
  crowd: Record<string, number> | null;
  hint: string;
  halved: boolean;
  picked: string | null;
  typed: string;
  score: number;
  streak: number;
  bestStreak: number;
  wrongRun: number;
  log: LogEntry[];
  usedFifty: boolean;
  usedCrowd: boolean;
  host: string;
  sheet: SheetInfo | null;
  listening: boolean;
  heard: string;
  quitArmed: boolean;
  lives: number;
}

export { spokenQuestion };

export default function Game({ show, mode, kind, ids, fixedOpts, day, onFinish, onQuit, ownerOf, onQuestion }: Props) {
  const survival = kind === 'survival';
  // the show a question belongs to (always this show, except in mixed rounds)
  const owner = (i: number): ShowConfig => (ownerOf ? ownerOf(ids[i]) : show);
  // survival has no fixed length, so the host never says "halfway" or "last one"
  const span = survival ? 1e9 : ids.length;
  const settings = useSettings();
  const ringRef = useRef<SVGCircleElement>(null);
  const timer = useCountdown(ringRef, RING);
  const cardRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const token = useRef(0);
  const stopMic = useRef<() => void>(() => {});
  const answeredAt = useRef(0);
  const quitTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const stateRef = useRef<State | null>(null);
  if (!stateRef.current) stateRef.current = {
    idx: 0,
    phase: 'intro',
    opts: [],
    removed: [],
    crowd: null,
    hint: '',
    halved: false,
    picked: null,
    typed: '',
    score: 0,
    streak: 0,
    bestStreak: 0,
    wrongRun: 0,
    log: [],
    usedFifty: false,
    usedCrowd: false,
    host: line(kind === 'daily' ? owner(0).host.start.daily : fitting(owner(0).host.start.solo, span)),
    sheet: null,
    listening: false,
    heard: '',
    quitArmed: false,
    lives: LIVES,
  };
  const s = stateRef.current;
  const host = owner(s.idx).host;

  const T = MODES[mode].time;
  // solo rounds can have more time, or no limit (Infinity). The choice is fixed when the round starts.
  const limit = useRef(kind === 'solo' && mode === 'mcq' ? settings.time || Infinity : T).current;
  const liveAt = useRef(0);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const q = show.questions[ids[s.idx]];
  const isLast = s.idx === ids.length - 1 || (survival && s.lives <= 0);

  function stopListening() {
    stopMic.current();
    stopMic.current = () => {};
    s.listening = false;
  }

  function begin(i: number) {
    const question = show.questions[ids[i]];
    s.idx = i;
    s.phase = 'intro';
    s.opts = fixedOpts?.[i] ?? shuffle([question.a, ...question.w]);
    s.removed = [];
    s.crowd = null;
    s.hint = '';
    s.halved = false;
    s.picked = null;
    s.typed = '';
    s.sheet = null;
    s.heard = '';
    const from = owner(i);
    markSeen(from.id, question);
    if (ownerOf) setVoicePack(from.host.voice);
    onQuestion?.(i);
    const lead = i === 0 ? s.host : leadLine(from.host, question.d, i, span);
    s.host = lead;
    timer.reset(limit === Infinity ? T : limit);
    rerender();
    // keyboard and screen reader users land on each new question instead of being left at the top of the page
    setTimeout(() => questionRef.current?.focus({ preventScroll: true }), 0);
    const tok = ++token.current;
    const upcoming = ownerOf ? undefined : show.questions[ids[i + 1]];
    if (getSettings().read && upcoming) preloadSpeech([spokenQuestion(upcoming, [upcoming.a, ...upcoming.w], mode)]);
    if (getSettings().read) {
      say(`${lead} ${spokenQuestion(question, s.opts, mode)}`, () => {
        if (tok === token.current && s.phase === 'intro') goLive();
      });
    } else goLive();
  }

  function goLive() {
    s.phase = 'live';
    rerender();
    liveAt.current = performance.now();
    if (limit !== Infinity) timer.begin(limit, () => answer(null));
    if (mode === 'type') setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 30);
    const st = getSettings();
    if (st.voice && st.handsFree && canListen()) startListening();
  }

  function answer(given: string | null, el?: Element | null) {
    if (s.phase === 'answered') return;
    const question = show.questions[ids[s.idx]];
    const taken = s.phase === 'intro' ? 0 : limit === Infinity ? (performance.now() - liveAt.current) / 1000 : limit - timer.remaining();
    token.current++;
    timer.stop();
    stopListening();
    hush();
    answeredAt.current = performance.now();
    const timeout = given === null;
    const skipped = given === '';
    const ok = !timeout && !skipped && (mode === 'mcq' ? given === question.a : checkAnswer(given as string, question));
    const prevStreak = s.streak;
    const wrongRunBefore = s.wrongRun;
    let pts = 0;
    if (ok) {
      s.streak++;
      s.bestStreak = Math.max(s.bestStreak, s.streak);
      s.wrongRun = 0;
      pts = points(mode, question.d, bonusLeft(taken, T), T, s.streak, s.halved);
      s.score += pts;
      sfx.ok();
      burst(el);
    } else {
      s.streak = 0;
      s.wrongRun++;
      if (survival) s.lives--;
      sfx.bad();
      shake(cardRef.current);
    }
    s.log.push({ qi: ids[s.idx], given: given ?? '', ok, pts, secs: Math.round(taken * 10) / 10, lifeline: s.halved });
    s.picked = given ?? '';
    s.phase = 'answered';
    if (mode === 'mcq' && given && onlineReady) void recordAnswer(owner(s.idx).id, qid(question), given).catch(() => {});
    s.host = reactLine(owner(s.idx).host, {
      ok,
      timeout,
      skipped,
      close: !ok && mode === 'type' && !!given && isClose(given, question),
      streak: s.streak,
      prevStreak,
      wrongRun: wrongRunBefore,
      secsTaken: taken,
      total: limit,
      lifeline: s.halved,
      answer: question.a,
    });
    s.sheet = {
      ok,
      title: ok
        ? s.streak >= 3
          ? `${s.streak} in a row!`
          : 'Correct!'
        : survival && s.lives <= 0
          ? 'Out of lives!'
          : timeout
            ? "Time's up!"
            : skipped
              ? 'Skipped'
              : 'Not quite',
      line: ok
        ? `Answer: ${question.a}`
        : `The answer was ${question.a}${mode === 'type' && given ? ` · you said "${given}"` : ''}`,
      fact: question.f ?? '',
      gain: ok ? `+${pts.toLocaleString('en-US')}` : '',
    };
    rerender();
    if (getSettings().read) say(s.host);
  }

  function finish() {
    hush();
    const correct = s.log.filter((l) => l.ok).length;
    onFinish({ show: show.id, mode, kind, day, score: s.score, correct, total: survival ? s.log.length : ids.length, bestStreak: s.bestStreak, log: s.log });
  }

  function next() {
    if (performance.now() - answeredAt.current < 300) return;
    if (s.idx >= ids.length - 1 || (survival && s.lives <= 0)) {
      finish();
      return;
    }
    window.scrollTo(0, 0);
    begin(s.idx + 1);
  }

  function goLiveNow() {
    if (s.phase !== 'intro') return;
    token.current++;
    hush();
    goLive();
  }

  // ---------- lifelines ----------
  function fiftyFifty() {
    if (s.usedFifty || s.phase === 'answered') return;
    const question = show.questions[ids[s.idx]];
    const wrong = s.opts.map((o, i) => (o === question.a ? -1 : i)).filter((i) => i >= 0);
    s.removed = shuffle(wrong).slice(0, 2);
    s.usedFifty = true;
    s.halved = true;
    s.host = line(owner(s.idx).host.lifeline.fifty);
    sfx.lifeline();
    rerender();
    if (getSettings().read) say(s.host);
  }

  async function askCrowd() {
    if (s.usedCrowd || s.phase === 'answered') return;
    const question = show.questions[ids[s.idx]];
    const atIdx = s.idx;
    s.usedCrowd = true;
    rerender();
    const stats = await crowdStats(owner(atIdx).id, qid(question));
    if (s.idx !== atIdx || (s.phase as Phase) === 'answered') return; // the round may have moved on while we waited
    const votes = stats ? s.opts.reduce((n, o) => n + (stats[o] || 0), 0) : 0;
    if (!stats || votes < 3) {
      s.usedCrowd = false; // not enough data yet: give the lifeline back
      s.host = line(owner(atIdx).host.lifeline.crowdEmpty);
    } else {
      s.crowd = stats;
      s.halved = true;
      s.host = line(owner(atIdx).host.lifeline.crowd);
      sfx.lifeline();
    }
    rerender();
    if (getSettings().read) say(s.host);
  }

  function showHint() {
    if (s.hint || s.phase === 'answered') return;
    s.hint = hintOf(show.questions[ids[s.idx]].a);
    s.halved = true;
    s.host = line(owner(s.idx).host.lifeline.hint);
    rerender();
    inputRef.current?.focus();
  }

  // ---------- voice answers ----------
  function startListening() {
    if (s.listening || s.phase === 'answered') return;
    if (s.phase === 'intro') goLiveNow();
    s.listening = true;
    s.heard = '';
    rerender();
    stopMic.current = listen({
      onHeard: (alts, final) => {
        if (s.phase === 'answered') return;
        s.heard = alts[0] || '';
        if (mode === 'type') s.typed = s.heard;
        rerender();
        if (final) handleHeard(alts);
      },
      onEnd: () => {
        s.listening = false;
        rerender();
      },
      onError: (code) => {
        s.listening = false;
        s.heard = code === 'not-allowed' || code === 'service-not-allowed' ? 'Microphone blocked. Allow it in your browser settings.' : '';
        rerender();
      },
    });
  }

  function handleHeard(alts: string[]) {
    if (s.phase === 'answered' || !alts.length) return;
    const question = show.questions[ids[s.idx]];
    if (mode === 'mcq') {
      const visible = s.opts.map((o, i) => ({ o, i })).filter(({ i }) => !s.removed.includes(i));
      const hit = matchSpokenOption(alts, visible.map((v) => v.o));
      if (hit >= 0) {
        const choice = visible[hit].o;
        answer(choice, document.querySelector(`.opt[data-i="${visible[hit].i}"]`));
      } else {
        s.heard = `Didn't catch an option in "${alts[0]}". Tap the mic to try again.`;
        rerender();
      }
    } else {
      const best = alts.find((a) => checkAnswer(a, question)) ?? alts[0];
      s.typed = best;
      answer(best, inputRef.current);
    }
  }

  // ---------- quit ----------
  // the phone's back button does what the Quit button does: asks first, and ends a daily with the score so far
  useBackGuard(() => {
    const ends = s.quitArmed && (kind === 'daily' || (survival && s.log.length > 0));
    const leaves = s.quitArmed && !ends;
    quit();
    return !leaves;
  });
  function quit() {
    if (s.quitArmed) {
      clearTimeout(quitTimer.current);
      timer.stop();
      stopListening();
      hush();
      if (kind === 'daily') {
        // the daily challenge is one try: quitting ends it with the score so far
        const correct = s.log.filter((l) => l.ok).length;
        onFinish({ show: show.id, mode, kind, day, score: s.score, correct, total: ids.length, bestStreak: s.bestStreak, log: s.log });
      } else if (survival && s.log.length) finish();
      else onQuit();
      return;
    }
    s.quitArmed = true;
    rerender();
    quitTimer.current = setTimeout(() => {
      s.quitArmed = false;
      rerender();
    }, 2200);
  }

  // start the round once, clean up on leave
  useEffect(() => {
    begin(0);
    return () => {
      token.current++;
      timer.stop();
      stopMic.current();
      hush();
      clearTimeout(quitTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keyboard: 1-4 or A-D to answer, Enter for next
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (s.phase === 'answered') {
        if (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'INPUT') {
          e.preventDefault();
          next();
        }
        return;
      }
      if (mode === 'mcq' && e.key.length === 1 && tag !== 'INPUT') {
        let i = '1234'.indexOf(e.key);
        if (i < 0) i = 'abcd'.indexOf(e.key.toLowerCase());
        if (i > -1 && !s.removed.includes(i)) {
          const btn = document.querySelector<HTMLButtonElement>(`.opt[data-i="${i}"]`);
          btn?.click();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const mult = multiplier(s.streak);
  const micOk = settings.voice && canListen();

  return (
    <section className="band">
      <div className="wrap">
        <div className="hud">
          <button type="button" className={`pill${s.quitArmed ? ' armed' : ''}`} onClick={quit}>
            {s.quitArmed ? 'Tap again to quit' : 'Quit'}
          </button>
          {survival ? (
            <div className="lives" role="img" aria-label={`${s.lives} of ${LIVES} lives left`}>
              {Array.from({ length: LIVES }, (_, i) => (
                <HeartIcon key={i} full={i < s.lives} />
              ))}
            </div>
          ) : (
            <div className="dots" role="img" data-many={ids.length > 15 ? '' : undefined} aria-label={`Question ${s.idx + 1} of ${ids.length}`}>
              {ids.map((_, i) => {
                const l = s.log[i];
                return <i key={i} className={l ? (l.ok ? 'ok' : 'no') : i === s.idx ? 'now' : ''} />;
              })}
            </div>
          )}
          <button
            type="button"
            className={`pill${settings.read ? ' on' : ''}`}
            aria-pressed={settings.read}
            aria-label="Read questions aloud"
            onClick={() => {
              const on = !settings.read;
              updateSettings({ read: on });
              if (on && s.phase !== 'answered') say(spokenQuestion(q, s.opts, mode));
              if (!on) {
                hush();
                goLiveNow();
              }
            }}
          >
            <SpeechIcon />
            <span className="rl">Read aloud</span>
          </button>
          <div className="pill">
            Score <b>{s.score.toLocaleString('en-US')}</b>
          </div>
          <div className={`pill streak${s.streak >= 3 ? ' hot' : ''}`} title="Streak">
            <FlameIcon />
            <b>
              {s.streak}
              {mult > 1 ? ` ×${mult}` : ''}
            </b>
          </div>
        </div>

        <HostBubble host={host} text={s.host} talking={s.phase === 'intro' && settings.read} />

        <div className="stage" data-free={limit === Infinity ? '' : undefined}>
          <div className="side">
            <TimerFrame theme={owner(s.idx).theme} sprite={q.p} secs={timer.secs} hurry={timer.hurry && s.phase === 'live'} reading={s.phase === 'intro' && settings.read} ringRef={ringRef} />
            <div className="meta">
              <span className="pill">
                {kind === 'daily' ? 'Daily · ' : kind === 'challenge' ? 'Challenge · ' : ''}
                {survival ? `Survival · Question ${s.idx + 1}` : `Question ${s.idx + 1} of ${ids.length}`}
              </span>
              {ownerOf ? <span className="from">{owner(s.idx).name}</span> : null}
              <span className="chip" data-d={q.d}>
                {DIFFICULTY_NAMES[q.d - 1]}
              </span>
            </div>
          </div>

          <div className="qcard card" ref={cardRef}>
            <div className="qhead">
              <h2 className="qtext" ref={questionRef} tabIndex={-1}>{q.q}</h2>
              <button type="button" className="say" aria-label="Read this question aloud" title="Read aloud" onClick={() => say(spokenQuestion(q, s.opts, mode))}>
                <SpeechIcon />
              </button>
            </div>

            {mode === 'mcq' ? (
              <Options
                opts={s.opts}
                correct={q.a}
                picked={s.phase === 'answered' ? s.picked : null}
                reveal={s.phase === 'answered'}
                removed={s.removed}
                crowd={s.crowd}
                disabled={s.phase === 'answered'}
                onPick={(o, el) => answer(o, el)}
              />
            ) : (
              <form
                className="typed"
                autoComplete="off"
                onSubmit={(e) => {
                  e.preventDefault();
                  const v = s.typed.trim();
                  if (!v) return inputRef.current?.focus();
                  answer(v, inputRef.current);
                }}
              >
                <label className="sr" htmlFor="answer-input">
                  Your answer
                </label>
                <input
                  id="answer-input"
                  ref={inputRef}
                  type="text"
                  placeholder={micOk ? 'Type or say your answer' : 'Type your answer'}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  value={s.typed}
                  disabled={s.phase === 'answered'}
                  className={s.phase === 'answered' ? (s.log[s.log.length - 1]?.ok ? 'good' : 'bad') : ''}
                  onFocus={goLiveNow}
                  onChange={(e) => {
                    s.typed = e.target.value;
                    rerender();
                  }}
                />
                <div className="row">
                  <button className="btn btn-sun" type="submit" disabled={s.phase === 'answered'}>
                    Submit
                  </button>
                  <button className="btn" type="button" onClick={showHint} disabled={!!s.hint || s.phase === 'answered'}>
                    Hint
                  </button>
                  <button className="btn" type="button" onClick={() => answer('')} disabled={s.phase === 'answered'}>
                    Skip
                  </button>
                </div>
                <p className="hint">{s.hint}</p>
              </form>
            )}

            <div className="tools">
              {mode === 'mcq' ? (
                <>
                  <button type="button" className="life" onClick={fiftyFifty} disabled={s.usedFifty || s.phase === 'answered'} title="Removes two wrong answers. Once per round, half points.">
                    <b>50:50</b>
                    <small>{s.usedFifty ? 'Used' : 'Once per round'}</small>
                  </button>
                  {onlineReady ? (
                    <button type="button" className="life" onClick={askCrowd} disabled={s.usedCrowd || s.phase === 'answered'} title="See how other players answered. Once per round, half points.">
                      <b>Ask the crowd</b>
                      <small>{s.crowd ? 'Used' : s.usedCrowd ? 'Asking…' : 'Once per round'}</small>
                    </button>
                  ) : null}
                </>
              ) : null}
              {micOk ? (
                <MicButton listening={s.listening} disabled={s.phase === 'answered'} onClick={() => (s.listening ? stopListening() : startListening())} />
              ) : null}
              {s.phase === 'intro' && settings.read ? (
                <button type="button" className="life" onClick={goLiveNow}>
                  <b>Skip reading</b>
                  <small>Start the clock</small>
                </button>
              ) : null}
            </div>
            {s.heard ? <p className="heard">{s.listening ? `Hearing: ${s.heard}` : s.heard}</p> : null}
          </div>
        </div>
      </div>

      {s.sheet ? (
        <AnswerSheet
          sheet={s.sheet}
          nextLabel={isLast ? 'See results' : 'Next question'}
          onNext={next}
          extra={<ReportQuestion key={qid(q)} show={owner(s.idx).id} question={q} compact />}
        />
      ) : null}
    </section>
  );
}

export function SpeechIcon() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h24v15H14l-6 5v-5H4z" fill="#ffd23f" />
      <path d="M9 11.5h14M9 16h9" />
    </svg>
  );
}

function HeartIcon({ full }: { full: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.3 3c1.9 0 3.6 1 4.7 2.6C13.1 4 14.8 3 16.7 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z" fill={full ? '#ff5c8a' : 'rgba(255,255,255,.5)'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function FlameIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff6b5b" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
