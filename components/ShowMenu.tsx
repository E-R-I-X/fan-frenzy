'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import HostBubble from './HostBubble';
import { PlayIcon } from './PlayNow';
import ShowScene from './ShowScene';
import Switch from './Switch';
import { BackIcon, CloseIcon, Flame, GearIcon } from './Icons';
import { forgetBattle, savedBattle } from '@/lib/battlesave';
import { dailyResult, dayKey } from '@/lib/daily';
import { fitLength, roundCap } from '@/lib/deck';
import { dailyHome, familyWord, hasDaily } from '@/lib/family';
import { familyInfo, filmOrShow } from '@/lib/families';
import { topScores } from '@/lib/online';
import { getProfile } from '@/lib/profile';
import { dailyLabel, quizStreak, shortName } from '@/lib/streaks';
import { useNextDaily } from '@/lib/useNextDaily';
import { greeting } from '@/lib/host';
import { bestKey, ROUND_LENGTHS, TIME_CHOICES } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { canListen, say, voiceKind, type VoiceKind } from '@/lib/speech';
import { load } from '@/lib/storage';
import { onlineReady } from '@/lib/supabase';
import { hasCast } from '@/lib/seo';
import type { Mode, RoundResult, ShowConfig } from '@/lib/types';
import type { DailyInvite } from './ShowApp';


export default function ShowMenu({
  show,
  onPlay,
  onDaily,
  onSurvival,
  onBattle,
  onBoard,
  onRejoin,
  invite,
}: {
  show: ShowConfig;
  onPlay: (mode: Mode, n?: number) => void;
  onDaily: () => void;
  onSurvival: () => void;
  onBattle: () => void;
  onBoard: () => void;
  onRejoin: (code: string) => void;
  /** Set when the page was opened from a friend's shared daily score. */
  invite?: DailyInvite | null;
}) {
  const settings = useSettings();
  const family = familyInfo(show.family?.id);
  // values that only exist in the browser are read after mounting, to keep server and client HTML identical
  const [client, setClient] = useState<{
    hello: string;
    best: Record<string, number>;
    daily: RoundResult | null;
    listen: boolean;
    rejoin: string | null;
  } | null>(null);

  const refresh = () =>
    setClient({
      hello: greeting(show.host, new Date(), getSettings().length),
      best: load<Record<string, number>>('ff-best', {}),
      daily: dailyResult(dailyHome(show), dayKey()),
      listen: canListen(),
      rejoin: savedBattle(show.id)?.code ?? null,
    });

  const [voice, setVoice] = useState<VoiceKind | null>(null);

  useEffect(() => {
    refresh();
    let live = true;
    void voiceKind().then((v) => live && setVoice(v));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const daily = client?.daily;
  const home = dailyHome(show);
  const dailyName = show.family ? familyWord(show.family.name) : shortName(show.name);
  const streak = client ? quizStreak(home) : 0;
  const wait = useNextDaily();
  // where today's score sits on the daily leaderboard, if it was posted there
  const [rank, setRank] = useState<number | null>(null);
  useEffect(() => {
    if (!daily || !onlineReady) return;
    let live = true;
    const me = getProfile().id;
    void topScores(home, 'daily', 'mcq', daily.day ?? dayKey()).then((rows) => {
      const i = rows?.findIndex((r) => r.profile_id === me) ?? -1;
      if (live && i >= 0) setRank(i + 1);
    });
    return () => {
      live = false;
    };
  }, [daily, home]);
  const best = (m: Mode, n: number) => {
    const b = client?.best[bestKey(show.id, m, n)];
    return b ? b.toLocaleString('en-US') : null;
  };
  // a single Barbie film is a small quiz: a length it can't fill plays as the longest one it can
  const fit = (m: Mode) => fitLength(show.questions, m, settings.length);
  const len = fit(settings.mode);
  const cap = roundCap(show.questions, settings.mode);
  const myBest = best(settings.mode, len);

  // Settings drop down under Play. The ✕, Esc or the Settings button close them, and focus goes back to
  // the Settings button so keyboard and screen-reader users don't lose their place.
  const [setOpen, setSetOpen] = useState(false);
  const gearRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeSettings = () => {
    setSetOpen(false);
    gearRef.current?.focus();
  };
  useEffect(() => {
    if (window.location.hash === '#settings') setSetOpen(true);
  }, []);
  useEffect(() => {
    if (!setOpen) return;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSetOpen(false);
        gearRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  return (
    <section className="band">
      <div className="wrap">
        <Link className="pill back" href={family ? `/${family.id}` : '/quizzes'}>
          <BackIcon /> {family ? family.back : 'All quizzes'}
        </Link>
        {invite && hasDaily(show) ? (
          <div className="card panel invite">
            <h2 className="title">
              {invite.by && invite.correct != null
                ? `${invite.by} scored ${invite.correct}/10 on today's ${dailyLabel(dailyName)} daily. Can you beat it?`
                : `Your friend sent you today's ${dailyLabel(dailyName)} daily. Can you beat them?`}
            </h2>
            {daily ? (
              <>
                <p>
                  You&apos;ve played today&apos;s daily: <b>{daily.correct}/10</b>.
                </p>
                <button type="button" className="btn" onClick={onBoard}>
                  See today&apos;s leaderboard
                </button>
              </>
            ) : (
              <>
                <p>Same 10 questions for everyone today, one try. Free, no sign-up.</p>
                <button type="button" className="btn btn-sun big" onClick={onDaily}>
                  <PlayIcon /> Play today&apos;s daily
                </button>
              </>
            )}
          </div>
        ) : null}
        <article className="show card">
          <div className="scene">
            <ShowScene theme={show.theme} uid="menu" />
            {/* The host says hello first, standing in their show's picture. The greeting depends on the time of
                day, so it only arrives once the page is running; inside the picture it can't push Play down. */}
            <div className="scenehost">
              <HostBubble host={show.host} text={client?.hello ?? ''} />
            </div>
          </div>
          <div className="show-body">
            <h1>{show.name}</h1>
            {/* each quiz's own line: it tells players (and search engines) which quiz this is */}
            <p className="lede">
              {/^(Football|Basketball)/.test(show.kind)
                ? `Questions on ${show.place}, checked against the record books.`
                : show.kind === 'Wrestling'
                  ? `Questions from ${show.place}.`
                : hasCast(show)
                  ? `Questions from ${show.place}, about the story and the cast.`
                  : `Questions from ${show.place}, all from the ${filmOrShow(show)} itself.`}{' '}
              Each round starts easy and ends at expert.
            </p>
            {show.spoilers ? (
              <p className="spoiler">
                <b>Spoilers!</b> {{ book: 'Read the book first.', film: 'See the film first.', show: 'Watch the show first.' }[filmOrShow(show)]} This quiz gives away the ending.
              </p>
            ) : null}
            <div className="playbox">
              <div className="playrow">
                <button type="button" className="btn btn-sun playmain" aria-describedby="playmeta" onClick={() => onPlay(settings.mode)}>
                  <PlayIcon />
                  <span>Play</span>
                </button>
                <button
                  ref={gearRef}
                  type="button"
                  className="setbtn"
                  aria-expanded={setOpen}
                  aria-controls="settings"
                  onClick={() => (setOpen ? closeSettings() : setSetOpen(true))}
                >
                  <GearIcon />
                  <span>Settings</span>
                </button>
              </div>
              <p className="playmeta" id="playmeta">
                {len} questions
                {settings.time === 15 ? null : settings.time ? ` · ${settings.time} seconds each` : ' · no time limit'}
                {myBest ? (
                  <>
                    {' · '}Your best <b>{myBest}</b>
                  </>
                ) : null}
              </p>
              <section id="settings" ref={panelRef} tabIndex={-1} className="setpanel" aria-labelledby="settings-title" hidden={!setOpen}>
                <div className="setpanel-head">
                  <h2 id="settings-title">Settings</h2>
                  <button type="button" className="xbtn" aria-label="Close settings" onClick={closeSettings}>
                    <CloseIcon />
                  </button>
                </div>
              <div className="setrow">
                <h3 className="mini">Questions per round</h3>
                <div className="lengths" role="group" aria-label="Questions per round">
                  {ROUND_LENGTHS.filter((n) => n <= cap).map((n) => (
                    <button key={n} type="button" aria-pressed={len === n} onClick={() => updateSettings({ length: n })}>
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div className="setrow">
                <h3 className="mini">Time per question</h3>
                <div className="lengths times" role="group" aria-label="Time per question" aria-describedby="time-note">
                  {TIME_CHOICES.map((t) => (
                    <button key={t} type="button" aria-pressed={settings.time === t} onClick={() => updateSettings({ time: t })}>
                      {t ? `${t} sec` : 'No limit'}
                    </button>
                  ))}
                </div>
                <p className="note" id="time-note">
                  For normal rounds. Dailies, survival and battles are 15 seconds for everyone.
                </p>
              </div>
              <div className="setrow">
                <h3 className="mini">Voice</h3>
                <Switch
                  id="read-toggle"
                  label="Read questions aloud"
                  note={
                    voice === 'none'
                      ? "Voices can't play in this browser. Try opening the site in Chrome."
                      : `${show.host.name} reads each question, and the clock starts once it's been read out.`
                  }
                  checked={settings.read}
                  onChange={(on) => {
                    updateSettings({ read: on });
                    if (on) say(`Hi, I'm ${show.host.name}. I'll read every question for you.`);
                  }}
                />
                {client?.listen ? (
                  <>
                    <Switch
                      id="voice-toggle"
                      label="Answer out loud"
                      note="Tap the mic and say your answer, or the letter."
                      checked={settings.voice}
                      onChange={(on) => updateSettings({ voice: on, handsFree: on ? settings.handsFree : false })}
                    />
                    {settings.voice ? (
                      <Switch
                        id="handsfree-toggle"
                        label="Hands-free"
                        note="The mic opens by itself after each question."
                        checked={settings.handsFree}
                        onChange={(on) => updateSettings({ handsFree: on })}
                      />
                    ) : null}
                  </>
                ) : client ? (
                  <p className="note">Answering out loud works in Chrome, Edge and Safari.</p>
                ) : null}
              </div>
              </section>
              {hasDaily(show) ? (
                <div className={`dailystrip${daily ? ' done' : ''}`}>
                  <div className="ds-text">
                    <b>Today&apos;s {dailyLabel(dailyName)} daily</b>
                    <span className="ds-status">
                      <span className="ds-state">{daily ? `Done: ${daily.correct}/10${rank ? `, rank #${rank}` : ''}` : 'Not played yet'}</span>
                      {streak ? (
                        <>
                          {' '}
                          <span className="ds-streak">
                            · <Flame /> {streak}-day streak
                          </span>
                        </>
                      ) : null}
                    </span>
                    <small>
                      {!daily && streak
                        ? 'Play today to keep your streak going.'
                        : `10 questions, one try${family ? `, ${family.dailyFrom}` : ''}${wait ? ` · next in ${wait}` : ''}`}
                    </small>
                  </div>
                  {daily ? (
                    <button type="button" className="btn" onClick={onBoard}>
                      Ranks
                    </button>
                  ) : (
                    <button type="button" className="btn btn-sun" onClick={onDaily}>
                      Play
                    </button>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </article>

        {client?.rejoin ? (
          <div className="card panel rejoin">
            <h2 className="title">You&apos;re still in battle {client.rejoin}</h2>
            <p>Jump back in where you left off.</p>
            <div className="row">
              <button type="button" className="btn btn-sun" onClick={() => onRejoin(client.rejoin!)}>
                Rejoin battle
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  forgetBattle();
                  refresh();
                }}
              >
                Leave it
              </button>
            </div>
          </div>
        ) : null}
        <div className="cards3">
          <div className="card panel survival">
            <h2 className="title">Survival</h2>
            <p>
              Keep going until you get three wrong. The questions get harder as you go.
              {client?.best[`${show.id}-survival`] ? (
                <>
                  {' '}
                  Your best: <b>{client.best[`${show.id}-survival`].toLocaleString('en-US')}</b>.
                </>
              ) : null}
            </p>
            <button type="button" className="btn btn-sun" onClick={onSurvival}>
              Play survival
            </button>
          </div>
          <div className="card panel">
            <h2 className="title">Battle your friends</h2>
            <p>Play live against friends. Same question, same moment, fastest right answer wins a bonus.</p>
            <div className="row">
              <button type="button" className="btn btn-sun" onClick={onBattle}>
                Start or join a battle
              </button>
              <button type="button" className="btn" onClick={onBoard}>
                Leaderboard
              </button>
            </div>
          </div>
        </div>


        <div className="card panel how wide">
          <h2 className="title">How scoring works</h2>
          <ul>
            <li>
              <i style={{ background: '#ffd23f' }}>1</i>
              <span>
                <b>Beat the clock.</b> Answer fast and your points can double.
              </span>
            </li>
            <li>
              <i style={{ background: '#ff8f80' }}>2</i>
              <span>
                <b>Build a streak.</b> Three right in a row scores 1.5×, five in a row scores 2×.
              </span>
            </li>
            <li>
              <i style={{ background: '#7ee8c8' }}>3</i>
              <span>
                <b>Use lifelines wisely.</b> 50:50 and Ask the crowd work once per round. Using one halves that question&apos;s points.
              </span>
            </li>
          </ul>
          <p className="disclaimer">
            Fan Frenzy is an unofficial fan game, not linked to the shows, studios or leagues it covers. <Link href="/#about">About Fan Frenzy</Link> · <Link prefetch={false} href="/privacy">Privacy</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function GridIcon() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <rect x="5" y="5" width="13" height="13" rx="3" fill="#ff8f80" />
      <rect x="22" y="5" width="13" height="13" rx="3" fill="#ffd23f" />
      <rect x="5" y="22" width="13" height="13" rx="3" fill="#7ee8c8" />
      <rect x="22" y="22" width="13" height="13" rx="3" fill="#8fd3ff" />
    </svg>
  );
}

export function TypeIcon() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
      <rect x="3" y="9" width="34" height="22" rx="6" fill="#eaf8fd" stroke="currentColor" strokeWidth="2.5" />
      <path d="M9 25l4-10 4 10M10.5 22h5M21 15v10h3a2.5 2.5 0 0 0 0-5h-3M31 13v14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
