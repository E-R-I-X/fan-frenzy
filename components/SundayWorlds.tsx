// More worlds: a grassy trail into a little town (Pokemon) a hero school's running track (My Hero Academia),
// a desk at midnight (Death Note), a land of sweets (Adventure Time), a shared bedroom (Drake & Josh)
// and an office in the clouds (Suits).
// All original drawings: no characters, creatures, balls, badges or logos from any of the shows.
import type { ReactNode } from 'react';
import { at, Dial, type DialProps } from './Dial';

const TRAIL = '#173b2e';
const HERO = '#16284f';
const INK = '#17162b';
const ROOM = '#2c2140';
const DEAL = '#14273d';
const SUGAR = '#3b1f5c';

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

/** A big school with a running track. Somebody has been through the gym wall again. */
export function AcademyScene({ uid }: S) {
  return (
    <svg {...box}>
      <Sky id={`ac-${uid}`} a="#3fa2f5" b="#d9f4ff" />
      <g fill="#fff" stroke={HERO} strokeWidth="5" {...J}><path d="M22 78q4-20 24-16 10-20 34-10 24-8 28 14 20 2 18 18-4 10-18 10H38q-16 0-16-16zM352 56q4-14 20-12 8-14 26-8 18-4 22 10 16 2 14 14-2 10-14 10h-54q-14 0-14-14z" /></g>
      <g stroke={HERO} strokeWidth="5" {...J}>
        {[[6, 150, 44, 90], [54, 126, 36, 112], [392, 130, 40, 108], [436, 152, 52, 86]].map(([x, y, w, h], i) => <g key={x}><path d={`M${x} ${y}h${w}v${h}h-${w}z`} fill={i % 2 ? '#7fb4ea' : '#98c6f2'} /><path d={`M${x + 12} ${y + 18}v.1M${x + w - 12} ${y + 18}v.1M${x + 12} ${y + 42}v.1M${x + w - 12} ${y + 42}v.1`} stroke="#fff" strokeWidth="8" /></g>)}
        {/* school */}
        <path d="M104 236v-76h272v76z" fill="#fff6e4" /><path d="M176 236V92h128v144z" fill="#fff" /><path d="M164 78h152v18H164z" fill="#ff5a3d" /><path d="M96 150h80v14H96zM304 150h80v14h-80z" fill="#ff5a3d" />
        <circle cx="240" cy="124" r="19" fill="#fff6c9" /><path d="M240 112v12l9 6" fill="none" strokeWidth="4.4" />
        {[[190, 156], [222, 156], [254, 156], [284, 156], [116, 176], [144, 176], [318, 176], [346, 176], [116, 206], [144, 206], [318, 206], [346, 206]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 4} ${y}h20v18h-20z`} fill="#8fd6f5" strokeWidth="4" />)}
        <path d="M204 236v-46h72v46z" fill="#2f6fd0" /><path d="M240 190v46" strokeWidth="4" /><path d="M214 204h14M252 204h14" stroke="#bfe6ff" strokeWidth="5" />
        {[[176, 78, '#ffd23f'], [304, 78, '#ffd23f']].map(([x, y, c]) => <path key={x as number} d={`M${x} ${y}V44l26 9-26 10`} fill={c as string} strokeWidth="4.4" />)}
        {/* track */}
        <path d="M-10 236h500v94H-10z" fill="#7fd07a" /><path d="M-10 258q250-26 500 0v72H-10z" fill="#e8804f" /><path d="M-10 282q250-26 500 0M-10 306q250-26 500 0" fill="none" stroke="#fff6e4" strokeWidth="4.4" />
        {/* a hole in the gym wall, again */}
        <path d="M22 262l6-26 14 8 8-18 12 14 16-8-2 20 10 10z" fill="#c9d3dc" /><path d="M96 262l6-10 12 2-2 10zM8 276l8-8 10 6-6 8z" fill="#c9d3dc" strokeWidth="4" />
        {/* hurdles */}
        {[330, 404].map((x) => <g key={x}><path d={`M${x} 292v-32M${x + 46} 292v-32`} strokeWidth="7" /><path d={`M${x - 4} 254h54v13h-54z`} fill="#ffd23f" /><path d={`M${x + 10} 254v13M${x + 34} 254v13`} strokeWidth="4" /></g>)}
      </g>
      <g stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".9"><path d="M120 286h46M104 300h34M182 298h28" /></g>
    </svg>
  );
}

/** One lamp, one chair and somebody thinking much too hard. */
export function DeskScene({ uid }: S) {
  return (
    <svg {...box}>
      <Sky id={`dk-${uid}`} a="#3a3358" b="#5a4a78" />
      <g stroke={INK} strokeWidth="5" {...J}>
        <path d="M-10 224h500" strokeWidth="6" />
        {/* window */}
        <path d="M130 24h220v160H130z" fill="#1d2350" /><circle cx="302" cy="64" r="21" fill="#fff0c0" strokeWidth="4" />
        <path d="M130 184v-44h24v-30h28v44h20v-62h30v40h22v-22h28v50h24v-34h44v58z" fill="#3a437e" strokeWidth="4.4" /><path d="M142 156v.1M166 126v.1M166 146v.1M214 108v.1M222 126v.1M214 146v.1M266 138v.1M274 158v.1M320 146v.1M338 166v.1" stroke="#ffe08a" strokeWidth="7" />
        <path d="M130 24h220v160H130z" fill="none" strokeWidth="10" /><path d="M240 24v160M130 104h220" strokeWidth="6" />
        <path d="M108 12h264v12H108z" fill="#8a5233" /><path d="M116 24q26 80-6 170h34q20-90 10-170zM364 24q-26 80 6 170h-34q-20-90-10-170z" fill="#b3304a" />
        {/* books */}
        <path d="M12 96h86v9H12z" fill="#8a5233" />{[[18, 44, 14, '#d8433a'], [34, 52, 12, '#ffd978'], [48, 40, 15, '#5b8fe0'], [65, 56, 11, '#8fd0a8'], [78, 48, 14, '#b98cf5']].map(([x, y, w, c]) => <path key={x as number} d={`M${x} ${y}h${w}v${96 - (y as number)}h-${w}z`} fill={c as string} strokeWidth="4.4" />)}
        <circle cx="428" cy="72" r="29" fill="#fff6e6" /><path d="M428 54v18l12 8M428 47v3M453 72h-3M428 97v-3M403 72h3" fill="none" strokeWidth="4.4" />
        {/* desk */}
        <path d="M-10 236h500v20H-10z" fill="#c98a52" /><path d="M20 256h440v74H20z" fill="#a86a3c" /><path d="M46 272h110v40H46zM324 272h110v40H324z" fill="#c98a52" /><path d="M90 292h22M368 292h22" strokeWidth="6" />
        {/* lamp */}
        <path d="M62 236h60" strokeWidth="12" /><path d="M62 236h60" stroke="#e8b04a" strokeWidth="4" /><path d="M92 232l-18-48 40-32" fill="none" strokeWidth="9" /><path d="M100 136l40 16-20 30-36-22z" fill="#e8b04a" />
        {/* apple, cup, papers */}
        <path d="M300 214q-16-8-18 8 2 18 18 14 16 4 18-14-2-16-18-8z" fill="#e8302f" /><path d="M300 214q0-9 7-12" fill="none" strokeWidth="4" /><path d="M304 208q10-8 15 0-8 6-15 0z" fill="#6fc45f" strokeWidth="3" />
        <path d="M362 212h34v22q-17 7-34 0zM396 216q12 0 10 9t-12 6" fill="#fff" /><path d="M372 204q-5-6 0-12M386 204q-5-6 0-12" fill="none" stroke="#fff" strokeWidth="4" />
        <path d="M176 236l10-16h72l8 16z" fill="#fffdf4" /><path d="M198 228h42" strokeWidth="3.4" />
      </g>
      <path d="M118 184l-50 52h170l-92-82z" fill="#ffe9a0" opacity=".35" />
      <path d="M216 276h48v54h-48z" fill="#2b2748" stroke={INK} strokeWidth="5" /><path d="M204 262q36-16 72 0v22h-72z" fill="#4a437a" stroke={INK} strokeWidth="5" />
    </svg>
  );
}

/** Gumdrop houses, a syrup river and a castle that floats. */
export function KingdomScene({ uid }: S) {
  const mush = (x: number, y: number, k: number, c: string) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-12 0q4-30-2-50h28q-6 20-2 50z" fill="#fff3dc" /><path d="M-44-44q2-46 44-46t44 46q-44 16-88 0z" fill={c} /><circle cx="-18" cy="-60" r="7" fill="#fff" strokeWidth="3.6" /><circle cx="10" cy="-72" r="8" fill="#fff" strokeWidth="3.6" /><circle cx="26" cy="-54" r="5" fill="#fff" strokeWidth="3.4" /></g>;
  const isle = (x: number, y: number, k: number) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-46 0h92q-8 22-26 26-6 20-20 24-14-4-20-22-20-6-26-28z" fill="#c98a6a" /><path d="M-52 2q4-14 52-14T52 2q-10 8-20 0-10 9-20 0-12 9-22 0-10 9-22 0-10 6-20 0z" fill="#7fe08a" /></g>;
  return (
    <svg {...box}>
      <Sky id={`kg-${uid}`} a="#7fd0ff" b="#ffd9f0" />
      <g fill="none" strokeWidth="13" opacity=".9"><path d="M-20 250Q130 20 330 196" stroke="#ff8fb4" /><path d="M-8 256Q136 42 320 204" stroke="#ffe07a" /><path d="M4 262Q142 64 310 212" stroke="#8fe6c8" /><path d="M16 268Q148 86 300 220" stroke="#a9b8ff" /></g>
      <g stroke={SUGAR} strokeWidth="5" {...J}>
        {isle(390, 82, .95)}{isle(118, 62, .7)}
        {/* castle on the island */}
        <path d="M362 72V40h56v32z" fill="#fff3f8" /><path d="M354 42l12-22 12 22zM402 42l12-22 12 22z" fill="#8f7cf0" strokeWidth="4" /><path d="M382 72V58q8-9 16 0v14z" fill="#ff8fb4" strokeWidth="4" /><path d="M118 54V34" strokeWidth="6" /><path d="M104 34q-4-16 14-18 18 2 14 18z" fill="#ff8fb4" strokeWidth="4" />
        {/* hills */}
        <path d="M-10 226q70-50 150-20 90-46 170 0 80-40 180 6v118H-10z" fill="#9be88f" /><path d="M-10 270q120-30 250-8t250-8v76H-10z" fill="#6fd08a" />
        {/* gumdrop houses */}
        {[[92, 244, '#ffb3d0'], [350, 240, '#a9b8ff']].map(([x, y, c]) => <g key={x as number}><path d={`M${(x as number) - 32} ${y}q2-58 32-58t32 58z`} fill={c as string} /><path d={`M${(x as number) - 8} ${y}v-18q8-9 16 0v18z`} fill={SUGAR} strokeWidth="3" /><circle cx={(x as number) - 14} cy={(y as number) - 30} r="5" fill="#ffe07a" strokeWidth="3.4" /><circle cx={(x as number) + 14} cy={(y as number) - 30} r="5" fill="#ffe07a" strokeWidth="3.4" /><path d={`M${(x as number) - 14} ${(y as number) - 48}q14 8 28 0`} fill="none" stroke="#fff" strokeWidth="4.4" /></g>)}
        {mush(40, 290, 1, '#ff6a7d')}{mush(442, 296, 1.05, '#8f7cf0')}{mush(400, 306, .55, '#ffb04d')}{mush(210, 250, .5, '#5fc8d8')}
        {/* syrup river */}
        <path d="M268 222q-40 20-4 42t-20 66h92q20-44-24-64t-16-44z" fill="#ffb04d" /><path d="M284 244q-10 10 6 20M290 290q10 12 0 28" fill="none" stroke="#ffe4a8" strokeWidth="5" />
        {/* lollipops */}
        {[[146, 292, '#ff6fa8'], [178, 302, '#5fd0c0']].map(([x, y, c]) => <g key={x as number}><path d={`M${x} ${y}v-40`} strokeWidth="6" /><circle cx={x as number} cy={(y as number) - 52} r="16" fill={c as string} /><path d={`M${(x as number) - 8} ${(y as number) - 52}a8 8 0 1 1 8 8a4 4 0 1 1 0-8`} fill="none" stroke="#fff" strokeWidth="3.6" /></g>)}
      </g>
      <g fill="#fff" stroke={SUGAR} strokeWidth="3" {...J}><path d="M238 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM300 78l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM40 104l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" /></g>
    </svg>
  );
}

/** Two brothers, one room and absolutely no agreement about the decorations. */
export function BedroomScene({ uid: _uid }: S) {
  return (
    <svg {...box}>
      <path d="M0 0h240v320H0z" fill="#4fb8c9" /><path d="M240 0h240v320H240z" fill="#ffb454" />
      <g fill="#fff" opacity=".2"><path d="M20 0h20v230H20zM80 0h20v230H80zM140 0h20v230h-20zM200 0h20v230h-20z" /></g>
      <g stroke={ROOM} strokeWidth="5" {...J}>
        <path d="M240 0v232" strokeWidth="6" /><path d="M-10 232h500v98H-10z" fill="#c98a5a" /><path d="M-10 262h500M-10 294h500M90 232v30M330 232v30M200 262v32M410 262v32" strokeWidth="3" opacity=".6" />
        {/* left: tidy */}
        <path d="M14 40h98v9H14z" fill="#8a5233" />{[[20, 8, 13, '#ff7d5a'], [35, 14, 12, '#ffe07a'], [49, 6, 14, '#8f7cf0'], [66, 16, 12, '#fff']].map(([x, y, w, c]) => <path key={x as number} d={`M${x} ${y}h${w}v${40 - (y as number)}h-${w}z`} fill={c as string} strokeWidth="4" />)}<path d="M90 40V24h16v16z" fill="#ffc933" strokeWidth="4" /><path d="M86 22h24" strokeWidth="5" />
        <path d="M136 30h72v54h-72z" fill="#fff6e6" /><path d="M146 72l16-22 14 14 10-10 14 18z" fill="#7fd08a" strokeWidth="4" /><circle cx="190" cy="44" r="6" fill="#ffd23f" strokeWidth="3.4" />
        <path d="M14 232V116M152 232v-70" strokeWidth="10" /><path d="M14 190q0-26 20-26h98q20 0 20 24v24H14z" fill="#5b7fe0" /><path d="M20 168q2-18 22-18t24 18-24 14-22-14z" fill="#fff" /><path d="M76 166v44M108 166v44" stroke="#a9c4ff" strokeWidth="5" /><path d="M14 212h138v10H14z" fill="#8a5233" />
        {/* right: loud */}
        <path d="M270 22l62-8 6 50-62 8z" fill="#8f3fd0" /><path d="M298 30l-8 16h14l-8 18 24-24H306l8-14z" fill="#ffe34d" strokeWidth="3.6" /><path d="M360 18l56 6-6 56-56-6z" fill="#e8305a" /><circle cx="386" cy="48" r="16" fill="#fff6e6" strokeWidth="4" /><circle cx="386" cy="48" r="5" fill={ROOM} />
        <path d="M442 40v44M458 46v38M474 36v48" strokeWidth="4" />
        <path d="M328 232V130M466 232v-70" strokeWidth="10" /><path d="M328 192q0-28 22-28h96q20 0 20 24v24H328z" fill="#e8305a" /><path d="M334 170q4-18 24-16 22 0 20 16-4 14-24 12-22 0-20-12z" fill="#ffe34d" /><path d="M378 186q22-24 40-8t48-8v30q-40 20-88 4z" fill="#7df0e4" /><path d="M328 212h138v10H328z" fill="#8a5233" />
        {/* amp and guitar */}
        <path d="M268 232v-60h46v60z" fill="#3a2f58" /><path d="M276 196h30v28h-30z" fill="#c9b8e8" strokeWidth="4" /><path d="M278 184v.1M290 184v.1M302 184v.1" stroke="#ffe34d" strokeWidth="7" />
        {/* sofa */}
        <path d="M128 292v-38q0-18 20-18h144q20 0 20 18v38z" fill="#58a85a" /><path d="M112 300v-32q0-14 16-14t16 14v16h152v-16q0-14 16-14t16 14v32z" fill="#7fcf6a" /><path d="M220 238v46" strokeWidth="4" /><path d="M120 300v14M320 300v14" strokeWidth="9" />
        <path d="M156 276l8-24h32l-4 26z" fill="#ffd23f" /><path d="M250 282q-4-20 14-24t22 10-8 18z" fill="#ff8fb4" />
        {/* snack and a runaway sock */}
        <path d="M20 306l8-30h40l8 30z" fill="#ff5a3d" /><path d="M28 276q-2-12 10-12 4-9 14-5 12-4 14 7 8 2 4 10z" fill="#fff6c9" /><path d="M36 282l-3 22M58 282l3 22" stroke="#fff" strokeWidth="5" />
        <path d="M390 306v-18h14v10q12 0 12 8z" fill="#fff" strokeWidth="4" />
      </g>
    </svg>
  );
}

/** The top floor, a clean desk and the whole city underneath. */
export function OfficeScene({ uid }: S) {
  return (
    <svg {...box}>
      <Sky id={`of-${uid}`} a="#4f9fe0" b="#ffe3b8" />
      <g stroke={DEAL} strokeWidth="5" {...J}>
        {/* skyline */}
        {[[6, 120, 42, '#8fb4d8'], [54, 84, 38, '#7aa2cc'], [98, 130, 40, '#9fc0de'], [146, 60, 34, '#6f98c4'], [188, 110, 44, '#8fb4d8'], [238, 76, 40, '#7aa2cc'], [286, 126, 40, '#9fc0de'], [334, 92, 42, '#6f98c4'], [384, 50, 36, '#8fb4d8'], [428, 112, 60, '#7aa2cc']].map(([x, y, w, c]) => <g key={x as number}><path d={`M${x} ${y}h${w}v180h-${w}z`} fill={c as string} strokeWidth="4.4" /><path d={`M${(x as number) + 11} ${(y as number) + 16}v.1M${(x as number) + (w as number) - 11} ${(y as number) + 16}v.1M${(x as number) + 11} ${(y as number) + 36}v.1M${(x as number) + (w as number) - 11} ${(y as number) + 36}v.1M${(x as number) + 11} ${(y as number) + 56}v.1`} stroke="#fff6d8" strokeWidth="7" /></g>)}
        <path d="M163 60V28M402 50V22" strokeWidth="5" />
        {/* window frame */}
        <path d="M-10 6h500M118 6v200M240 6v200M362 6v200" strokeWidth="10" /><path d="M118 10v196M240 10v196M362 10v196" stroke="#d9e4ee" strokeWidth="3.4" />
        <path d="M-10 206h500v124H-10z" fill="#5a4038" /><path d="M-10 206h500v12H-10z" fill="#d9e4ee" />
        {/* desk */}
        <path d="M110 250h260v16H110z" fill="#c98a52" /><path d="M128 266h224v54H128z" fill="#a8683c" /><path d="M150 278h76v30h-76zM254 278h76v30h-76z" fill="#c98a52" strokeWidth="4" />
        <path d="M194 250v-38h74v38z" fill="#2b3a52" /><path d="M202 219h58v24h-58z" fill="#8fd6f5" strokeWidth="3.6" /><path d="M186 250h90" strokeWidth="8" />
        <path d="M134 250v-10h42v10zM138 240v-9h34v9zM134 231v-8h40v8z" fill="#fff6e6" strokeWidth="4" /><path d="M300 250v-22h22v22zM322 232q10 0 9 7t-9 6" fill="#e8302f" strokeWidth="4.4" />
        {/* chairs, plant, records, ball */}
        <path d="M222 250q0-62 18-62t18 62" fill="none" strokeWidth="0" />
        <path d="M30 306v-44q0-10 10-10h34q10 0 10 10v44z" fill="#2f4f80" /><path d="M20 290h74v22H20z" fill="#3f68a6" /><path d="M28 312v10M86 312v10" strokeWidth="7" />
        <path d="M410 300h40l-6 24h-28z" fill="#e8b04a" /><path d="M430 300q-26-20-20-50 20 10 20 50 0-44 22-58 8 34-22 58 14-24 36-20-8 20-36 20z" fill="#4fae6a" strokeWidth="4" />
        <path d="M384 218h86v10h-86z" fill="#c98a52" />{[[394, '#d8433a'], [408, '#ffd978'], [422, '#5b8fe0'], [436, '#8fd0a8']].map(([x, c]) => <path key={x as number} d={`M${x} 218v-30h11v30z`} fill={c as string} strokeWidth="3.6" />)}<circle cx="460" cy="207" r="10" fill="#ff8f3d" strokeWidth="4" /><path d="M450 207h20M460 197v20" strokeWidth="2.4" />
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

/** Tiffin: a lunch box in a cape. Small, but very, very brave. */
export function Tiffin({ talking = false }: P) {
  return (
    <svg {...wrap('tiffin', talking)}>
      <g stroke={HERO} {...G}>
        <path d="M24 46Q4 76 8 110q12-8 20-2 8-8 18 0h40q10-8 16 0 6-6 12 0 2-36-18-64z" fill="#ff5a3d" />
        <path d="M42 24q0-14 18-14t18 14" fill="none" strokeWidth="12" /><path d="M42 24q0-14 18-14t18 14" fill="none" stroke="#ffd23f" strokeWidth="5" />
        <path d="M20 36q0-12 12-12h56q12 0 12 12v10H20z" fill="#2fb872" /><path d="M20 46h80v44q0 12-12 12H32q-12 0-12-12z" fill="#5fe08f" /><path d="M52 40h16v13H52z" fill="#ffd23f" strokeWidth="3" /><path d="M28 54v24" stroke="#c9ffd8" strokeWidth="5" />
        <path d="M36 102v10M84 102v10" strokeWidth="9" /><path d="M36 58l13 4M84 58l-13 4" strokeWidth="4" />
        <path className="mouth" d="M47 83q13 8 26 0-1 12-13 12T47 83z" fill="#8f2f1f" strokeWidth="2.6" />
      </g>
      <Eyes y={72} ink={HERO} /><circle cx="33" cy="84" r="4.6" fill="#ffb3a0" /><circle cx="87" cy="84" r="4.6" fill="#ffb3a0" />
    </svg>
  );
}

/** Blot: a bottle of ink who suspects absolutely everybody. */
export function Blot({ talking = false }: P) {
  return (
    <svg {...wrap('blot', talking)}>
      <g stroke={INK} {...G}>
        <path d="M44 18h32v18H44z" fill="#c9304f" /><path d="M50 8h20v12H50z" fill="#c9304f" /><path d="M40 34h40v9H40z" fill="#8fa4d8" />
        <path d="M40 43h40q28 12 28 40 0 27-22 27H34q-22 0-22-27 0-28 28-40z" fill="#bcd0ff" /><path d="M16 70q22 8 44 0t44 0q4 6 4 13 0 27-22 27H34q-22 0-22-27 0-7 4-13z" fill="#4a4fb0" strokeWidth="3" /><path d="M26 62q5-10 16-14" fill="none" stroke="#fff" strokeWidth="5.5" />
        <circle cx="44" cy="78" r="13" fill="#fff" strokeWidth="3" /><circle cx="76" cy="78" r="13" fill="#fff" strokeWidth="3" /><path d="M31 70q13-8 26 2v-9q-13-8-26 0zM89 70q-13-8-26 2v-9q13-8 26 0z" fill="#4a4fb0" strokeWidth="3" />
        <path className="mouth" d="M50 97q10-4 20 0-2 8-10 8t-10-8z" fill="#8f2f1f" strokeWidth="2.6" /><path d="M104 20q9 12 0 17-9-5 0-17z" fill="#4a4fb0" strokeWidth="3" />
      </g>
      <circle cx="49" cy="80" r="5" fill={INK} /><circle cx="71" cy="80" r="5" fill={INK} /><circle cx="50.6" cy="78" r="1.8" fill="#fff" /><circle cx="72.6" cy="78" r="1.8" fill="#fff" />
    </svg>
  );
}

/** Wobble: a jelly who can't wait for the next quest. */
export function Wobble({ talking = false }: P) {
  return (
    <svg {...wrap('wobble', talking)}>
      <g stroke={SUGAR} {...G}>
        <path d="M6 104h108q-2 11-16 11H22q-14 0-16-11z" fill="#fff" />
        <path d="M14 104q4-34 12-52 2-10 12-8 4-16 22-16t22 16q10-2 12 8 8 18 12 52z" fill="#ff7db8" /><path d="M38 46q-6 26-8 56M60 30v10M82 46q6 26 8 56" fill="none" stroke="#ffb3d8" strokeWidth="5" />
        <path d="M34 42q4-18 26-18t26 18q-4 8-12 2-6 10-14 0-8 10-14 0-8 6-12-2z" fill="#fff6e6" /><circle cx="60" cy="16" r="9" fill="#e8302f" /><path d="M60 8q2-7 10-6" fill="none" strokeWidth="3" />
        <path className="mouth" d="M46 80q14 9 28 0-1 14-14 14T46 80z" fill="#8f2f4f" strokeWidth="2.6" />
        <path d="M8 58q-5 8 0 16M112 58q5 8 0 16" fill="none" strokeWidth="3.4" />
      </g>
      <Eyes y={68} ink={SUGAR} k={6} /><circle cx="35" cy="80" r="5" fill="#ffd0e6" /><circle cx="85" cy="80" r="5" fill="#ffd0e6" />
    </svg>
  );
}

/** Riff: a guitar who is always in the band and never does the washing up. */
export function Riff({ talking = false }: P) {
  return (
    <svg {...wrap('riff', talking)}>
      <g stroke={ROOM} {...G}>
        <g transform="rotate(18 60 60)"><path d="M54 50V12h12v38z" fill="#8a5233" /><path d="M49 14l2-18h18l2 18z" fill="#e8302f" /><path d="M45-1h5M45 7h5M70-1h5M70 7h5" strokeWidth="5" /><path d="M54 22h12M54 31h12M54 40h12" strokeWidth="2.6" /></g>
        <path d="M50 46q-22-12-32 2-6 12 2 20-16 12-12 30 8 20 38 18 32 2 50-10 14-14 2-34 4-22-14-28-16-2-20 10-8 2-14-8z" fill="#e8302f" /><path d="M20 58q2-9 12-9M14 92q-1-10 6-16" fill="none" stroke="#ff9a8a" strokeWidth="5.5" />
        <path d="M34 62q20-8 38 2 14 6 12 22-4 16-26 18-26 0-30-16-2-18 6-26z" fill="#fff6e6" strokeWidth="3" />
        <path className="mouth" d="M44 87q13 8 26 0-1 12-13 12T44 87z" fill="#8f2f1f" strokeWidth="2.6" /><circle cx="94" cy="82" r="4" fill="#ffd23f" strokeWidth="2.6" /><circle cx="95" cy="96" r="4" fill="#ffd23f" strokeWidth="2.6" />
      </g>
      <Eyes y={76} ink={ROOM} l={45} r={69} />
    </svg>
  );
}

/** Windsor: a silk tie who has never once been creased. */
export function Windsor({ talking = false }: P) {
  return (
    <svg {...wrap('windsor', talking)}>
      <g stroke={DEAL} {...G}>
        <path d="M10 22l40-14 10 14 10-14 40 14-14 26-36-14-36 14z" fill="#fff" />
        <path d="M46 16h28l-5 20H51z" fill="#2f4f9c" /><path d="M51 36h18l21 54-30 27-30-27z" fill="#3f6fd0" /><path d="M38 72l34-28M34 90l44-36M46 104l38-32" stroke="#8fb4ff" strokeWidth="5" opacity=".55" /><path d="M51 36h18l21 54-30 27-30-27z" fill="none" />
        <circle cx="50" cy="68" r="10.5" fill="#fff" strokeWidth="3" /><circle cx="72" cy="68" r="10.5" fill="#fff" strokeWidth="3" /><path d="M41 54l13 3M80 54l-10 4" strokeWidth="4" />
        <path className="mouth" d="M50 87q11 7 22-2 0 11-10 12-11 0-12-10z" fill="#8f2f1f" strokeWidth="2.6" />
      </g>
      <Eyes y={69} ink={DEAL} l={52} r={71} k={4.6} />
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

export function AcademyDay() {
  const side = (c: string) => (
    <g stroke={HERO} strokeWidth="6" {...J}>
      <path d="M10 430V180h104v250z" fill="#fff6e4" /><path d="M-4 180h132v-22H-4z" fill="#ff5a3d" />
      <path d="M44 158V60l52 20-52 20" fill={c} /><circle cx="44" cy="54" r="7" fill="#fff" strokeWidth="4.6" />
      {[206, 268, 330].map((y) => <path key={y} d={`M26 ${y}h28v36H26zM72 ${y}h28v36H72z`} fill="#8fd6f5" strokeWidth="5" />)}
    </g>
  );
  return (
    <div className="academy-bg" aria-hidden="true">
      <div className="puffs">{Array.from({ length: 6 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 9) % 100}%`, width: 90 + (i % 3) * 80, height: 90 + (i % 3) * 80, animationDelay: `${-i * 2.3}s`, animationDuration: `${34 + (i % 4) * 4}s` }} />)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 48q300-44 600-10t600-12v110H0z" fill="#7fd07a" stroke={HERO} strokeWidth="5" /><path d="M0 84q300-34 600-4t600-6v60H0z" fill="#e8804f" stroke={HERO} strokeWidth="5" /><path d="M0 108q300-30 600-4t600-6" fill="none" stroke="#fff6e4" strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side('#ffd23f')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side('#5fe08f')}</svg>
    </div>
  );
}

export function StudyNight() {
  const C = ['#d8433a', '#ffd978', '#5b8fe0', '#8fd0a8', '#b98cf5'];
  const side = (k: number) => (
    <g stroke={INK} strokeWidth="6" {...J}>
      <path d="M2 430V110h126v320z" fill="#6c4230" /><path d="M-6 110h142V92H-6z" fill="#8a5233" />
      {[196, 288, 380].map((y, r) => <g key={y}><path d={`M12 ${y - 74}h106v74H12z`} fill="#2b2748" strokeWidth="5" />{Array.from({ length: 5 }, (_, i) => { const h = 44 + ((i * 7 + r * 5 + k) % 4) * 7; return <path key={i} d={`M${17 + i * 20} ${y - h}h17v${h}h-17z`} fill={C[(i * 2 + r + k) % 5]} strokeWidth="4.4" />; })}<path d={`M4 ${y}h122v10H4z`} fill="#8a5233" strokeWidth="5" /></g>)}
    </g>
  );
  return (
    <div className="study-bg" aria-hidden="true">
      <div className="sparks">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 9) % 100}%`, width: 9 + (i % 3) * 10, height: 9 + (i % 3) * 10, animationDelay: `${-i * 2.3}s`, animationDuration: `${20 + (i % 4) * 4}s` }} />)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 130V62h80V34h70v44h60V20h80v60h70V44h90v34h60V26h80v52h70V40h80v40h70V22h80v56h80V46h70v32h70V30h90v100z" fill="#3a437e" stroke={INK} strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side(0)}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side(3)}</svg>
    </div>
  );
}

export function KingdomDay() {
  const side = (a: string, b: string) => (
    <g stroke={SUGAR} strokeWidth="6" {...J}>
      <path d="M52 430q10-120-4-176h34q-14 56-4 176z" fill="#fff3dc" /><path d="M-8 262q4-96 72-96t74 96q-72 30-146 0z" fill={a} /><circle cx="36" cy="222" r="13" fill="#fff" strokeWidth="5" /><circle cx="78" cy="196" r="15" fill="#fff" strokeWidth="5" /><circle cx="106" cy="238" r="10" fill="#fff" strokeWidth="5" />
      <path d="M14 430v-78" strokeWidth="9" /><circle cx="14" cy="330" r="25" fill={b} /><path d="M2 330a12 12 0 1 1 12 12a6 6 0 1 1 0-12" fill="none" stroke="#fff" strokeWidth="5" />
    </g>
  );
  return (
    <div className="kingdom-bg" aria-hidden="true">
      <div className="puffs">{Array.from({ length: 6 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 9) % 100}%`, width: 90 + (i % 3) * 80, height: 90 + (i % 3) * 80, animationDelay: `${-i * 2.3}s`, animationDuration: `${34 + (i % 4) * 4}s` }} />)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 60q150-60 300-12t300-14 300 12 300-18v102H0z" fill="#9be88f" stroke={SUGAR} strokeWidth="5" /><path d="M0 100q300-30 600-4t600-6v40H0z" fill="#ffb04d" stroke={SUGAR} strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side('#ff6a7d', '#5fd0c0')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side('#8f7cf0', '#ff6fa8')}</svg>
    </div>
  );
}

export function StreetDay() {
  const palm = (x: number, y: number, k: number) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-5 0q8-60 0-118h12q8 60 6 118z" fill="#c98a52" /><path d="M2-116q-34-26-56 8 30-10 56-8zM2-116q34-26 56 8-30-10-56-8zM2-116q-14-44 20-54-10 30-20 54zM2-116q-44-2-44 38 20-28 44-38zM2-116q44-2 44 38-20-28-44-38z" fill="#3fae6a" /></g>;
  const side = (a: string, b: string) => (
    <g stroke={ROOM} strokeWidth="6" {...J}>
      {palm(96, 300, 1.05)}
      <path d="M-10 430V284h104v146z" fill={a} /><path d="M-24 288l66-62 66 62z" fill={b} /><path d="M12 318h34v34H12z" fill="#fff3c9" /><path d="M29 318v34M12 335h34" strokeWidth="4" /><path d="M58 430v-74h26v74z" fill="#8a5233" /><path d="M77 394v.1" strokeWidth="8" />
    </g>
  );
  return (
    <div className="street-bg" aria-hidden="true">
      <div className="puffs">{Array.from({ length: 6 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 9) % 100}%`, width: 90 + (i % 3) * 80, height: 90 + (i % 3) * 80, animationDelay: `${-i * 2.3}s`, animationDuration: `${34 + (i % 4) * 4}s` }} />)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 52q300-40 600-8t600-10v100H0z" fill="#7fcf6a" stroke={ROOM} strokeWidth="5" /><path d="M0 94h1200v40H0z" fill="#8a7fa8" stroke={ROOM} strokeWidth="5" /><path d="M40 114h90M240 114h90M440 114h90M640 114h90M840 114h90M1040 114h90" stroke="#fff3c9" strokeWidth="6" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side('#4fb8c9', '#e8305a')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side('#ffb454', '#8f5fd0')}</svg>
    </div>
  );
}

export function OfficeDay() {
  const tower = (c: string, h: number) => (
    <g stroke={DEAL} strokeWidth="6" {...J}>
      <path d={`M14 430V${h}l46-34 46 34v${430 - h}z`} fill={c} /><path d={`M60 ${h - 34}v-44`} /><path d={`M60 ${h - 30}V430`} strokeWidth="4" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M14 ${h + 24 + i * 34}h92`} strokeWidth="4" />)}<path d={`M26 ${h + 14}l24-18M26 ${h + 82}l24-22M70 ${h + 150}l24-22`} stroke="#fff" strokeWidth="5" />
    </g>
  );
  return (
    <div className="office-bg" aria-hidden="true">
      <div className="puffs">{Array.from({ length: 6 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 9) % 100}%`, width: 90 + (i % 3) * 80, height: 90 + (i % 3) * 80, animationDelay: `${-i * 2.3}s`, animationDuration: `${34 + (i % 4) * 4}s` }} />)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 130V58h70V30h60v40h70V14h60v50h80V36h60v30h70V20h80v46h60V40h70v26h80V10h60v54h70V34h80v32h70V24h60v106z" fill="#7aa2cc" stroke={DEAL} strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{tower('#9fd0ee', 150)}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{tower('#8fb4e8', 190)}</svg>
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

/** Academy theme: bright bursts, like a punch landing. */
export function BurstDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'burst', ink: HERO, rim: '#2f7fe0', face: ['#ffffff', '#e6f6ff'], trim: <>{ring(12, (i) => <path d="M0-10L2.8-4 9-5.4 5.4 0 9 5.4 2.8 4 0 10-2.8 4-9 5.4-5.4 0-9-5.4-2.8-4z" fill={i % 2 ? '#ffd23f' : '#ff6a4d'} stroke={HERO} strokeWidth="2.2" strokeLinejoin="round" />)}</> }} />;
}

/** Study theme: drops of ink round a clock. */
export function InkDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'ink', ink: INK, rim: '#4a4fb0', face: ['#ffffff', '#f2eefc'], trim: <>{ring(12, (i) => (i % 3 ? <path d="M0-9q8 9 0 15-8-6 0-15z" fill="#bcd0ff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" /> : <rect x="-3.4" y="-9" width="6.8" height="17" rx="2" fill="#ffd978" stroke={INK} strokeWidth="2.2" />))}</> }} />;
}

/** Kingdom theme: a ring of gumdrops. */
export function GumdropDial(props: DialProps) {
  const C = ['#ff8fb4', '#ffe07a', '#8fe6c8', '#a9b8ff'];
  return <Dial {...props} look={{ id: 'gumdrop', ink: SUGAR, rim: '#ff7db8', face: ['#ffffff', '#fff0fa'], trim: <>{ring(16, (i) => <><path d="M-7.6 6q0-14 7.6-14t7.6 14z" fill={C[i % 4]} stroke={SUGAR} strokeWidth="2.2" strokeLinejoin="round" /><path d="M-3.4-1q1-3.4 3.4-4" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" /></>)}</> }} />;
}

/** Street theme: a ring of guitar picks. */
export function PickDial(props: DialProps) {
  const C = ['#e8305a', '#ffe34d', '#7df0e4', '#ffffff'];
  return <Dial {...props} look={{ id: 'pick', ink: ROOM, rim: '#4fb8c9', face: ['#ffffff', '#fff3dc'], trim: <>{ring(16, (i) => <path d="M0 8.6Q-8.6 1-7.4-4.4-6.4-7.6 0-7.6T7.4-4.4Q8.6 1 0 8.6z" fill={C[i % 4]} stroke={ROOM} strokeWidth="2.2" strokeLinejoin="round" />)}</> }} />;
}

/** Office theme: shirt buttons, all done up. */
export function ButtonDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'button', ink: DEAL, rim: '#2f4f9c', face: ['#ffffff', '#eef5fc'], trim: <>{ring(14, (i) => <><circle r="7.6" fill={i % 2 ? '#ffffff' : '#ffd27a'} stroke={DEAL} strokeWidth="2.2" /><path d="M-2.4-2.4v.1M2.4-2.4v.1M-2.4 2.4v.1M2.4 2.4v.1" stroke={DEAL} strokeWidth="2.6" strokeLinecap="round" /></>)}</> }} />;
}
