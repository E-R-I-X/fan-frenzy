// Five more worlds: a mint with a great many clocks (Money Heist), a white castle by a lake (Merlin), a camper van under a
// strange sky (Ben 10), a mountain shrine at night (Demon Slayer) and a late-night diner (2 Broke Girls).
// All original drawings: no characters, masks, crests, gadgets, posters or logos from any of them.
import type React from 'react';
import { Dial, at, type DialProps } from './Dial';

const VAULT = '#2a0f18';
const CASTLE = '#1a2440';
const ROAD = '#10281f';
const SHRINE = '#1a1430';
const DINER = '#26143a';

/** Inside the vault: gold, notes in the air and a very careful timetable. */
export function VaultScene({ uid }: { uid: string }) {
  const wall = `vtwall-${uid}`;
  const ink = VAULT;
  const bar = (x: number, y: number) => <g key={`${x}-${y}`}><path d={`M${x} ${y}l7-20h42l7 20z`} fill="#ffd23f" /><path d={`M${x + 14} ${y - 13}h26`} stroke="#fff3b8" strokeWidth="4" /></g>;
  const note = (x: number, y: number, r: number) => <g key={`n${x}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-21-11q21 7 42 0v22q-21 7-42 0z" fill="#9fdc9a" /><circle cy="2" r="5.5" fill="#fff6e6" strokeWidth="3" /></g>;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={wall} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b3202f" /><stop offset="1" stopColor="#e85a4a" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${wall})`} />
      <g stroke="#8a1526" strokeWidth="4" opacity=".55"><path d="M0 62h480M0 128h480M0 194h480M60 0v240M170 0v62M170 128v66M400 62v66M330 0v62M440 128v66" /></g>
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        {/* vault door */}
        <circle cx="240" cy="142" r="104" fill="#6c7488" /><circle cx="240" cy="142" r="86" fill="#aab3c7" />
        {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <circle key={i} cx={240 + Math.cos(a) * 95} cy={142 + Math.sin(a) * 95} r="5" fill="#ffd23f" strokeWidth="3.4" />; })}
        <circle cx="240" cy="142" r="56" fill="#d7deec" />
        <path d="M240 96v92M194 142h92M208 110l64 64M272 110l-64 64" strokeWidth="13" /><path d="M240 96v92M194 142h92M208 110l64 64M272 110l-64 64" stroke="#ffd23f" strokeWidth="4.6" />
        <circle cx="240" cy="142" r="20" fill="#e8402f" /><circle cx="240" cy="142" r="7" fill="#fff6e6" strokeWidth="4" />
        <path d="M330 104h28v24h-28zM330 156h28v24h-28z" fill="#6c7488" />
        {/* clocks */}
        {[[58, 64, 'M0-16V0l10 6'], [424, 64, 'M0-16V0l-12 4']].map(([x, y, d]) => <g key={x as number} transform={`translate(${x} ${y})`}><circle r="32" fill="#fff6e6" /><path d={d as string} fill="none" /><path d="M0-26v3M26 0h-3M0 26v-3M-26 0h3" strokeWidth="4" /></g>)}
        {/* floor */}
        <path d="M-8 250h496v78H-8z" fill="#5a1a2a" /><path d="M-8 284h496" strokeWidth="3" opacity=".6" />
        {bar(20, 300)}{bar(78, 300)}{bar(136, 300)}{bar(49, 279)}{bar(107, 279)}{bar(78, 258)}
        {/* a printing press with a long ribbon of notes */}
        <path d="M330 232h120v66H330z" fill="#3f6fb8" /><path d="M342 214h96v20h-96z" fill="#5b8fe0" /><path d="M344 252h50v28h-50z" fill="#fff6e6" /><circle cx="416" cy="256" r="8" fill="#ffd23f" /><circle cx="438" cy="256" r="6" fill="#9fdc9a" strokeWidth="4" /><circle cx="416" cy="280" r="6" fill="#e8402f" strokeWidth="4" />
        <path d="M330 272q-44-10-52 14t-66 20v-22q46 4 56-18t62-20z" fill="#9fdc9a" /><path d="M312 264v8M290 274l6 6M262 290l4 10M236 296v10" strokeWidth="3.6" />
        {note(116, 42, -18)}{note(352, 32, 14)}{note(140, 190, 22)}{note(440, 176, -24)}{note(36, 168, 12)}
      </g>
    </svg>
  );
}

/** A white castle on a green hill, where magic is strictly forbidden and happens anyway. */
export function LakeScene({ uid }: { uid: string }) {
  const sky = `lksky-${uid}`;
  const ink = CASTLE;
  const tower = (x: number, y: number, w: number, h: number) => (
    <g key={x}><path d={`M${x} ${y}h${w}v${h}H${x}z`} fill="#fff8e8" /><path d={`M${x - 6} ${y}L${x + w / 2} ${y - w * 1.5}L${x + w + 6} ${y}z`} fill="#3c6fc4" /><path d={`M${x + w / 2} ${y - w * 1.5}v-14l16 6-16 6`} fill="#ffcf3f" strokeWidth="4" /><path d={`M${x + w / 2 - 5} ${y + 34}V${y + 18}q5-8 10 0v16z`} fill="#3c4f86" strokeWidth="3.6" /></g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5bb7ea" /><stop offset=".7" stopColor="#ffeec2" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="400" cy="62" r="30" fill="#ffe27a" stroke={ink} strokeWidth="5" />
      <g fill="#fff" stroke={ink} strokeWidth="5" strokeLinejoin="round"><path d="M28 70q4-20 26-16 10-20 34-12 22-8 30 12 22 0 20 18-4 12-20 12H44q-18 0-16-14zM318 118q4-14 18-12 8-14 24-8 16-6 22 8 16 0 14 12-2 10-14 10h-50q-14 0-14-10z" /></g>
      <g stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-10 224q60-64 128-40t110 0 112 4 150 30v60H-10z" fill="#5aa869" />
        <path d="M96 232q20-40 62-46h156q46 8 60 46z" fill="#7cc473" />
        {tower(146, 128, 28, 70)}{tower(300, 124, 30, 74)}
        <path d="M168 198v-52h14v10h14v-10h14v10h56v-10h14v10h14v-10h14v52z" fill="#f2e6cf" />
        {tower(206, 104, 30, 94)}{tower(248, 90, 32, 108)}
        <path d="M222 198v-22q16-22 32 0v22z" fill="#8a5233" /><path d="M238 166v32" strokeWidth="4" />
        <path d="M184 162h14v24l-7-6-7 6zM282 162h12v24l-6-6-6 6z" fill="#d8433a" strokeWidth="3.4" />
        {/* lake */}
        <path d="M-10 246q120-20 250-12t250-4v98H-10z" fill="#3a9bd1" /><path d="M200 232q20 18-10 36t30 62h76q-60-44-34-62t-8-36z" fill="#f1d79b" strokeWidth="4.5" />
        <path d="M28 276h42M96 300h34M404 268h40M414 300h46M330 314h16M52 306h20" stroke="#cdeeff" strokeWidth="5" />
        {/* something shining in the water */}
        <g transform="translate(-66 14)"><path d="M428 284v-66M414 234h28" stroke={ink} strokeWidth="13" /><path d="M428 280v-66" stroke="#eef6ff" strokeWidth="6" /><path d="M415 234h26" stroke="#ffcf3f" strokeWidth="6" /><path d="M428 222v-10" stroke="#ffcf3f" strokeWidth="6" /><ellipse cx="428" cy="286" rx="26" ry="6" fill="#9fdcff" strokeWidth="4" /></g>
        {/* trees */}
        {[[30, 246, 1], [74, 238, .8], [458, 240, .7]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-6 0h12v22H-6z" fill="#8a5233" /><path d="M-32-8q-8-22 12-30 2-26 24-22 24-2 24 20 18 12 6 32-34 14-66 0z" fill="#3f8f5a" /></g>)}
      </g>
      <g fill="#ffe27a" stroke={ink} strokeWidth="3.4" strokeLinejoin="round"><path d="M116 116l5 13 13 5-13 5-5 13-5-13-13-5 13-5zM372 156l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM190 46l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" /></g>
    </svg>
  );
}

/** Three weeks in a camper van, and something green just landed. */
export function CamperScene({ uid }: { uid: string }) {
  const sky = `cpsky-${uid}`;
  const ink = ROAD;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f2f4a" /><stop offset=".6" stopColor="#1f8f6a" /><stop offset="1" stopColor="#b9ec6a" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <g fill="#fff">{[[28, 40], [84, 22], [140, 62], [196, 24], [250, 50], [306, 18], [452, 120], [420, 24], [60, 96], [180, 104], [286, 92], [466, 54]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={2.4 + (i % 3)} />)}</g>
      {/* the thing falling out of the sky */}
      <path d="M476 -10L330 112l26 28L494 30z" fill="#c8ff5a" opacity=".55" /><path d="M478 10L344 120l8 12z" fill="#fff" opacity=".7" />
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M322 118q4-20 26-16 20 8 14 28-14 18-32 8-12-8-8-20z" fill="#5b6b7a" /><path d="M334 118l10 4-4 8M350 112l4 8" fill="none" stroke="#c8ff5a" strokeWidth="4" />
        <path d="M-10 232l40-92h40l16 30 24-46h44l42 70 30-30h34l26 36 40-26h50l48 30 66-18v74H-10z" fill="#1c6b58" />
        <path d="M-10 240q130-26 250-10t250-6v104H-10z" fill="#4fa255" />
        <path d="M-10 276q250-26 500-6v58H-10z" fill="#3d4756" /><path d="M10 298h44M88 294h44M330 290h44M408 292h44" stroke="#ffe34d" strokeWidth="6" />
        {/* cactus and sign */}
        <path d="M42 262v-58M42 236q-20 0-20-22M42 226q18 0 18-20" fill="none" strokeWidth="17" /><path d="M42 262v-58M42 236q-20 0-20-22M42 226q18 0 18-20" fill="none" stroke="#7fd04f" strokeWidth="7" />
        <path d="M442 262v-56" strokeWidth="8" /><path d="M412 178h60v32h-60z" fill="#ffe34d" /><path d="M424 194h32M446 185l10 9-10 9" strokeWidth="4.6" fill="none" />
        {/* camper van */}
        <path d="M104 178q2-22 24-22h182q16 0 24 16l22 44q6 6 6 16v36H104z" fill="#fff6e0" /><path d="M104 216h254q4 6 4 16v36H104z" fill="#ff8f3c" /><path d="M104 208h248l6 12H104z" fill="#3aa0d8" strokeWidth="4.5" />
        <path d="M300 172h16q8 0 12 8l12 24h-40z" fill="#9fe6ff" /><path d="M124 172h44v26h-44zM184 172h34v26h-34z" fill="#9fe6ff" /><path d="M232 170h48v98h-48z" fill="#fff6e0" /><path d="M240 178h32v24h-32z" fill="#9fe6ff" strokeWidth="4.5" /><path d="M240 232h9" />
        <path d="M140 156v-12h50v12M214 156l8-16h26l8 16z" fill="#c9d3dc" /><path d="M300 152q-4-14 8-16" fill="none" strokeWidth="4" />
        <circle cx="156" cy="270" r="23" fill="#2a2f3a" /><circle cx="156" cy="270" r="9" fill="#dfe6ec" strokeWidth="4" /><circle cx="314" cy="270" r="23" fill="#2a2f3a" /><circle cx="314" cy="270" r="9" fill="#dfe6ec" strokeWidth="4" />
        <circle cx="352" cy="240" r="8" fill="#ffe34d" strokeWidth="4.5" />
      </g>
    </svg>
  );
}

/** A shrine on a mountain, purple flowers in bloom, and the night not quite over. */
export function WisteriaScene({ uid }: { uid: string }) {
  const sky = `wssky-${uid}`;
  const ink = SHRINE;
  const bloom = (x: number, n: number) => <g key={x}>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={x + (i % 2 ? 4 : -4)} cy={34 + i * 15} rx={15 - i * (9 / n)} ry="10" fill={i % 3 === 0 ? '#e3b8ff' : i % 3 === 1 ? '#b98cf5' : '#9a6ae0'} strokeWidth="3.6" />)}</g>;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2464" /><stop offset=".6" stopColor="#6a4fb0" /><stop offset="1" stopColor="#ff9f8f" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="240" cy="92" r="52" fill="#fff3cf" stroke={ink} strokeWidth="5" />
      <g stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-10 226L72 108l44 54 38-44 88 108z" fill="#4a4496" /><path d="M230 226l92-112 40 48 44-60 90 124z" fill="#403a86" /><path d="M72 108l-20 29 15 7 8-8 12 11 7-9zM406 102l-20 27 15 8 9-8 12 9 6-10z" fill="#fff" strokeWidth="4" />
        <path d="M-10 234q120-30 250-14t250-2v110H-10z" fill="#3f7a6a" />
        {/* steps */}
        <path d="M194 236h92l8 18H186zM182 254h116l9 20H173zM168 274h144l10 22H158zM152 296h176l12 32H140z" fill="#b8bcd0" />
        {/* shrine */}
        <path d="M182 236v-66h116v66z" fill="#fff1d8" /><path d="M200 236v-66M280 236v-66" stroke={ink} strokeWidth="12" /><path d="M200 236v-66M280 236v-66" stroke="#d8433a" strokeWidth="5" />
        <path d="M218 236v-44h44v44z" fill="#ffcf5c" /><path d="M240 192v44M218 207h44M218 221h44" strokeWidth="3.4" />
        <path d="M150 174q34-6 46-40h88q12 34 46 40-90 16-180 0z" fill="#2f4f8f" /><path d="M190 136q16-8 20-24h60q4 16 20 24-50 9-100 0z" fill="#3b63ad" />
        {/* stone lanterns */}
        {[112, 368].map((x) => <g key={x}><path d={`M${x - 14} 284h28v-8h-8v-28h-12v28h-8z`} fill="#9aa0ba" /><path d={`M${x - 15} 248v-24h30v24z`} fill="#ffcf5c" /><path d={`M${x - 24} 226l12-16h24l12 16z`} fill="#9aa0ba" /></g>)}
        {/* wisteria */}
        <path d="M-6 10q120 26 240 6t252-6" fill="none" strokeWidth="13" /><path d="M-6 10q120 26 240 6t252-6" fill="none" stroke="#9a6a7a" strokeWidth="6" />
        {bloom(18, 9)}{bloom(54, 7)}{bloom(92, 5)}{bloom(132, 3)}{bloom(350, 3)}{bloom(388, 5)}{bloom(426, 7)}{bloom(462, 9)}
      </g>
      <g fill="#8ff0e6" stroke={ink} strokeWidth="2.6"><circle cx="150" cy="206" r="4.4" /><circle cx="336" cy="196" r="4.4" /><circle cx="64" cy="222" r="5" /><circle cx="424" cy="216" r="5" /><circle cx="318" cy="146" r="3.6" /></g>
    </svg>
  );
}

/** A late-night diner where the coffee is bad and the cupcakes are excellent. */
export function DinerScene({ uid }: { uid: string }) {
  const sky = `dnsky-${uid}`;
  const ink = DINER;
  const cake = (x: number, y: number, top: string, cup: string, k = 1) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-14 0h28l-5 20H-9z" fill={cup} /><path d="M-17 1q-5-12 8-14 2-12 14-9 11 2 9 12 9 4 3 11z" fill={top} /><circle cx="2" cy="-25" r="5" fill="#e8402f" strokeWidth="3.4" /></g>;
  const stool = (x: number) => <g key={x}><path d={`M${x} 262v46M${x - 16} 310h32`} strokeWidth="8" /><path d={`M${x - 24} 248h48v14h-48z`} fill="#e8402f" /></g>;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a86" /><stop offset="1" stopColor="#e86fa0" /></linearGradient></defs>
      <rect width="480" height="320" fill="#58c9c0" />
      <g fill="#fff" opacity=".22">{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 40} 0h20v224h-20z`} />)}</g>
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        {/* window, bridge and city */}
        <path d="M28 74h190v104H28z" fill={`url(#${sky})`} />
        <path d="M28 178v-32h22v-24h22v30h20v-44h24v50h22v-28h24v34h22v-24h34v38z" fill="#3b2268" strokeWidth="4.5" /><g fill="#ffe08a" stroke="none"><path d="M56 130h6v8h-6zM98 118h6v8h-6zM106 132h6v8h-6zM144 138h6v8h-6zM192 146h6v8h-6zM36 154h6v8h-6z" /></g>
        <path d="M28 74h190v104H28z" fill="none" strokeWidth="9" /><path d="M123 74v104" />
        {/* neon sign: a cup and a cake, no words needed */}
        <path d="M70 16h340v40H70z" fill="#2b1846" /><path d="M92 36h70M318 36h70" stroke="#ff7db8" strokeWidth="6" /><path d="M210 26h30v10q0 12-15 12t-15-12zM240 28q10-2 9 6t-10 7" fill="none" stroke="#ffe34d" strokeWidth="5" /><path d="M264 34h28l-4 14h-20zM262 34q2-12 16-12t16 12" fill="none" stroke="#7df0e4" strokeWidth="5" />
        {/* shelf of cups and the tip jar */}
        <path d="M258 122h190v10H258z" fill="#fff6e6" />
        {[274, 312, 350].map((x, i) => <path key={x} d={`M${x} 92h22v20q0 8-8 8h-6q-8 0-8-8zM${x + 22} 97q11-1 10 7t-10 8`} fill={['#ffd23f', '#fff6e6', '#ff9fc0'][i]} strokeWidth="4.5" />)}
        <path d="M398 90h34v30h-34z" fill="#e9fbff" /><path d="M398 104h34v16h-34z" fill="#ffd23f" strokeWidth="4" /><path d="M394 86h42" strokeWidth="6" />
        {/* counter */}
        <path d="M-8 222h496v106H-8z" fill="#a84a7c" /><path d="M-8 206h496v20H-8z" fill="#fff6e6" /><path d="M-8 284h496v44H-8z" fill="#f4e4ee" strokeWidth="5" />
        <g fill={ink} stroke="none">{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 40 - 10} 286h20v17h-20zM${i * 40 + 10} 303h20v17h-20z`} />)}</g>
        {/* cake stand */}
        <path d="M214 206v-10M186 206h56" strokeWidth="7" /><path d="M166 194h96" strokeWidth="9" /><path d="M170 190q0-62 44-62t44 62" fill="#e9fbff" fillOpacity=".55" /><circle cx="214" cy="122" r="6" fill="#ffd23f" strokeWidth="4" />
        {cake(196, 170, '#ff9fc0', '#ffd23f', .8)}{cake(234, 170, '#fff6e6', '#7b5cf0', .8)}
        {/* coffee machine */}
        <path d="M312 206v-66h86v66z" fill="#c9d3e4" /><path d="M322 150h66v16h-66z" fill="#e8402f" /><path d="M334 206v-22h28v22z" fill="#6a3b2c" /><path d="M348 166v12" /><circle cx="380" cy="188" r="6" fill="#ffd23f" strokeWidth="4" />
        {cake(60, 184, '#9be7d8', '#e8402f')}{cake(108, 184, '#ffd978', '#ff7db8')}{cake(440, 184, '#c9a6ff', '#ffd23f')}
        {stool(70)}{stool(190)}{stool(310)}{stool(430)}
      </g>
    </svg>
  );
}

const float = (n: number, a: number, b: number, sec: number) =>
  Array.from({ length: n }, (_, i) => {
    const s = a + ((i * 37) % b);
    return <span key={i} style={{ left: `${(i * 53 + 7) % 97}%`, width: s, height: s, animationDuration: `${sec + ((i * 7) % 11)}s`, animationDelay: `-${(i * 23) % 22}s` }} />;
  });

export function VaultRoom() {
  return (
    <div className="vault-bg" aria-hidden="true">
      <div className="notes">{float(14, 26, 16, 14)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={VAULT} strokeWidth="6" strokeLinejoin="round" fill="#ffd23f"><path d="M-10 424l10-40h64l10 40zM66 424l10-40h54l10 40zM26 382l10-40h60l10 40zM-20 382l10-40h28l10 40zM0 340l10-40h62l10 40zM10 298l10-40h48l10 40z" /></g></svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g stroke={VAULT} strokeWidth="6" strokeLinecap="round"><circle cx="30" cy="340" r="76" fill="#aab3c7" /><circle cx="30" cy="340" r="50" fill="#d7deec" /><path d="M30 300v80M-10 340h80M2 312l56 56M58 312L2 368" strokeWidth="10" /><circle cx="30" cy="340" r="15" fill="#e8402f" /></g></svg>
    </div>
  );
}

export function LakeMorning() {
  return (
    <div className="lake-bg" aria-hidden="true">
      <div className="sparks">{float(16, 12, 14, 18)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 50q200-40 400-10t400-6 400-4v100H0z" fill="#3a9bd1" stroke={CASTLE} strokeWidth="5" /><path d="M0 90q200-20 400 0t400 0 400 0v40H0z" fill="#2f86ba" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={CASTLE} strokeWidth="6" strokeLinejoin="round"><path d="M14 430V210h74v220z" fill="#fff8e8" /><path d="M2 212l49-110 49 110z" fill="#3c6fc4" /><path d="M51 102V66l40 15-40 15" fill="#ffcf3f" /><path d="M39 300v-34q12-18 24 0v34z" fill="#3c4f86" /></g></svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g stroke={CASTLE} strokeWidth="6" strokeLinejoin="round"><path d="M40 430V330h22v100z" fill="#8a5233" /><path d="M-10 344q-14-48 26-64 0-54 40-48 48-2 46 44 36 26 14 68-60 24-126 0z" fill="#3f8f5a" /></g></svg>
    </div>
  );
}

export function RoadNight() {
  return (
    <div className="road-bg" aria-hidden="true">
      <div className="comets">{float(9, 3, 3, 5)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="xMidYMax slice"><path d="M0 30q300-30 600-6t600-4v120H0z" fill="#4fa255" stroke={ROAD} strokeWidth="5" /><path d="M0 74h1200v60H0z" fill="#3d4756" /><path d="M20 102h1160" stroke="#ffe34d" strokeWidth="7" strokeDasharray="46 40" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={ROAD} strokeLinecap="round" fill="none"><path d="M54 400V220M54 320q-38 0-38-46M54 290q36 0 36-44" strokeWidth="34" /><path d="M54 400V220M54 320q-38 0-38-46M54 290q36 0 36-44" stroke="#7fd04f" strokeWidth="22" /></g></svg>
    </div>
  );
}

export function WisteriaNight() {
  const vine = (x: number, n: number) => <g key={x}>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={x + (i % 2 ? 5 : -5)} cy={10 + i * 22} rx={20 - i * (12 / n)} ry="14" fill={['#e3b8ff', '#b98cf5', '#9a6ae0'][i % 3]} stroke={SHRINE} strokeWidth="4" />)}</g>;
  return (
    <div className="wisteria-bg" aria-hidden="true">
      <div className="petals violet">{float(16, 8, 8, 17)}</div>
      <svg className="hang hl" viewBox="0 0 130 360">{vine(18, 15)}{vine(58, 10)}{vine(98, 6)}</svg>
      <svg className="hang hr" viewBox="0 0 130 360">{vine(18, 15)}{vine(58, 10)}{vine(98, 6)}</svg>
    </div>
  );
}

export function DinerNight() {
  const cake = (top: string, cup: string) => <><path d="M14 306h92l-18 120H32z" fill={cup} /><path d="M40 308l8 118M60 308v118M80 308l-8 118" strokeWidth="4" /><path d="M2 308q-12-40 30-46 2-44 48-34 36 10 24 46 28 14 8 34z" fill={top} /><circle cx="66" cy="214" r="17" fill="#e8402f" /><path d="M66 198q0-20 18-24" fill="none" /></>;
  return (
    <div className="diner-bg" aria-hidden="true">
      <div className="sprinkle-rain">{float(18, 5, 2, 15)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={DINER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">{cake('#ff9fc0', '#ffd23f')}</g></svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g stroke={DINER} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">{cake('#fff6e6', '#7b5cf0')}</g></svg>
    </div>
  );
}

/** Tick: an alarm clock who has planned this down to the second. */
export function Tick({ talking = false }: { talking?: boolean }) {
  const ink = VAULT;
  return (
    <svg className={`lumi tick${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M36 98l-10 14M84 98l10 14" strokeWidth="9" /><path d="M14 36Q10 12 34 12q14 2 16 12L24 46q-8-2-10-10zM106 36q4-24-20-24-14 2-16 12l26 22q8-2 10-10z" fill="#ffd23f" /><path d="M60 20V8M52 8h16" strokeWidth="6" />
        <circle cx="60" cy="64" r="43" fill="#d8233a" /><circle cx="60" cy="64" r="33" fill="#fff6e6" />
        <path d="M60 36v5M60 87v5M32 64h5M83 64h5" strokeWidth="4" />
        <path d="M34 53l16 4M86 53l-16 4" strokeWidth="4" /><path className="mouth" d="M49 77q11 7 22 0-1 11-11 11t-11-11z" fill="#8f2f1f" strokeWidth="2.6" />
        <path d="M60 70l-7-4h14z" fill="#ffd23f" strokeWidth="2.6" />
      </g>
      <ellipse cx="46" cy="63" rx="4.8" ry="6" fill={ink} /><ellipse cx="74" cy="63" rx="4.8" ry="6" fill={ink} /><circle cx="47.8" cy="61" r="1.8" fill="#fff" /><circle cx="75.8" cy="61" r="1.8" fill="#fff" />
    </svg>
  );
}

/** Nib: an owl in a borrowed wizard's hood who is not supposed to do magic. */
export function Nib({ talking = false }: { talking?: boolean }) {
  const ink = CASTLE;
  return (
    <svg className={`lumi nib${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 112q-6-40 14-56h48q20 16 14 56z" fill="#a8703f" /><path d="M42 74q18-12 36 0 4 24-18 38-22-14-18-38z" fill="#ffe7bd" /><path d="M52 84l4 5 4-5 4 5 4-5M52 95l4 5 4-5 4 5 4-5" fill="none" strokeWidth="2.8" />
        <path d="M46 112v5M54 112v5M66 112v5M74 112v5" stroke="#ffb13d" strokeWidth="6" />
        <path d="M20 58Q20 14 66 6q-4 8 6 14 28 10 28 38-40-16-80 0z" fill="#3c6fc4" /><path d="M20 58q40-18 80 0l-2 9q-38-14-76 0z" fill="#ffcf3f" /><path d="M62 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffcf3f" strokeWidth="2.4" />
        <circle cx="44" cy="66" r="16" fill="#fff" /><circle cx="76" cy="66" r="16" fill="#fff" />
        <path d="M54 74h12l-6 8z" fill="#ffb13d" /><path className="mouth" d="M54 82q6 5 12 0 0 8-6 8t-6-8z" fill="#8f2f1f" strokeWidth="2.4" />
        <path d="M96 84l20-30M114 50l4 6" stroke="#8a5233" strokeWidth="5" /><path d="M116 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe27a" strokeWidth="2" />
      </g>
      <circle cx="46" cy="66" r="7.4" fill={ink} /><circle cx="74" cy="66" r="7.4" fill={ink} /><circle cx="48.6" cy="63" r="2.6" fill="#fff" /><circle cx="76.6" cy="63" r="2.6" fill="#fff" />
    </svg>
  );
}

/** Zib: a small green visitor with three eyes and a lot of questions about snacks. */
export function Zib({ talking = false }: { talking?: boolean }) {
  const ink = ROAD;
  return (
    <svg className={`lumi zib${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M40 24Q34 8 22 10M80 24q6-16 18-14" fill="none" strokeWidth="5" /><circle cx="20" cy="11" r="7" fill="#ff8f3c" /><circle cx="100" cy="11" r="7" fill="#ff8f3c" />
        <path d="M32 114q-2-30 28-30t28 30z" fill="#ff8f3c" /><path d="M36 102h48" stroke="#fff" strokeWidth="5" /><path d="M34 92q-16 2-18 16M86 92q16 2 18 16" fill="none" stroke={ink} strokeWidth="11" /><path d="M34 92q-16 2-18 16M86 92q16 2 18 16" fill="none" stroke="#7fd04f" strokeWidth="5" />
        <path d="M12 54q0-36 48-36t48 36q0 36-48 36T12 54z" fill="#7fd04f" /><path d="M24 40q8-12 24-14" fill="none" stroke="#c8ff9a" strokeWidth="5" />
        <circle cx="34" cy="52" r="12" fill="#fff" /><circle cx="86" cy="52" r="12" fill="#fff" /><circle cx="60" cy="46" r="14" fill="#fff" />
        <path className="mouth" d="M46 72q14 8 28 0-1 12-14 12T46 72z" fill="#1c5a3a" strokeWidth="2.8" /><path d="M52 74.6l3 5 4-3.6z" fill="#fff" strokeWidth="2" />
      </g>
      <circle cx="36" cy="53" r="5.2" fill={ink} /><circle cx="84" cy="53" r="5.2" fill={ink} /><circle cx="60" cy="47" r="6.4" fill={ink} /><circle cx="37.8" cy="51" r="1.9" fill="#fff" /><circle cx="85.8" cy="51" r="1.9" fill="#fff" /><circle cx="62.4" cy="44.6" r="2.2" fill="#fff" />
    </svg>
  );
}

/** Ayame: a small paper lantern who keeps the night watch. */
export function Ayame({ talking = false }: { talking?: boolean }) {
  const ink = SHRINE;
  return (
    <svg className={`lumi ayame${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M60 14V4q16-4 18 8" fill="none" strokeWidth="5" />
        <path d="M44 14h32v10H44z" fill="#4a3a8a" /><path d="M44 92h32v10H44z" fill="#4a3a8a" /><path d="M52 102l-3 14M60 102v15M68 102l3 14" stroke="#b98cf5" strokeWidth="5" />
        <path d="M36 24h48q26 14 26 34T84 92H36Q10 78 10 58t26-34z" fill="#ffb35c" /><path d="M20 36q40 9 80 0M11 52q49 8 98 0M12 72q48 9 96 0" fill="none" strokeWidth="2.6" opacity=".55" />
        <path d="M30 30q-12 12-12 28" fill="none" stroke="#fff0c2" strokeWidth="5" />
        <path className="mouth" d="M49 72q11 7 22 0-1 11-11 11T49 72z" fill="#8f2f1f" strokeWidth="2.6" />
        <path d="M84 26q16-14 24 0-8 12-24 0zM84 26q-2-18 12-20 6 12-12 20zM84 26q14 10 4 22-12-6-4-22z" fill="#c89bff" strokeWidth="2.8" /><circle cx="85" cy="26" r="4" fill="#ffe27a" strokeWidth="2.4" />
      </g>
      <ellipse cx="42" cy="59" rx="5.4" ry="7" fill={ink} /><ellipse cx="78" cy="59" rx="5.4" ry="7" fill={ink} /><circle cx="44" cy="56.6" r="2.1" fill="#fff" /><circle cx="80" cy="56.6" r="2.1" fill="#fff" /><circle cx="31" cy="70" r="4.6" fill="#ff7d5a" opacity=".8" /><circle cx="89" cy="70" r="4.6" fill="#ff7d5a" opacity=".8" />
    </svg>
  );
}

/** Buttercup: a cupcake in a waitress cap who will own the whole street one day. */
export function Buttercup({ talking = false }: { talking?: boolean }) {
  const ink = DINER;
  return (
    <svg className={`lumi buttercup${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 62h76l-11 50H33z" fill="#3fb8ae" /><path d="M37 66l6 44M83 66l-6 44" fill="none" stroke="#7fe0d4" strokeWidth="5" />
        <path d="M45 104h30v10H45z" fill="#fff6e6" strokeWidth="3" />
        <path d="M12 66Q4 46 24 42q-2-18 18-18 6-12 20-10 16 0 18 14 18 0 16 16 18 6 10 22-10 8-20 0-10 9-22 0-12 9-24 0-12 8-28 0z" fill="#8a4b2f" /><path d="M26 46q10 7 22 2M50 32q12 7 26 0" fill="none" stroke="#b9714a" strokeWidth="5" />
        <path d="M36 22l5-17q20-8 40 0l5 17q-25-9-50 0z" fill="#fff" /><path d="M36 22q25-9 50 0" stroke="#ff5d9a" strokeWidth="5" fill="none" /><path d="M61 16q-7-4-5-8 3-3 5 1 2-4 5-1 2 4-5 8z" fill="#ff5d9a" stroke="none" />
        <path className="mouth" d="M50 92q10 7 20 0-1 9-10 9t-10-9z" fill="#8f2f4f" strokeWidth="2.6" />
      </g>
      <g strokeWidth="4.4" strokeLinecap="round"><path d="M20 56l5 4" stroke="#ffe34d" /><path d="M92 50l-2 6" stroke="#7df0e4" /><path d="M60 46l7 2" stroke="#ff9fc0" /><path d="M36 36l5-3" stroke="#7df0e4" /><path d="M84 38l5 3" stroke="#ff9fc0" /></g>
      <ellipse cx="46" cy="82" rx="5.2" ry="6.6" fill={ink} /><ellipse cx="74" cy="82" rx="5.2" ry="6.6" fill={ink} /><circle cx="48" cy="79.6" r="2" fill="#fff" /><circle cx="76" cy="79.6" r="2" fill="#fff" /><circle cx="37" cy="92" r="4.2" fill="#ff9fc0" /><circle cx="83" cy="92" r="4.2" fill="#ff9fc0" />
    </svg>
  );
}

const ring = (n: number, draw: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => {
    const deg = (i * 360) / n;
    const p = at(deg, 73);
    return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${deg})`}>{draw(i)}</g>;
  });

/** Vault theme: the bolts on a vault door. */
export function VaultDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'vault', ink: VAULT, rim: '#6c7488', face: ['#ffffff', '#ffe3dc'], trim: <>{ring(12, (i) => (i % 3 ? <circle r="4.6" fill="#ffd23f" stroke={VAULT} strokeWidth="2.2" /> : <path d="M-4-8h8V8h-8z" fill="#e8402f" stroke={VAULT} strokeWidth="2.2" strokeLinejoin="round" />))}</> }} />;
}

/** Lake theme: a round table with a place for everyone. */
export function TableDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'table', ink: CASTLE, rim: '#b9793f', face: ['#fffdf5', '#e4f1fc'], trim: <>{ring(12, (i) => <path d="M-6-6h12v5q0 7-6 9-6-2-6-9z" fill={i % 2 ? '#3c6fc4' : '#d8433a'} stroke={CASTLE} strokeWidth="2.2" strokeLinejoin="round" />)}</> }} />;
}

/** Road theme: a steering wheel's worth of dials, all glowing green. */
export function GlowDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'glow', ink: ROAD, rim: '#2b3a44', face: ['#ffffff', '#e6fbd0'], trim: <>{ring(16, (i) => <path d="M-3-6h6v12h-6z" fill={i % 4 ? '#7fd04f' : '#ff8f3c'} stroke={ROAD} strokeWidth="2" strokeLinejoin="round" />)}</> }} />;
}

/** Shrine theme: a ring of small flowers. */
export function FlowerDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'flower', ink: SHRINE, rim: '#4a3a8a', face: ['#fffdfa', '#eadcff'], trim: <>{ring(11, (i) => <><path d="M0 0Q-9-3-5-8 1-9 0 0 9-3 7-8M0 0q9 3 5 8-6 1-5-8-9 3-7 8" fill={i % 2 ? '#e3b8ff' : '#ffb3c7'} stroke={SHRINE} strokeWidth="2" strokeLinejoin="round" /><circle r="2.4" fill="#ffe27a" stroke={SHRINE} strokeWidth="1.6" /></>)}</> }} />;
}

/** Diner theme: a plate with a ring of sprinkles. */
export function SprinkleDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'sprinkle', ink: DINER, rim: '#ff9fc0', face: ['#ffffff', '#ffe6f0'], trim: <>{ring(18, (i) => <path d="M0-6V6" transform={`rotate(${(i * 67) % 180})`} stroke={['#7b5cf0', '#fff6e6', '#ffd23f', '#3fb8ae'][i % 4]} strokeWidth="5" strokeLinecap="round" />)}</> }} />;
}
