import type { ReactNode, RefObject } from 'react';
import Sprite from './Sprite';

type DialProps = {
  sprite: string;
  secs: number;
  hurry: boolean;
  reading: boolean;
  ringRef: RefObject<SVGCircleElement | null>;
};

type Look = {
  id: string;
  ink: string;
  rim: string;
  face: [string, string];
  /** extra drawing between the rim and the face (ticks, gems, rivets) */
  trim: ReactNode;
  /** extra drawing above everything (a watch crown, a bow) */
  top?: ReactNode;
};

const at = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: 100 + r * Math.cos(a), y: 100 + r * Math.sin(a) };
};

function readIcon(ink: string, fill: string) {
  return (
    <svg className="rd" viewBox="0 0 32 32" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-label="Reading the question">
      <path d="M4 6h24v15H14l-6 5v-5H4z" fill={fill} />
      <path d="M9 11.5h14M9 16h9" />
    </svg>
  );
}

/** Shared timer frame: a fuse ring around a decorated disc with the question's picture in the middle. */
function Dial({ look, sprite, secs, hurry, reading, ringRef }: DialProps & { look: Look }) {
  const face = `dial-face-${look.id}`;
  const glow = `dial-glow-${look.id}`;
  return (
    <div className={`port dial dial-${look.id}${hurry ? ' hurry' : ''}${reading ? ' reading' : ''}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <clipPath id={face}>
            <circle cx="100" cy="100" r="62" />
          </clipPath>
          <radialGradient id={glow} cx=".5" cy=".42" r=".75">
            <stop offset="0" stopColor={look.face[0]} />
            <stop offset="1" stopColor={look.face[1]} />
          </radialGradient>
        </defs>
        <circle className="track" cx="100" cy="100" r="93" />
        <circle ref={ringRef} className="ring" cx="100" cy="100" r="93" transform="rotate(-90 100 100)" />
        <circle cx="100" cy="100" r="82" fill={look.rim} stroke={look.ink} strokeWidth="4" />
        {look.trim}
        <circle cx="100" cy="100" r="62" fill={`url(#${glow})`} stroke={look.ink} strokeWidth="4" />
        <g clipPath={`url(#${face})`}>
          <g transform="translate(43 45) scale(.95)">
            <Sprite name={sprite} />
          </g>
        </g>
        {look.top}
      </svg>
      <div className="badge">
        <span className="secs">{secs}</span>
        {readIcon(look.ink, '#ffd23f')}
      </div>
    </div>
  );
}

/** Walls theme: a riveted brass pressure gauge. */
export function Gauge(props: DialProps) {
  const ink = '#1f2328';
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = at(i * 15, 79);
    const b = at(i * 15, i % 2 ? 73 : 68);
    return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
  });
  const rivets = [45, 135, 225, 315].map((d) => {
    const p = at(d, 74);
    return <circle key={d} cx={p.x} cy={p.y} r="4.5" fill="#d9c79a" stroke={ink} strokeWidth="2" />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'gauge',
        ink,
        rim: '#b08d57',
        face: ['#fbf8f1', '#e3d9c4'],
        trim: (
          <>
            <g stroke={ink} strokeWidth="2.5" strokeLinecap="round">
              {ticks}
            </g>
            {rivets}
          </>
        ),
      }}
    />
  );
}

/** Dreamland theme: a pink jewelled locket. */
export function Locket(props: DialProps) {
  const ink = '#4a2350';
  const pearls = Array.from({ length: 16 }, (_, i) => {
    const p = at(i * 22.5, 72);
    return <circle key={i} cx={p.x} cy={p.y} r={i % 4 === 0 ? 6 : 4} fill={i % 4 === 0 ? '#c86bd6' : '#fff'} stroke={ink} strokeWidth="2" />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'locket',
        ink,
        rim: '#ff9cc8',
        face: ['#fff8fc', '#f3d3ec'],
        trim: <>{pearls}</>,
        top: <path d="M88 14c0-8 12-8 12 0 0-8 12-8 12 0 0 8-12 12-12 12s-12-4-12-12z" fill="#ff6fa5" stroke={ink} strokeWidth="3" strokeLinejoin="round" />,
      }}
    />
  );
}

/** Nightfall theme: an old silver pocket watch. */
export function PocketWatch(props: DialProps) {
  const ink = '#16121c';
  const marks = Array.from({ length: 12 }, (_, i) => {
    const a = at(i * 30, 78);
    const b = at(i * 30, i % 3 ? 71 : 66);
    return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeWidth={i % 3 ? 2.5 : 4} />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'watch',
        ink,
        rim: '#aab3bd',
        face: ['#fdf9ef', '#e6dcc6'],
        trim: (
          <g stroke={ink} strokeLinecap="round">
            {marks}
            <circle cx="100" cy="100" r="69" fill="none" stroke="#8b1e2f" strokeWidth="2" />
          </g>
        ),
        top: (
          <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
            <rect x="90" y="2" width="20" height="14" rx="4" fill="#aab3bd" />
            <circle cx="100" cy="2" r="6" fill="none" />
          </g>
        ),
      }}
    />
  );
}
