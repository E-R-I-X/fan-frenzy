// More worlds: a grassy trail into a little town (Pokemon).
// All original drawings: no characters, creatures, balls, badges or logos from any of the shows.
import type { ReactNode } from 'react';
import { at, Dial, type DialProps } from './Dial';

const TRAIL = '#173b2e';

const J = { strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const Sky = ({ id, a, b, c }: { id: string; a: string; b: string; c?: string }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} />{c ? <stop offset=".6" stopColor={b} /> : null}<stop offset="1" stopColor={c ?? b} /></linearGradient></defs><rect width="480" height="320" fill={`url(#${id})`} /></>
);
const box = { viewBox: '0 0 480 320', preserveAspectRatio: 'xMidYMax slice', 'aria-hidden': true as const };
type S = { uid: string };

// ---------- scenes ----------

/** Long grass, a little town and mountains a few days' walk away. */
export function TrailScene({ uid }: S) {
  const tuft = (x: number, y: number, k = 1) => <path key={`${x}${y}`} d="M-18 8l4-22 8 12 5-20 6 20 8-12 5 22z" transform={`translate(${x} ${y}) scale(${k})`} fill="#3fae5a" strokeWidth="4" />;
  return (
    <svg {...box}>
      <Sky id={`tr-${uid}`} a="#58c0ff" b="#eafbd0" />
      <circle cx="408" cy="58" r="28" fill="#ffe27a" stroke={TRAIL} strokeWidth="5" />
      <g fill="#fff" stroke={TRAIL} strokeWidth="5" {...J}><path d="M40 64q4-18 22-14 10-16 30-8 20-6 24 12 18 2 16 16-4 10-16 10H56q-16 0-16-16zM232 44q4-12 18-10 8-12 22-6 16-4 18 8 14 2 12 12-2 9-12 9h-48q-12 0-10-13z" /></g>
      <g stroke={TRAIL} strokeWidth="5" {...J}>
        <path d="M-10 190L64 96l40 46 44-64 66 84 50-40 84 76z" fill="#7fb6a8" /><path d="M148 78l-22 32 14 8 9-9 13 11 8-10z" fill="#fff" strokeWidth="4" />
        <path d="M-10 196q120-40 250-14t250-14v60H-10z" fill="#9be07a" />
        {/* little town */}
        {[[286, 168, '#ff7d5a'], [330, 160, '#5b9ff0'], [376, 170, '#ffc94a']].map(([x, y, c]) => <g key={x as number}><path d={`M${x} ${y}h34v28h-34z`} fill="#fff8e6" strokeWidth="4.4" /><path d={`M${(x as number) - 6} ${y}l23-20 23 20z`} fill={c as string} strokeWidth="4.4" /><path d={`M${(x as number) + 12} ${(y as number) + 28}v-14h10v14z`} fill="#8a5233" strokeWidth="3.4" /></g>)}
        <path d="M-10 214q120-26 250-8t250-10v134H-10z" fill="#7fd065" />
        <path d="M336 200q-30 14-90 20t-60 30 20 78h104q-50-44-18-62t80-36z" fill="#f4d79a" />
        {/* sign and fence */}
        <path d="M150 272v-52" strokeWidth="9" /><path d="M118 196h56l14 13-14 13h-56z" fill="#d9a05a" /><path d="M130 209h36" strokeWidth="4.4" />
        <path d="M386 246h104M386 262h104" strokeWidth="9" /><path d="M386 246h104M386 262h104" stroke="#fff8e6" strokeWidth="3.6" />{[394, 428, 462].map((x) => <path key={x} d={`M${x} 274v-36l6-7 6 7v36z`} fill="#fff8e6" strokeWidth="4.4" />)}
        {/* trees */}
        {[[34, 236, 1], [92, 226, .76], [452, 224, .8]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-7 0h14v24H-7z" fill="#9a6038" /><path d="M-30 2q-14-20 6-32-4-24 24-28 28 4 24 28 20 12 6 32-30 12-60 0z" fill="#3f9f58" /></g>)}
        {tuft(28, 292, 1.2)}{tuft(70, 304, 1.1)}{tuft(112, 290)}{tuft(48, 274, .9)}{tuft(360, 300, 1.1)}{tuft(402, 292, 1.2)}{tuft(446, 306, 1.2)}{tuft(330, 314)}
        {/* two curious eyes */}
        <circle cx="84" cy="280" r="7" fill="#fff" strokeWidth="3.6" /><circle cx="101" cy="280" r="7" fill="#fff" strokeWidth="3.6" /><circle cx="85" cy="280" r="2" fill={TRAIL} /><circle cx="100" cy="280" r="2" fill={TRAIL} />
      </g>
    </svg>
  );
}

// ---------- hosts ----------

type P = { talking?: boolean };
const Eyes = ({ y, l = 46, r = 74, ink, k = 5.4 }: { y: number; l?: number; r?: number; ink: string; k?: number }) => (
  <><ellipse cx={l} cy={y} rx={k} ry={k * 1.28} fill={ink} /><ellipse cx={r} cy={y} rx={k} ry={k * 1.28} fill={ink} /><circle cx={l + 2} cy={y - 2.4} r={k * .38} fill="#fff" /><circle cx={r + 2} cy={y - 2.4} r={k * .38} fill="#fff" /></>
);
const wrap = (name: string, talking: boolean) => ({ className: `lumi ${name}${talking ? ' talking' : ''}`, viewBox: '0 0 120 120', 'aria-hidden': true as const });
const G = { strokeWidth: 3.8, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Ruck: an overpacked rucksack who loves a long walk. */
export function Ruck({ talking = false }: P) {
  return (
    <svg {...wrap('ruck', talking)}>
      <g stroke={TRAIL} {...G}>
        <path d="M16 20h88q9 0 9 9t-9 9H16q-9 0-9-9t9-9z" fill="#5fc8e8" /><circle cx="17" cy="29" r="5" fill="#dff6ff" strokeWidth="3" /><path d="M40 20v18M80 20v18" strokeWidth="5" />
        <path d="M18 60Q8 62 8 78v20h14zM102 60q10 2 10 18v20H98z" fill="#e8a03d" /><path d="M20 54q0-18 18-18h44q18 0 18 18v46q0 13-13 13H33q-13 0-13-13z" fill="#ffc04d" /><path d="M20 54q0-18 18-18h44q18 0 18 18v6q-40 14-80 0z" fill="#e0603f" /><path d="M54 58h12v14H54z" fill="#ffe9a0" strokeWidth="3" /><path d="M30 48q4-6 12-7" stroke="#ff9f80" strokeWidth="5" fill="none" />
        <path className="mouth" d="M47 92q13 8 26 0-1 12-13 12T47 92z" fill="#8f2f1f" strokeWidth="2.6" />
      </g>
      <Eyes y={81} ink={TRAIL} l={42} r={78} /><circle cx="32" cy="92" r="5" fill="#ff9f80" /><circle cx="88" cy="92" r="5" fill="#ff9f80" />
    </svg>
  );
}

// ---------- page backgrounds ----------

export function TrailMorning() {
  const side = (
    <g stroke={TRAIL} strokeWidth="6" {...J}>
      <path d="M52 430V250h26v180z" fill="#9a6038" /><path d="M4 262q-30-44 18-66-10-58 44-62 54 4 44 62 48 22 18 66-62 26-124 0z" fill="#3f9f58" /><path d="M36 214q10-22 32-22" fill="none" stroke="#7fd065" strokeWidth="7" />
      <path d="M-12 430q8-46 18-20 6-34 20 0 10-28 18 0 8-36 20 0 10-26 20 0 8-34 20 0 10-22 20 2 6 8 8 18z" fill="#58b85f" />
    </g>
  );
  return (
    <div className="trail-bg" aria-hidden="true">
      <div className="puffs">{Array.from({ length: 6 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 9) % 100}%`, width: 90 + (i % 3) * 80, height: 90 + (i % 3) * 80, animationDelay: `${-i * 2.3}s`, animationDuration: `${34 + (i % 4) * 4}s` }} />)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 56q160-54 330-14 150-50 300 0 170-56 330 6 130-36 240 6v80H0z" fill="#7fd065" stroke={TRAIL} strokeWidth="5" /><path d="M0 104q300-30 600-4t600-6v40H0z" fill="#58b85f" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side}</svg>
    </div>
  );
}

// ---------- timers ----------

const ring = (n: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => {
    const deg = (i * 360) / n;
    const p = at(deg, 73);
    return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${deg})`}>{draw(i)}</g>;
  });

/** Trail theme: a walker's compass, with blades of grass round the rim. */
export function TrailDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'trail', ink: TRAIL, rim: '#2f8f55', face: ['#ffffff', '#efffdc'], trim: <>{ring(16, (i) => <path d={i % 4 ? 'M-5 7q1-9 5-13 4 4 5 13z' : 'M-5.5 7L0-10 5.5 7z'} fill={i % 4 ? '#9be07a' : '#ffc94a'} stroke={TRAIL} strokeWidth="2.2" strokeLinejoin="round" />)}</> }} />;
}
