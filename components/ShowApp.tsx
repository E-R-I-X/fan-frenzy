'use client';
// Everything that happens inside one show: menu, solo, daily and survival rounds, battles, results, leaderboard.
import { useEffect, useMemo, useState } from 'react';
import Backdrop from './Backdrop';
import Battle from './Battle';
import { ChallengeIntro, type ChallengePlay } from './Challenge';
import Game from './Game';
import Leaderboard from './Leaderboard';
import Results from './Results';
import ShowMenu from './ShowMenu';
import SiteHeader from './SiteHeader';
import { logEvent } from '@/lib/analytics';
import { cleanCode, roundSeed, seededOpts } from '@/lib/challenge';
import { dailyResult, dailyRound, dayKey } from '@/lib/daily';
import { drawRound, survivalDeck } from '@/lib/deck';
import { roundLength } from '@/lib/scoring';
import { getSettings } from '@/lib/settings';
import { familyDailyShow, hasDaily } from '@/lib/family';
import { familyOf, getShow } from '@/lib/shows';
import { sfx } from '@/lib/sfx';
import { setVoicePack } from '@/lib/speech';
import type { Mode, RoundResult } from '@/lib/types';

type Screen =
  | { name: 'menu' }
  | { name: 'play'; mode: Mode; ids: number[]; opts: string[][]; seed: number; key: number }
  | { name: 'challenge'; code: string }
  | { name: 'challengePlay'; play: ChallengePlay; key: number }
  | { name: 'daily'; ids: number[]; opts: string[][]; day: string; key: number }
  | { name: 'survival'; ids: number[]; key: number }
  | { name: 'results'; result: RoundResult; challenge?: ChallengePlay }
  | { name: 'battle'; code?: string }
  | { name: 'board'; tab?: string };

export default function ShowApp({ showId }: { showId: string }) {
  const show = getShow(showId)!;
  // the daily challenge's quiz: this one, or its family's shared daily (all the football quizzes share one)
  const dshow = useMemo(() => (show.family ? familyDailyShow(show, familyOf(show.family.id)) : show), [show]);
  const [screen, setScreen] = useState<Screen>({ name: 'menu' });

  // start loading the host's recorded voice straight away
  useEffect(() => {
    setVoicePack(show.host.voice);
  }, [show.host.voice]);

  // invite links look like /spongebob?battle=ABCD, challenge links like /spongebob?challenge=K7Q2MX,
  // and the home page's Play now button sends /spongebob?play=10 to start a round straight away
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const code = q.get('battle');
    const ch = cleanCode(q.get('challenge'));
    const quick = q.get('play');
    if (code) setScreen({ name: 'battle', code: code.toUpperCase().slice(0, 4) });
    else if (ch) setScreen({ name: 'challenge', code: ch });
    else if (quick) {
      // take ?play off the address first, so going back or reloading shows the quiz page, not another round
      window.history.replaceState(null, '', window.location.pathname);
      play('mcq', roundLength(Number(quick)), 'playnow');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen.name]);

  /** A solo round. `n` overrides the saved round length (Quick round, Play now); `from` says which button started it. */
  const play = (mode: Mode, n?: number, from?: string) => {
    sfx.go();
    const ids = drawRound(show.id, show.questions, mode, Math.random, n ?? getSettings().length);
    // options are shuffled from a seed, so this exact round can be sent to a friend as a challenge
    const seed = roundSeed();
    logEvent('round_start', { show: show.id, kind: 'solo', mode, n: ids.length, info: from ? { from } : undefined });
    setScreen({ name: 'play', mode, ids, opts: ids.map((i) => seededOpts(show.questions[i], seed)), seed, key: Date.now() });
  };

  const survival = () => {
    sfx.go();
    logEvent('round_start', { show: show.id, kind: 'survival', mode: 'mcq' });
    setScreen({ name: 'survival', ids: survivalDeck(show.questions), key: Date.now() });
  };

  const openChallenge = (code: string) => {
    window.history.replaceState(null, '', `${window.location.pathname}?challenge=${code}`);
    setScreen({ name: 'challenge', code });
  };

  const playChallenge = (p: ChallengePlay) => {
    sfx.go();
    logEvent('round_start', { show: show.id, kind: 'challenge', mode: p.challenge.mode, n: p.ids.length });
    setScreen({ name: 'challengePlay', play: p, key: Date.now() });
  };

  const quit = (kind: string, mode: Mode, n?: number) => () => {
    logEvent('round_quit', { show: kind === 'daily' ? dshow.id : show.id, kind, mode, n });
    menu();
  };

  const daily = () => {
    const day = dayKey();
    if (!hasDaily(show)) return;
    if (dailyResult(dshow.id, day)) return setScreen({ name: 'board', tab: 'daily' });
    const { ids, opts } = dailyRound(dshow.id, dshow.questions, day, show.family ? 'all' : 'daily');
    sfx.go();
    logEvent('round_start', { show: dshow.id, kind: 'daily', mode: 'mcq', n: ids.length });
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
            onPlay={(mode, n) => play(mode, n, n ? 'quick' : 'menu')}
            onDaily={daily}
            onSurvival={survival}
            onBattle={() => setScreen({ name: 'battle' })}
            onRejoin={(code) => setScreen({ name: 'battle', code })}
            onBoard={() => setScreen({ name: 'board' })}
          />
        ) : null}
        {screen.name === 'play' ? (
          <Game
            key={screen.key}
            show={show}
            mode={screen.mode}
            kind="solo"
            ids={screen.ids}
            fixedOpts={screen.opts}
            onFinish={(result) => setScreen({ name: 'results', result: { ...result, seed: screen.seed } })}
            onQuit={quit('solo', screen.mode, screen.ids.length)}
          />
        ) : null}
        {screen.name === 'survival' ? (
          <Game key={screen.key} show={show} mode="mcq" kind="survival" ids={screen.ids} onFinish={(result) => setScreen({ name: 'results', result })} onQuit={quit('survival', 'mcq')} />
        ) : null}
        {screen.name === 'challenge' ? <ChallengeIntro show={show} code={screen.code} onPlay={playChallenge} onBack={menu} /> : null}
        {screen.name === 'challengePlay' ? (
          <Game
            key={screen.key}
            show={show}
            mode={screen.play.challenge.mode}
            kind="challenge"
            ids={screen.play.ids}
            fixedOpts={screen.play.opts}
            onFinish={(result) => setScreen({ name: 'results', result: { ...result, challenge: screen.play.challenge.code }, challenge: screen.play })}
            onQuit={quit('challenge', screen.play.challenge.mode, screen.play.ids.length)}
          />
        ) : null}
        {screen.name === 'daily' ? (
          <Game
            key={screen.key}
            show={dshow}
            mode="mcq"
            kind="daily"
            ids={screen.ids}
            fixedOpts={screen.opts}
            day={screen.day}
            onFinish={(result) => setScreen({ name: 'results', result })}
            onQuit={quit('daily', 'mcq', screen.ids.length)}
          />
        ) : null}
        {screen.name === 'results' ? (
          <Results
            show={screen.result.kind === 'daily' ? dshow : show}
            result={screen.result}
            challenge={screen.challenge}
            onChallenge={openChallenge}
            onAgain={() => (screen.result.kind === 'survival' ? survival() : play(screen.result.mode, screen.result.kind === 'solo' ? roundLength(screen.result.total) : undefined))}
            onSwitch={() => play(screen.result.mode === 'mcq' ? 'type' : 'mcq')}
            onMenu={menu}
            onBoard={() => setScreen({ name: 'board', tab: screen.result.kind === 'solo' || screen.result.kind === 'challenge' ? screen.result.mode : screen.result.kind })}
          />
        ) : null}
        {screen.name === 'battle' ? <Battle show={show} initialCode={screen.code} onExit={menu} /> : null}
        {screen.name === 'board' ? <Leaderboard show={show} dailyId={hasDaily(show) ? dshow.id : null} onBack={menu} start={screen.tab} /> : null}
      </main>
    </div>
  );
}
