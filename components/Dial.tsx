import type { ReactNode, RefObject } from 'react';
import Sprite from './Sprite';

export type DialProps = {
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

export const at = (deg: number, r: number) => {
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
export function Dial({ look, sprite, secs, hurry, reading, ringRef }: DialProps & { look: Look }) {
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

/** Arcade theme: a neon arcade dial with pixel lights. */
export function Cabinet(props: DialProps) {
  const ink = '#1b1233';
  const pixels = Array.from({ length: 16 }, (_, i) => {
    const p = at(i * 22.5, 72);
    const colors = ['#ff5cc8', '#5ef0ff', '#b8ff5e', '#ffe14d'];
    return <rect key={i} x={p.x - 4.5} y={p.y - 4.5} width="9" height="9" fill={colors[i % 4]} stroke={ink} strokeWidth="2" />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'cabinet',
        ink,
        rim: '#3b2a7a',
        face: ['#f7f3ff', '#d9cdfa'],
        trim: <>{pixels}</>,
        top: (
          <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
            <rect x="80" y="2" width="40" height="16" rx="3" fill="#ff5cc8" />
            <path d="M88 10h6M106 10h6M100 6v8" stroke="#fff" />
          </g>
        ),
      }}
    />
  );
}

/** Hero theme: a comic-book hero badge with lightning points. */
export function Emblem(props: DialProps) {
  const ink = '#13203a';
  const points = Array.from({ length: 8 }, (_, i) => {
    const a = at(i * 45 + 22.5, 70);
    const b = at(i * 45 + 22.5 - 7, 77);
    const c = at(i * 45 + 22.5 + 7, 77);
    return <path key={i} d={`M${a.x} ${a.y}L${b.x} ${b.y}L${c.x} ${c.y}z`} fill="#ffd23f" stroke={ink} strokeWidth="2" strokeLinejoin="round" />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'emblem',
        ink,
        rim: '#e23b2e',
        face: ['#fbfdff', '#d6e6ff'],
        trim: <>{points}</>,
        top: <path d="M106 0L88 22h12l-6 16 18-24h-12z" fill="#ffd23f" stroke={ink} strokeWidth="3" strokeLinejoin="round" />,
      }}
    />
  );
}

/** Cosmic theme (the Marvel films): a portal ring of sparks, set with six coloured gems. */
export function Portal(props: DialProps) {
  const ink = '#1b1033';
  const gems = ['#4aa3ff', '#ffd23f', '#ff4b4b', '#b07bff', '#3ddc84', '#ff9a3c'].map((c, i) => {
    const p = at(i * 60 + 30, 72);
    return <rect key={c} x={p.x - 6} y={p.y - 6} width="12" height="12" rx="2" fill={c} stroke={ink} strokeWidth="2.5" transform={`rotate(45 ${p.x} ${p.y})`} />;
  });
  const sparks = Array.from({ length: 24 }, (_, i) => {
    const a = at(i * 15, 66);
    const b = at(i * 15, 78);
    return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#ff9a3c" strokeWidth="2.5" strokeLinecap="round" opacity={i % 2 ? 0.55 : 0.95} />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'portal',
        ink,
        rim: '#e23636',
        face: ['#fbf8ff', '#e3d9ff'],
        trim: (
          <>
            {sparks}
            {gems}
          </>
        ),
        top: <path d="M100 2l6 12 13 2-9.5 9 2.5 13-12-6.5-12 6.5 2.5-13-9.5-9 13-2z" fill="#ffd23f" stroke={ink} strokeWidth="3" strokeLinejoin="round" />,
      }}
    />
  );
}

/** Stage theme: a theatre marquee ring of light bulbs. */
export function Marquee(props: DialProps) {
  const ink = '#2a0f1a';
  const bulbs = Array.from({ length: 18 }, (_, i) => {
    const p = at(i * 20, 72);
    return <circle key={i} className={i % 2 ? 'bulb b2' : 'bulb'} cx={p.x} cy={p.y} r="5" fill="#ffe7a0" stroke={ink} strokeWidth="2" />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'marquee',
        ink,
        rim: '#a3123f',
        face: ['#fffaf2', '#f6e1c8'],
        trim: <>{bulbs}</>,
        top: <path d="M100 0l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#ffcf5a" stroke={ink} strokeWidth="3" strokeLinejoin="round" />,
      }}
    />
  );
}

/** Lair theme: a high-tech radar screen with an alarm light. */
export function Radar(props: DialProps) {
  const ink = '#0d1b24';
  const ticks = Array.from({ length: 36 }, (_, i) => {
    const a = at(i * 10, 79);
    const b = at(i * 10, i % 3 ? 74 : 68);
    return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'radar',
        ink,
        rim: '#1f4b5c',
        face: ['#f4fffd', '#cfe9ee'],
        trim: (
          <g stroke="#4fe3c1" strokeWidth="2" strokeLinecap="round">
            {ticks}
          </g>
        ),
        top: (
          <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
            <rect x="86" y="10" width="28" height="10" rx="2" fill="#5a6470" />
            <path className="alarm" d="M90 10a10 10 0 0 1 20 0z" fill="#ff4b3e" />
          </g>
        ),
      }}
    />
  );
}

/** Paris theme: a pastel macaron dial. */
export function MacaronDial(props: DialProps) {
  const ink = '#2b1630';
  const frills = Array.from({ length: 20 }, (_, i) => {
    const p = at(i * 18, 73);
    return <circle key={i} cx={p.x} cy={p.y} r="5.5" fill="#fff4e6" stroke={ink} strokeWidth="2" />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'macaron',
        ink,
        rim: '#ff9ec0',
        face: ['#fffafc', '#ffe0ea'],
        trim: <>{frills}</>,
        top: <path d="M88 14c0-8 12-8 12 0 0-8 12-8 12 0 0 8-12 12-12 12s-12-4-12-12z" fill="#ff5c8a" stroke={ink} strokeWidth="3" strokeLinejoin="round" />,
      }}
    />
  );
}

const FOOTBALL_LOOKS = {
  floodlit: { ink: '#12172b', rim: '#4b2a9e', trim: '#9fe8c0', face: ['#f7f9ff', '#dfe6fb'] as [string, string] },
  starnight: { ink: '#0e1a33', rim: '#1d3a8a', trim: '#e6ecfb', face: ['#f7f9ff', '#dde6fb'] as [string, string] },
  golden: { ink: '#2a1608', rim: '#d2601a', trim: '#ffe27a', face: ['#fffaf2', '#fbe6cc'] as [string, string] },
  pitch: { ink: '#0f2a14', rim: '#1f8f4a', trim: '#ffffff', face: ['#f6fff7', '#d9f2dd'] as [string, string] },
};

/** Football themes: a stadium-clock dial with stud marks and a little emblem on top. */
export function Matchday(props: DialProps & { variant: keyof typeof FOOTBALL_LOOKS }) {
  const { variant, ...rest } = props;
  const L = FOOTBALL_LOOKS[variant];
  const studs = Array.from({ length: 12 }, (_, i) => {
    const p = at(i * 30, 72);
    return <circle key={i} cx={p.x} cy={p.y} r={i % 3 ? 3.5 : 5.5} fill={L.trim} stroke={L.ink} strokeWidth="2" />;
  });
  const stars =
    variant === 'starnight'
      ? Array.from({ length: 8 }, (_, i) => {
          const p = at(i * 45 + 15, 72);
          return <path key={`s${i}`} d={`M${p.x} ${p.y - 5}l1.5 3.5 3.5.5-2.6 2.4.7 3.6-3.1-1.8-3.1 1.8.7-3.6-2.6-2.4 3.5-.5z`} fill="#ffe27a" stroke={L.ink} strokeWidth="1.2" />;
        })
      : null;
  const top =
    variant === 'starnight' ? (
      <path d="M90 6h20v10c0 7-4 11-10 11s-10-4-10-11zM84 8c-6 0-6 10 2 11M116 8c6 0 6 10-2 11M96 27h8v4h-8z" fill="#e6ebf2" stroke={L.ink} strokeWidth="2.6" strokeLinejoin="round" />
    ) : variant === 'golden' ? (
      <path d="M86 14h10l2 5c4 0 12 1 16 3 3 1 4 3 3 5H86c-2 0-3-1-3-3v-7c0-2 1-3 3-3z" fill="#ff6b5b" stroke={L.ink} strokeWidth="2.6" strokeLinejoin="round" />
    ) : variant === 'floodlit' ? (
      <g stroke={L.ink} strokeWidth="2.6" strokeLinejoin="round">
        <circle cx="96" cy="16" r="9" fill="#e6ebf2" />
        <path d="M104 12h14v8h-12" fill="#e6ebf2" />
      </g>
    ) : (
      <g stroke={L.ink} strokeWidth="2.4">
        <circle cx="100" cy="14" r="11" fill="#fff" />
        <path d="M100 9l4.5 3.3-1.7 5.2h-5.6l-1.7-5.2z" fill={L.ink} />
      </g>
    );
  return <Dial {...rest} look={{ id: `foot-${variant}`, ink: L.ink, rim: L.rim, face: L.face, trim: <>{studs}{stars}</>, top }} />;
}

/** Castle theme: a carved stone dial with gold rune marks and a little spire on top. */
export function Spire(props: DialProps) {
  const ink = '#1d1830';
  const runes = Array.from({ length: 12 }, (_, i) => {
    const p = at(i * 30, 72);
    return i % 3 ? (
      <circle key={i} cx={p.x} cy={p.y} r="3" fill="#f2c14e" stroke={ink} strokeWidth="1.5" />
    ) : (
      <path key={i} d={`M${p.x} ${p.y - 6}l4 6-4 6-4-6z`} fill="#f2c14e" stroke={ink} strokeWidth="1.5" />
    );
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'spire',
        ink,
        rim: '#5b4a7e',
        face: ['#fffaf0', '#ece2f6'],
        trim: <>{runes}</>,
        top: <path d="M88 20V12l12-12 12 12v8z" fill="#3d2f5c" stroke={ink} strokeWidth="3" strokeLinejoin="round" />,
      }}
    />
  );
}

/** Upside theme: a dial ringed with coloured Christmas lights. */
export function Fairylights(props: DialProps) {
  const ink = '#0d0812';
  const colors = ['#ff3b3b', '#ffcf3b', '#3bd16f', '#3b9bff', '#ff8a3b', '#d13bff'];
  const bulbs = Array.from({ length: 12 }, (_, i) => {
    const p = at(i * 30, 72);
    return <circle key={i} cx={p.x} cy={p.y} r="5" fill={colors[i % 6]} stroke={ink} strokeWidth="2" />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'fairylights',
        ink,
        rim: '#3a1a28',
        face: ['#fff8f4', '#f6dfe2'],
        trim: <>{bulbs}</>,
        top: <path d="M100 18V2" stroke="#ff3b3b" strokeWidth="5" strokeLinecap="round" />,
      }}
    />
  );
}

/** Sitter theme: a frosted cupcake-pink dial with sprinkles and a cherry on top. */
export function Cupcake(props: DialProps) {
  const ink = '#3a1530';
  const colors = ['#5ec8ff', '#ffd23f', '#7be07b', '#c77dff', '#ff8a3b'];
  const bits = Array.from({ length: 15 }, (_, i) => {
    const p = at(i * 24, 72);
    return <rect key={i} x={p.x - 4} y={p.y - 1.75} width="8" height="3.5" rx="1.75" fill={colors[i % 5]} stroke={ink} strokeWidth="1.2" transform={`rotate(${(i * 47) % 180} ${p.x} ${p.y})`} />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'cupcake',
        ink,
        rim: '#ff8fc0',
        face: ['#fffafc', '#ffe3f0'],
        trim: <>{bits}</>,
        top: <circle cx="100" cy="10" r="9" fill="#e0213b" stroke={ink} strokeWidth="3" />,
      }}
    />
  );
}

/** Candle theme: a round window of coloured glass. */
export function RoseWindow(props: DialProps) {
  const ink = '#0f211b';
  const c = ['#e4577c', '#ffb938', '#7cc7e8', '#8fd08a', '#b58be0'];
  const panes = Array.from({ length: 15 }, (_, i) => {
    const a = at(i * 24 - 12, 82);
    const b = at(i * 24 + 12, 82);
    const d = at(i * 24 + 12, 62);
    const e = at(i * 24 - 12, 62);
    return <path key={i} d={`M${a.x} ${a.y}A82 82 0 0 1 ${b.x} ${b.y}L${d.x} ${d.y}A62 62 0 0 0 ${e.x} ${e.y}z`} fill={c[i % 5]} stroke={ink} strokeWidth="3" strokeLinejoin="round" />;
  });
  return <Dial {...props} look={{ id: 'rose', ink, rim: '#d8c296', face: ['#fff6df', '#f3dfc0'], trim: <>{panes}</> }} />;
}

/** Pizza theme: a whole pizza, crust and all. */
export function PizzaDial(props: DialProps) {
  const ink = '#2a1147';
  const top = Array.from({ length: 12 }, (_, i) => {
    const p = at(i * 30 + 15, 72);
    return i % 3 === 2 ? (
      <path key={i} d={`M${p.x - 6} ${p.y + 3}q6-13 12 0-6 4-12 0z`} fill="#3fbf55" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
    ) : (
      <circle key={i} cx={p.x} cy={p.y} r="7.5" fill="#e8452c" stroke={ink} strokeWidth="2.2" />
    );
  });
  return <Dial {...props} look={{ id: 'pizza', ink, rim: '#dd8a32', face: ['#fff6c9', '#ffd76b'], trim: <>{top}</> }} />;
}

/** Bistro theme: a café plate with a rosebud rim. */
export function PlateDial(props: DialProps) {
  const ink = '#3a1626';
  const buds = Array.from({ length: 12 }, (_, i) => {
    const p = at(i * 30, 73);
    return i % 2 ? (
      <circle key={i} cx={p.x} cy={p.y} r="3.4" fill="#5fae6b" stroke={ink} strokeWidth="1.8" />
    ) : (
      <g key={i}>
        <circle cx={p.x} cy={p.y} r="7" fill="#ff7d9c" stroke={ink} strokeWidth="2.2" />
        <path d={`M${p.x - 3} ${p.y + 1}q3-5 6 0-3 4-6 0`} fill="none" stroke={ink} strokeWidth="1.6" />
      </g>
    );
  });
  return <Dial {...props} look={{ id: 'plate', ink, rim: '#e23a52', face: ['#fffdf8', '#ffe9ea'], trim: <>{buds}</> }} />;
}

/** Lantern theme: a storm lantern's round glass, with rivets and a carrying ring. */
export function LampDial(props: DialProps) {
  const ink = '#071a1c';
  const rivets = Array.from({ length: 12 }, (_, i) => {
    const p = at(i * 30, 73);
    return <circle key={i} cx={p.x} cy={p.y} r={i % 3 ? 3 : 5} fill={i % 3 ? '#c9d6d2' : '#ffb52e'} stroke={ink} strokeWidth="2" />;
  });
  return (
    <Dial
      {...props}
      look={{
        id: 'lamp',
        ink,
        rim: '#d8573c',
        face: ['#fffbea', '#ffe39a'],
        trim: <>{rivets}</>,
        top: (
          <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
            <circle cx="100" cy="4" r="9" fill="none" strokeWidth="5" />
            <path d="M84 20l5-10h22l5 10z" fill="#c9d6d2" />
          </g>
        ),
      }}
    />
  );
}
