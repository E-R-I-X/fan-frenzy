// The DC quizzes: a tall old city at dusk, and the host who waits on the corner.
import type { ReactNode } from 'react';
import { at, Dial, type DialProps } from './Dial';

const INK = '#141a33';
const J = { strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Metro: art-deco towers at sunset, a raised railway, a clock tower and a busy street corner. */
export function MetroScene({ uid }: { uid: string }) {
  const bg = `mtbg-${uid}`;
  const windows = (x: number, y: number, cols: number, rows: number, dx = 15, dy = 20, seed = 0) =>
    Array.from({ length: cols * rows }, (_, i) => {
      const c = i % cols;
      const r = Math.floor(i / cols);
      return <path key={`${x}-${y}-${i}`} d={`M${x + c * dx} ${y + r * dy}h7v11h-7z`} fill={(i * 7 + seed) % 3 ? '#ffd873' : '#4a5a94'} />;
    });
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f3f96" />
          <stop offset=".55" stopColor="#5a72cf" />
          <stop offset="1" stopColor="#ffb27a" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <circle cx="92" cy="74" r="30" fill="#fff3c9" />
      <g fill="#dfe6ff" opacity=".85">
        <path d="M292 52q4-14 20-12 10-14 28-6 18-4 22 10 16 2 14 14-4 8-14 8h-54q-16 0-16-14z" />
        <path d="M14 126q3-10 15-9 8-10 21-5 14-3 17 8 12 1 11 11-3 6-11 6H26q-12 0-12-11z" />
      </g>
      {/* far towers */}
      <g fill="#3b55ab">
        <path d="M0 250V170h34v-22h22v34h28v68zM150 250V130h16v-22h20v22h16v120zM286 250V146h40v-20h18v124zM420 250V150h28v-20h32v120z" />
      </g>
      <g stroke={INK} strokeWidth="5" {...J}>
        {/* the tallest tower, with a globe on its roof */}
        <path d="M206 262V112h14V92h12V78h28v14h12v20h14v150z" fill="#33479a" />
        <path d="M232 92h28M220 112h52" strokeWidth="4" />
        <circle cx="246" cy="58" r="20" fill="#ffc83d" />
        <path d="M226 58h40M246 38q-14 20 0 40M246 38q14 20 0 40" fill="none" strokeWidth="3" />
        {/* clock tower */}
        <path d="M40 262V146h66v116z" fill="#2c3c85" />
        <path d="M34 146l39-34 39 34z" fill="#d9483b" />
        <circle cx="73" cy="172" r="18" fill="#fff6e0" />
        <path d="M73 160v12l9 6" fill="none" strokeWidth="4" />
        {/* water tower block */}
        <path d="M118 262v-74h72v74z" fill="#4a5fb8" />
        <path d="M134 188v-16M170 188v-16" strokeWidth="4" />
        <path d="M130 172v-26h44v26z" fill="#c9824e" />
        <path d="M124 146l28-20 28 20z" fill="#8f5230" />
        {/* stepped tower on the right */}
        <path d="M306 262V160h14v-18h14v-16h40v16h14v18h14v102z" fill="#2c3c85" />
        <path d="M354 126V92" strokeWidth="5" />
        <circle cx="354" cy="90" r="5" fill="#ff5a4d" />
        <path d="M414 262v-84h76v84z" fill="#4a5fb8" />
        <path d="M408 166h80v14h-80z" fill="#ffc83d" />
      </g>
      {windows(220, 126, 4, 6, 15, 22, 1)}
      {windows(52, 204, 3, 2, 17, 22, 2)}
      {windows(130, 200, 4, 2, 15, 22, 0)}
      {windows(320, 172, 5, 4, 15, 21, 1)}
      {windows(426, 192, 4, 3, 15, 20, 2)}
      <g stroke={INK} strokeWidth="5" {...J}>
        {/* raised railway with a train */}
        <path d="M110 232q0-10 10-10h164l16 12v14H110z" fill="#e23d3d" strokeWidth="4.4" />
        <path d="M124 229h20v11h-20zM152 229h20v11h-20zM180 229h20v11h-20zM208 229h20v11h-20zM236 229h20v11h-20zM264 229h16l6 11h-22z" fill="#dff3ff" strokeWidth="3" />
        <path d="M-10 248h500v12H-10z" fill="#7b88b8" />
        <path d="M66 260v34M196 260v34M330 260v34M440 260v34" strokeWidth="9" />
        {/* street */}
        <path d="M-10 276h500v10H-10z" fill="#b9c3e6" />
        <path d="M-10 286h500v44H-10z" fill="#3c466f" />
        <path d="M30 308h44M118 308h44M310 308h44M400 308h44" stroke="#ffe08a" strokeWidth="6" />
        {/* yellow cab */}
        <path d="M206 306v-16q2-10 14-10l12-16h46l16 16q14 0 16 12v14z" fill="#ffc83d" />
        <path d="M230 280l8-10h14v10zM260 270h14l10 10h-24z" fill="#dff3ff" strokeWidth="3.6" />
        <path d="M206 294h104" strokeWidth="3" strokeDasharray="7 7" />
        <circle cx="230" cy="307" r="10" fill="#1a2040" />
        <circle cx="286" cy="307" r="10" fill="#1a2040" />
        {/* lamp */}
        <path d="M140 284v-44" strokeWidth="6" />
        <circle cx="140" cy="236" r="9" fill="#fff3c9" strokeWidth="4" />
      </g>
    </svg>
  );
}

const G = { strokeWidth: 3.5, ...J } as const;
type P = { talking?: boolean };
const wrap = (c: string, t: boolean) => ({ className: `lumi ${c}${t ? ' talking' : ''}`, viewBox: '0 0 120 120', 'aria-hidden': true }) as const;
const Face = ({ y, l, r, k = 5 }: { y: number; l: number; r: number; k?: number }) => (
  <g stroke="none">
    {[l, r].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={y} rx={k} ry={k * 1.2} fill={INK} />
        <circle cx={x + 1.6} cy={y - 2} r={k * 0.36} fill="#fff" />
      </g>
    ))}
  </g>
);

/** Ledge: a small stone gargoyle who watches the city from a rooftop. */
export function Ledge({ talking = false }: P) {
  return (
    <svg {...wrap('ledge', talking)}>
      <g stroke={INK} {...G}>
        <path d="M34 62Q8 48 6 24q14 2 20 12 2-8 10-12 4 18 10 32zM86 62q26-14 28-38-14 2-20 12-2-8-10-12-4 18-10 32z" fill="#6f7fb0" />
        <path d="M22 112h76v-14H22z" fill="#c9824e" />
        <path d="M40 98V86q-4-22 20-24 24 2 20 24v12z" fill="#9fb0d9" />
        <path d="M50 98q-2-20 10-22 12 2 10 22z" fill="#c9d6f2" strokeWidth="2.6" />
        <path d="M34 98q0-9 9-9t10 9zM67 98q1-9 10-9t9 9z" fill="#9fb0d9" strokeWidth="3" />
        <path d="M34 34l-5-22q14 2 19 12M86 34l5-22q-14 2-19 12" fill="#9fb0d9" />
        <path d="M28 46q0-26 32-26t32 26-32 27-32-27z" fill="#9fb0d9" />
        <path d="M37 36q4-8 12-10" fill="none" stroke="#e6edff" strokeWidth="4" />
        <path className="mouth" d="M47 57q13 9 26 0-2 11-13 11T47 57z" fill="#4a2a55" strokeWidth="2.6" />
        <path d="M53 60l3 5 3-4M61 61l3 4 3-5" fill="#fff" strokeWidth="1.8" />
      </g>
      <Face y={45} l={47} r={73} k={5.4} />
    </svg>
  );
}

/** The page background: towers against a sunset, with lit windows. */
export function MetroDusk() {
  const tower = (fill: string, roof: string) => (
    <g stroke={INK} strokeWidth="6" {...J}>
      <path d="M8 430V176h22v-34h22v-28h22v28h22v34h22v254z" fill={fill} />
      <path d="M63 114V66" strokeWidth="7" />
      <circle cx="63" cy="62" r="8" fill={roof} />
      <g strokeWidth="0">{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${24 + (i % 4) * 22} ${196 + Math.floor(i / 4) * 36}h11v19h-11z`} fill={(i * 5) % 3 ? '#ffd873' : '#5a72cf'} />)}</g>
    </g>
  );
  let d = 'M0 130';
  for (let x = 0, n = 0; x < 1200; n++) { const w = 46 + ((n * 37) % 54); d += `V${104 - ((n * 53) % 92)}H${x + w}`; x += w; }
  return (
    <div className="metro-bg" aria-hidden="true">
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="xMidYMax slice"><path d={`${d}V130Z`} fill="#26357a" stroke={INK} strokeWidth="5" strokeLinejoin="round" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{tower('#33479a', '#ff5a4d')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{tower('#2c3c85', '#ffc83d')}</svg>
    </div>
  );
}

const ring = (n: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => {
    const deg = (i * 360) / n;
    const p = at(deg, 73);
    return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${deg})`}>{draw(i)}</g>;
  });

/** Metro theme: the lit windows of a tower, in a circle. */
export function WindowDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'window', ink: INK, rim: '#33479a', face: ['#ffffff', '#e6ecff'], trim: <>{ring(16, (i) => <path d="M-5-7.5H5V7.5H-5z" fill={i % 3 ? '#ffd873' : '#7f93dd'} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />)}</> }} />;
}
