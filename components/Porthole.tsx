import type { RefObject } from 'react';
import Sprite from './Sprite';

export const RING = 584.3; // circumference of the timer ring (r = 93)

const BUBBLE_ICON = (
  <svg className="rd" viewBox="0 0 32 32" fill="none" stroke="#0e2a47" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-label="Reading the question">
    <path d="M4 6h24v15H14l-6 5v-5H4z" fill="#ffd23f" />
    <path d="M9 11.5h14M9 16h9" />
  </svg>
);

/** The sea theme's timer: a brass porthole whose ring drains as time runs out. */
export default function Porthole({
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
    <div className={`port${hurry ? ' hurry' : ''}${reading ? ' reading' : ''}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <clipPath id="glass">
            <circle cx="100" cy="100" r="62" />
          </clipPath>
          <radialGradient id="gl" cx=".35" cy=".3" r=".9">
            <stop offset="0" stopColor="#e4fbff" />
            <stop offset="1" stopColor="#58c6ee" />
          </radialGradient>
        </defs>
        <circle className="track" cx="100" cy="100" r="93" />
        <circle ref={ringRef} className="ring" cx="100" cy="100" r="93" transform="rotate(-90 100 100)" />
        <circle cx="100" cy="100" r="82" fill="#f2b43c" stroke="#0e2a47" strokeWidth="4" />
        <g fill="#d48f1f" stroke="#0e2a47" strokeWidth="2">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <circle key={a} cx={100 + 72 * Math.cos((a * Math.PI) / 180)} cy={100 + 72 * Math.sin((a * Math.PI) / 180)} r="4" />
          ))}
        </g>
        <circle cx="100" cy="100" r="62" fill="url(#gl)" stroke="#0e2a47" strokeWidth="4" />
        <g clipPath="url(#glass)">
          <g transform="translate(43 45) scale(.95)">
            <Sprite name={sprite} />
          </g>
          <g fill="none" stroke="#fff" strokeWidth="2">
            <circle cx="62" cy="140" r="5" />
            <circle cx="72" cy="124" r="3" />
            <circle cx="140" cy="76" r="4" />
          </g>
        </g>
        <path d="M58 84a44 44 0 0 1 28-32" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".75" />
      </svg>
      <div className="badge">
        <span className="secs">{secs}</span>
        {BUBBLE_ICON}
      </div>
    </div>
  );
}
