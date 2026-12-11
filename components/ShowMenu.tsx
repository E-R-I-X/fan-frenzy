'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import HostBubble from './HostBubble';
import { PlayIcon } from './PlayNow';
import ShowScene from './ShowScene';
import Switch from './Switch';
import { BackIcon, forgetBattle, savedBattle } from './Battle';
import { dailyResult, dayKey, untilTomorrow } from '@/lib/daily';
import { dailyHome, hasDaily } from '@/lib/family';
import { greeting } from '@/lib/host';
import { bestKey, MODES } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { canListen, say, voiceKind, type VoiceKind } from '@/lib/speech';
import { load } from '@/lib/storage';
import { onlineReady } from '@/lib/supabase';
import type { Mode, RoundResult, ShowConfig } from '@/lib/types';

/** Longer rounds, tucked away behind "More lengths". */
const MORE_LENGTHS = [15, 20, 30] as const;

export default function ShowMenu({
  show,
  onPlay,
  onDaily,
  onSurvival,
  onBattle,
  onBoard,
  onRejoin,
}: {
  show: ShowConfig;
  onPlay: (mode: Mode, n?: number) => void;
  onDaily: () => void;
  onSurvival: () => void;
  onBattle: () => void;
  onBoard: () => void;
  onRejoin: (code: string) => void;
}) {
  const settings = useSettings();
  // values that only exist in the browser are read after mounting, to keep server and client HTML identical
  const [client, setClient] = useState<{
    hello: string;
    best: Record<string, number>;
    daily: RoundResult | null;
    listen: boolean;
    wait: string;
    rejoin: string | null;
  } | null>(null);

  const refresh = () =>
    setClient({
      hello: greeting(show.host, new Date(), getSettings().length),
      best: load<Record<string, number>>('ff-best', {}),
      daily: dailyResult(dailyHome(show), dayKey()),
      listen: canListen(),
      wait: untilTomorrow(),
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
  // 15, 20 and 30 sit behind "More lengths" unless one of them is already picked
  const [more, setMore] = useState(false);
  const moreOpen = more || (MORE_LENGTHS as readonly number[]).includes(settings.length);
  const best = (m: Mode, n: number) => {
    const b = client?.best[bestKey(show.id, m, n)];
    return b ? b.toLocaleString('en-US') : '—';
  };

  return (
    <section className="band">
      <div className="wrap">
        <Link className="pill back" href="/">
          <BackIcon /> All quizzes
        </Link>
        <article className="show card">
          <div className="scene">
            <ShowScene theme={show.theme} uid="menu" />
          </div>
          <div className="show-body">
            <h1>{show.name}</h1>
            <div className="playbox">
              <button type="button" className="btn btn-sun playmain" onClick={() => onPlay(settings.mode)}>
                <PlayIcon />
                <span>Play {settings.length} questions</span>
              </button>
              <p className="playmeta">
                {MODES[settings.mode].label} · Best {best(settings.mode, settings.length)}
              </p>
              <div className="playalt">
                {settings.length !== 5 ? (
                  <button type="button" className="chipbtn" onClick={() => onPlay(settings.mode, 5)}>
                    Quick round (5)
                  </button>
                ) : null}
                <a className="chipbtn ghost" href="#settings">
                  Change settings
                </a>
              </div>
            </div>
            <p className="lede">
              {show.kind.startsWith('Football')
                ? `Questions on ${show.place}, checked against the record books.`
                : `Questions from ${show.place}, all from the show itself.`}{' '}
              Each round starts easy and ends at expert.
            </p>
            <HostBubble host={show.host} text={client?.hello ?? ''} />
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
          {hasDaily(show) ? (
          <div className="card panel daily">
            <h2 className="title">{show.family ? `${show.family.name} daily challenge` : 'Daily challenge'}</h2>
            {daily ? (
              <>
                <p>
                  You scored <b>{daily.score.toLocaleString('en-US')}</b> today ({daily.correct}/10). A new challenge opens in <b>{client?.wait}</b>.
                </p>
                <button type="button" className="btn" onClick={onBoard}>
                  See today&apos;s leaderboard
                </button>
              </>
            ) : (
              <>
                <p>
                  {show.family
                    ? `One challenge for every ${show.family.name.toLowerCase()} quiz: the same 10 questions for every player today, from all the competitions. `
                    : 'The same 10 questions for every player today. '}
                  One try only{onlineReady ? ', then see where you rank' : ''}.
                </p>
                <button type="button" className="btn btn-sun" onClick={onDaily}>
                  Play today&apos;s challenge
                </button>
              </>
            )}
          </div>
          ) : null}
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
            <h2 className="title">Battle a friend</h2>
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

        <section id="settings" className="card panel settings-card" aria-labelledby="settings-title">
          <h2 className="title" id="settings-title">
            Change settings
          </h2>
          <div className="setrow">
            <h3 className="mini">Questions per round</h3>
            <div className="lengths" role="group" aria-label="Questions per round">
              <button type="button" aria-pressed={settings.length === 10} onClick={() => updateSettings({ length: 10 })}>
                10
              </button>
              <button type="button" className="quick" aria-pressed={settings.length === 5} onClick={() => updateSettings({ length: 5 })}>
                Quick round (5)
              </button>
              {moreOpen ? (
                MORE_LENGTHS.map((n) => (
                  <button key={n} type="button" aria-pressed={settings.length === n} onClick={() => updateSettings({ length: n })}>
                    {n}
                  </button>
                ))
              ) : (
                <button type="button" className="more" aria-expanded={false} onClick={() => setMore(true)}>
                  More lengths
                </button>
              )}
            </div>
          </div>
          <div className="setrow">
            <h3 className="mini">How you answer</h3>
            <div className="modes pickmode" role="radiogroup" aria-label="How you answer">
              {(['mcq', 'type'] as Mode[]).map((m) => (
                <button key={m} type="button" role="radio" aria-checked={settings.mode === m} className="mode" data-mode={m} onClick={() => updateSettings({ mode: m })}>
                  <span className="mi">{m === 'mcq' ? <GridIcon /> : <TypeIcon />}</span>
                  <span>
                    <b>{MODES[m].label}</b>
                    <small>{MODES[m].blurb}</small>
                  </span>
                  <span className="best">Best {best(m, settings.length)}</span>
                </button>
              ))}
            </div>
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
                <b>Use lifelines wisely.</b> 50:50 and Ask the crowd work once per round. Lifelines and hints halve that question&apos;s points.
              </span>
            </li>
          </ul>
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
