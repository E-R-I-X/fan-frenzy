'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import HostBubble from './HostBubble';
import SeaScene from './SeaScene';
import Switch from './Switch';
import { BackIcon } from './Battle';
import { dailyResult, dayKey, untilTomorrow } from '@/lib/daily';
import { playedCount, resetSeen } from '@/lib/deck';
import { greeting } from '@/lib/host';
import { MODES } from '@/lib/scoring';
import { updateSettings, useSettings } from '@/lib/settings';
import { canListen, say, usesDeviceVoice } from '@/lib/speech';
import { load } from '@/lib/storage';
import { onlineReady } from '@/lib/supabase';
import type { Mode, RoundResult, ShowConfig } from '@/lib/types';

export default function ShowMenu({
  show,
  onPlay,
  onDaily,
  onBattle,
  onBoard,
}: {
  show: ShowConfig;
  onPlay: (mode: Mode) => void;
  onDaily: () => void;
  onBattle: () => void;
  onBoard: () => void;
}) {
  const settings = useSettings();
  // values that only exist in the browser are read after mounting, to keep server and client HTML identical
  const [client, setClient] = useState<{
    hello: string;
    played: number;
    best: Record<string, number>;
    daily: RoundResult | null;
    listen: boolean;
    deviceVoice: boolean;
    wait: string;
  } | null>(null);

  const refresh = () =>
    setClient({
      hello: greeting(show.host),
      played: playedCount(show.id, show.questions),
      best: load<Record<string, number>>('ff-best', {}),
      daily: dailyResult(show.id, dayKey()),
      listen: canListen(),
      deviceVoice: usesDeviceVoice(),
      wait: untilTomorrow(),
    });

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const n = show.questions.length;
  const played = client?.played ?? 0;
  const daily = client?.daily;

  return (
    <section className="band">
      <div className="wrap">
        <Link className="pill back" href="/">
          <BackIcon /> All shows
        </Link>
        <article className="show card">
          <div className="scene">
            <SeaScene uid="menu" />
          </div>
          <div className="show-body">
            <h1>{show.name}</h1>
            <p className="lede">
              {n} questions from {show.place}, all from the show itself. Each round deals 10, starting easy and ending at expert.
            </p>
            <HostBubble name={show.host.name} text={client?.hello ?? ''} />
            <div className="modes">
              {(['mcq', 'type'] as Mode[]).map((m) => (
                <button key={m} type="button" className="mode" data-mode={m} onClick={() => onPlay(m)}>
                  <span className="mi">{m === 'mcq' ? <GridIcon /> : <TypeIcon />}</span>
                  <span>
                    <b>{MODES[m].label}</b>
                    <small>{MODES[m].blurb}</small>
                  </span>
                  <span className="best">Best {client?.best[`${show.id}-${m}`] ? client.best[`${show.id}-${m}`].toLocaleString('en-US') : '—'}</span>
                </button>
              ))}
            </div>
          </div>
        </article>

        <div className="cards3">
          <div className="card panel daily">
            <h2 className="title">Daily challenge</h2>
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
                <p>The same 10 questions for every player today. One try only{onlineReady ? ', then see where you rank' : ''}.</p>
                <button type="button" className="btn btn-sun" onClick={onDaily}>
                  Play today&apos;s challenge
                </button>
              </>
            )}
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
          <div className="card panel">
            <h2 className="title">Voice</h2>
            <Switch
              id="read-toggle"
              label="Read questions aloud"
              note={
                client && !client.deviceVoice
                  ? 'This browser has no built-in voice, so a retro robot voice reads instead.'
                  : 'The clock starts once each question has been read out.'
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
        </div>

        <div className="cards2">
          <div className="card panel how">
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
          <div className="card panel prog">
            <h2 className="title">No repeats</h2>
            <p>
              {played ? (
                <>
                  You&apos;ve played <b>{played}</b> of <b>{n}</b> questions. You won&apos;t see any of them again until you&apos;ve played the rest.
                </>
              ) : (
                <>
                  <b>{n}</b> questions waiting. You won&apos;t see the same one twice until you&apos;ve played them all.
                </>
              )}
            </p>
            <div className="meter" aria-hidden="true">
              <i style={{ width: `${(played / n) * 100}%` }} />
            </div>
            {played ? (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  resetSeen(show.id);
                  refresh();
                }}
              >
                Start fresh
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" stroke="#0e2a47" strokeWidth="2.5" aria-hidden="true">
      <rect x="5" y="5" width="13" height="13" rx="3" fill="#ff8f80" />
      <rect x="22" y="5" width="13" height="13" rx="3" fill="#ffd23f" />
      <rect x="5" y="22" width="13" height="13" rx="3" fill="#7ee8c8" />
      <rect x="22" y="22" width="13" height="13" rx="3" fill="#8fd3ff" />
    </svg>
  );
}

function TypeIcon() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
      <rect x="3" y="9" width="34" height="22" rx="6" fill="#eaf8fd" stroke="#0e2a47" strokeWidth="2.5" />
      <path d="M9 25l4-10 4 10M10.5 22h5M21 15v10h3a2.5 2.5 0 0 0 0-5h-3M31 13v14" fill="none" stroke="#0e2a47" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
