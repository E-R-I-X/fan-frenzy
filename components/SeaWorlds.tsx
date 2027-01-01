// Two worlds on the water: a lagoon village at sunset (Children of Blood and Bone) and the open sea (One Piece).
// All original drawings: nothing here copies a character, flag or ship from either story.
import { Dial, at, type DialProps } from './Dial';

/** A village on stilts over a lagoon, with the sun going down behind it. */
export function LagoonScene({ uid }: { uid: string }) {
  const sky = `lgsky-${uid}`;
  const sea = `lgsea-${uid}`;
  const ink = '#24103a';
  const hut = (x: number, y: number, k: number, wall: string, flip = 1) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${k * flip} ${k})`} stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M12 46v50M38 46v56M78 46v56M104 46v50" strokeWidth="7" />
      <path d="M2 46h114" strokeWidth="10" />
      <path d="M12-2h92v46H12z" fill={wall} />
      <path d="M-10 2L36-46h44l46 48q-68 16-136 0z" fill="#e0a13c" />
      <path d="M14-4l20-30M40-1l8-38M66-1l2-38M92-3L82-36" stroke="#9a5f1c" strokeWidth="3.4" />
      <path d="M46 44V18q12-14 24 0v26z" fill="#4a1d4f" />
      <path d="M18 14h18v16H18zM80 14h18v16H80z" fill="#ffd76b" strokeWidth="4" />
    </g>
  );
  const palm = (x: number, y: number, k: number) => (
    <g key={`p${x}`} transform={`translate(${x} ${y}) scale(${k} ${Math.abs(k)})`} stroke={ink} strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0Q-10-70 14-128" fill="none" strokeWidth="17" /><path d="M0 0Q-10-70 14-128" fill="none" stroke="#8a4a2c" strokeWidth="9" />
      <g fill="#2c8c62" strokeWidth="4.5">
        <path d="M14-128q-48-30-74 14 40-20 74-14z" /><path d="M14-128q44-34 78 6-42-14-78-6z" /><path d="M14-128q-28-52-66-38 42 8 66 38z" /><path d="M14-128q18-54 60-46-38 14-60 46z" /><path d="M14-128q-34 4-40 46 18-32 40-46z" /><path d="M14-128q36 2 46 42-22-28-46-42z" />
      </g>
      <circle cx="9" cy="-121" r="6.5" fill="#d9773a" strokeWidth="3.5" /><circle cx="21" cy="-118" r="6.5" fill="#d9773a" strokeWidth="3.5" />
    </g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1d6b" /><stop offset=".42" stopColor="#d5467a" /><stop offset=".72" stopColor="#ff9a3d" /></linearGradient>
        <linearGradient id={sea} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0704f" /><stop offset=".45" stopColor="#8c2f78" /><stop offset="1" stopColor="#3b1760" /></linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="246" cy="150" r="92" fill="#ffd76b" opacity=".28" />
      <circle cx="246" cy="150" r="62" fill="#ffe08a" stroke={ink} strokeWidth="4" />
      <path d="M30 66h74M58 78h70M356 46h80M380 58h50M120 40h40" stroke="#ffb48a" strokeWidth="7" strokeLinecap="round" opacity=".75" />
      <path d="M-4 196q52-34 110-8 70-30 130 4 80-28 140 0 60-20 112 4v20H-4z" fill="#7c2a6c" />
      <rect y="196" width="480" height="130" fill={`url(#${sea})`} />
      <path d="M-4 197h488" stroke={ink} strokeWidth="4" />
      <path d="M196 212h100M210 226h72M222 240h48M232 254h30" stroke="#ffe08a" strokeWidth="6" strokeLinecap="round" />
      {palm(20, 214, 0.9)}
      {palm(462, 218, -1)}
      {hut(50, 128, 0.84, '#c9502c')}
      {hut(318, 118, 0.98, '#2f8f9d')}
      {/* a canoe going home */}
      <g stroke={ink} strokeLinejoin="round" strokeLinecap="round">
        <path d="M168 262q56 22 112-2-10 30-54 30t-58-28z" fill="#a5542b" strokeWidth="5" />
        <path d="M262 284l32-82" strokeWidth="6" />
        <path d="M212 268v-34q12-10 24 0v32" fill="#ffc23d" strokeWidth="4.5" /><circle cx="224" cy="222" r="10" fill="#6b3a24" strokeWidth="4.5" />
        <path d="M212 220q12-20 24 0z" fill="#2f8f9d" strokeWidth="4.5" /><path d="M234 244l32 6" strokeWidth="6" />
      </g>
      <path d="M24 262h40M88 292h48M330 270h46M402 294h50M310 300h30" stroke="#ff9a8a" strokeWidth="5" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

/** A bright sea with a patchwork ship, an island worth visiting, and one large friendly cloud. */
export function VoyageScene({ uid }: { uid: string }) {
  const sky = `vysky-${uid}`;
  const ink = '#10294d';
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2fa4f0" /><stop offset="1" stopColor="#c8f0ff" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="452" cy="44" r="30" fill="#ffd23f" stroke={ink} strokeWidth="5" />
      <g fill="#fff" stroke={ink} strokeWidth="5" strokeLinejoin="round">
        <path d="M232 100a22 22 0 0 1 14-38 32 32 0 0 1 58-10 26 26 0 0 1 36 20 18 18 0 0 1 0 34H240z" />
        
      </g>
      {/* the island */}
      <g transform="translate(0 -50)" stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M338 210q20-96 62-104 10-22 24 0 44 12 66 104z" fill="#49b96b" />
        <path d="M400 106q12 20 24 0l10 20-12 10-10-10-10 12-10-12z" fill="#fff" />
        <path d="M322 212q80-30 170 0v20H322z" fill="#ffe2a0" />
        <path d="M352 212q-4-26 8-44" strokeWidth="11" /><path d="M352 212q-4-26 8-44" stroke="#b5713c" strokeWidth="5" />
        <path d="M360 168q-26-14-38 10 20-10 38-10zM360 168q24-16 40 6-22-8-40-6zM360 168q-8-24-28-22 20 8 28 22zM360 168q12-24 30-18-20 6-30 18z" fill="#2c8c4e" strokeWidth="4" />
      </g>
      {/* the ship */}
      <g transform="translate(26 34) scale(.66)" stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M226 232V48M172 234V92" strokeWidth="9" />
        <path d="M226 50l38 10-38 12z" fill="#e8472f" />
        <path d="M190 84q46-14 92 0 14 42 0 84-46-12-92 0-12-42 0-84z" fill="#fff6e0" />
        <path d="M214 79q-6 42 0 85M258 79q6 42 0 85" stroke="#e8472f" strokeWidth="15" strokeLinecap="butt" /><path d="M190 84q46-14 92 0 14 42 0 84-46-12-92 0-12-42 0-84z" fill="none" />
        <path d="M150 104q26-8 46 0 8 28 0 60-22-8-46 0-8-30 0-60z" fill="#ffd23f" />
        <path d="M116 194q12 10 32 8h142q24-4 38-24l10 12q-10 62-64 74H172q-44-6-56-70z" fill="#c8763a" />
        <path d="M120 212h208M130 232h186" stroke="#8c4a20" strokeWidth="4" /><path d="M116 194q12 10 32 8h142q24-4 38-24" fill="none" />
        <circle cx="172" cy="222" r="9" fill="#ffe08a" strokeWidth="4" /><circle cx="214" cy="222" r="9" fill="#ffe08a" strokeWidth="4" /><circle cx="256" cy="222" r="9" fill="#ffe08a" strokeWidth="4" />
        <path d="M328 178q22-4 24-24 14 20-6 36z" fill="#ffd23f" />
      </g>
      <g transform="translate(0 -60)">
      <path d="M-8 250q30-22 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0v160H-8z" fill="#1f86dd" stroke={ink} strokeWidth="5" />
      <path d="M-30 278q30-18 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0v130H-30z" fill="#1569c0" stroke={ink} strokeWidth="5" />
      <path d="M50 300h34M150 304h40M262 300h36M368 304h44" stroke="#8fd0ff" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round"><path d="M196 60q10-12 18 0 10-12 18 0M424 66q8-9 14 0 8-9 14 0" /></g>
    </svg>
  );
}

const float = (n: number, a: number, b: number, sec: number) =>
  Array.from({ length: n }, (_, i) => {
    const s = a + ((i * 37) % b);
    return <span key={i} style={{ left: `${(i * 53 + 7) % 97}%`, width: s, height: s, animationDuration: `${sec + ((i * 7) % 11)}s`, animationDelay: `-${(i * 23) % 22}s` }} />;
  });

export function LagoonEvening() {
  const ink = '#24103a';
  const tile = (y: number, i: number) => (
    <g key={y} transform={`translate(0 ${y})`} stroke="#ffe08a" strokeWidth="3.4" fill="none">
      <rect x="6" y="0" width="74" height="74" rx="6" fill={i % 2 ? '#2f4fa8' : '#3a2a86'} stroke={ink} strokeWidth="5" />
      {i % 2 ? <><circle cx="43" cy="37" r="24" /><circle cx="43" cy="37" r="14" /><circle cx="43" cy="37" r="4" fill="#ffe08a" /></> : <path d="M43 8l29 29-29 29-29-29zM43 22l15 15-15 15-15-15zM6 37h8M72 37h8" />}
    </g>
  );
  return (
    <div className="lagoon-bg" aria-hidden="true">
      <div className="embers">{float(20, 4, 5, 15)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420">{[0, 1, 2, 3, 4].map((i) => tile(30 + i * 78, i))}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{[0, 1, 2, 3, 4].map((i) => tile(30 + i * 78, i + 1))}</svg>
    </div>
  );
}

export function OpenSea() {
  const ink = '#10294d';
  return (
    <div className="voyage-bg" aria-hidden="true">
      <div className="puffs">{float(9, 60, 70, 40)}</div>
      <svg className="waveline" viewBox="0 0 1200 160" preserveAspectRatio="none"><path d="M0 50q50-36 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0v110H0z" fill="#1f86dd" /><path d="M-50 90q50-30 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0v90H-50z" fill="#1569c0" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">
        <g stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 430V60" strokeWidth="17" /><path d="M40 430V60" stroke="#c8763a" strokeWidth="9" />
          <path d="M44 72q46 14 66 66-34-10-66 10z" fill="#e8472f" /><path d="M44 170h60l18 18-18 18H44z" fill="#ffd23f" /><path d="M36 226h-30M44 226h46l18 18-18 18H44z" fill="#fff6e0" />
        </g>
      </svg>
      <svg className="roofs rr" viewBox="0 0 130 420">
        <g stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M20 380q0-40 50-40t50 40v46H20z" fill="#b5713c" /><path d="M20 384h100M44 346v80M96 346v80" /><rect x="58" y="374" width="24" height="26" rx="4" fill="#ffd23f" />
        </g>
      </svg>
    </div>
  );
}

/** Ayo: a talking drum who can't keep a secret. */
export function Ayo({ talking = false }: { talking?: boolean }) {
  const ink = '#24103a';
  return (
    <svg className={`lumi ayo${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M92 52q20-8 18-30-8-14-22-8" fill="none" strokeWidth="9" /><path d="M92 52q20-8 18-30-8-14-22-8" fill="none" stroke="#c98a3c" strokeWidth="4" />
        <circle cx="86" cy="15" r="6.5" fill="#ffc23d" />
        <path d="M24 26q36 16 72 0-4 24-16 36 12 14 16 38-36 14-72 0 4-24 16-38-12-12-16-36z" fill="#d9572f" />
        <path d="M34 32q4 18 12 30-8 14-12 38M46 35q2 16 6 27-4 14-6 40M60 36v66M74 35q-2 16-6 27 4 14 6 40M86 32q-4 18-12 30 8 14 12 38" fill="none" stroke="#ffd98a" strokeWidth="2.6" />
        <ellipse cx="60" cy="24" rx="38" ry="12" fill="#fff0d0" /><ellipse cx="60" cy="24" rx="26" ry="6.5" fill="#f6dcae" strokeWidth="2.4" />
        <path d="M22 100q38 18 76 0v8q-38 18-76 0z" fill="#2f8f9d" />
        <ellipse cx="60" cy="70" rx="29" ry="24" fill="#fff0d0" />
        <path d="M30 78q-14 4-16 16" fill="none" strokeWidth="8" /><path d="M30 78q-14 4-16 16" fill="none" stroke="#d9572f" strokeWidth="3.4" />
        <path className="mouth" d="M49 76q11 7 22 0-1 12-11 12t-11-12z" fill="#8f2f1f" strokeWidth="2.8" />
      </g>
      <ellipse cx="49" cy="64" rx="5" ry="6.4" fill={ink} /><ellipse cx="71" cy="64" rx="5" ry="6.4" fill={ink} /><circle cx="51" cy="61.5" r="2" fill="#fff" /><circle cx="73" cy="61.5" r="2" fill="#fff" />
      <path d="M42 54q6-5 12-1M66 53q6-4 12 1" stroke={ink} strokeWidth="3.2" strokeLinecap="round" fill="none" /><circle cx="39" cy="74" r="4" fill="#ff9a7a" opacity=".8" /><circle cx="81" cy="74" r="4" fill="#ff9a7a" opacity=".8" />
    </svg>
  );
}

/** Pinch: a hermit crab who moved into a treasure chest and calls himself captain. */
export function Pinch({ talking = false }: { talking?: boolean }) {
  const ink = '#10294d';
  return (
    <svg className={`lumi pinch${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 44Q22 12 60 12t38 32z" fill="#b5713c" /><path d="M22 44h76v36H22z" fill="#8c4a20" />
        <path d="M34 20v60M86 20v60" stroke={ink} strokeWidth="11" /><path d="M34 19v61M86 19v61" stroke="#ffd23f" strokeWidth="5" />
        <path d="M24 46q8-10 16-3 7-10 15-2 9-10 17 0 8-8 15 1 6-4 11 4z" fill="#ffd23f" />
        <path d="M26 102l-10 12M40 108l-5 9M94 102l10 12M80 108l5 9" strokeWidth="6.5" />
        <path d="M24 88q0-32 36-32t36 32q0 22-36 22T24 88z" fill="#ff6a3d" />
        <path d="M24 84Q4 86 6 66q-2-12 10-14l2 12 8-9q10 12 0 24z" fill="#ff6a3d" /><path d="M96 84q20 2 18-18 2-12-10-14l-2 12-8-9q-10 12 0 24z" fill="#ff6a3d" />
        <path d="M48 60V46M72 60V46" strokeWidth="6" /><circle cx="48" cy="44" r="10.5" fill="#fff" /><circle cx="72" cy="44" r="10.5" fill="#fff" />
        <path className="mouth" d="M46 84q14 8 28 0-1 15-14 15T46 84z" fill="#8f1f1f" strokeWidth="2.8" />
      </g>
      <circle cx="50" cy="45" r="4.8" fill={ink} /><circle cx="74" cy="45" r="4.8" fill={ink} /><circle cx="51.6" cy="43" r="1.7" fill="#fff" /><circle cx="75.6" cy="43" r="1.7" fill="#fff" />
      <path d="M37 32l16 3M83 32l-16 3" stroke={ink} strokeWidth="4" strokeLinecap="round" /><circle cx="37" cy="84" r="4.5" fill="#ffb08a" /><circle cx="83" cy="84" r="4.5" fill="#ffb08a" />
    </svg>
  );
}

/** Lagoon theme: a carved calabash with a sun's rays round the rim. */
export function SunDial(props: DialProps) {
  const ink = '#24103a';
  const rays = Array.from({ length: 12 }, (_, i) => {
    const p = at(i * 30, 73);
    return <path key={i} transform={`translate(${p.x} ${p.y}) rotate(${i * 30})`} d={i % 2 ? 'M0-6l5 6-5 6-5-6z' : 'M-7 6L0-8 7 6z'} fill={i % 2 ? '#2f8f9d' : '#ff8a3d'} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />;
  });
  return <Dial {...props} look={{ id: 'sun', ink, rim: '#d9572f', face: ['#fff7dc', '#ffd98a'], trim: <>{rays}</> }} />;
}

/** Voyage theme: a ship's compass. */
export function CompassDial(props: DialProps) {
  const ink = '#10294d';
  const marks = Array.from({ length: 12 }, (_, i) => {
    const p = at(i * 30, 73);
    return i % 3 ? <circle key={i} cx={p.x} cy={p.y} r="3" fill={ink} /> : <path key={i} transform={`translate(${p.x} ${p.y}) rotate(${i * 30})`} d="M0-10l6 14H-6z" fill={i ? '#ffd23f' : '#e8472f'} stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />;
  });
  return <Dial {...props} look={{ id: 'compass', ink, rim: '#c8763a', face: ['#fffdf2', '#d8f1ff'], trim: <>{marks}</> }} />;
}
