'use client';
// Everything that happens inside one show: menu, solo, daily and survival rounds, battles, results, leaderboard.
import { useEffect, useState } from 'react';
import Backdrop from './Backdrop';
import type { ChallengePlay, ChallengePreview } from './Challenge';
import Game from './Game';
import HostBubble from './HostBubble';
import { Battle, ChallengeIntro, Leaderboard } from './Later';
import Results from './Results';
import ShowMenu from './ShowMenu';
import BottomNav from './BottomNav';
import SiteHeader from './SiteHeader';
import { logEvent } from '@/lib/analytics';
import { cleanCode, roundSeed, seededOpts } from '@/lib/challenge';
import { dailyResult, dailyRound, dayKey } from '@/lib/daily';
import { drawRound, survivalDeck } from '@/lib/deck';
import { roundLength } from '@/lib/scoring';
import { getSettings } from '@/lib/settings';
import { hasDaily } from '@/lib/family';
import { replaceUrl, useInnerScreens } from '@/lib/nav';
import { sfx } from '@/lib/sfx';
import { setVoicePack } from '@/lib/speech';
import type { Mode, RoundResult, ShowConfig } from '@/lib/types';

type Screen =
  | { name: 'menu' }
  | { name: 'play'; mode: Mode; ids: number[]; opts: string[][]; seed: number; key: number; rematch?: string }
  | { name: 'challenge'; code: string }
  | { name: 'challengePlay'; play: ChallengePlay; key: number }
  | { name: 'daily'; ids: number[]; opts: string[][]; day: string; key: number }
  | { name: 'survival'; ids: number[]; key: number }
  | { name: 'results'; result: RoundResult; challenge?: ChallengePlay; rematch?: string }
  | { name: 'battle'; code?: string; start?: boolean }
  | { name: 'board'; tab?: string };

/** A friend's daily score, from a shared daily link (/spongebob?daily=invite&by=Tolu&c=7). */
export interface DailyInvite {
  by: string | null;
  correct: number | null;
}

/**
 * A quiz page. The page passes in this quiz (and, for a family like football, the quiz that plays the
 * family's shared daily), so the browser only downloads the questions it needs.
 */
export default function ShowApp({ show, daily: familyDaily, challengeCode, preview }: { show: ShowConfig; daily?: ShowConfig; challengeCode?: string; preview?: ChallengePreview }) {
  // the daily challenge's quiz: this one, or its family's shared daily (all the football quizzes share one)
  const dshow = familyDaily ?? show;
  const [screen, setScreen] = useState<Screen>(challengeCode ? { name: 'challenge', code: challengeCode } : { name: 'menu' });
  const [invite, setInvite] = useState<DailyInvite | null>(null);

  // the phone's back button: from any screen in here to the quiz's page (challenge links open on /c/CODE: the page is /spongebob)
  const leave = useInnerScreens(screen.name !== 'menu', `/${show.id}`, () => menu());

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
    const dailyAsk = q.get('daily');
    const board = q.get('board');
    if (challengeCode) return;
    if (code === 'new') {
      // from "Battle your friends" on the home page: off the address first, so a reload doesn't open another room
      replaceUrl(window.location.pathname);
      setScreen({ name: 'battle', start: true });
    } else if (code) setScreen({ name: 'battle', code: code.toUpperCase().slice(0, 4) });
    else if (ch) setScreen({ name: 'challenge', code: ch });
    else if (quick || dailyAsk || board) {
      // take these off the address first, so going back or reloading shows the quiz page, not another round
      replaceUrl(window.location.pathname);
      if (quick) play('mcq', roundLength(Number(quick)), 'playnow');
      else if (dailyAsk === 'invite') setInvite({ by: cleanName(q.get('by')), correct: cleanCorrect(q.get('c')) });
      else if (dailyAsk) daily();
      else if (board === 'daily' && hasDaily(show)) setScreen({ name: 'board', tab: 'daily' });
    }
    // the round (or battle, or challenge) is on screen now: take away "Get ready" (lib/firstpaint.ts)
    requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.removeAttribute('data-starting')));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen.name]);

  /**
   * A solo round. `n` overrides the saved round length (Play now); `from` says which button
   * started it; `rematch` is the name of a challenger you're about to send a challenge back to.
   */
  const play = (mode: Mode, n?: number, from?: string, rematch?: string) => {
    sfx.go();
    // a round started from a challenge link (/c/CODE) belongs on the quiz's own page
    if (window.location.pathname !== `/${show.id}`) replaceUrl(`/${show.id}`);
    const ids = drawRound(show.id, show.questions, mode, Math.random, n ?? getSettings().length);
    // options are shuffled from a seed, so this exact round can be sent to a friend as a challenge
    const seed = roundSeed();
    logEvent('round_start', { show: show.id, kind: 'solo', mode, n: ids.length, info: from ? { from } : undefined });
    setScreen({ name: 'play', mode, ids, opts: ids.map((i) => seededOpts(show.questions[i], seed)), seed, key: Date.now(), rematch });
  };

  const survival = () => {
    sfx.go();
    logEvent('round_start', { show: show.id, kind: 'survival', mode: 'mcq' });
    setScreen({ name: 'survival', ids: survivalDeck(show.questions), key: Date.now() });
  };

  const openChallenge = (code: string) => {
    replaceUrl(`/${show.id}?challenge=${code}`);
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
    leave();
    setInvite(null);
    setScreen({ name: 'menu' });
  };

  return (
    <div className="app" data-theme={show.theme}>
      <Backdrop theme={show.theme} />
      <SiteHeader />
      <main>
        {/* shown instead of the menu while a link that starts a round is loading (lib/firstpaint.ts) */}
        <div className="starting" aria-hidden="true">
          <HostBubble host={show.host} text="Get ready…" />
          <span className="starting-dots">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="screen-in" key={'key' in screen ? `${screen.name}-${screen.key}` : screen.name}>
        {screen.name === 'menu' ? (
          <ShowMenu
            show={show}
            onPlay={(mode, n) => play(mode, n, n ? 'quick' : 'menu')}
            onDaily={daily}
            invite={invite}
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
            onFinish={(result) => setScreen({ name: 'results', result: { ...result, seed: screen.seed }, rematch: screen.rematch })}
            onQuit={quit('solo', screen.mode, screen.ids.length)}
          />
        ) : null}
        {screen.name === 'survival' ? (
          <Game key={screen.key} show={show} mode="mcq" kind="survival" ids={screen.ids} onFinish={(result) => setScreen({ name: 'results', result })} onQuit={quit('survival', 'mcq')} />
        ) : null}
        {screen.name === 'challenge' ? <ChallengeIntro show={show} code={screen.code} preview={screen.code === challengeCode ? preview : null} onPlay={playChallenge} onBack={menu} /> : null}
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
            rematch={screen.rematch}
            pageId={show.id}
            onChallenge={openChallenge}
            onChallengeBack={(name) => play(screen.result.mode, roundLength(screen.result.total), 'rematch', name)}
            onAgain={() => (screen.result.kind === 'survival' ? survival() : play(screen.result.mode, screen.result.kind === 'solo' ? roundLength(screen.result.total) : undefined))}
            onMenu={menu}
            onBoard={() => setScreen({ name: 'board', tab: screen.result.kind === 'solo' || screen.result.kind === 'challenge' ? screen.result.mode : screen.result.kind })}
          />
        ) : null}
        {screen.name === 'battle' ? <Battle show={show} initialCode={screen.code} start={screen.start} onExit={menu} /> : null}
        {screen.name === 'board' ? <Leaderboard show={show} dailyId={hasDaily(show) ? dshow.id : null} onBack={menu} start={screen.tab} /> : null}
        </div>
      </main>
      {screen.name === 'menu' ? <BottomNav /> : null}
    </div>
  );
}

/** A name from a shared link: letters, numbers, spaces and a few marks, at most 20 characters. */
function cleanName(v: string | null): string | null {
  const s = (v ?? '').replace(/[^\p{L}\p{N} .'_-]/gu, '').trim().slice(0, 20);
  return s || null;
}

function cleanCorrect(v: string | null): number | null {
  const n = Number(v);
  return v != null && v !== '' && Number.isInteger(n) && n >= 0 && n <= 10 ? n : null;
}
