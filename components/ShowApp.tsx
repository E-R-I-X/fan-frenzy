'use client';
// Everything that happens inside one show: menu, solo, daily and survival rounds, battles, results, leaderboard.
import { useEffect, useState } from 'react';
import Backdrop from './Backdrop';
import Battle from './Battle';
import Game from './Game';
import Leaderboard from './Leaderboard';
import Results from './Results';
import ShowMenu from './ShowMenu';
import SiteHeader from './SiteHeader';
import { dailyResult, dailyRound, dayKey } from '@/lib/daily';
import { drawRound, survivalDeck } from '@/lib/deck';
import { getSettings } from '@/lib/settings';
import { getShow } from '@/lib/shows';
import { sfx } from '@/lib/sfx';
import { setVoicePack } from '@/lib/speech';
import type { Mode, RoundResult } from '@/lib/types';

type Screen =
  | { name: 'menu' }
  | { name: 'play'; mode: Mode; ids: number[]; key: number }
  | { name: 'daily'; ids: number[]; opts: string[][]; day: string; key: number }
  | { name: 'survival'; ids: number[]; key: number }
  | { name: 'results'; result: RoundResult }
  | { name: 'battle'; code?: string }
  | { name: 'board'; tab?: string };

export default function ShowApp({ showId }: { showId: string }) {
  const show = getShow(showId)!;
  const [screen, setScreen] = useState<Screen>({ name: 'menu' });

  // start loading the host's recorded voice straight away
  useEffect(() => {
    setVoicePack(show.host.voice);
  }, [show.host.voice]);

  // invite links look like /spongebob?battle=ABCD
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('battle');
    if (code) setScreen({ name: 'battle', code: code.toUpperCase().slice(0, 4) });
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen.name]);

  const play = (mode: Mode) => {
    sfx.go();
    setScreen({ name: 'play', mode, ids: drawRound(show.id, show.questions, mode, Math.random, getSettings().length), key: Date.now() });
  };

  const survival = () => {
    sfx.go();
    setScreen({ name: 'survival', ids: survivalDeck(show.questions), key: Date.now() });
  };

  const daily = () => {
    const day = dayKey();
    if (dailyResult(show.id, day)) return setScreen({ name: 'board' });
    const { ids, opts } = dailyRound(show.id, show.questions, day);
    sfx.go();
    setScreen({ name: 'daily', ids, opts, day, key: Date.now() });
  };

  const menu = () => {
    if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
    setScreen({ name: 'menu' });
  };

  return (
    <div className="app" data-theme={show.theme}>
      <Backdrop theme={show.theme} />
      <SiteHeader />
      <main>
        {screen.name === 'menu' ? (
          <ShowMenu
            show={show}
            onPlay={play}
            onDaily={daily}
            onSurvival={survival}
            onBattle={() => setScreen({ name: 'battle' })}
            onRejoin={(code) => setScreen({ name: 'battle', code })}
            onBoard={() => setScreen({ name: 'board' })}
          />
        ) : null}
        {screen.name === 'play' ? (
          <Game key={screen.key} show={show} mode={screen.mode} kind="solo" ids={screen.ids} onFinish={(result) => setScreen({ name: 'results', result })} onQuit={menu} />
        ) : null}
        {screen.name === 'survival' ? (
          <Game key={screen.key} show={show} mode="mcq" kind="survival" ids={screen.ids} onFinish={(result) => setScreen({ name: 'results', result })} onQuit={menu} />
        ) : null}
        {screen.name === 'daily' ? (
          <Game
            key={screen.key}
            show={show}
            mode="mcq"
            kind="daily"
            ids={screen.ids}
            fixedOpts={screen.opts}
            day={screen.day}
            onFinish={(result) => setScreen({ name: 'results', result })}
            onQuit={menu}
          />
        ) : null}
        {screen.name === 'results' ? (
          <Results
            show={show}
            result={screen.result}
            onAgain={() => (screen.result.kind === 'survival' ? survival() : play(screen.result.mode))}
            onSwitch={() => play(screen.result.mode === 'mcq' ? 'type' : 'mcq')}
            onMenu={menu}
            onBoard={() => setScreen({ name: 'board', tab: screen.result.kind === 'solo' ? screen.result.mode : screen.result.kind })}
          />
        ) : null}
        {screen.name === 'battle' ? <Battle show={show} initialCode={screen.code} onExit={menu} /> : null}
        {screen.name === 'board' ? <Leaderboard show={show} onBack={menu} start={screen.tab} /> : null}
      </main>
    </div>
  );
}
