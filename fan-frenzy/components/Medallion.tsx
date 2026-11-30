import type { RefObject } from 'react';
import Sprite from './Sprite';

// Water, earth, fire, air: one coloured stone at each corner of the medallion.
const STONES = [
  { a: 315, c: '#5aa9e6' },
  { a: 45, c: '#5cbf7d' },
  { a: 135, c: '#ff8a5c' },
  { a: 225, c: '#ffd66b' },
];

const READ_ICON = (
  <svg className="rd" viewBox="0 0 32 32" fill="none" stroke="#2a1d17" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-label="Reading the question">
    <path d="M4 6h24v15H14l-6 5v-5H4z" fill="#ffd66b" />
    <path d="M9 11.5h14M9 16h9" />
  </svg>
);

/** The scroll theme's timer: a parchment medallion with four element stones, ringed by a burning fuse. */
export default function Medallion({
  sprite,
  secs,
  hurry,
  reading,
  ringRef,
}: {
  sprite: string;
  secs: number;
  hurry: boolean;
  reading: boolean;
  ringRef: RefObject<SVGCircleElement | null>;
}) {
  return (
    <div className={`port medallion${hurry ? ' hurry' : ''}${reading ? ' reading' : ''}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <clipPath id="med-face">
            <circle cx="100" cy="100" r="62" />
          </clipPath>
          <radialGradient id="med-glow" cx=".5" cy=".42" r=".75">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#f3d9a4" />
          </radialGradient>
        </defs>
        <circle className="track" cx="100" cy="100" r="93" />
        <circle ref={ringRef} className="ring" cx="100" cy="100" r="93" transform="rotate(-90 100 100)" />
        <circle cx="100" cy="100" r="82" fill="#c98a3c" stroke="#2a1d17" strokeWidth="4" />
        <circle cx="100" cy="100" r="76" fill="none" stroke="#8a3a1c" strokeWidth="2" strokeDasharray="6 6" />
        <g stroke="#2a1d17" strokeWidth="2.5">
          {STONES.map(({ a, c }) => (
            <circle key={a} cx={100 + 72 * Math.cos((a * Math.PI) / 180)} cy={100 + 72 * Math.sin((a * Math.PI) / 180)} r="6" fill={c} />
          ))}
        </g>
        <circle cx="100" cy="100" r="62" fill="url(#med-glow)" stroke="#2a1d17" strokeWidth="4" />
        <g clipPath="url(#med-face)">
          <g transform="translate(43 45) scale(.95)">
            <Sprite name={sprite} />
          </g>
        </g>
      </svg>
      <div className="badge">
        <span className="secs">{secs}</span>
        {READ_ICON}
      </div>
    </div>
  );
}
