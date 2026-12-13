'use client';
// Mixed rounds: pick two or more quizzes, and each question is asked (and read) by its own show's host.
// Mixed battles work the same way, live with friends (/mix?battle=CODE).
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Backdrop from './Backdrop';
import Battle, { BackIcon, forgetBattle, savedBattle } from './Battle';
import Game from './Game';
import Results from './Results';
import { GridIcon, TypeIcon } from './ShowMenu';
import SiteHeader from './SiteHeader';
import { logEvent } from '@/lib/analytics';
import { mixRound, survivalDeck } from '@/lib/deck';
import { MIX_RANKS } from '@/lib/mix';
import { MODES, ROUND_LENGTHS } from '@/lib/scoring';
import { getSettings, updateSettings, useSettings } from '@/lib/settings';
import { SHOWS } from '@/lib/shows';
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
  | { name: 'battle'; code?: string; ids: string[] };

/** A stand-in quiz for mixed rounds and battles (id 'mix'), hosted by the first quiz picked. */
function mixConfig(picked: ShowConfig[]): ShowConfig {
  const first = picked[0] ?? SHOWS[0];
  return { ...first, id: 'mix', name: 'Mixed round', kind: 'Mix', place: 'all your picks', questions: picked.flatMap((s) => s.questions), ranks: MIX_RANKS, medals: ['trophy', 'star', 'screen'] };
}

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

export default function MixApp() {
  const settings = useSettings();
  const [picked, setPicked] = useState<string[]>([]);
  const [screen, setScreen] = useState<Screen>({ name: 'pick' });
  const [theme, setTheme] = useState<ThemeId | 'hub'>('hub');
  const [rejoin, setRejoin] = useState<string | null>(null);
  const [best, setBest] = useState(0);

  useEffect(() => {
    const saved = load<string[]>(PICK_KEY, []).filter((id) => SHOWS.some((s) => s.id === id));
    setPicked(saved);
    // invite links look like /mix?battle=ABCD
    const code = new URLSearchParams(window.location.search).get('battle');
    if (code) setScreen({ name: 'battle', code: code.toUpperCase().slice(0, 4), ids: [] });
    else setRejoin(savedBattle('mix')?.code ?? null);
  }, []);

  useEffect(() => {
    if (screen.name === 'pick') setBest(load<Record<string, number>>('ff-best', {})['mix-survival'] ?? 0);
  }, [screen.name]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen.name]);

  const battleShow = useMemo(() => (screen.name === 'battle' ? mixConfig(SHOWS.filter((x) => screen.ids.includes(x.id))) : null), [screen]);
  const owner = useMemo(() => (screen.name === 'play' || screen.name === 'results' ? ownerFinder(screen.deck) : null), [screen]);

  const toggle = (id: string) => {
    const next = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id];
    setPicked(next);
    save(PICK_KEY, next);
  };

  const start = (mode: Mode, kind: Deck['kind'] = 'solo') => {
    const chosen = SHOWS.filter((s) => picked.includes(s.id));
    if (chosen.length < 2) return;
    preloadVoicePacks([...new Set(chosen.map((s) => s.host.voice))]);
    setVoicePack(chosen[0].host.voice);
    sfx.go();
    const deck = buildDeck(chosen, kind === 'survival' ? 'mcq' : mode, getSettings().length, kind);
    logEvent('round_start', {
      show: 'mix',
      kind: kind === 'survival' ? 'survival' : 'mix',
      mode: deck.mode,
      n: kind === 'survival' ? undefined : deck.ids.length,
      info: { quizzes: chosen.length, picks: chosen.map((s) => s.id).join(',').slice(0, 300) },
    });
    setScreen({ name: 'play', deck, key: Date.now() });
  };

  const back = () => {
    setTheme('hub');
    if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
    setRejoin(savedBattle('mix')?.code ?? null);
    setScreen({ name: 'pick' });
  };

  const battle = () => {
    const chosen = SHOWS.filter((s) => picked.includes(s.id));
    if (chosen.length < 2) return;
    setScreen({ name: 'battle', ids: chosen.map((s) => s.id) });
  };

  const groups: { title: string; shows: ShowConfig[] }[] = [
    { title: 'Cartoons, anime & TV', shows: SHOWS.filter((s) => !s.family) },
    { title: 'Barbie movies', shows: SHOWS.filter((s) => s.family?.id === 'barbie') },
    { title: 'Football', shows: SHOWS.filter((s) => s.family?.id === 'football') },
  ];

  return (
    <div className="app" data-theme={theme}>
      <Backdrop theme={theme} />
      <SiteHeader />
      <main>
        {screen.name === 'pick' ? (
          <section className="band">
            <div className="wrap narrow">
              <Link className="pill back" href="/">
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
                          {s.name}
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
                      const all = picked.length === SHOWS.length ? [] : SHOWS.map((s) => s.id);
                      setPicked(all);
                      save(PICK_KEY, all);
                    }}
                  >
                    {picked.length === SHOWS.length ? 'Clear all' : 'Pick everything'}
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
                <div className="modes">
                  {(['mcq', 'type'] as Mode[]).map((m) => (
                    <button key={m} type="button" className="mode" data-mode={m} disabled={picked.length < 2} onClick={() => start(m)}>
                      <span className="mi">{m === 'mcq' ? <GridIcon /> : <TypeIcon />}</span>
                      <span>
                        <b>{MODES[m].label}</b>
                        <small>{MODES[m].blurb}</small>
                      </span>
                      <span className="best">Play</span>
                    </button>
                  ))}
                </div>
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
                    Play mixed survival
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
          <Battle
            show={battleShow!}
            mixIds={screen.ids}
            allShows={SHOWS}
            initialCode={screen.code}
            onTheme={setTheme}
            onExit={back}
          />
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
            onSwitch={() => start(screen.deck.mode === 'mcq' ? 'type' : 'mcq')}
            onMenu={back}
            onBoard={back}
          />
        ) : null}
      </main>
    </div>
  );
}
