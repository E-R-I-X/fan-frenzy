'use client';
// Mixed rounds: pick two or more quizzes, and each question is asked (and read) by its own show's host.
// Mixed battles work the same way, live with friends (/mix?battle=CODE).
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Backdrop from './Backdrop';
import { BackIcon } from './Icons';
import { MixBattle } from './Later';
import Game from './Game';
import Results from './Results';
import BottomNav from './BottomNav';
import SiteHeader from './SiteHeader';
import { logEvent } from '@/lib/analytics';
import { forgetBattle, savedBattle } from '@/lib/battlesave';
import { mixRound, survivalDeck } from '@/lib/deck';
import { mixConfig } from '@/lib/mix';
import { loadQuizzes, mixSample, type MixQuiz } from '@/lib/mixload';
import { familyInfo } from '@/lib/families';
import { replaceUrl, useInnerScreens } from '@/lib/nav';
import { ROUND_LENGTHS } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { sfx } from '@/lib/sfx';
import { preloadVoicePacks, setVoicePack } from '@/lib/speech';
import { load, save } from '@/lib/storage';
import { onlineReady } from '@/lib/supabase';
import type { Mode, RoundKind, RoundResult, ShowConfig, ThemeId } from '@/lib/types';

const PICK_KEY = 'ff-mix';

interface Deck {
  show: ShowConfig;
  banks: ShowConfig[];
  offsets: number[];
  ids: number[];
  mode: Mode;
  kind: Extract<RoundKind, 'solo' | 'survival'>;
}

type Screen =
  | { name: 'pick' }
  | { name: 'play'; deck: Deck; key: number }
  | { name: 'results'; deck: Deck; result: RoundResult }
  | { name: 'battle'; code?: string; ids: string[]; start?: boolean };

function buildDeck(picked: ShowConfig[], mode: Mode, length: number, kind: Deck['kind'] = 'solo'): Deck {
  const offsets: number[] = [];
  let at = 0;
  picked.forEach((s) => {
    offsets.push(at);
    at += s.questions.length;
  });
  const show = mixConfig(picked);
  // survival runs through every picked quiz at once, getting harder as it goes
  const ids = kind === 'survival' ? survivalDeck(show.questions) : mixRound(picked, mode, length);
  return { show, banks: picked, offsets, ids, mode, kind };
}

function ownerFinder(deck: Deck) {
  return (qi: number): ShowConfig => {
    for (let i = deck.offsets.length - 1; i >= 0; i--) if (qi >= deck.offsets[i]) return deck.banks[i];
    return deck.banks[0];
  };
}

export default function MixApp({ quizzes }: { quizzes: MixQuiz[] }) {
  /** What "Pick everything" picks: every quiz but films still in cinemas, which players add themselves. */
  const everything = useMemo(() => quizzes.filter((s) => !s.spoilers).map((s) => s.id), [quizzes]);
  const settings = useSettings();
  const [picked, setPicked] = useState<string[]>([]);
  const [screen, setScreen] = useState<Screen>({ name: 'pick' });
  const [theme, setTheme] = useState<ThemeId | 'hub'>('hub');
  const [rejoin, setRejoin] = useState<string | null>(null);
  const [best, setBest] = useState(0);
  /** Fetching the questions: which button is waiting, or that it didn't work. */
  const [getting, setGetting] = useState<'' | Deck['kind'] | 'failed'>('');
  /** The quizzes the next round will use, fetched as soon as they're picked so the round can start at once. */
  const next = useRef<{ from: string; ids: string[] }>({ from: '', ids: [] });
  const leave = useInnerScreens(screen.name !== 'pick', '/mix', () => back());

  useEffect(() => {
    const saved = load<string[]>(PICK_KEY, []).filter((id) => quizzes.some((s) => s.id === id));
    setPicked(saved);
    // invite links look like /mix?battle=ABCD
    const q = new URLSearchParams(window.location.search);
    const code = q.get('battle');
    if (code === 'new') {
      // from "Battle your friends" on the home page: a battle from every quiz in one family (/mix?battle=new&set=marvel)
      const ids = quizzes.filter((s) => s.family === q.get('set') && !s.spoilers).map((s) => s.id);
      replaceUrl('/mix');
      if (ids.length > 1) setScreen({ name: 'battle', ids, start: true });
    } else if (code) setScreen({ name: 'battle', code: code.toUpperCase().slice(0, 4), ids: [] });
    else setRejoin(savedBattle('mix')?.code ?? null);
  }, [quizzes]);

  /** Which of the picks the next round draws on. The same answer until the picks change or a round starts. */
  const lineUp = (): string[] => {
    const ids = quizzes.filter((s) => picked.includes(s.id)).map((s) => s.id);
    const from = ids.join();
    if (next.current.from !== from) next.current = { from, ids: mixSample(ids) };
    return next.current.ids;
  };

  useEffect(() => {
    if (screen.name !== 'pick' || picked.length < 2) return;
    // a moment after the last tap, so quickly changing picks doesn't fetch each one
    const t = setTimeout(() => void loadQuizzes(lineUp()).catch(() => {}), 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked, screen.name]);

  useEffect(() => {
    if (screen.name === 'pick') setBest(load<Record<string, number>>('ff-best', {})['mix-survival'] ?? 0);
  }, [screen.name]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen.name]);

  const owner = useMemo(() => (screen.name === 'play' || screen.name === 'results' ? ownerFinder(screen.deck) : null), [screen]);

  const allPicked = everything.every((id) => picked.includes(id));
  const toggle = (id: string) => {
    const now = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id];
    setPicked(now);
    save(PICK_KEY, now);
    setGetting('');
  };

  const start = async (mode: Mode, kind: Deck['kind'] = 'solo') => {
    if (picked.length < 2 || getting === 'solo' || getting === 'survival') return;
    setGetting(kind);
    let chosen: ShowConfig[];
    try {
      chosen = await loadQuizzes(lineUp());
    } catch {
      return setGetting('failed');
    }
    setGetting('');
    next.current = { from: '', ids: [] }; // a different handful next time
    preloadVoicePacks([...new Set(chosen.map((s) => s.host.voice))]);
    setVoicePack(chosen[0].host.voice);
    sfx.go();
    const deck = buildDeck(chosen, kind === 'survival' ? 'mcq' : mode, getSettings().length, kind);
    logEvent('round_start', {
      show: 'mix',
      kind: kind === 'survival' ? 'survival' : 'mix',
      mode: deck.mode,
      n: kind === 'survival' ? undefined : deck.ids.length,
      info: { quizzes: picked.length, picks: picked.join(',').slice(0, 300) },
    });
    setScreen({ name: 'play', deck, key: Date.now() });
  };

  const back = () => {
    setTheme('hub');
    leave();
    setRejoin(savedBattle('mix')?.code ?? null);
    setScreen({ name: 'pick' });
  };

  const battle = () => {
    if (picked.length < 2) return;
    setScreen({ name: 'battle', ids: quizzes.filter((s) => picked.includes(s.id)).map((s) => s.id) });
  };

  const groups: { title: string; shows: MixQuiz[] }[] = [
    { title: 'Cartoons, anime & TV', shows: quizzes.filter((s) => !s.family && s.theme !== 'court') },
    { title: 'Barbie movies', shows: quizzes.filter((s) => s.family === 'barbie') },
    { title: 'Marvel movies', shows: quizzes.filter((s) => s.family === 'marvel') },
    { title: 'DC films and series', shows: quizzes.filter((s) => s.family === 'dc') },
    { title: 'Harry Potter films', shows: quizzes.filter((s) => s.family === 'harry-potter') },
    { title: 'Football', shows: quizzes.filter((s) => s.family === 'football') },
    { title: 'Basketball', shows: quizzes.filter((s) => s.theme === 'court') },
  ];

  return (
    <div className="app" data-theme={theme}>
      <Backdrop theme={theme} />
      <SiteHeader />
      <main>
        {screen.name === 'pick' ? (
          <section className="band">
            <div className="wrap narrow">
              <Link className="pill back" href="/quizzes">
                <BackIcon /> All quizzes
              </Link>
              {rejoin ? (
                <div className="card panel rejoin">
                  <h2 className="title">You&apos;re still in battle {rejoin}</h2>
                  <p>Jump back in where you left off.</p>
                  <div className="row">
                    <button type="button" className="btn btn-sun" onClick={() => setScreen({ name: 'battle', code: rejoin, ids: [] })}>
                      Rejoin battle
                    </button>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => {
                        forgetBattle();
                        setRejoin(null);
                      }}
                    >
                      Leave it
                    </button>
                  </div>
                </div>
              ) : null}
              <div className="card panel mixpick">
                <h1 className="title">Mixed round</h1>
                <p className="lede">Pick two or more quizzes. Each question is asked by its own host, easy first and expert last.</p>
                {groups.map((g) => (
                  <div key={g.title} className="mixgroup">
                    <h2 className="sub">{g.title}</h2>
                    <div className="mixchips">
                      {g.shows.map((s) => (
                        <button key={s.id} type="button" className="mixchip" data-theme={s.theme} aria-pressed={picked.includes(s.id)} onClick={() => toggle(s.id)}>
                          {picked.includes(s.id) ? '✓ ' : ''}
                          {familyInfo(s.family)?.cards?.[s.id]?.short ?? s.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="row">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      const all = allPicked ? [] : everything;
                      setPicked(all);
                      save(PICK_KEY, all);
                    }}
                  >
                    {allPicked ? 'Clear all' : 'Pick everything'}
                  </button>
                </div>
                <div className="lengths" role="group" aria-label="Questions per round">
                  <span>Questions per round</span>
                  <div>
                    {ROUND_LENGTHS.map((n) => (
                      <button key={n} type="button" aria-pressed={settings.length === n} onClick={() => updateSettings({ length: n })}>
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
                {picked.length < 2 ? <p className="note">Pick at least two quizzes to start.</p> : null}
                <button type="button" className="btn btn-sun big mixplay" disabled={picked.length < 2} onClick={() => start('mcq')}>
                  {getting === 'solo' ? 'Loading…' : 'Play'}
                </button>
                {getting === 'failed' ? (
                  <p className="note" role="alert">
                    Couldn&apos;t load the questions. Check your connection and try again.
                  </p>
                ) : null}
                <div className="mixsurvival">
                  <h2 className="sub">Survival</h2>
                  <p className="note">
                    Questions from all your picks until you get three wrong. They get harder as you go.
                    {best ? (
                      <>
                        {' '}
                        Your best: <b>{best.toLocaleString('en-US')}</b>.
                      </>
                    ) : null}
                  </p>
                  <button type="button" className="btn btn-sun" disabled={picked.length < 2} onClick={() => start('mcq', 'survival')}>
                    {getting === 'survival' ? 'Loading…' : 'Play mixed survival'}
                  </button>
                </div>
                {onlineReady ? (
                  <div className="mixbattle">
                    <h2 className="sub">Battle friends with this mix</h2>
                    <p className="note">Everyone gets the same questions live, each asked by its own host. Share the link and play together.</p>
                    <button type="button" className="btn btn-sun" disabled={picked.length < 2} onClick={battle}>
                      Start a mixed battle
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}
        {screen.name === 'battle' ? (
          <MixBattle ids={screen.ids} code={screen.code} start={screen.start} onTheme={setTheme} onExit={back} />
        ) : null}
        {screen.name === 'play' && owner ? (
          <Game
            key={screen.key}
            show={screen.deck.show}
            mode={screen.deck.mode}
            kind={screen.deck.kind}
            ids={screen.deck.ids}
            ownerOf={owner}
            onQuestion={(i) => setTheme(owner(screen.deck.ids[i]).theme)}
            onFinish={(result) => {
              setVoicePack(screen.deck.show.host.voice);
              setTheme(screen.deck.show.theme);
              setScreen({ name: 'results', deck: screen.deck, result });
            }}
            onQuit={() => {
              logEvent('round_quit', { show: 'mix', kind: screen.deck.kind === 'survival' ? 'survival' : 'mix', mode: screen.deck.mode, n: screen.deck.kind === 'survival' ? undefined : screen.deck.ids.length });
              back();
            }}
          />
        ) : null}
        {screen.name === 'results' && owner ? (
          <Results
            show={screen.deck.show}
            result={screen.result}
            ownerOf={owner}
            onAgain={() => start(screen.deck.mode, screen.deck.kind)}
            onMenu={back}
            onBoard={back}
          />
        ) : null}
      </main>
      {screen.name === 'pick' ? <BottomNav /> : null}
    </div>
  );
}
