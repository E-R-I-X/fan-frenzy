import Sprite from './Sprite';

const LANTERNS = [
  { x: 52, y: 34, s: 0.42 },
  { x: 150, y: 92, s: 0.3 },
  { x: 236, y: 22, s: 0.5 },
  { x: 214, y: 140, s: 0.24 },
  { x: 404, y: 132, s: 0.32 },
  { x: 120, y: 168, s: 0.2 },
];

/** Original dusk scene for the Avatar ticket and menu: misty peaks, a still lake and floating lanterns. `uid` keeps ids unique. */
export default function ScrollScene({ uid }: { uid: string }) {
  const sky = `sky-${uid}`;
  const glow = `glow-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3470" />
          <stop offset=".45" stopColor="#6b4c8a" />
          <stop offset=".75" stopColor="#c8607a" />
          <stop offset="1" stopColor="#ffa66b" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffd27a" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <g fill="#fff" opacity=".8">
        <circle cx="30" cy="20" r="1.6" />
        <circle cx="110" cy="44" r="1.2" />
        <circle cx="180" cy="16" r="1.4" />
        <circle cx="300" cy="40" r="1.2" />
        <circle cx="330" cy="12" r="1.6" />
        <circle cx="450" cy="30" r="1.3" />
        <circle cx="270" cy="70" r="1" />
      </g>
      <circle cx="380" cy="70" r="60" fill={`url(#${glow})`} />
      <circle cx="380" cy="70" r="34" fill="#fff3c4" />
      <path d="M0 206L60 134l50 40 60-74 60 62 60-52 60 62 60-50 70 64v138H0z" fill="#8a6aa6" opacity=".75" />
      <path d="M0 236l50-40 50 26 60-58 60 62 60-42 50 30 70-62 80 66v102H0z" fill="#4e3a78" />
      <path d="M0 210h480" stroke="#fff" strokeWidth="14" opacity=".1" />
      <path d="M0 268v-18q60-20 120-4t120-6 120 4 120-8v32z" fill="#2c2148" />
      <rect y="268" width="480" height="52" fill="#3b3270" />
      <g stroke="#fff3c4" strokeWidth="3" strokeLinecap="round" opacity=".55">
        <path d="M356 282h48M366 294h28M372 306h16" />
      </g>
      {LANTERNS.map(({ x, y, s }) => (
        <g key={`${x}-${y}`}>
          <circle cx={x + 60 * s} cy={y + 60 * s} r={80 * s} fill={`url(#${glow})`} />
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Sprite name="lantern" />
          </g>
        </g>
      ))}
      <g transform="translate(70 262) scale(.36)">
        <Sprite name="lotus" />
      </g>
      <g transform="translate(200 274) scale(.28)">
        <Sprite name="lotus" />
      </g>
      <g transform="translate(300 266) scale(.32)">
        <Sprite name="lotus" />
      </g>
    </svg>
  );
}
