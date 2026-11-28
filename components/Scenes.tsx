// Original scenes for the Attack on Titan, Barbie and Vampire Diaries tickets and menus.
// Generic landscapes and objects only. `uid` keeps gradient ids unique when a scene appears twice on a page.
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
export function DreamScene({ uid }: { uid: string }) {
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
      {place('castle', 160, 92, 1.35)}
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
