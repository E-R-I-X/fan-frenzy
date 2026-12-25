// Original scenes for the show tickets and menus (every show after SpongeBob and Avatar).
// Generic landscapes and objects only. `uid` keeps gradient ids unique when a scene appears twice on a page.
import type { FootballTheme } from '@/lib/types';
import Sprite from './Sprite';

const place = (name: string, x: number, y: number, s: number, key?: string) => (
  <g key={key ?? `${name}-${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
    <Sprite name={name} />
  </g>
);

/** Walls: a towering stone wall at dawn, a little town below and birds overhead. */
export function WallScene({ uid }: { uid: string }) {
  const sky = `wsky-${uid}`;
  const bricks = [];
  for (let row = 0; row < 7; row++)
    for (let col = 0; col < 13; col++)
      bricks.push(<rect key={`${row}-${col}`} x={col * 40 - (row % 2) * 20} y={92 + row * 22} width="40" height="22" />);
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb8d4" />
          <stop offset=".6" stopColor="#d9e4e6" />
          <stop offset="1" stopColor="#f3dcb4" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="400" cy="50" r="26" fill="#fff4d6" />
      <g fill="#fff" opacity=".85">
        <ellipse cx="90" cy="46" rx="44" ry="12" />
        <ellipse cx="300" cy="30" rx="56" ry="11" />
      </g>
      <rect y="92" width="480" height="160" fill="#b9ae9c" />
      <g fill="none" stroke="#8c8270" strokeWidth="2">{bricks}</g>
      <path d="M0 92h480" stroke="#6e6556" strokeWidth="6" />
      <path d="M200 252v-90a40 40 0 0 1 80 0v90z" fill="#5a5146" stroke="#3d362e" strokeWidth="4" />
      <path d="M0 252h480v68H0z" fill="#8fae6b" />
      <path d="M0 252q120-10 240 0t240 0" fill="none" stroke="#6f8e50" strokeWidth="4" />
      {place('house', 40, 228, 0.42)}
      {place('house', 96, 238, 0.34)}
      {place('house', 330, 232, 0.4)}
      {place('house', 392, 240, 0.32)}
      {place('tree', 150, 236, 0.4)}
      {place('tree', 290, 244, 0.32)}
      <g fill="none" stroke="#2b2f36" strokeWidth="3" strokeLinecap="round">
        <path d="M120 70q8-8 16 0q8-8 16 0" />
        <path d="M170 56q6-6 12 0q6-6 12 0" />
        <path d="M360 100q7-7 14 0q7-7 14 0" />
      </g>
    </svg>
  );
}

/** Dreamland: a pink castle under a rainbow, with sparkles and butterflies. */
/** `bare` leaves out the castle, for a family card that puts its own picture in the middle. */
export function DreamScene({ uid, bare = false }: { uid: string; bare?: boolean }) {
  const sky = `dsky-${uid}`;
  const sparkle = (x: number, y: number, r: number) => (
    <path key={`${x}-${y}`} d={`M${x} ${y - r}l${r * 0.3} ${r * 0.7} ${r * 0.7} ${r * 0.3}-${r * 0.7} ${r * 0.3}-${r * 0.3} ${r * 0.7}-${r * 0.3}-${r * 0.7}-${r * 0.7}-${r * 0.3} ${r * 0.7}-${r * 0.3}z`} fill="#fff" />
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b8ff" />
          <stop offset=".55" stopColor="#ffc6e4" />
          <stop offset="1" stopColor="#ffe6d0" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <g fill="none" strokeWidth="12" opacity=".55">
        <path d="M40 300a200 200 0 0 1 400 0" stroke="#ff8fa3" />
        <path d="M52 300a188 188 0 0 1 376 0" stroke="#ffd27a" />
        <path d="M64 300a176 176 0 0 1 352 0" stroke="#9ee6a8" />
        <path d="M76 300a164 164 0 0 1 328 0" stroke="#8fd3ff" />
      </g>
      <g fill="#fff" opacity=".9">
        <ellipse cx="80" cy="250" rx="70" ry="24" />
        <ellipse cx="400" cy="256" rx="80" ry="26" />
      </g>
      {bare ? null : place('castle', 160, 92, 1.35)}
      <path d="M0 290q120-26 240-8t240-6v44H0z" fill="#ffd0e6" />
      {place('butterfly', 60, 80, 0.4)}
      {place('butterfly', 380, 120, 0.32)}
      {place('flower', 30, 262, 0.36)}
      {place('flower', 420, 264, 0.32)}
      {[sparkle(120, 40, 10), sparkle(350, 60, 8), sparkle(430, 30, 12), sparkle(60, 180, 7), sparkle(400, 200, 9), sparkle(250, 30, 6)]}
    </svg>
  );
}

/** Nightfall: a full moon over a dark forest, an old house on the hill and crows in the sky. */
export function NightScene({ uid }: { uid: string }) {
  const sky = `nsky-${uid}`;
  const moon = `nmoon-${uid}`;
  const pine = (x: number, h: number, fill: string) => (
    <path key={`${x}-${h}`} d={`M${x} ${300 - h}l${h * 0.28} ${h * 0.45}h-${h * 0.1}l${h * 0.2} ${h * 0.35}h-${h * 0.12}l${h * 0.2} ${h * 0.2}h-${h * 0.92}l${h * 0.2}-${h * 0.2}h-${h * 0.12}l${h * 0.2}-${h * 0.35}h-${h * 0.1}z`} fill={fill} />
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f1020" />
          <stop offset=".6" stopColor="#2b1838" />
          <stop offset="1" stopColor="#5a1f2e" />
        </linearGradient>
        <radialGradient id={moon}>
          <stop offset="0" stopColor="#fff6dc" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <g fill="#fff" opacity=".7">
        <circle cx="40" cy="30" r="1.5" />
        <circle cx="140" cy="60" r="1.2" />
        <circle cx="220" cy="24" r="1.4" />
        <circle cx="300" cy="80" r="1" />
        <circle cx="440" cy="120" r="1.3" />
      </g>
      <circle cx="350" cy="86" r="80" fill={`url(#${moon})`} />
      <circle cx="350" cy="86" r="46" fill="#f4ecd2" />
      <circle cx="336" cy="74" r="8" fill="#e4d9b8" />
      <circle cx="364" cy="100" r="6" fill="#e4d9b8" />
      <path d="M0 230q100-50 200-30t280-20v140H0z" fill="#1d1426" />
      <g transform="translate(150 150)">
        <path d="M0 50V22L40 0l40 22v28z" fill="#2a1f36" stroke="#120d18" strokeWidth="3" />
        <path d="M-6 24L40-4l46 28" fill="none" stroke="#120d18" strokeWidth="5" />
        <rect x="16" y="26" width="10" height="12" fill="#ffcf5a" />
        <rect x="54" y="26" width="10" height="12" fill="#ffcf5a" />
        <rect x="35" y="32" width="10" height="18" fill="#120d18" />
      </g>
      {[pine(10, 120, '#120d18'), pine(60, 90, '#160f1f'), pine(300, 100, '#160f1f'), pine(380, 130, '#120d18'), pine(440, 96, '#160f1f')]}
      <rect y="300" width="480" height="20" fill="#0b0810" />
      <path d="M0 270q120-14 240 0t240 0v14H0z" fill="#fff" opacity=".08" />
      <g fill="none" stroke="#0b0810" strokeWidth="3.5" strokeLinecap="round">
        <path d="M90 70q9-9 18 0q9-9 18 0" />
        <path d="M150 104q7-7 14 0q7-7 14 0" />
        <path d="M250 60q8-8 16 0q8-8 16 0" />
      </g>
    </svg>
  );
}

/** Arcade: a neon sunset over a glowing grid, with an arcade cabinet and floating pixels. */
export function ArcadeScene({ uid }: { uid: string }) {
  const sky = `asky-${uid}`;
  const sun = `asun-${uid}`;
  const grid = [];
  for (let i = 0; i <= 12; i++) grid.push(<path key={`v${i}`} d={`M${240 + (i - 6) * 14} 214L${240 + (i - 6) * 90} 320`} />);
  for (let j = 0; j < 6; j++) {
    const y = 214 + Math.pow(j + 1, 1.7) * 5;
    grid.push(<path key={`h${j}`} d={`M0 ${y}H480`} />);
  }
  const pixels = [
    [60, 60, '#ff5cc8'],
    [110, 120, '#5ef0ff'],
    [400, 70, '#b8ff5e'],
    [430, 150, '#ffe14d'],
    [40, 170, '#5ef0ff'],
    [350, 40, '#ff5cc8'],
  ] as const;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b1046" />
          <stop offset=".6" stopColor="#4b1f7a" />
          <stop offset="1" stopColor="#e0368a" />
        </linearGradient>
        <linearGradient id={sun} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe14d" />
          <stop offset="1" stopColor="#ff5cc8" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="240" cy="190" r="86" fill={`url(#${sun})`} />
      <g fill="#4b1f7a">
        <rect x="150" y="150" width="180" height="6" />
        <rect x="150" y="168" width="180" height="8" />
        <rect x="150" y="188" width="180" height="10" />
      </g>
      <rect y="214" width="480" height="106" fill="#1b1046" />
      <g fill="none" stroke="#ff5cc8" strokeWidth="2" opacity=".8">
        {grid}
      </g>
      {pixels.map(([x, y, c]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="12" height="12" fill={c} stroke="#1b1233" strokeWidth="2.5" />
      ))}
      <g transform="translate(176 96)" stroke="#1b1233" strokeWidth="4" strokeLinejoin="round">
        <path d="M14 0h100l8 26v172H6V26z" fill="#7b5cff" />
        <rect x="22" y="34" width="84" height="64" rx="6" fill="#1b1233" />
        <rect x="30" y="42" width="68" height="48" rx="4" fill="#2fd8a6" />
        <path d="M6 112h116v24H6z" fill="#9a86ff" />
        <circle cx="38" cy="124" r="6" fill="#ff5cc8" />
        <path d="M38 118v-12" fill="none" />
        <circle cx="38" cy="104" r="6" fill="#ff5cc8" />
        <circle cx="72" cy="124" r="5" fill="#ffe14d" />
        <circle cx="90" cy="124" r="5" fill="#5ef0ff" />
        <rect x="18" y="6" width="92" height="18" rx="4" fill="#ff5cc8" />
      </g>
      {place('star', 86, 64, 0.42)}
      {place('gamepad', 336, 110, 0.6)}
    </svg>
  );
}

/** Hero: a bright comic-book sky over a city, with lightning bolts. */
export function HeroScene({ uid }: { uid: string }) {
  const dots = `hdots-${uid}`;
  const towers = [
    [0, 200, 60],
    [56, 170, 50],
    [100, 214, 44],
    [140, 150, 56],
    [300, 160, 54],
    [350, 196, 46],
    [392, 140, 52],
    [440, 186, 48],
  ];
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <pattern id={dots} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="2.4" fill="#fff" opacity=".35" />
        </pattern>
      </defs>
      <rect width="480" height="320" fill="#3b7be0" />
      <rect width="480" height="320" fill={`url(#${dots})`} />
      <path d="M240 40l22 46 50-14-30 42 44 26-50 8 8 50-42-30-30 40-6-50-50 4 38-34-30-40 50 6z" fill="#ffd23f" stroke="#13203a" strokeWidth="5" strokeLinejoin="round" />
      <g fill="#24457a" stroke="#13203a" strokeWidth="4">
        {towers.map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={320 - y} />
        ))}
      </g>
      <g fill="#ffe680">
        {towers.flatMap(([x, y, w]) =>
          [0, 1, 2, 3].map((r) => <rect key={`${x}-${r}`} x={x + 10} y={y + 16 + r * 26} width={w - 20} height="8" opacity={r % 2 ? 0.55 : 0.9} />),
        )}
      </g>
      <rect y="292" width="480" height="28" fill="#13203a" />
      {place('bolt', 40, 30, 0.6)}
      {place('bolt', 380, 20, 0.5)}
      {place('cape', 204, 118, 0.6)}
    </svg>
  );
}

/** Stage: red curtains, spotlights and a microphone waiting on stage. */
export function StageScene({ uid }: { uid: string }) {
  const back = `stback-${uid}`;
  const beam = `stbeam-${uid}`;
  const folds = (x: number, flip: boolean) => (
    <g key={x} transform={flip ? `translate(480 0) scale(-1 1)` : undefined}>
      <path d="M0 0h110c-6 80-2 200 26 320H0z" fill="#a3123f" stroke="#2a0f1a" strokeWidth="4" />
      <path d="M30 20c-4 90 0 200 14 300M66 20c-4 90 2 200 26 300" fill="none" stroke="#6e0b2b" strokeWidth="5" />
    </g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={back} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0f1a" />
          <stop offset="1" stopColor="#5c0f2a" />
        </linearGradient>
        <linearGradient id={beam} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6d0" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff6d0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${back})`} />
      <path d="M150 0h40l70 250h-180z" fill={`url(#${beam})`} />
      <path d="M290 0h40l70 250h-180z" fill={`url(#${beam})`} />
      <path d="M0 250h480v70H0z" fill="#8b4a2b" />
      <path d="M0 250h480" stroke="#2a0f1a" strokeWidth="5" />
      <g stroke="#5e3218" strokeWidth="3">
        <path d="M0 274h480M0 298h480" />
      </g>
      <ellipse cx="240" cy="256" rx="120" ry="16" fill="#fff6d0" opacity=".35" />
      {place('mic', 192, 140, 0.8)}
      {[folds(0, false), folds(1, true)]}
      <path d="M0 0h480v34q-30 22-60 0-30 22-60 0-30 22-60 0-30 22-60 0-30 22-60 0-30 22-60 0-30 22-60 0-30 22-60 0z" fill="#c2185b" stroke="#2a0f1a" strokeWidth="4" />
      {place('star', 150, 40, 0.3)}
      {place('star', 310, 56, 0.24)}
    </svg>
  );
}

/** Lair: a secret base with a wall of screens, a radar and glowing tubes. */
export function LairScene({ uid }: { uid: string }) {
  const wall = `lwall-${uid}`;
  const screens = [
    [150, 40],
    [250, 40],
    [150, 110],
    [250, 110],
  ];
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b2430" />
          <stop offset="1" stopColor="#123c4c" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${wall})`} />
      <g fill="none" stroke="#1f5a6b" strokeWidth="3">
        <path d="M0 60h90v-30h40M0 150h60v40h60M480 80h-80v-40h-40M480 200h-60v-30h-40" />
      </g>
      <g stroke="#0d1b24" strokeWidth="4">
        {screens.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="84" height="58" rx="6" fill="#0d1b24" />
            <rect x={x + 8} y={y + 8} width="68" height="42" rx="3" fill="#1f5a6b" stroke="none" />
          </g>
        ))}
      </g>
      <g fill="none" stroke="#4fe3c1" strokeWidth="3">
        <path d="M164 70l12-10 12 6 14-14 14 8" />
        <circle cx="300" cy="69" r="14" />
        <path d="M300 69l10-10" />
        <path d="M164 136h30M164 146h46M164 156h22" />
        <path d="M264 150q14-24 28 0t28 0" />
      </g>
      <g stroke="#0d1b24" strokeWidth="4">
        <rect x="40" y="120" width="50" height="150" rx="25" fill="#bff8ff" opacity=".55" />
        <rect x="390" y="120" width="50" height="150" rx="25" fill="#bff8ff" opacity=".55" />
        <rect x="34" y="262" width="62" height="16" rx="4" fill="#5a6470" />
        <rect x="384" y="262" width="62" height="16" rx="4" fill="#5a6470" />
      </g>
      <path d="M0 276h480v44H0z" fill="#0d1b24" />
      <path d="M140 276l30-50h140l30 50z" fill="#24505e" stroke="#0d1b24" strokeWidth="4" />
      <circle cx="240" cy="22" r="12" fill="#ff4b3e" stroke="#0d1b24" strokeWidth="4" />
      <path d="M226 22a14 14 0 0 1 28 0" fill="none" stroke="#ff4b3e" strokeWidth="3" opacity=".5" />
      {place('mask', 196, 196, 0.4)}
      {place('bolt', 264, 192, 0.34)}
    </svg>
  );
}

/** Paris: a pink sunset over rooftops, an iron tower and floating hearts. */
export function ParisScene({ uid }: { uid: string }) {
  const sky = `psky-${uid}`;
  const roofs = 'M0 250v-40h30l16-20 16 20h24v-30h10v10h10l20-24 20 24h30v20l24-18 24 18h20v-26h10v12h12l18-22 18 22h26v-20h30l20-26 20 26h26v-14h10v14h22l14-18 14 18v74z';
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9a8ff" />
          <stop offset=".55" stopColor="#ffb3c8" />
          <stop offset="1" stopColor="#ffd9b3" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="380" cy="150" r="44" fill="#fff2c4" opacity=".9" />
      <g fill="#fff" opacity=".8">
        <ellipse cx="90" cy="60" rx="50" ry="12" />
        <ellipse cx="330" cy="44" rx="60" ry="12" />
      </g>
      {place('tower', 168, 26, 1.2)}
      <path d={roofs} fill="#6b4c8a" stroke="#2b1630" strokeWidth="4" strokeLinejoin="round" transform="translate(0 20)" />
      <g fill="#ffe08a">
        <rect x="40" y="252" width="10" height="12" />
        <rect x="120" y="244" width="10" height="12" />
        <rect x="300" y="248" width="10" height="12" />
        <rect x="420" y="250" width="10" height="12" />
      </g>
      <path d="M0 290q120-12 240 0t240 0v30H0z" fill="#8fc8e8" stroke="#2b1630" strokeWidth="4" />
      {place('heart', 50, 100, 0.3)}
      {place('heart', 420, 70, 0.26)}
      {place('macaron', 360, 200, 0.4)}
    </svg>
  );
}

const STADIUM_SKY: Record<FootballTheme, [string, string, string]> = {
  floodlit: ['#120c33', '#2a1a5e', '#4b2a9e'],
  starnight: ['#081230', '#0e1f4d', '#1d3a8a'],
  golden: ['#ff9a5a', '#ffc46b', '#ffe3a3'],
  pitch: ['#5ab0f0', '#8fd0ff', '#d4efff'],
  sunset: ['#4a1a5c', '#e0533c', '#ffb35c'],
  azure: ['#1e6fd0', '#4aa3f0', '#bfe3ff'],
  crimson: ['#2b0710', '#7a0f1f', '#c2283a'],
  riviera: ['#0c1e3a', '#14506b', '#3bb3b0'],
  eagles: ['#2f8fd8', '#7cc6f2', '#d9f2ff'],
  amber: ['#1a0f08', '#5c2a0c', '#d9701e'],
  continental: ['#0b2a6b', '#1d4fb8', '#7fb0ff'],
};
const NIGHT = new Set<FootballTheme>(['floodlit', 'starnight', 'crimson', 'riviera', 'amber', 'continental']);
/** Bunting colours: green and white for Nigeria; many nations for the Euros. */
const BUNTING: Partial<Record<FootballTheme, string[]>> = {
  eagles: ['#0f8a4f', '#ffffff'],
  continental: ['#ff6b5b', '#ffd23f', '#ffffff', '#2fd8a6', '#5ab0f0', '#c6b5ff'],
};

/** Football: a stadium with stands, floodlights and a striped pitch. Each competition gets its own sky and touches. */
export function StadiumScene({ uid, variant }: { uid: string; variant: FootballTheme }) {
  const sky = `ssky-${uid}`;
  const beam = `sbeam-${uid}`;
  const [a, b, c] = STADIUM_SKY[variant];
  const night = NIGHT.has(variant);
  const crowd = [];
  const colors =
    variant === 'crimson' ? ['#ffd23f', '#ffd23f', '#ff3b4f', '#fff', '#ffd23f', '#12172b'] : variant === 'eagles' ? ['#0f8a4f', '#fff', '#0f8a4f', '#ffd23f', '#fff', '#2fd8a6'] : ['#ff6b5b', '#ffd23f', '#5ab0f0', '#fff', '#2fd8a6', '#c6b5ff'];
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 40; i++) crowd.push(<circle key={`${row}-${i}`} cx={8 + i * 12 + (row % 2) * 6} cy={150 + row * 12} r="3.2" fill={colors[(i * 7 + row * 3) % 6]} />);
  const stripes = [];
  for (let i = 0; i < 8; i++) stripes.push(<path key={i} d={`M${-80 + i * 80} 320L${130 + i * 28} 206h28L${-40 + i * 80 + 40} 320z`} fill={i % 2 ? '#2f9e4f' : '#36b05a'} />);
  const flags = BUNTING[variant];
  const stars = variant === 'starnight' || variant === 'riviera' ? [[60, 40], [140, 24], [210, 60], [300, 30], [380, 56], [440, 22], [110, 90], [350, 100]] : [];
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset=".6" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
        <linearGradient id={beam} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbe0" stopOpacity=".55" />
          <stop offset="1" stopColor="#fffbe0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      {stars.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y - 7}l2 5 5 .7-3.7 3.4 1 5-4.3-2.5-4.3 2.5 1-5-3.7-3.4 5-.7z`} fill={variant === 'riviera' ? '#d6fff9' : '#ffe27a'} />
      ))}
      {variant === 'golden' ? <circle cx="380" cy="100" r="40" fill="#fff2c4" opacity=".9" /> : null}
      {variant === 'sunset' ? <circle cx="240" cy="118" r="74" fill="#ffd27a" opacity=".95" /> : null}
      {variant === 'riviera' ? <path d="M396 34a24 24 0 1 0 22 34 19 19 0 1 1-22-34z" fill="#fff6d6" /> : null}
      {variant === 'pitch' || variant === 'azure' || variant === 'eagles' ? (
        <g fill="#fff" opacity=".9">
          <ellipse cx="100" cy="60" rx="46" ry="12" />
          <ellipse cx="360" cy="44" rx="56" ry="12" />
        </g>
      ) : null}
      {variant === 'azure' ? <circle cx="420" cy="96" r="26" fill="#fff6c4" /> : null}
      {night ? (
        <>
          <path d="M40 20l-30 170h120z" fill={`url(#${beam})`} />
          <path d="M440 20l-100 170h130z" fill={`url(#${beam})`} />
        </>
      ) : null}
      <g stroke="#12172b" strokeWidth="4">
        <path d="M40 30v110M440 30v110" />
        <rect x="22" y="14" width="36" height="20" rx="3" fill="#fffbe0" />
        <rect x="422" y="14" width="36" height="20" rx="3" fill="#fffbe0" />
      </g>
      {flags ? (
        <g stroke="#12172b" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M40 40Q240 96 440 40" fill="none" />
          {Array.from({ length: 13 }, (_, i) => {
            const x = 58 + i * 28;
            const t = (x - 40) / 400;
            const y = 40 + 4 * 56 * t * (1 - t);
            return <path key={i} d={`M${x - 9} ${y}h18l-9 16z`} fill={flags[i % flags.length]} />;
          })}
        </g>
      ) : null}
      <path d="M0 120l40-12h400l40 12v90H0z" fill={night ? '#2a2f45' : '#6b7690'} stroke="#12172b" strokeWidth="4" />
      <g>{crowd}</g>
      <path d="M0 200h480v120H0z" fill="#36b05a" />
      {stripes}
      <g fill="none" stroke="#fff" strokeWidth="3" opacity=".9">
        <path d="M0 206h480" />
        <path d="M240 206v114" />
        <ellipse cx="240" cy="268" rx="70" ry="26" />
      </g>
      <path d="M0 200h480" stroke="#12172b" strokeWidth="4" />
      {variant === 'floodlit' ? place('ball', 196, 196, 0.72) : null}
      {variant === 'starnight' ? place('bigcup', 186, 150, 0.9) : null}
      {variant === 'golden' ? place('trophy', 186, 150, 0.9) : null}
      {variant === 'pitch' ? place('globe', 120, 196, 0.6) : null}
      {variant === 'pitch' ? place('ball', 290, 220, 0.5) : null}
      {variant === 'floodlit' ? place('cornerflag', 380, 190, 0.6) : null}
      {variant === 'golden' ? place('cleat', 330, 230, 0.55) : null}
      {variant === 'sunset' ? place('ball', 200, 200, 0.7) : null}
      {variant === 'sunset' ? place('cornerflag', 60, 190, 0.6) : null}
      {variant === 'azure' ? place('shield', 196, 170, 0.75) : null}
      {variant === 'crimson' ? place('ball', 196, 196, 0.72) : null}
      {variant === 'crimson' ? place('cleat', 340, 226, 0.5) : null}
      {variant === 'riviera' ? place('trophy', 196, 160, 0.8) : null}
      {variant === 'eagles' ? place('ball', 220, 206, 0.66) : null}
      {variant === 'eagles' ? place('cornerflag', 380, 190, 0.6) : null}
      {variant === 'amber' ? place('trophy', 186, 150, 0.9) : null}
      {variant === 'continental' ? place('trophy', 186, 158, 0.86) : null}
      {variant === 'continental' ? place('ball', 330, 226, 0.5) : null}
    </svg>
  );
}

/**
 * Cosmic (the Marvel films): deep space over a night city. A glowing portal, a ringed planet, six coloured
 * gem-stars and two searchlights sweeping up from the skyline. All original shapes, no logos.
 * `bare` leaves out the portal, for a family card that puts its own picture in the middle.
 */
export function CosmicScene({ uid, bare = false }: { uid: string; bare?: boolean }) {
  const sky = `csky-${uid}`;
  const glow = `cglow-${uid}`;
  const beam = `cbeam-${uid}`;
  const stars = [
    [24, 22, 1.4], [70, 58, 1], [118, 18, 1.2], [160, 70, 0.9], [206, 30, 1.3], [262, 14, 1], [300, 64, 1.1], [344, 26, 1.4],
    [452, 104, 1.2], [20, 118, 1], [94, 140, 1.3], [430, 150, 1], [370, 122, 0.9], [130, 104, 1], [470, 40, 1.1], [52, 180, 0.9],
  ];
  const gems: [number, number, string][] = [
    [62, 86, '#4aa3ff'], [176, 40, '#ffd23f'], [318, 100, '#ff4b4b'], [404, 132, '#b07bff'], [108, 196, '#3ddc84'], [446, 214, '#ff9a3c'],
  ];
  const towers = [
    [0, 236, 46], [42, 212, 38], [78, 250, 30], [106, 196, 44], [148, 232, 34], [180, 220, 40], [262, 228, 36], [296, 204, 42],
    [336, 240, 30], [364, 190, 46], [408, 226, 34], [440, 206, 40],
  ];
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0726" />
          <stop offset=".55" stopColor="#2a1463" />
          <stop offset="1" stopColor="#4a1f6e" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffb347" stopOpacity=".75" />
          <stop offset=".55" stopColor="#ff7a2f" stopOpacity=".25" />
          <stop offset="1" stopColor="#ff7a2f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={beam} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffe08a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <g fill="#fff">
        {stars.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity=".8" />
        ))}
      </g>
      {/* a ringed planet */}
      <ellipse cx="404" cy="58" rx="46" ry="11" fill="none" stroke="#ffb8a8" strokeWidth="4" transform="rotate(-16 404 58)" opacity=".85" />
      <circle cx="404" cy="58" r="24" fill="#ff6b6b" stroke="#1b1033" strokeWidth="4" />
      <path d="M386 50a24 24 0 0 1 30-14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".45" />
      <path d="M359 70a46 11 -16 0 0 90-26" fill="none" stroke="#ffb8a8" strokeWidth="4" opacity=".85" />
      {/* six gem-stars */}
      {gems.map(([x, y, c]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(45)`}>
          <rect x="-7" y="-7" width="14" height="14" rx="2" fill={c} stroke="#1b1033" strokeWidth="3" />
          <rect x="-4" y="-4" width="4" height="4" fill="#fff" opacity=".7" />
        </g>
      ))}
      {/* searchlights */}
      <path d="M150 300L92 0h52z" fill={`url(#${beam})`} />
      <path d="M330 300L340 0h52z" fill={`url(#${beam})`} />
      {/* a glowing portal of sparks */}
      {bare ? null : (
        <g>
          <circle cx="240" cy="128" r="96" fill={`url(#${glow})`} />
          <circle cx="240" cy="128" r="58" fill="#1a0c3d" stroke="#ffb347" strokeWidth="7" strokeDasharray="5 6" />
          <circle cx="240" cy="128" r="46" fill="none" stroke="#ff7a2f" strokeWidth="4" strokeDasharray="2 7" opacity=".9" />
          <path d="M240 98c18 2 26 18 18 30s-28 10-30-4 12-16 20-10" fill="none" stroke="#b07bff" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {/* the night city */}
      <g fill="#140a30" stroke="#0b0520" strokeWidth="3">
        {towers.map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={320 - y} />
        ))}
      </g>
      <g fill="#ffd23f">
        {towers.flatMap(([x, y, w]) =>
          [0, 1, 2].map((r) => <rect key={`${x}-${r}`} x={x + 8} y={y + 14 + r * 22} width={w - 16} height="6" opacity={(x / 2 + r) % 3 === 0 ? 0.8 : 0.3} />),
        )}
      </g>
      <rect y="300" width="480" height="20" fill="#0b0520" />
    </svg>
  );
}

/** Castle (the Harry Potter films): a castle of towers above a dark lake, floating candles and an owl. */
export function CastleScene({ uid }: { uid: string }) {
  const sky = `casky-${uid}`;
  const glow = `caglow-${uid}`;
  const lake = `calake-${uid}`;
  const tower = (x: number, base: number, w: number, h: number, roof: number) => (
    <g key={`t${x}`}>
      <rect x={x} y={base - h} width={w} height={h} fill="#2b2540" />
      <path d={`M${x - 4} ${base - h}l${w / 2 + 4} -${roof}l${w / 2 + 4} ${roof}z`} fill="#3d2f5c" />
      <rect x={x + w / 2 - 4} y={base - h + 14} width="8" height="12" rx="4" fill="#ffcf5a" stroke="none" />
    </g>
  );
  const candle = (x: number, y: number, s: number) => (
    <g key={`c${x}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-14" rx="9" ry="12" fill={`url(#${glow})`} stroke="none" />
      <rect x="-4" y="-6" width="8" height="22" rx="2" fill="#fff4dc" />
      <path d="M0-16q5 6 0 10q-5-4 0-10z" fill="#ffb02e" />
    </g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0d2b" />
          <stop offset=".65" stopColor="#2a2160" />
          <stop offset="1" stopColor="#5b3f86" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffd77a" stopOpacity=".8" />
          <stop offset="1" stopColor="#ffd77a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={lake} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#241c4d" />
          <stop offset="1" stopColor="#0d0b22" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <g fill="#fff" opacity=".75">
        <circle cx="30" cy="40" r="1.4" />
        <circle cx="96" cy="18" r="1.2" />
        <circle cx="180" cy="50" r="1.5" />
        <circle cx="250" cy="20" r="1.1" />
        <circle cx="300" cy="64" r="1.3" />
        <circle cx="456" cy="36" r="1.4" />
      </g>
      <path d="M404 40a30 30 0 1 0 22 50a24 24 0 1 1-22-50z" fill="#f6edcf" />
      <path d="M0 210l70-60 50 30 60-56 70 62 60-40 80 50 90-46v160H0z" fill="#1c1838" />
      <g stroke="#120f26" strokeWidth="3.5" strokeLinejoin="round">
        <path d="M150 232l12-60h170l14 60z" fill="#231d3c" />
        {[tower(158, 190, 30, 70, 40), tower(204, 180, 36, 100, 50), tower(256, 186, 28, 64, 36), tower(296, 190, 34, 84, 46)]}
        <rect x="186" y="150" width="120" height="44" fill="#2b2540" />
        <g fill="#ffcf5a" stroke="none">
          <rect x="196" y="162" width="8" height="12" rx="4" />
          <rect x="216" y="162" width="8" height="12" rx="4" />
          <rect x="268" y="162" width="8" height="12" rx="4" />
          <rect x="288" y="162" width="8" height="12" rx="4" />
        </g>
      </g>
      <rect y="232" width="480" height="88" fill={`url(#${lake})`} />
      <g fill="#ffcf5a" opacity=".35">
        <rect x="194" y="242" width="10" height="3" />
        <rect x="214" y="252" width="14" height="3" />
        <rect x="266" y="246" width="12" height="3" />
        <rect x="286" y="258" width="8" height="3" />
      </g>
      <path d="M0 232h480" stroke="#120f26" strokeWidth="4" />
      <g stroke="#3a2a14" strokeWidth="2.5">
        {[candle(60, 92, 0.9), candle(120, 60, 0.75), candle(366, 118, 0.85), candle(440, 84, 0.7), candle(30, 150, 0.6)]}
      </g>
    </svg>
  );
}

/** Upside (Stranger Things): a quiet 1980s street at night under a red, stormy sky, with a dropped bike. */
export function UpsideScene({ uid }: { uid: string }) {
  const sky = `upsky-${uid}`;
  const lamp = `uplamp-${uid}`;
  const bulbs = ['#ff3b3b', '#ffcf3b', '#3bd16f', '#3b9bff', '#ff8a3b', '#d13bff'];
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e0a1a" />
          <stop offset=".55" stopColor="#3a0c1e" />
          <stop offset="1" stopColor="#8c1428" />
        </linearGradient>
        <radialGradient id={lamp}>
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <path d="M300 30l-18 40h16l-24 50 40-60h-18l16-30z" fill="#ff5a6e" opacity=".85" />
      <path d="M90 50l-10 24h10l-14 30 24-36h-10l10-18z" fill="#ff5a6e" opacity=".6" />
      <g fill="#fff" opacity=".45">
        <circle cx="60" cy="120" r="2" />
        <circle cx="150" cy="96" r="1.6" />
        <circle cx="210" cy="140" r="2.2" />
        <circle cx="360" cy="110" r="1.8" />
        <circle cx="420" cy="150" r="2" />
        <circle cx="250" cy="80" r="1.4" />
        <circle cx="330" cy="170" r="1.5" />
      </g>
      <path d="M-10 62q125 40 250 14t250 12" fill="none" stroke="#1a1020" strokeWidth="3" />
      {bulbs.concat(bulbs).map((c, i) => {
        const x = 10 + i * 40;
        const t = x / 480;
        const y = 62 + (t < 0.5 ? 40 * Math.sin(Math.PI * t * 2) * 0.55 : 12 * Math.sin(Math.PI * (t - 0.5) * 2)) - (t > 0.5 ? 2 : 0) + (t >= 0.5 ? 14 - 28 * (t - 0.5) : 0) * 0;
        return (
          <g key={i}>
            <circle cx={x} cy={y + 10} r="9" fill={c} opacity=".35" />
            <path d={`M${x - 4} ${y + 2}h8v4q0 10-4 12q-4-2-4-12z`} fill={c} stroke="#1a1020" strokeWidth="2" />
          </g>
        );
      })}
      <g stroke="#0d0812" strokeWidth="3.5" strokeLinejoin="round">
        <path d="M250 214v-56l50-34 50 34v56z" fill="#24182c" />
        <path d="M242 162l58-42 58 42" fill="none" strokeWidth="6" />
        <rect x="268" y="170" width="20" height="18" fill="#ffcf5a" />
        <rect x="314" y="176" width="18" height="38" fill="#120a16" />
        <path d="M0 214v-30h230v30M20 184v30M60 184v30M100 184v30M140 184v30M180 184v30M220 184v30" fill="none" stroke="#3a2632" strokeWidth="5" />
      </g>
      <circle cx="420" cy="140" r="60" fill={`url(#${lamp})`} />
      <g stroke="#0d0812" strokeWidth="3.5" strokeLinecap="round">
        <path d="M420 300v-150q0-14-14-14h-10" fill="none" strokeWidth="6" />
        <path d="M388 134h20l-4 10h-12z" fill="#ffe9a8" />
      </g>
      <path d="M0 214h480v106H0z" fill="#1b1220" />
      <path d="M0 214h480" stroke="#0d0812" strokeWidth="4" />
      <path d="M40 268h60M160 268h60M280 268h60M400 268h60" stroke="#c9b37a" strokeWidth="4" opacity=".5" />
      <g transform="translate(120 238) rotate(-8)" fill="none" stroke="#0d0812" strokeWidth="4" strokeLinejoin="round">
        <circle cx="0" cy="22" r="20" fill="#2a1f2c" />
        <circle cx="0" cy="22" r="13" />
        <circle cx="76" cy="22" r="20" fill="#2a1f2c" />
        <circle cx="76" cy="22" r="13" />
        <path d="M0 22l26-30h34l16 30M26-8l18 30 16-30M44 22h-44" stroke="#d6342c" strokeWidth="5" />
        <path d="M20-14h14M58-8l6-12h10" stroke="#0d0812" strokeWidth="4" />
      </g>
    </svg>
  );
}

/** Sitter (Sam & Cat): a sunny, candy-coloured apartment with palm trees outside, a cupcake and toy blocks. */
export function SitterScene({ uid }: { uid: string }) {
  const wall = `siwall-${uid}`;
  const view = `siview-${uid}`;
  // toy blocks with a shape on each face (drawn, not text, so the picture adds no words to the page)
  const block = (x: number, y: number, c: string, shape: 'dot' | 'star' | 'heart') => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="30" height="30" rx="4" fill={c} />
      {shape === 'dot' ? <circle cx={x + 15} cy={y + 15} r="6" fill="#fff" stroke="none" /> : null}
      {shape === 'star' ? <path d={`M${x + 15} ${y + 6}l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z`} fill="#fff" stroke="none" /> : null}
      {shape === 'heart' ? <path d={`M${x + 15} ${y + 23}c-7-4.5-9-8-7.5-11 1.4-2.6 5-2.8 7.5-.2 2.5-2.6 6.1-2.4 7.5.2 1.5 3-.5 6.5-7.5 11z`} fill="#fff" stroke="none" /> : null}
    </g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd0e4" />
          <stop offset="1" stopColor="#ffe3ef" />
        </linearGradient>
        <linearGradient id={view} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5ec8ff" />
          <stop offset="1" stopColor="#bdeeff" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${wall})`} />
      <g fill="#ffb8d6">
        <rect x="0" width="24" height="320" />
        <rect x="72" width="24" height="320" />
        <rect x="144" width="24" height="320" />
        <rect x="216" width="24" height="320" />
        <rect x="288" width="24" height="320" />
        <rect x="360" width="24" height="320" />
        <rect x="432" width="24" height="320" />
      </g>
      <g stroke="#3a1530" strokeWidth="4" strokeLinejoin="round">
        <rect x="250" y="40" width="180" height="140" rx="6" fill={`url(#${view})`} />
        <circle cx="390" cy="78" r="18" fill="#ffd23f" />
        <path d="M250 152q60-18 180 0v28H250z" fill="#ffcf8a" stroke="none" />
        <path d="M300 180q4-60-6-90" fill="none" stroke="#8a5a2b" strokeWidth="7" />
        <path d="M294 92q-30-6-40 14q22-12 40-10q-20 10-26 30q18-22 30-24q6 22 22 30q-6-26-16-32q24-6 40 8q-10-20-40-18q20-18 4-26q-8 16-14 28z" fill="#2fb56a" />
        <path d="M340 104v76M250 110h180" fill="none" strokeWidth="5" />
      </g>
      <path d="M20 70q110 34 220 0" fill="none" stroke="#3a1530" strokeWidth="2.5" />
      {[[40, 78], [80, 88], [120, 94], [160, 92], [200, 82]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={['#ff5fa2', '#ffd23f', '#5ec8ff', '#7be07b', '#c77dff'][i]} stroke="#3a1530" strokeWidth="2" />
      ))}
      <path d="M0 244h480v76H0z" fill="#3fd0c9" />
      <path d="M0 244h480" stroke="#3a1530" strokeWidth="4" />
      <ellipse cx="190" cy="290" rx="150" ry="18" fill="#2db3ad" />
      <g stroke="#3a1530" strokeWidth="4" strokeLinejoin="round">
        <rect x="60" y="196" width="150" height="14" rx="6" fill="#ffffff" />
        <path d="M76 210v40M194 210v40" fill="none" strokeWidth="7" />
        <path d="M108 196l6-30h42l6 30z" fill="#ff5fa2" />
        <path d="M118 196l3-30M134 196v-30M150 196l-3-30" fill="none" stroke="#d63c82" strokeWidth="3" />
        <path d="M104 166q-4-26 22-28q2-16 18-14q18-2 18 16q20 4 14 26z" fill="#fff4f8" />
        <circle cx="140" cy="118" r="9" fill="#e0213b" />
        <path d="M140 109q4-10 12-12" fill="none" strokeWidth="3" />
        {block(300, 226, '#c77dff', 'dot')}
        {block(334, 226, '#ff8a3b', 'heart')}
        {block(317, 196, '#3b9bff', 'star')}
      </g>
      <g stroke="none">
        <rect x="118" y="150" width="6" height="2.5" rx="1" fill="#5ec8ff" transform="rotate(-30 121 151)" />
        <rect x="150" y="146" width="6" height="2.5" rx="1" fill="#ffd23f" transform="rotate(20 153 147)" />
        <rect x="132" y="138" width="6" height="2.5" rx="1" fill="#7be07b" transform="rotate(-10 135 139)" />
      </g>
    </svg>
  );
}

const PANES = ['#e4577c', '#ffb938', '#7cc7e8', '#8fd08a', '#b58be0'];

/** One small moth, wings open. */
export function MothMark({ x, y, k = 1, turn = 0 }: { x: number; y: number; k?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${k})`} stroke="#0f211b" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M0 0C-6-14-24-16-26-6c-1 7 8 11 14 9-7 4-9 12-3 13 7 1 13-7 15-16z" fill="#f3dfc0" />
      <path d="M0 0c6-14 24-16 26-6 1 7-8 11-14 9 7 4 9 12 3 13-7 1-13-7-15-16z" fill="#f3dfc0" />
      <circle cx="-16" cy="-5" r="2.6" fill="#e4577c" stroke="none" />
      <circle cx="16" cy="-5" r="2.6" fill="#e4577c" stroke="none" />
      <path d="M0-5v16" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

/** Candle (The Body): an old school hall on Halloween night, a coloured-glass window, candles, a pumpkin and moths. */
export function CandleScene({ uid }: { uid: string }) {
  const wall = `cdwall-${uid}`;
  const glow = `cdglow-${uid}`;
  const win = `cdwin-${uid}`;
  const arch = 'M176 236V112a64 64 0 0 1 128 0v124z';
  const candles = [
    [40, 46],
    [66, 70],
    [92, 36],
    [146, 30],
    [334, 34],
    [360, 58],
  ];
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f2f27" />
          <stop offset="1" stopColor="#24614b" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <clipPath id={win}>
          <path d={arch} />
        </clipPath>
      </defs>
      <rect width="480" height="320" fill={`url(#${wall})`} />
      <g fill="none" stroke="#0f2f27" strokeWidth="4" opacity=".55">
        <path d="M24 0v262M108 0v262M372 0v262M456 0v262" />
      </g>
      <circle cx="240" cy="130" r="170" fill={`url(#${glow})`} opacity=".55" />
      <path d="M160 246V112a80 80 0 0 1 160 0v134z" fill="#d8c296" stroke="#0f211b" strokeWidth="5" />
      <g clipPath={`url(#${win})`}>
        <rect x="170" y="40" width="140" height="200" fill="#20304e" />
        {Array.from({ length: 7 }, (_, r) =>
          Array.from({ length: 5 }, (_, c) => (
            <path key={`${r}-${c}`} d={`M${176 + c * 32 + (r % 2 ? -16 : 0)} ${72 + r * 27}l16-27 16 27-16 27z`} fill={PANES[(r * 2 + c * 3) % 5]} opacity={(r + c) % 3 ? 0.95 : 0.75} stroke="#0f211b" strokeWidth="3" />
          )),
        )}
        <circle cx="240" cy="112" r="31" fill="#fff3cf" stroke="#0f211b" strokeWidth="4" />
        <path d="M252 92a22 22 0 1 0 0 40 26 26 0 0 1 0-40z" fill="#ffd98a" />
      </g>
      <path d={arch} fill="none" stroke="#0f211b" strokeWidth="5" />
      <rect x="-6" y="262" width="492" height="64" fill="#5a3622" stroke="#0f211b" strokeWidth="5" />
      <path d="M0 280h480" stroke="#7a4d31" strokeWidth="5" />
      {candles.map(([x, h], i) => (
        <g key={i}>
          <circle cx={x} cy={252 - h} r="34" fill={`url(#${glow})`} />
          <rect x={x - 9} y={262 - h} width="18" height={h} rx="3" fill={i % 2 ? '#fff3dc' : '#f3dfc0'} stroke="#0f211b" strokeWidth="3" />
          <path d={`M${x} ${240 - h}c7 8 6 17 0 18-6-1-7-10 0-18z`} fill="#ffb938" stroke="#0f211b" strokeWidth="2.6" />
        </g>
      ))}
      <g stroke="#0f211b" strokeWidth="4" strokeLinejoin="round">
        <path d="M418 208c-2-12 4-18 12-20" fill="none" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="420" cy="236" rx="40" ry="29" fill="#f58a2c" />
        <path d="M404 212c-12 14-12 36 0 50M436 212c12 14 12 36 0 50" fill="none" strokeWidth="3" />
        <path d="M400 230l10-9 6 11zM440 230l-10-9-6 11zM398 243q22 17 44 0l-7 1-4 5-5-5h-10l-4 5-5-5z" fill="#ffe08a" strokeWidth="2.6" />
      </g>
      <MothMark x={128} y={86} k={0.9} turn={-18} />
      <MothMark x={352} y={74} k={1.1} turn={22} />
      <MothMark x={398} y={140} k={0.7} turn={-10} />
    </svg>
  );
}
