import { BambooMorning, StreetCourt, StudioWall } from './VoteWorlds';
import { CafeEvening, FrostFall, GloomStorm, LabWall, YardNight } from './ClassicWorlds';
import { ArenaNight, ConcertNight, CharmNight, CraterDay, PlayNight, WardRain, GardenDay, StationDay, SillyDay, JazzNight } from './PartyWorlds';
import { MetroDusk } from './MetroWorld';
import { TrailMorning, AcademyDay, StudyNight, KingdomDay, StreetDay, OfficeDay } from './SundayWorlds';
import { LakeMorning, DinerNight, RoadNight, VaultRoom, WisteriaNight } from './LegendWorlds';
import { LagoonEvening, OpenSea } from './SeaWorlds';
import type { CSSProperties } from 'react';
import type { FootballTheme, ThemeId } from '@/lib/types';

const FOOTBALL_THEMES = new Set<string>(['floodlit', 'starnight', 'golden', 'pitch', 'sunset', 'azure', 'crimson', 'riviera', 'eagles', 'amber', 'continental']);

/** Full-screen background for each theme. The hub's sunburst is pure CSS (see .bg-hub). */
export default function Backdrop({ theme }: { theme: ThemeId | 'hub' }) {
  if (theme === 'hub') return <div className="bg-hub" aria-hidden="true" />;
  if (theme === 'scroll') return <Dusk />;
  if (theme === 'wall') return <Walls />;
  if (theme === 'dream') return <Dreamy />;
  if (theme === 'night') return <Nightfall />;
  if (theme === 'arcade') return <Arcade />;
  if (theme === 'hero') return <Comic />;
  if (theme === 'cosmic') return <Cosmos />;
  if (theme === 'stage') return <Theater />;
  if (theme === 'lair') return <Lair />;
  if (theme === 'paris') return <ParisSky />;
  if (theme === 'castle') return <CastleSky />;
  if (theme === 'upside') return <UpsideSky />;
  if (theme === 'candle') return <CandleHall />;
  if (theme === 'sitter') return <SitterRoom />;
  if (theme === 'pizza') return <PizzaCity />;
  if (theme === 'bistro') return <BistroStreet />;
  if (theme === 'lantern') return <LanternWoods />;
  if (theme === 'bamboo') return <BambooMorning />;
  if (theme === 'webcam') return <StudioWall />;
  if (theme === 'court') return <StreetCourt />;
  if (theme === 'cafe') return <CafeEvening />;
  if (theme === 'frost') return <FrostFall />;
  if (theme === 'lab') return <LabWall />;
  if (theme === 'yard') return <YardNight />;
  if (theme === 'gloom') return <GloomStorm />;
  if (theme === 'vault') return <VaultRoom />;
  if (theme === 'lake') return <LakeMorning />;
  if (theme === 'road') return <RoadNight />;
  if (theme === 'wisteria') return <WisteriaNight />;
  if (theme === 'diner') return <DinerNight />;
  if (theme === 'arena') return <ArenaNight />;
  if (theme === 'concert') return <ConcertNight />;
  if (theme === 'charm') return <CharmNight />;
  if (theme === 'crater') return <CraterDay />;
  if (theme === 'metro') return <MetroDusk />;
  if (theme === 'play') return <PlayNight />;
  if (theme === 'trail') return <TrailMorning />;
  if (theme === 'ward') return <WardRain />;
  if (theme === 'garden') return <GardenDay />;
  if (theme === 'station') return <StationDay />;
  if (theme === 'silly') return <SillyDay />;
  if (theme === 'jazz') return <JazzNight />;
  if (theme === 'academy') return <AcademyDay />;
  if (theme === 'study') return <StudyNight />;
  if (theme === 'kingdom') return <KingdomDay />;
  if (theme === 'street') return <StreetDay />;
  if (theme === 'office') return <OfficeDay />;
  if (theme === 'lagoon') return <LagoonEvening />;
  if (theme === 'voyage') return <OpenSea />;
  if (FOOTBALL_THEMES.has(theme)) return <Stadium variant={theme as FootballTheme} />;
  const bubbles = Array.from({ length: 14 }, (_, i) => {
    const size = 6 + ((i * 37) % 18);
    return (
      <span
        key={i}
        style={{
          left: `${(i * 71) % 100}%`,
          width: size,
          height: size,
          animationDuration: `${9 + ((i * 13) % 9)}s`,
          animationDelay: `-${(i * 29) % 14}s`,
        }}
      />
    );
  });
  return (
    <div className="sea" aria-hidden="true">
      <svg className="rays" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polygon points="10,0 20,0 38,100 16,100" />
        <polygon points="40,0 45,0 60,100 50,100" />
        <polygon points="66,0 76,0 98,100 80,100" />
      </svg>
      <div className="bubbles">{bubbles}</div>
      <svg className="kelp kl" viewBox="0 0 120 420">
        <g fill="none" strokeLinecap="round">
          <path d="M34 430C12 370 54 330 32 270S56 170 34 110 50 40 40 10" stroke="#0e2a47" strokeWidth="20" />
          <path d="M34 430C12 370 54 330 32 270S56 170 34 110 50 40 40 10" stroke="#1fb36e" strokeWidth="12" />
          <path d="M86 430c-18-50 18-80 0-130s16-70 4-110" stroke="#0e2a47" strokeWidth="18" />
          <path d="M86 430c-18-50 18-80 0-130s16-70 4-110" stroke="#2ccd84" strokeWidth="10" />
        </g>
      </svg>
      <svg className="kelp kr" viewBox="0 0 120 420">
        <g fill="none" strokeLinecap="round">
          <path d="M40 430C20 380 60 340 40 290S62 200 44 150" stroke="#0e2a47" strokeWidth="20" />
          <path d="M40 430C20 380 60 340 40 290S62 200 44 150" stroke="#1fb36e" strokeWidth="12" />
        </g>
      </svg>
    </div>
  );
}

/** The scroll theme: a dusk sky over misty peaks, with paper lanterns drifting up. */
function Dusk() {
  const lanterns = Array.from({ length: 11 }, (_, i) => {
    const w = 12 + ((i * 7) % 12);
    return (
      <span
        key={i}
        style={
          {
            left: `${(i * 67 + 5) % 96}%`,
            width: w,
            height: w * 1.25,
            animationDuration: `${20 + ((i * 11) % 14)}s`,
            animationDelay: `-${(i * 37) % 30}s`,
            '--dx': `${((i % 3) - 1) * 40}px`,
          } as CSSProperties
        }
      />
    );
  });
  return (
    <div className="dusk" aria-hidden="true">
      <div className="lanterns">{lanterns}</div>
      <svg className="peaks" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice">
        <path d="M0 210L120 90l110 90 150-150 140 130 130-110 150 140 140-100 130 120 130-60v250H0z" fill="#6b4c8a" opacity=".55" />
        <path d="M0 290l140-90 120 60 160-120 150 130 140-80 130 60 170-110 190 120v140H0z" fill="#3e2c66" opacity=".9" />
        <path d="M0 340q150-40 300-10t300-14 300 8 300-20v96H0z" fill="#241a3e" />
      </svg>
    </div>
  );
}

// Silhouettes for the Dreamland and Nightfall backdrops, drawn across the full 1200-wide strip.
const TOWERS = (() => {
  const hs = [130, 90, 170, 110, 150, 80, 140, 100, 160, 120, 95, 135];
  let d = 'M0 300V232';
  hs.forEach((h, i) => {
    const x = 20 + i * 100;
    d += `H${x}V${300 - h}L${x + 20} ${262 - h}L${x + 40} ${300 - h}V232`;
  });
  return `${d}H1200V300Z`;
})();
const PINES = (() => {
  const hs = [150, 110, 190, 130, 170, 100, 160, 140, 120, 180];
  let d = 'M-40 300';
  for (let i = 0, x = -30; x < 1240; i++, x += 46) {
    const h = hs[i % hs.length];
    d += `L${x} ${300 - h * 0.3}L${x + 24} ${300 - h}L${x + 48} ${300 - h * 0.3}`;
  }
  return `${d}L1240 300Z`;
})();

/** Walls theme: a pale dawn sky over a towering stone wall, with birds drifting past. */
function Walls() {
  const birds = Array.from({ length: 6 }, (_, i) => (
    <span
      key={i}
      style={{ top: `${8 + ((i * 13) % 30)}%`, animationDuration: `${26 + ((i * 7) % 16)}s`, animationDelay: `-${(i * 11) % 30}s`, transform: `scale(${0.7 + (i % 3) * 0.25})` }}
    />
  ));
  return (
    <div className="walls" aria-hidden="true">
      <div className="birds">{birds}</div>
      <svg className="stone" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice">
        <defs>
          <pattern id="bg-bricks" width="80" height="44" patternUnits="userSpaceOnUse">
            <rect width="80" height="44" fill="#b9ae9c" />
            <path d="M0 0h80M0 22h80M40 0v22M0 22v22M80 22v22" stroke="#8c8270" strokeWidth="3" fill="none" />
          </pattern>
        </defs>
        <rect y="20" width="1200" height="340" fill="url(#bg-bricks)" />
        <path d="M0 20h1200" stroke="#6e6556" strokeWidth="10" />
        <path d="M0 0h60v20H0zM100 0h60v20h-60zM200 0h60v20h-60zM300 0h60v20h-60zM400 0h60v20h-60zM500 0h60v20h-60zM600 0h60v20h-60zM700 0h60v20h-60zM800 0h60v20h-60zM900 0h60v20h-60zM1000 0h60v20h-60zM1100 0h60v20h-60z" fill="#a39886" />
      </svg>
    </div>
  );
}

/** Dreamland theme: a candy-coloured sky with twinkling sparkles and a castle on the horizon. */
function Dreamy() {
  const sparkles = Array.from({ length: 16 }, (_, i) => {
    const s = 10 + ((i * 7) % 14);
    return (
      <span
        key={i}
        style={{ left: `${(i * 61 + 7) % 97}%`, top: `${(i * 37 + 5) % 80}%`, width: s, height: s, animationDuration: `${2.4 + ((i * 3) % 5) * 0.6}s`, animationDelay: `-${(i * 5) % 7}s` }}
      />
    );
  });
  return (
    <div className="dreamy" aria-hidden="true">
      <div className="sparkles">{sparkles}</div>
      <svg className="towers" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <path d={TOWERS} fill="#fff" opacity=".45" />
        <path d="M0 300q300-50 600-10t600-10v20z" fill="#ffd0e6" />
      </svg>
    </div>
  );
}

/** Nightfall theme: a moonlit sky over a dark forest, with fog and crows. */
function Nightfall() {
  const crows = Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      style={{ top: `${10 + ((i * 17) % 28)}%`, animationDuration: `${22 + ((i * 9) % 14)}s`, animationDelay: `-${(i * 13) % 26}s`, transform: `scale(${0.7 + (i % 3) * 0.3})` }}
    />
  ));
  return (
    <div className="nightfall" aria-hidden="true">
      <div className="birds crows">{crows}</div>
      <svg className="pines" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <path d={PINES} fill="#0d0a14" />
      </svg>
      <div className="fog" />
    </div>
  );
}

/** Arcade theme: a neon sky over a glowing grid, with pixels floating up. */
function Arcade() {
  const colors = ['#ff5cc8', '#5ef0ff', '#b8ff5e', '#ffe14d'];
  const pixels = Array.from({ length: 14 }, (_, i) => {
    const size = 8 + ((i * 5) % 10);
    return (
      <span
        key={i}
        style={{
          left: `${(i * 67 + 5) % 97}%`,
          width: size,
          height: size,
          background: colors[i % 4],
          animationDuration: `${12 + ((i * 7) % 10)}s`,
          animationDelay: `-${(i * 17) % 20}s`,
        }}
      />
    );
  });
  const lines = [];
  for (let i = -10; i <= 10; i++) lines.push(<path key={`v${i}`} d={`M${600 + i * 30} 0L${600 + i * 150} 300`} />);
  for (let j = 1; j < 8; j++) lines.push(<path key={`h${j}`} d={`M0 ${Math.pow(j, 1.8) * 7}H1200`} />);
  return (
    <div className="arcade" aria-hidden="true">
      <div className="pixels">{pixels}</div>
      <svg className="grid" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <rect width="1200" height="300" fill="#1b1046" />
        <g fill="none" stroke="#ff5cc8" strokeWidth="2.5" opacity=".75">
          {lines}
        </g>
        <path d="M0 1.5H1200" stroke="#5ef0ff" strokeWidth="3" />
      </svg>
    </div>
  );
}

/** Hero theme: a halftone comic sky over a city skyline, with lightning flashing. */
/** Marvel films: a starfield over a dark skyline, with two searchlights sweeping slowly. */
function Cosmos() {
  const stars = Array.from({ length: 28 }, (_, i) => (
    <span key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 62}%`, animationDelay: `-${(i * 0.7) % 5}s`, transform: `scale(${0.6 + (i % 4) * 0.3})` }} />
  ));
  return (
    <div className="cosmos" aria-hidden="true">
      <div className="stars">{stars}</div>
      <div className="beam b1" />
      <div className="beam b2" />
      <svg className="city" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <path d={CITY} fill="#140a30" stroke="#0b0520" strokeWidth="5" strokeLinejoin="round" />
        <rect y="280" width="1200" height="20" fill="#0b0520" />
      </svg>
    </div>
  );
}

function Comic() {
  const bolts = Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ left: `${8 + i * 21}%`, top: `${8 + ((i * 23) % 30)}%`, animationDelay: `-${i * 1.3}s` }} />
  ));
  return (
    <div className="comic" aria-hidden="true">
      <div className="bolts">{bolts}</div>
      <svg className="city" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <path d={CITY} fill="#24457a" stroke="#13203a" strokeWidth="5" strokeLinejoin="round" />
        <rect y="280" width="1200" height="20" fill="#13203a" />
      </svg>
    </div>
  );
}

const CITY = (() => {
  let d = 'M0 300';
  let x = 0;
  let i = 0;
  while (x < 1200) {
    const w = 50 + ((i * 37) % 60);
    const h = 90 + ((i * 53) % 150);
    d += `V${300 - h}H${x + w}`;
    x += w;
    i++;
  }
  return `${d}V300Z`;
})();

/** Stage theme: velvet curtains and spotlights sweeping across the stage. */
function Theater() {
  return (
    <div className="theater" aria-hidden="true">
      <div className="beams">
        <span />
        <span />
      </div>
      <svg className="curtain cl" viewBox="0 0 200 800" preserveAspectRatio="none">
        <path d="M0 0h200c-30 200-40 500 20 800H0z" fill="#a3123f" />
        <path d="M60 0c-10 260 0 520 30 800M130 0c-12 260 0 520 50 800" fill="none" stroke="#6e0b2b" strokeWidth="10" />
      </svg>
      <svg className="curtain cr" viewBox="0 0 200 800" preserveAspectRatio="none">
        <path d="M0 0h200c-30 200-40 500 20 800H0z" fill="#a3123f" />
        <path d="M60 0c-10 260 0 520 30 800M130 0c-12 260 0 520 50 800" fill="none" stroke="#6e0b2b" strokeWidth="10" />
      </svg>
      <div className="floor" />
    </div>
  );
}

/** Lair theme: a secret base wall with circuit lines, a radar sweep and blinking alarm lights. */
function Lair() {
  const lights = Array.from({ length: 6 }, (_, i) => (
    <span key={i} style={{ left: `${6 + i * 17}%`, animationDelay: `-${(i * 0.37).toFixed(2)}s` }} />
  ));
  return (
    <div className="lair" aria-hidden="true">
      <div className="radar" />
      <div className="lights">{lights}</div>
    </div>
  );
}

/** Paris theme: a pink sunset over rooftops and an iron tower, with hearts floating up. */
function ParisSky() {
  const hearts = Array.from({ length: 12 }, (_, i) => {
    const size = 12 + ((i * 7) % 14);
    return (
      <span
        key={i}
        style={{
          left: `${(i * 59 + 9) % 96}%`,
          width: size,
          height: size,
          animationDuration: `${14 + ((i * 5) % 10)}s`,
          animationDelay: `-${(i * 13) % 22}s`,
        }}
      />
    );
  });
  return (
    <div className="paris" aria-hidden="true">
      <div className="hearts">{hearts}</div>
      <svg className="roofs" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <path d="M810 300V250l10-50h8l8-60h6l6-70h4l2-40 2 40h4l6 70h6l8 60h8l10 50v50z" fill="#4b3366" />
        <path d={ROOFS} fill="#6b4c8a" stroke="#2b1630" strokeWidth="5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

const ROOFS = (() => {
  let d = 'M0 300';
  let x = 0;
  let i = 0;
  while (x < 1200) {
    const w = 70 + ((i * 29) % 50);
    const h = 70 + ((i * 41) % 60);
    const peak = 16 + ((i * 7) % 16);
    d += `V${300 - h}L${x + w / 2} ${300 - h - peak}L${x + w} ${300 - h}`;
    if (i % 2 === 0) d += `V${300 - h - 4}h-10v-16h-8v20`;
    x += w;
    i++;
  }
  return `${d}V300Z`;
})();

/** Football themes: sky, a curve of stands full of fans, floodlights, and a striped pitch. */
function Stadium({ variant }: { variant: FootballTheme }) {
  const twinkles =
    variant === 'starnight' || variant === 'riviera'
      ? Array.from({ length: 16 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 37 + 7) % 96}%`, top: `${(i * 23 + 5) % 45}%`, animationDelay: `-${(i * 0.7).toFixed(1)}s` }} />
        ))
      : null;
  return (
    <div className={`stadium-bg ${variant}`} aria-hidden="true">
      {twinkles ? <div className="twinkles">{twinkles}</div> : null}
      <div className="lights">
        <i />
        <i />
      </div>
      <div className="stands" />
      <div className="turf" />
    </div>
  );
}

/** A deterministic spread of floating things, so server and browser draw the same page. */
function floaters(n: number, min: number, spread: number, slow: number) {
  return Array.from({ length: n }, (_, i) => {
    const size = min + ((i * 7) % spread);
    return (
      <span
        key={i}
        style={{
          left: `${(i * 59 + 9) % 96}%`,
          width: size,
          height: size,
          animationDuration: `${slow + ((i * 5) % 10)}s`,
          animationDelay: `-${(i * 13) % 22}s`,
        }}
      />
    );
  });
}

/** Castle theme: a night sky over far-off towers, with candles drifting slowly upward. */
function CastleSky() {
  return (
    <div className="castle-bg" aria-hidden="true">
      <div className="candles">{floaters(10, 10, 8, 20)}</div>
      <svg className="towers" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <path d="M0 300V220l120-70 90 50 120-90 110 80 80-50 120 70 140-80 130 70 90-40 110 60v80z" fill="#1c1838" />
        <path d="M760 300V170h26v-40l14-40 14 40v40h22v-60l16-46 16 46v60h22v130z" fill="#231d3c" stroke="#120f26" strokeWidth="5" strokeLinejoin="round" />
        <g fill="#ffcf5a"><rect x="796" y="188" width="10" height="16" rx="5" /><rect x="840" y="150" width="10" height="16" rx="5" /><rect x="840" y="210" width="10" height="16" rx="5" /></g>
      </svg>
    </div>
  );
}

/** Upside theme: a red, stormy night with spores floating up and a flicker of lights along the top. */
function UpsideSky() {
  const bulbs = ['#ff3b3b', '#ffcf3b', '#3bd16f', '#3b9bff', '#ff8a3b', '#d13bff'];
  return (
    <div className="upside-bg" aria-hidden="true">
      <div className="spores">{floaters(16, 3, 5, 18)}</div>
      <div className="bulbs">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ left: `${3 + i * 7}%`, background: bulbs[i % 6], animationDelay: `-${(i * 0.53).toFixed(2)}s` }} />
        ))}
      </div>
    </div>
  );
}

/** Sitter theme: candy-stripe wallpaper with sprinkles drifting down. */
function SitterRoom() {
  return (
    <div className="sitter-bg" aria-hidden="true">
      <div className="sprinkles">{floaters(14, 6, 4, 16)}</div>
    </div>
  );
}

/** Candle theme: a dark green hall with coloured light from a tall window, and dust drifting in it. */
function CandleHall() {
  const c = ['#e4577c', '#ffb938', '#7cc7e8', '#8fd08a', '#b58be0'];
  return (
    <div className="candle-bg" aria-hidden="true">
      <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="cdfade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".34" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="cdmask">
            <rect width="400" height="560" fill="url(#cdfade)" />
          </mask>
        </defs>
        {/* the window's coloured panes, thrown across the wall */}
        <g mask="url(#cdmask)" transform="translate(-40 0) skewX(-8)">
          {Array.from({ length: 11 }, (_, r) =>
            Array.from({ length: 8 }, (_, k) => (
              <path key={`${r}-${k}`} d={`M${k * 72 + (r % 2 ? 36 : 0)} ${r * 58 - 58}l33 55-33 55-33-55z`} fill={c[(r * 2 + k * 3) % 5]} />
            )),
          )}
        </g>
      </svg>
      <div className="motes">{floaters(16, 3, 4, 20)}</div>
    </div>
  );
}

/** Pizza theme: a comic-book sky over the bay, slices floating up, and rooftops at both sides. */
function PizzaCity() {
  const ink = '#2a1147';
  const slices = Array.from({ length: 11 }, (_, i) => {
    const w = 24 + ((i * 11) % 18);
    return (
      <span key={i} style={{ left: `${(i * 67 + 4) % 94}%`, width: w, height: w * 1.1, animationDuration: `${14 + ((i * 7) % 11)}s`, animationDelay: `-${(i * 23) % 22}s` }}>
        <svg viewBox="0 0 40 44">
          <path d="M4 10Q20 0 36 10L21 42z" fill="#ffd23f" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M3 11Q20-3 37 11" fill="none" stroke="#dd8a32" strokeWidth="6" strokeLinecap="round" />
          <circle cx="17" cy="18" r="3.4" fill="#e8452c" /><circle cx="26" cy="19" r="3.4" fill="#e8452c" /><circle cx="21" cy="29" r="3" fill="#e8452c" />
        </svg>
      </span>
    );
  });
  const tower = (x: number, y: number, w: number, c: string) => (
    <g key={x}>
      <rect x={x} y={y} width={w} height="460" fill={c} stroke={ink} strokeWidth="5" />
      {Array.from({ length: 12 }, (_, k) => (
        <rect key={k} x={x + 9 + (k % 2) * (w / 2 - 3)} y={y + 18 + Math.floor(k / 2) * 34} width="11" height="17" fill={(k + x) % 3 ? '#ffe27a' : '#3d1c78'} />
      ))}
    </g>
  );
  return (
    <div className="pizza-bg" aria-hidden="true">
      <div className="slices">{slices}</div>
      <svg className="roofs rl" viewBox="0 0 130 420">{[tower(-10, 150, 62, '#7d45cf'), tower(46, 250, 58, '#5c2ca6')]}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{[tower(-10, 200, 62, '#6a35b8'), tower(46, 290, 58, '#7d45cf')]}</svg>
    </div>
  );
}

/** Bistro theme: a pink Paris morning, petals on the breeze, a lamp post on one side and roses on the other. */
function BistroStreet() {
  const ink = '#3a1626';
  const rose = (x: number, y: number, r: number, c: string) => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r={r} fill={c} stroke={ink} strokeWidth="4" />
      <path d={`M${x - r * 0.45} ${y}q${r * 0.45}-${r * 0.7} ${r * 0.9} 0-${r * 0.45} ${r * 0.6}-${r * 0.9} 0`} fill="none" stroke={ink} strokeWidth="3" />
    </g>
  );
  return (
    <div className="bistro-bg" aria-hidden="true">
      <div className="petals">{floaters(16, 8, 9, 14)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420">
        <g stroke={ink} strokeLinejoin="round" strokeLinecap="round">
          <path d="M44 430V120" strokeWidth="16" /><path d="M44 430V120" stroke="#2f7a5c" strokeWidth="8" />
          <path d="M22 118l8-56h28l8 56z" fill="#fff3b8" strokeWidth="5" /><path d="M18 62h52L44 34z" fill="#2f7a5c" strokeWidth="5" />
          <path d="M44 172q-20-16-34 2M44 172q22-16 36 2" fill="none" strokeWidth="7" />
        </g>
        {[rose(10, 192, 15, '#ff7d9c'), rose(34, 204, 14, '#ffd23f'), rose(58, 204, 14, '#ff9ab8'), rose(80, 190, 15, '#e23a52')]}
      </svg>
      <svg className="roofs rr" viewBox="0 0 130 420">
        <g fill="#5fae6b" stroke={ink} strokeWidth="5"><circle cx="44" cy="262" r="46" /><circle cx="92" cy="300" r="42" /><circle cx="34" cy="324" r="44" /></g>
        {[rose(30, 246, 15, '#ff7d9c'), rose(66, 276, 14, '#fff'), rose(100, 290, 15, '#e23a52'), rose(26, 312, 14, '#ffd23f'), rose(66, 330, 15, '#ff7d9c')]}
        <path d="M6 362h108l-14 64H20z" fill="#d9774a" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
        <path d="M0 348h120v20H0z" fill="#e98d5e" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Lantern theme: deep green woods at night, low mist, fireflies, and bare trees leaning in. */
function LanternWoods() {
  return (
    <div className="lantern-bg" aria-hidden="true">
      <div className="fog" />
      <div className="flies">{floaters(20, 4, 4, 18)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420">
        <g fill="none" stroke="#071a1c" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 430C34 330 14 250 26 150S14 50 20 6" strokeWidth="26" /><path d="M26 210C56 190 66 160 72 120M70 150C88 140 96 126 100 106M24 280C48 270 62 250 66 230M22 110C40 96 46 76 48 54" strokeWidth="11" />
        </g>
        <path d="M28 330q-8-60 0-120" fill="none" stroke="#1d4a4d" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <svg className="roofs rr" viewBox="0 0 130 420">
        <g fill="none" stroke="#071a1c" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 430C34 350 12 280 28 190S18 100 26 60" strokeWidth="24" /><path d="M26 250C56 232 64 206 70 170M66 200C84 190 92 174 94 156M22 320C46 312 58 296 64 276" strokeWidth="10" />
        </g>
      </svg>
    </div>
  );
}
