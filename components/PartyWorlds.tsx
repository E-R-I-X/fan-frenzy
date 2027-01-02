// Ten more worlds: a wrestling arena (WWE), a neon concert over a river (KPop Demon Hunters), a school of charms at dusk (Jujutsu Kaisen),
// a pastel playground (Squid Game), a hospital in the rain (Grey's Anatomy), a garden party (Bridgerton), a street with a busy
// police station (Brooklyn Nine-Nine), a rocky training ground (Dragon Ball Z), a silly small town (Gumball) and a jazz street (The Originals).
// All original drawings: no characters, masks, crests, belts, badges, posters or logos from any of them.
import type { ReactNode } from 'react';
import { at, Dial, type DialProps } from './Dial';

const RING = '#1c1030';
const NEON = '#1d0f3d';
const CHARM = '#161a3a';
const PLAY = '#4a2140';
const WARD = '#123049';
const BALL = '#3d2a5c';
const BEAT = '#1f2a44';
const DUST = '#3a1d12';
const TOWN = '#2b2352';
const JAZZ = '#231033';

const J = { strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Lights, ropes and ten thousand people shouting. */
export function ArenaScene({ uid }: { uid: string }) {
  const bg = `arbg-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b1152" /><stop offset=".6" stopColor="#b3245f" /><stop offset="1" stopColor="#ff8a3d" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <g fill="#fff3b8" opacity=".34"><path d="M70 24L10 220h120zM240 18l-80 200h160zM410 24l-60 196h120z" /></g>
      <g stroke={RING} strokeWidth="5" {...J}>
        <path d="M-10 18h500M-10 38h500" strokeWidth="6" /><path d="M20 18l20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20" fill="none" strokeWidth="3.4" />
        {[70, 155, 240, 325, 410].map((x, i) => <g key={x}><path d={`M${x - 16} 36h32l6 24h-44z`} fill="#4b3a7a" /><ellipse cx={x} cy="60" rx="22" ry="7" fill={['#ffe34d', '#7df0e4', '#fff6c9', '#ff9fd0', '#ffe34d'][i]} /></g>)}
        {/* crowd */}
        {Array.from({ length: 17 }, (_, i) => <circle key={i} cx={i * 30} cy={156 + (i % 2) * 8} r="17" fill={['#6b3fa8', '#8a3f9c', '#54348f'][i % 3]} strokeWidth="4" />)}
        {[[38, 128, '#ffe34d'], [122, 122, '#7df0e4'], [352, 122, '#ff9fd0'], [438, 128, '#ffe34d']].map(([x, y, c]) => <g key={x as number}><path d={`M${x} ${y}v34`} strokeWidth="6" /><path d={`M${(x as number) - 24} ${(y as number) - 20}h48v26h-48z`} fill={c as string} /><path d={`M${(x as number) - 12} ${(y as number) - 7}h24`} strokeWidth="4" /></g>)}
        {/* ring */}
        <path d="M84 250L24 296v40h432v-40l-60-46z" fill="#3a2270" /><path d="M84 244h312l56 46H28z" fill="#f4f1ff" /><path d="M28 290h424v20H28z" fill="#e8305a" />
        <circle cx="240" cy="266" r="1" /><ellipse cx="240" cy="267" rx="64" ry="13" fill="#ffd23f" strokeWidth="4" />
        <path d="M84 196h312M84 214h312M84 231h312" strokeWidth="9" /><path d="M84 196h312" stroke="#ff4d6d" strokeWidth="4" /><path d="M84 214h312" stroke="#fff" strokeWidth="4" /><path d="M84 231h312" stroke="#4db8ff" strokeWidth="4" />
        <path d="M28 222l56-26M28 246l56-32M28 270l56-39M452 222l-56-26M452 246l-56-32M452 270l-56-39" strokeWidth="9" /><path d="M28 222l56-26M452 222l-56-26" stroke="#ff4d6d" strokeWidth="4" /><path d="M28 246l56-32M452 246l-56-32" stroke="#fff" strokeWidth="4" /><path d="M28 270l56-39M452 270l-56-39" stroke="#4db8ff" strokeWidth="4" />
        {[[78, 184, 62], [390, 184, 62], [18, 208, 84], [442, 208, 84]].map(([x, y, h]) => <path key={`${x}`} d={`M${x} ${y}h${h > 70 ? 20 : 12}v${h}h-${h > 70 ? 20 : 12}z`} fill="#ffd23f" />)}
      </g>
      <g strokeWidth="5" strokeLinecap="round">{[[110, 92, '#7df0e4'], [196, 104, '#ffe34d'], [290, 96, '#ff9fd0'], [372, 88, '#7df0e4'], [30, 88, '#ff9fd0'], [452, 92, '#ffe34d'], [240, 124, '#fff']].map(([x, y, c]) => <path key={x as number} d={`M${x} ${y}l7 7`} stroke={c as string} />)}</g>
    </svg>
  );
}

/** A concert by the river, loud enough to keep the night away. */
export function EncoreScene({ uid }: { uid: string }) {
  const bg = `enbg-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#26115c" /><stop offset=".55" stopColor="#9a2fb8" /><stop offset="1" stopColor="#ff86c0" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <circle cx="392" cy="62" r="30" fill="#fff0c9" stroke={NEON} strokeWidth="5" /><circle cx="402" cy="54" r="5" fill="#f4d9a0" /><circle cx="384" cy="70" r="4" fill="#f4d9a0" />
      <g stroke={NEON} strokeWidth="5" {...J}>
        {/* hills, tower, city */}
        <path d="M-10 190q60-70 130-30 46-34 84 20v60H-10z" fill="#5a2a94" /><path d="M92 152v-72h10v72z" fill="#ffd1ea" /><path d="M78 92h38l-6 18H84z" fill="#ff5da8" /><path d="M97 80V46" />
        {[[176, 128, 34, 100], [214, 104, 40, 124], [258, 140, 30, 88], [292, 116, 42, 112], [338, 148, 34, 80], [376, 126, 40, 102], [420, 150, 66, 78]].map(([x, y, w, h], i) => <g key={x}><path d={`M${x} ${y}h${w}v${h}h-${w}z`} fill={['#3c1f80', '#4a2796', '#54309f'][i % 3]} /><path d={`M${x + 9} ${y + 16}v.1M${x + w - 9} ${y + 16}v.1M${x + 9} ${y + 36}v.1M${x + w - 9} ${y + 54}v.1`} stroke={['#ffe34d', '#7df0e4', '#ff9fd0'][i % 3]} strokeWidth="8" /></g>)}
        {/* river and bridge */}
        <path d="M-10 222h500v34H-10z" fill="#4f5fe0" /><path d="M-10 214q62-40 124 0t124 0 124 0 128 0" fill="none" strokeWidth="11" /><path d="M-10 214q62-40 124 0t124 0 124 0 128 0" fill="none" stroke="#ffd23f" strokeWidth="4.5" /><path d="M-10 218h500" strokeWidth="9" />
        {/* stage */}
        <path d="M60 322l32-66h296l32 66z" fill="#2a1560" /><path d="M92 256h296l6 14H86z" fill="#ff5da8" />
        {[132, 186, 240, 294, 348].map((x, i) => <circle key={x} cx={x} cy="290" r="9" fill={['#ffe34d', '#7df0e4', '#fff', '#7df0e4', '#ffe34d'][i]} strokeWidth="4" />)}
        {[168, 240, 312].map((x, i) => <g key={x}><path d={`M${x} 256v-46M${x - 12} 256h24`} strokeWidth="7" /><path d={`M${x - 9} 206q0-16 9-16t9 16-9 12-9-12z`} fill={['#7df0e4', '#ffe34d', '#ff9fd0'][i]} /></g>)}
        {[[14, 176], [420, 176]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}h46v104h-46z`} fill="#3a2270" /><circle cx={x + 23} cy={y + 28} r="14" fill="#c9b8ff" /><circle cx={x + 23} cy={y + 70} r="18" fill="#c9b8ff" /><circle cx={x + 23} cy={y + 70} r="6" fill={NEON} /></g>)}
      </g>
      <g fill="#7df0e4" opacity=".4"><path d="M168 196L120 20h40zM240 190L214 0h52zM312 196L320 20h40z" /></g>
      <g fill="#ffe34d" stroke={NEON} strokeWidth="3.4" {...J}><path d="M40 52l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM176 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM320 50l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" /></g>
    </svg>
  );
}

/** A school in the hills that teaches one very unusual subject. */
export function CharmScene({ uid }: { uid: string }) {
  const bg = `chbg-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#171c52" /><stop offset=".6" stopColor="#3f63c9" /><stop offset="1" stopColor="#8fe3ee" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <g fill="#fff">{[[40, 40], [110, 22], [178, 54], [300, 24], [350, 58], [450, 26], [460, 96], [20, 104]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={2.2 + (i % 3)} />)}</g>
      <circle cx="404" cy="52" r="26" fill="#fff3cf" stroke={CHARM} strokeWidth="5" /><path d="M392 42a16 16 0 0 0 4 26" fill="none" stroke="#f0dca0" strokeWidth="4" strokeLinecap="round" />
      <g stroke={CHARM} strokeWidth="5" {...J}>
        <path d="M-10 228q60-92 140-66 54-34 100 10 60-52 130-14 70-20 130 70z" fill="#2c4a9c" />
        {[[22, 236, 1], [66, 228, .8], [420, 228, .85], [462, 238, 1]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-5-8h10v26H-5z" fill="#6a4a3a" /><path d="M0-96l24 42h-12l20 34H-32l20-34h-12z" fill="#2f8f7a" /></g>)}
        {/* hall */}
        <path d="M126 236v-62h228v62z" fill="#fff3dc" /><path d="M150 236v-62M194 236v-62M286 236v-62M330 236v-62" strokeWidth="11" /><path d="M150 236v-62M194 236v-62M286 236v-62M330 236v-62" stroke="#a8603c" strokeWidth="4.5" />
        <path d="M212 236v-46h56v46z" fill="#ffd978" /><path d="M240 190v46M212 213h56" strokeWidth="3.6" />
        <path d="M96 180q46-10 62-46h164q16 36 62 46-144 18-288 0z" fill="#39406e" /><path d="M160 138q18-8 24-32h112q6 24 24 32-80 12-160 0z" fill="#4c5590" />
        {/* courtyard */}
        <path d="M-10 236h500v94H-10z" fill="#7fb8c9" /><path d="M196 236h88l46 94H150z" fill="#e6ecf7" /><path d="M186 262h110M174 290h134" strokeWidth="3.6" opacity=".6" />
        {/* paper charms on a rope */}
        <path d="M-10 92q120 46 250 10t250 2" fill="none" strokeWidth="10" /><path d="M-10 92q120 46 250 10t250 2" fill="none" stroke="#f1e2b0" strokeWidth="4.5" />
        {[[44, 108, 6], [112, 118, -5], [184, 114, 4], [330, 90, -6], [398, 92, 5], [452, 98, -4]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-11 0h22v42h-22z" fill="#fff8e6" /><path d="M0 9v22M-5 15h10M-5 24h10" stroke="#d8433a" strokeWidth="3.6" /></g>)}
        {[96, 384].map((x) => <g key={x}><path d={`M${x - 15} 288h30v-8h-9v-22h-12v22h-9z`} fill="#aab2cf" /><path d={`M${x - 16} 258v-22h32v22z`} fill="#8ff0ff" /><path d={`M${x - 25} 238l13-15h24l13 15z`} fill="#aab2cf" /></g>)}
      </g>
      <g fill="#8ff0ff" stroke={CHARM} strokeWidth="2.8"><circle cx="146" cy="276" r="5" /><circle cx="340" cy="270" r="5" /><circle cx="62" cy="264" r="4" /><circle cx="424" cy="280" r="4.4" /></g>
    </svg>
  );
}

/** A playground that looks far too cheerful. */
export function PlayScene({ uid }: { uid: string }) {
  const bg = `plbg-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd8e8" /><stop offset="1" stopColor="#fff0d4" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <g fill="#fff" stroke={PLAY} strokeWidth="5" {...J}><path d="M30 74q4-18 24-14 10-18 32-10 22-6 26 12 20 2 18 18-4 10-18 10H46q-16 0-16-16zM336 54q4-14 20-12 8-14 26-8 18-4 22 10 16 2 14 14-2 10-14 10h-54q-14 0-14-14z" /></g>
      <g stroke={PLAY} strokeWidth="5" {...J}>
        <path d="M-10 214q130-30 250-14t250-6v140H-10z" fill="#ffc68a" /><path d="M-10 250q130-24 250-8t250-4v90H-10z" fill="#ffdcae" />
        {/* climbing tower and slide */}
        <path d="M196 262V112M284 262V112" strokeWidth="13" /><path d="M196 262V112M284 262V112" stroke="#ff6fa0" strokeWidth="5" />
        <path d="M186 168h108v14H186z" fill="#58c9a8" /><path d="M196 138h88" strokeWidth="9" /><path d="M196 138h88" stroke="#ffe34d" strokeWidth="3.6" />
        <path d="M176 116L240 66l64 50z" fill="#ff6fa0" /><path d="M208 91l32-25 32 25z" fill="#ffe34d" strokeWidth="4" /><path d="M240 66V46l18 7-18 7" fill="#58c9a8" strokeWidth="4" />
        <path d="M292 172q40 6 54 42 12 32 54 34l-4 22q-66 0-84-44-8-26-26-30z" fill="#4db8e8" /><path d="M300 180q34 8 46 42 12 30 46 32" fill="none" stroke="#c9f2ff" strokeWidth="5" />
        <path d="M186 182l-26 84M206 182l-18 84" strokeWidth="7" /><path d="M180 200h22M174 220h22M168 242h22" strokeWidth="6" />
        {/* swings */}
        <path d="M26 264L50 134M74 264L50 134M130 264l-16-130M150 264l-36-130M44 134h78" strokeWidth="12" /><path d="M26 264L50 134M74 264L50 134M130 264l-16-130M150 264l-36-130M44 134h78" stroke="#8f7cf0" strokeWidth="5" />
        <path d="M70 136l-8 82M92 136l8 78" strokeWidth="4" /><path d="M50 218h26M88 214h26" strokeWidth="12" /><path d="M52 218h22M90 214h22" stroke="#ffe34d" strokeWidth="4.5" />
        {/* hopscotch: numbers, no shapes */}
        {[[214, 286, 1], [246, 286, 2], [278, 270, 3], [278, 302, 4]].map(([x, y, n]) => <path key={n} d={`M${x} ${y}h32v28h-32z`} fill={['#ff9fc0', '#9fe6d4', '#ffe98a', '#b9b0ff'][n - 1]} strokeWidth="4" />)}
        {/* marbles */}
        {[[66, 292, 15, '#58c9a8'], [102, 302, 12, '#ff6fa0'], [134, 288, 10, '#8f7cf0'], [412, 296, 16, '#ffe34d'], [446, 288, 11, '#4db8e8']].map(([x, y, r, c]) => <g key={x as number}><circle cx={x as number} cy={y as number} r={r as number} fill={c as string} /><path d={`M${(x as number) - (r as number) * .5} ${y}q${(r as number) * .5}-${(r as number) * .7} ${r} 0`} fill="none" stroke="#fff" strokeWidth="3.4" /></g>)}
        {[[436, 218, 1], [466, 210, .8]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-5 0h10v24H-5z" fill="#a8603c" /><circle cy="-22" r="28" fill="#58c9a8" /></g>)}
      </g>
    </svg>
  );
}

/** A hospital in a rainy city, with somebody always running. */
export function WardScene({ uid }: { uid: string }) {
  const bg = `wdbg-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f86b8" /><stop offset="1" stopColor="#cfeaf0" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <g stroke={WARD} strokeWidth="5" {...J}>
        <path d="M-10 190L70 92l38 42 40-34 90 90z" fill="#7fa6c9" /><path d="M70 92l-22 28 14 6 8-8 12 11 8-13z" fill="#fff" strokeWidth="4" />
        {[[18, 150, 34, 90], [56, 128, 30, 112], [402, 120, 34, 120], [440, 148, 44, 92]].map(([x, y, w, h], i) => <g key={x}><path d={`M${x} ${y}h${w}v${h}h-${w}z`} fill={i % 2 ? '#5f93bd' : '#6fa3cb'} /><path d={`M${x + 10} ${y + 18}v.1M${x + w - 10} ${y + 18}v.1M${x + 10} ${y + 40}v.1M${x + w - 10} ${y + 40}v.1`} stroke="#fff3b0" strokeWidth="8" /></g>)}
        {/* hospital */}
        <path d="M104 246v-92h76V104h120v50h76v92z" fill="#f7fbff" /><path d="M172 104h136v12H172zM98 154h82v12H98zM300 154h82v12h-82z" fill="#2fa7a0" />
        <circle cx="240" cy="78" r="24" fill="#2fa7a0" /><path d="M234 62h12v10h10v12h-10v10h-12V84h-10V72h10z" fill="#fff" strokeWidth="4" />
        {[[196, 128], [228, 128], [260, 128], [118, 178], [146, 178], [318, 178], [346, 178], [118, 208], [146, 208], [318, 208], [346, 208]].map(([x, y], i) => <path key={`${x}${y}`} d={`M${x} ${y}h20v18h-20z`} fill={i % 3 === 1 ? '#ffe08a' : '#a9dcf0'} strokeWidth="4" />)}
        <path d="M186 246v-62h108v62z" fill="#cdeef5" /><path d="M240 184v62M186 206h108" strokeWidth="4" /><path d="M168 184h144l10-22H158z" fill="#ff5d73" /><path d="M196 173h88" stroke="#fff" strokeWidth="5" />
        {/* wet street */}
        <path d="M-10 246h500v84H-10z" fill="#5b7d99" /><path d="M-10 246h500v12H-10z" fill="#dfe9ef" />
        {/* ambulance */}
        <path d="M44 232h92v62H44z" fill="#fff" /><path d="M136 246h26l20 24v24h-46z" fill="#fff" /><path d="M142 252h17l12 16h-29z" fill="#a9dcf0" strokeWidth="4" /><path d="M44 272h138v10H44z" fill="#ff5d73" strokeWidth="4" /><path d="M84 238h10v9h9v10h-9v9H84v-9h-9v-10h9z" fill="#2fa7a0" strokeWidth="3.4" /><path d="M96 232v-10h24v10z" fill="#4db8ff" />
        <circle cx="72" cy="294" r="14" fill="#2a3440" /><circle cx="72" cy="294" r="5" fill="#dfe9ef" strokeWidth="3" /><circle cx="154" cy="294" r="14" fill="#2a3440" /><circle cx="154" cy="294" r="5" fill="#dfe9ef" strokeWidth="3" />
        {/* umbrella */}
        <path d="M372 296v-46" strokeWidth="5" /><path d="M334 254q4-36 38-36t38 36q-10-9-19 0-10-9-19 0-10-9-19 0-9-9-19 0z" fill="#ffd23f" /><path d="M372 296q0 9 9 7" fill="none" />
        <path d="M226 290h40M290 308h34M214 312h20M424 300h40" stroke="#a9dcf0" strokeWidth="5" />
      </g>
      <g stroke="#eaf8ff" strokeWidth="4" strokeLinecap="round" opacity=".85">{[[20, 30], [70, 60], [120, 26], [160, 70], [200, 30], [300, 40], [340, 78], [390, 34], [440, 70], [466, 24], [40, 110], [330, 130], [420, 104], [10, 84]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}l-5 15`} />)}</g>
    </svg>
  );
}

/** The grandest garden party of the season. Somebody is writing it all down. */
export function GardenScene({ uid }: { uid: string }) {
  const bg = `gdbg-${uid}`;
  const rose = (x: number, y: number, c: string) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="8" fill={c} strokeWidth="3.4" /><path d={`M${x - 3} ${y}q3-5 6 0`} fill="none" strokeWidth="2.4" /></g>;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc4f2" /><stop offset=".8" stopColor="#ffe3ee" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <g fill="#fff" stroke={BALL} strokeWidth="4.6" {...J}><path d="M26 66q4-16 22-14 10-16 30-8 18-6 22 10 18 2 16 16-4 9-16 9H40q-14 0-14-13zM368 48q4-12 18-10 8-12 24-6 14-4 18 8 14 2 12 12-2 8-12 8h-48q-12 0-12-12z" /></g>
      <g stroke={BALL} strokeWidth="5" {...J}>
        {/* house */}
        <path d="M92 222v-94h296v94z" fill="#fff7ea" /><path d="M80 116h320v14H80z" fill="#f4dcc0" /><path d="M170 116l70-44 70 44z" fill="#fff7ea" /><circle cx="240" cy="100" r="9" fill="#9fb8f0" strokeWidth="4" />
        {[186, 214, 254, 282].map((x) => <path key={x} d={`M${x} 130h12v92h-12z`} fill="#fff" strokeWidth="4.4" />)}
        <path d="M228 222v-52q12-14 24 0v52z" fill="#7f9df0" strokeWidth="4.4" /><path d="M240 168v54" strokeWidth="3" />
        {[108, 142, 314, 348].map((x) => <g key={x}><path d={`M${x} 144h22v28h-22z`} fill="#bfe4ff" strokeWidth="4" /><path d={`M${x + 11} 144v28M${x} 158h22`} strokeWidth="2.8" /><path d={`M${x} 186h22v24h-22z`} fill="#ffe7a8" strokeWidth="4" /><path d={`M${x - 4} 212h30`} stroke="#5aa869" strokeWidth="8" /></g>)}
        {/* lawn and path */}
        <path d="M-10 226q120-12 250-6t250-2v112H-10z" fill="#8fd48a" /><path d="M224 222h32q10 50 84 108H140q74-58 84-108z" fill="#fff0d0" />
        {/* hedges */}
        {[[18, 232], [66, 244], [414, 244], [462, 232]].map(([x, y]) => <g key={x}><path d={`M${x - 24} ${y + 34}V${y}q24-34 48 0v34z`} fill="#4f9f63" /></g>)}
        {rose(10, 234, '#ff8fb4')}{rose(28, 246, '#fff')}{rose(60, 240, '#ff8fb4')}{rose(76, 258, '#ffd0e2')}{rose(406, 242, '#fff')}{rose(422, 258, '#ff8fb4')}{rose(454, 236, '#ffd0e2')}{rose(470, 250, '#ff8fb4')}
        {/* fountain */}
        <path d="M188 292h104l-12 24h-80z" fill="#d9e4f4" /><ellipse cx="240" cy="292" rx="52" ry="10" fill="#8fd6f2" /><path d="M232 290v-34h16v34z" fill="#d9e4f4" /><ellipse cx="240" cy="256" rx="26" ry="6" fill="#8fd6f2" /><path d="M240 252q-4-24-22-16M240 252q4-24 22-16M240 250v-22" fill="none" stroke="#e9fbff" strokeWidth="5" />
        {/* tea table */}
        <path d="M358 300v-26M342 302h32" strokeWidth="6" /><ellipse cx="358" cy="270" rx="36" ry="9" fill="#fff" /><path d="M344 262v-10h16v10q-8 7-16 0z" fill="#ffb3cf" strokeWidth="4" /><path d="M368 264l4-14 10 14z" fill="#ffe7a8" strokeWidth="4" />
        {/* a page that somebody left behind */}
        <g transform="translate(112 288) rotate(-12)"><path d="M-22-14h44v30h-44z" fill="#fffdf4" strokeWidth="4" /><path d="M-13-4h26M-13 5h18" strokeWidth="3" /></g>
      </g>
      <g fill="#ffd0e2" stroke={BALL} strokeWidth="2.6"><ellipse cx="150" cy="60" rx="6" ry="4" /><ellipse cx="322" cy="78" rx="6" ry="4" /><ellipse cx="60" cy="150" rx="6" ry="4" /><ellipse cx="432" cy="130" rx="6" ry="4" /></g>
    </svg>
  );
}

/** A police station in Brooklyn where a lot of very silly work gets done. */
export function StationScene({ uid }: { uid: string }) {
  const bg = `stbg-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fa9e0" /><stop offset="1" stopColor="#ffe6a8" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <g stroke={BEAT} strokeWidth="5" {...J}>
        {/* bridge */}
        <path d="M-10 158h500" strokeWidth="9" /><path d="M-10 90q60 70 126-34M116 56q124 190 248 0M364 56q60 104 126 34" fill="none" strokeWidth="4.4" /><path d="M36 124v34M64 118v40M160 108v50M200 138v20M280 138v20M320 108v50M416 118v40M446 122v36" strokeWidth="3" />
        {[104, 352].map((x) => <path key={x} d={`M${x} 160V46h24v114h-7v-44q-5-8-10 0v44z`} fill="#c98a5f" />)}
        {/* brick houses */}
        {[[-8, 128, 92, '#c4593f'], [396, 128, 92, '#a8503f']].map(([x, y, w, c]) => <g key={x as number}><path d={`M${x} ${y}h${w}v126h-${w}z`} fill={c as string} /><path d={`M${(x as number) - 6} ${(y as number) - 10}h${(w as number) + 12}v14h-${(w as number) + 12}z`} fill="#f1d3a8" />{[0, 1].map((r) => [0, 1].map((q) => <path key={`${r}${q}`} d={`M${(x as number) + 16 + q * 36} ${(y as number) + 18 + r * 42}h22v26h-22z`} fill={(r + q) % 2 ? '#ffe08a' : '#a9dcf0'} strokeWidth="4" />))}</g>)}
        {/* station */}
        <path d="M96 254V120h288v134z" fill="#e9dcc2" /><path d="M86 108h308v16H86z" fill="#f8efdc" /><path d="M96 158h288" strokeWidth="3" opacity=".5" />
        {[112, 152, 302, 342].map((x) => <g key={x}><path d={`M${x} 134h24v34h-24z`} fill="#8fcdf0" strokeWidth="4.4" /><path d={`M${x} 151h24`} strokeWidth="3" /><path d={`M${x} 188h24v34h-24z`} fill="#ffe08a" strokeWidth="4.4" /><path d={`M${x + 12} 188v34`} strokeWidth="3" /></g>)}
        <path d="M194 254v-92h92v92z" fill="#c9b892" /><path d="M206 254v-62h68v62z" fill="#3f5f9c" /><path d="M240 192v62M218 206h12v20h-12zM250 206h12v20h-12z" fill="#a9dcf0" strokeWidth="4" /><path d="M198 168h84v18h-84z" fill="#3f5f9c" /><path d="M212 177h56" stroke="#fff" strokeWidth="4.4" />
        {[[184, 196], [296, 196]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}v-14`} strokeWidth="6" /><circle cx={x} cy={y} r="11" fill="#5fe08f" /></g>)}
        <path d="M188 254h104v10H188zM178 264h124v10H178z" fill="#f8efdc" />
        {/* street */}
        <path d="M-10 274h500v56H-10z" fill="#5a6478" /><path d="M-10 274h500" strokeWidth="5" /><path d="M20 304h40M96 304h40M350 304h40M426 304h40" stroke="#ffe34d" strokeWidth="6" />
        {/* car with a blue light */}
        <path d="M170 292q2-16 18-16l16-18h56l22 18q22 0 24 16v14H170z" fill="#fff" /><path d="M200 276l11-12h20v12zM238 264h18l14 12h-32z" fill="#8fcdf0" strokeWidth="4" /><path d="M170 290h136v8H170z" fill="#3f5f9c" strokeWidth="4" /><path d="M224 258v-9h20v9z" fill="#4db8ff" strokeWidth="4" /><circle cx="200" cy="306" r="12" fill="#2a3040" /><circle cx="278" cy="306" r="12" fill="#2a3040" />
        {/* box of something round */}
        <path d="M110 300l6-20h42l6 20z" fill="#ff9fc0" strokeWidth="4.4" /><circle cx="137" cy="278" r="9" fill="#d98a4a" strokeWidth="4" />
      </g>
    </svg>
  );
}

/** Empty, rocky and about to get extremely loud. */
export function CraterScene({ uid }: { uid: string }) {
  const bg = `ctbg-${uid}`;
  const rock = (x: number, y: number, k: number) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-34 0l6-92q28-22 54-4l10 96z" fill="#e0793f" /><path d="M-28-92q28-22 54-4l-6 14q-22-10-46 2z" fill="#ffb25f" strokeWidth="4" /><path d="M-8-60l4 30M12-44l-4 26" strokeWidth="3.6" /></g>;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f8fe0" /><stop offset=".75" stopColor="#bff0ff" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <g fill="#fff" stroke={DUST} strokeWidth="5" {...J}><path d="M22 84q0-22 24-20 8-24 36-16 24-10 32 12 24 0 22 22-4 12-20 12H42q-20 0-20-10zM340 60q2-16 20-14 8-18 30-10 20-8 26 10 20 0 18 18-4 10-16 10h-62q-16 0-16-14z" /></g>
      <g fill="#ffe34d" opacity=".8"><path d="M240 250L176 60l34 60 10-90 20 80 20-100 12 104 36-62z" /></g><g fill="#fff6c0"><path d="M240 250l-36-130 22 40 10-70 14 66 18-46z" /></g>
      <g stroke={DUST} strokeWidth="5" {...J}>
        {rock(44, 232, 1.05)}{rock(112, 226, .66)}{rock(438, 232, 1.1)}{rock(366, 226, .6)}
        <path d="M-10 228q130-22 250-8t250-4v114H-10z" fill="#f2b46a" /><path d="M-10 280q130-16 250-4t250-2v60H-10z" fill="#e89a4f" />
        {/* crater */}
        <ellipse cx="240" cy="258" rx="118" ry="26" fill="#c9703a" /><ellipse cx="240" cy="264" rx="88" ry="16" fill="#8f4526" strokeWidth="4" />
        <path d="M128 250l-34-8M352 250l36-10M170 236l-14-16M312 236l16-16" strokeWidth="4" />
        {/* round house */}
        <path d="M350 262q0-44 46-44t46 44z" fill="#fff6e6" /><path d="M384 262v-18q12-12 24 0v18z" fill="#4db8e8" strokeWidth="4.4" /><circle cx="368" cy="246" r="7" fill="#4db8e8" strokeWidth="4" /><circle cx="424" cy="246" r="7" fill="#4db8e8" strokeWidth="4" /><path d="M396 218v-16l14 5-14 6" fill="#ff6a4d" strokeWidth="4" /><path d="M342 262h108" strokeWidth="6" />
        {/* floating rocks */}
        {[[178, 200, 12], [206, 160, 9], [300, 196, 13], [276, 150, 8], [154, 146, 8], [322, 138, 9]].map(([x, y, r]) => <path key={x} d={`M${x - r} ${y}l${r * .5}-${r}h${r}l${r * .7} ${r * .8}-${r * .6} ${r}h-${r}z`} fill="#c9703a" strokeWidth="4" />)}
        {/* weights */}
        <path d="M62 292h56" strokeWidth="8" /><circle cx="58" cy="292" r="17" fill="#5a6478" /><circle cx="122" cy="292" r="17" fill="#5a6478" />
        <path d="M404 306q-16-20 4-30 4 12 10 6 10 14-2 24z" fill="#7fc45f" strokeWidth="4" />
      </g>
    </svg>
  );
}

/** A perfectly normal little town where nothing is normal. */
export function SillyScene({ uid }: { uid: string }) {
  const bg = `slbg-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fc8ff" /><stop offset="1" stopColor="#e6ffd0" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <g stroke={TOWN} strokeWidth="5" {...J}>
        {/* a sun that is awake */}
        <g fill="#ffd23f">{Array.from({ length: 10 }, (_, i) => <path key={i} d="M-7-40h14L0-56z" transform={`translate(408 72) rotate(${i * 36})`} strokeWidth="4" />)}<circle cx="408" cy="72" r="34" /></g><circle cx="397" cy="68" r="4" fill={TOWN} stroke="none" /><circle cx="419" cy="68" r="4" fill={TOWN} stroke="none" /><path d="M396 80q12 12 24 0z" fill="#ff6a4d" strokeWidth="3.4" />
        <path d="M30 66q0-20 22-18 8-20 32-12 22-8 28 12 20 0 18 18-2 12-16 12H46q-16 0-16-12z" fill="#fff" /><circle cx="68" cy="60" r="3" fill={TOWN} /><circle cx="88" cy="60" r="3" fill={TOWN} /><path d="M72 68q6 5 12 0" fill="none" strokeWidth="3.4" />
        <path d="M-10 196q110-46 240-18t260-10v60H-10z" fill="#6fd07a" />
        {/* wonky houses */}
        <path d="M34 240l-8-96 84-6 6 102z" fill="#ff8fb4" /><path d="M14 150l54-56 56 48z" fill="#8f6cf0" /><path d="M58 240l-2-44q14-16 28 0l2 44z" fill="#ffe34d" /><circle cx="70" cy="128" r="9" fill="#a9ecff" strokeWidth="4" /><path d="M40 166h16v18H42zM92 164h14l1 18H94z" fill="#a9ecff" strokeWidth="4" />
        <path d="M150 240l10-122 76 6-2 116z" fill="#5fe0c8" /><path d="M142 124h112l-10-26h-88z" fill="#ff7d4d" /><path d="M172 142h18v22h-20zM206 144h18v22h-18zM170 180h18v22h-19z" fill="#fff6c0" strokeWidth="4" /><path d="M204 240v-38h22v38z" fill="#e8305a" /><path d="M216 98V76h16v22" fill="#c9b8ff" /><path d="M224 66q-10-10 2-18t2-16" fill="none" strokeWidth="5" />
        <path d="M282 240l-6-84h96l-4 84z" fill="#ffd23f" /><path d="M262 160q62-76 124 0z" fill="#4da0ff" /><path d="M308 240v-36q16-18 32 0v36z" fill="#ff7d4d" /><circle cx="324" cy="146" r="10" fill="#fff6c0" strokeWidth="4" /><path d="M288 176h16v18h-16zM346 176h14v18h-14z" fill="#a9ecff" strokeWidth="4" />
        {/* tree with a face */}
        <path d="M424 244v-48h22v48z" fill="#b9793f" /><path d="M392 190q-8-26 18-32 4-28 30-22 28-2 28 24 22 10 8 32-40 18-84-2z" fill="#3fb86a" /><circle cx="426" cy="176" r="3.6" fill={TOWN} /><circle cx="446" cy="176" r="3.6" fill={TOWN} /><path d="M430 185h12" strokeWidth="4" />
        {/* street */}
        <path d="M-10 240h500v90H-10z" fill="#c9b8ff" /><path d="M-10 264h500v66H-10z" fill="#7a6cc9" /><path d="M16 296h44M104 296h44M350 296h44M438 296h44" stroke="#fff6c0" strokeWidth="7" />
        {/* school bus */}
        <path d="M180 288v-46q0-10 10-10h102q10 0 14 10l8 20h16v26z" fill="#ffb02e" /><path d="M192 242h22v20h-22zM222 242h22v20h-22zM252 242h22v20h-22zM284 242h12l8 20h-20z" fill="#a9ecff" strokeWidth="4" /><path d="M180 272h150" strokeWidth="4" /><circle cx="212" cy="290" r="14" fill="#2b2352" /><circle cx="212" cy="290" r="5" fill="#fff" stroke="none" /><circle cx="302" cy="290" r="14" fill="#2b2352" /><circle cx="302" cy="290" r="5" fill="#fff" stroke="none" />
        <path d="M34 262v-34" strokeWidth="6" /><path d="M20 208h28l8 12-8 12H20l-8-12z" fill="#ff5d73" />
      </g>
    </svg>
  );
}

/** Balconies, lanterns and a saxophone that never goes to bed. */
export function JazzScene({ uid }: { uid: string }) {
  const bg = `jzbg-${uid}`;
  const house = (x: number, w: number, c: string, s: string) => {
    const n = Math.floor(w / 62) || 1; const g = (w - n * 24) / (n + 1);
    return <g key={x}><path d={`M${x} 90h${w}v178h-${w}z`} fill={c} /><path d={`M${x - 6} 80h${w + 12}v14h-${w + 12}z`} fill={s} />
      {Array.from({ length: n }, (_, i) => { const a = x + g + i * (24 + g); return <g key={i}><path d={`M${a} 106h24v42h-24z`} fill="#ffe08a" strokeWidth="4" /><path d={`M${a + 12} 106v42`} strokeWidth="3" /><path d={`M${a - 8} 106h8v42h-8zM${a + 24} 106h8v42h-8z`} fill={s} strokeWidth="3.4" /><path d={`M${a} 212v-22q12-14 24 0v78h-24z`} fill={i % 2 ? '#ffe08a' : s} strokeWidth="4" /></g>; })}
      <path d={`M${x - 8} 168h${w + 16}v10h-${w + 16}z`} fill="#3a1d55" /><path d={`M${x - 6} 150h${w + 12}`} strokeWidth="6" />{Array.from({ length: Math.floor(w / 11) }, (_, i) => <path key={i} d={`M${x + 4 + i * 11} 150v18`} strokeWidth="3" />)}</g>;
  };
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1452" /><stop offset="1" stopColor="#e0603f" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${bg})`} />
      <circle cx="240" cy="58" r="34" fill="#ffe9b0" stroke={JAZZ} strokeWidth="5" />
      <g fill="#fff3c9">{[[36, 30], [96, 52], [150, 24], [320, 26], [382, 50], [446, 28]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" />)}</g>
      <g stroke={JAZZ} strokeWidth="5" {...J}>
        {house(-20, 132, '#c9486a', '#3f8f7a')}{house(368, 132, '#8a5fd0', '#e0a03f')}
        {house(118, 88, '#e8a04f', '#4f6fd0')}{house(276, 86, '#4fa89a', '#c9486a')}
        {/* far end of the street */}
        <path d="M212 268v-96h60v96z" fill="#5a2a6a" /><path d="M242 172V124M230 172l12-34 12 34z" fill="#fff0d8" /><path d="M228 268v-40q14-18 28 0v40z" fill="#ffd23f" />
        {/* hanging plants */}
        {[20, 90, 160, 318, 396, 462].map((x) => <path key={x} d={`M${x - 14} 180h28q0 16-14 18-14-2-14-18z`} fill="#5fc46a" strokeWidth="4" />)}
        {/* bunting of beads */}
        <path d="M-10 62q120 60 250 56t250-56" fill="none" strokeWidth="4" />{[[30, 78, '#ffd23f'], [84, 94, '#8f6cf0'], [140, 107, '#5fe08f'], [340, 107, '#8f6cf0'], [396, 94, '#ffd23f'], [450, 78, '#5fe08f']].map(([x, y, c]) => <circle key={x as number} cx={x as number} cy={(y as number) + 4} r="8" fill={c as string} strokeWidth="4" />)}
        {/* street */}
        <path d="M-10 268h500v62H-10z" fill="#4a2a5c" /><path d="M-10 268h500" strokeWidth="6" /><path d="M40 290h28M110 304h28M190 288h28M300 302h28M372 288h28M430 304h28" stroke="#8a5f9c" strokeWidth="6" />
        {/* lamp posts */}
        {[112, 368].map((x) => <g key={x}><path d={`M${x} 300v-84M${x - 12} 302h24`} strokeWidth="8" /><path d={`M${x - 11} 190h22l-4 26h-14z`} fill="#ffe27a" /><path d={`M${x - 14} 190l14-14 14 14z`} fill="#3a1d55" /></g>)}
        {/* double bass left against the wall */}
        <g transform="translate(176 250) rotate(-10)"><path d="M0-52V6" strokeWidth="9" /><path d="M-15 46q-10-20 4-30-8-16 11-20 19 4 11 20 14 10 4 30-15 10-30 0z" fill="#a8542f" /><path d="M0-50V40" stroke="#ffe9b0" strokeWidth="3" /><path d="M-8 24h16" strokeWidth="4" /></g>
      </g>
      <g fill="#ffe27a" stroke={JAZZ} strokeWidth="3"><path d="M298 232v-26l18-5v24a6 5 0 1 1-5-5v-12l-8 2v22a6 5 0 1 1-5-5zM66 226v-20l14-4v18a5 4 0 1 1-4-4v-9l-6 2v17a5 4 0 1 1-4-4z" /></g>
    </svg>
  );
}

const Eyes = ({ y, l = 46, r = 74, ink, k = 5.4 }: { y: number; l?: number; r?: number; ink: string; k?: number }) => (
  <><ellipse cx={l} cy={y} rx={k} ry={k * 1.28} fill={ink} /><ellipse cx={r} cy={y} rx={k} ry={k * 1.28} fill={ink} /><circle cx={l + 2} cy={y - 2.4} r={k * .38} fill="#fff" /><circle cx={r + 2} cy={y - 2.4} r={k * .38} fill="#fff" /></>
);
const wrap = (name: string, talking: boolean) => ({ className: `lumi ${name}${talking ? ' talking' : ''}`, viewBox: '0 0 120 120', 'aria-hidden': true as const });
const G = { strokeWidth: 3.8, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
type P = { talking?: boolean };

/** Remy: a small bat in a bow tie. Terribly polite, mostly upside down. */
export function Remy({ talking = false }: P) {
  return (
    <svg {...wrap('remy', talking)}>
      <g stroke={JAZZ} {...G}>
        <path d="M36 66Q20 38 3 42q7 9 4 20 8 0 10 11 8-3 12 7 5-4 10 0zM84 66q16-28 33-24-7 9-4 20-8 0-10 11-8-3-12 7-5-4-10 0z" fill="#5a3a9c" />
        <path d="M34 34L26 6l22 16zM86 34l8-28-22 16z" fill="#7a55c4" /><path d="M36 26l-5-12 10 8zM84 26l5-12-10 8z" fill="#ff9fc0" strokeWidth="2.4" />
        <path d="M34 82q-4 24 26 32 30-8 26-32z" fill="#7a55c4" /><path d="M38 84l22 28 22-28q4 22-22 30-26-8-22-30z" fill="#c9304f" strokeWidth="3" /><path d="M50 84l10 14 10-14z" fill="#fff" strokeWidth="2.8" /><path d="M60 92l-10-6v12zM60 92l10-6v12z" fill="#ffc933" strokeWidth="2.8" />
        <path d="M26 52q0-34 34-34t34 34-34 34-34-34z" fill="#7a55c4" /><path d="M33 42q5-14 17-17" fill="none" stroke="#b39af0" strokeWidth="5" />
        <circle cx="46" cy="50" r="12.5" fill="#fff" strokeWidth="3" /><circle cx="74" cy="50" r="12.5" fill="#fff" strokeWidth="3" /><path d="M57 60h6l-3 4z" fill={JAZZ} strokeWidth="2" />
        <path className="mouth" d="M47 68q13 7 26 0-2 12-13 12T47 68z" fill="#8f2f1f" strokeWidth="2.6" /><path d="M51 70l2.6 6 3-4.8zM63.4 71.2l3 4.8 2.6-6z" fill="#fff" strokeWidth="1.6" />
      </g>
      <Eyes y={51} ink={JAZZ} l={48} r={72} />
    </svg>
  );
}

/** Dinger: the ring bell. Everything starts when he says so. */
export function Dinger({ talking = false }: P) {
  return (
    <svg {...wrap('dinger', talking)}>
      <g stroke={RING} {...G}>
        <path d="M14 104h92v10H14z" fill="#8a4b2f" /><path d="M54 92h12v14H54z" fill="#6c7488" />
        <path d="M12 88q2-10 10-14 2-50 38-54 36 4 38 54 8 4 10 14-48 12-96 0z" fill="#ffc933" /><path d="M32 70q2-28 18-38" fill="none" stroke="#fff3b8" strokeWidth="6" /><path d="M14 86q46 11 92 0" fill="none" strokeWidth="3" /><path d="M52 20q0-10 8-10t8 10" fill="#e8305a" />
        <path d="M24 46q36-14 72 0l-1 11q-35-13-70 0z" fill="#e8305a" /><path d="M94 47l14-6-3 9 5 7-15-1z" fill="#e8305a" strokeWidth="3" />
        <path className="mouth" d="M48 77q12 7 24 0-1 10-12 10T48 77z" fill="#8f2f1f" strokeWidth="2.6" />
        <path d="M104 34l9-5M108 62l9 1M14 34l-9-5" strokeWidth="4.4" />
      </g>
      <Eyes y={66} ink={RING} />
    </svg>
  );
}

/** Beam: a light stick who knows every dance move and has no legs. */
export function Beam({ talking = false }: P) {
  return (
    <svg {...wrap('beam', talking)}>
      <g stroke={NEON} {...G}>
        <path d="M49 84h22l-3 32H52z" fill="#fff" /><path d="M46 78h28v10H46z" fill="#ff5da8" /><path d="M56 98h8" stroke="#ff5da8" strokeWidth="6" />
        <circle cx="60" cy="46" r="36" fill="#8ff4ea" /><path d="M34 38q4-16 20-20" fill="none" stroke="#fff" strokeWidth="6" />
        <path d="M60 6l4 7 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z" fill="#ffe34d" strokeWidth="3" />
        <path className="mouth" d="M48 60q12 8 24 0-1 12-12 12T48 60z" fill="#8f2f6f" strokeWidth="2.6" />
        <path d="M12 26l-8-5M10 50H2M108 26l8-5M110 50h8M22 76l-7 6M98 76l7 6" stroke="#ff5da8" strokeWidth="5" />
      </g>
      <Eyes y={47} ink={NEON} /><circle cx="36" cy="58" r="5" fill="#ff9fd0" /><circle cx="84" cy="58" r="5" fill="#ff9fd0" />
    </svg>
  );
}

/** Mamo: a lucky charm who is meant to scare ghosts and is scared of ghosts. */
export function Mamo({ talking = false }: P) {
  return (
    <svg {...wrap('mamo', talking)}>
      <g stroke={CHARM} {...G}>
        <path d="M60 30q-22-6-16-20 8-8 16 8 8-16 16-8 6 14-16 20z" fill="#fff" /><path d="M56 30l-8 14M64 30l8 14" stroke="#fff" strokeWidth="6" />
        <path d="M30 36h60l10 14v60q-40 10-80 0V50z" fill="#4f6fe8" /><path d="M30 36h60l10 14H20z" fill="#ffd23f" /><path d="M26 100q34 8 68 0" fill="none" stroke="#ffd23f" strokeWidth="5" />
        <path d="M32 56v32" stroke="#a9bcff" strokeWidth="5" />
        <circle cx="60" cy="34" r="6" fill="#e8402f" /><path d="M60 24v8" strokeWidth="3" />
        <path className="mouth" d="M50 86q3-7 10-7t10 7q-3 6-10 6t-10-6z" fill="#8f2f1f" strokeWidth="2.6" />
        <path d="M37 60l11 4M83 60l-11 4" strokeWidth="3.6" />
        <path d="M20 78q-10-2-12 8M100 78q10-2 12 8" fill="none" strokeWidth="6" /><path d="M96 56q5 7 0 10-5-3 0-10z" fill="#8ff0ff" strokeWidth="2.6" />
      </g>
      <Eyes y={73} ink={CHARM} l={45} r={75} />
    </svg>
  );
}

/** Rollo: a glass marble who has played every game and never cheats. */
export function Rollo({ talking = false }: P) {
  return (
    <svg {...wrap('rollo', talking)}>
      <g stroke={PLAY} {...G}>
        <circle cx="60" cy="62" r="48" fill="#7fe6d0" /><path d="M20 38q34-22 46 8t38 34q-8 20-26 26-4-34-28-38T20 38z" fill="#ff6fa0" strokeWidth="0" opacity=".9" /><path d="M14 74q30-14 44 10t14 24q-24 6-42-12-12-10-16-22z" fill="#ffe34d" strokeWidth="0" opacity=".95" /><circle cx="60" cy="62" r="48" fill="none" />
        <path d="M26 46q8-20 26-24" fill="none" stroke="#fff" strokeWidth="7" /><circle cx="62" cy="20" r="3" fill="#fff" stroke="none" />
        <circle cx="45" cy="60" r="13" fill="#fff" strokeWidth="3" /><circle cx="75" cy="60" r="13" fill="#fff" strokeWidth="3" />
        <path className="mouth" d="M48 80q12 8 24 0-1 12-12 12T48 80z" fill="#8f2f4f" strokeWidth="2.6" />
      </g>
      <Eyes y={61} ink={PLAY} l={47} r={73} />
    </svg>
  );
}

/** Pulse: a stethoscope who listens very carefully and then tells everybody. */
export function Pulse({ talking = false }: P) {
  return (
    <svg {...wrap('pulse', talking)}>
      <g stroke={WARD} {...G}>
        <path d="M28 8q-16 34 12 46M92 8q16 34-12 46" fill="none" strokeWidth="13" /><path d="M28 8q-16 34 12 46M92 8q16 34-12 46" fill="none" stroke="#2fb8ae" strokeWidth="6" /><circle cx="29" cy="9" r="6" fill="#dfe9ef" /><circle cx="91" cy="9" r="6" fill="#dfe9ef" />
        <circle cx="60" cy="74" r="40" fill="#2fb8ae" /><circle cx="60" cy="74" r="31" fill="#f4fbff" /><path d="M36 62q4-10 14-13" fill="none" stroke="#bfe6ea" strokeWidth="5" />
        <path className="mouth" d="M49 84q11 7 22 0-1 11-11 11T49 84z" fill="#8f2f1f" strokeWidth="2.6" />
        <path d="M60 46q-11-7-7-14 5-5 7 2 2-7 7-2 4 7-7 14z" fill="#ff5d73" strokeWidth="3" />
      </g>
      <Eyes y={71} ink={WARD} l={47} r={73} /><circle cx="39" cy="82" r="4.4" fill="#ffb3c0" /><circle cx="81" cy="82" r="4.4" fill="#ffb3c0" />
    </svg>
  );
}

/** Duchess: a teapot. She always has the tea. */
export function Duchess({ talking = false }: P) {
  return (
    <svg {...wrap('duchess', talking)}>
      <g stroke={BALL} {...G}>
        <path d="M92 58q22-6 22 14t-26 20" fill="none" strokeWidth="13" /><path d="M92 58q22-6 22 14t-26 20" fill="none" stroke="#9fb8ff" strokeWidth="6" />
        <path d="M26 74Q12 70 10 48l-7-3 7-9 15 6q0 14 9 18z" fill="#9fb8ff" />
        <path d="M22 76q0-36 38-36t38 36-22 34H44Q22 104 22 76z" fill="#fff" /><path d="M24 92q36 12 72 0-4 12-16 18H42q-14-6-18-18z" fill="#9fb8ff" strokeWidth="3" /><path d="M36 110h48v6H36z" fill="#ffd23f" />
        <path d="M34 42q26-20 52 0-26 8-52 0z" fill="#9fb8ff" /><path d="M46 26l4-16 6 8 4-10 4 10 6-8 4 16q-14 6-28 0z" fill="#ffd23f" /><circle cx="60" cy="24" r="3" fill="#ff6fa0" strokeWidth="2" />
        <circle cx="74" cy="71" r="12" fill="#eef6ff" fillOpacity=".7" strokeWidth="3" /><path d="M85 76q6 8 3 18" fill="none" strokeWidth="2.4" />
        <path className="mouth" d="M50 86q10 7 20 0-1 9-10 9t-10-9z" fill="#8f2f4f" strokeWidth="2.6" /><path d="M40 58q6-5 12-1M67 55q7-4 13 1" fill="none" strokeWidth="3" />
      </g>
      <Eyes y={71} ink={BALL} l={46} r={74} /><circle cx="37" cy="82" r="4.6" fill="#ffb3cf" /><circle cx="86" cy="86" r="4.6" fill="#ffb3cf" />
    </svg>
  );
}

/** Glaze: a doughnut in dark glasses who solves cases by lunchtime. */
export function Glaze({ talking = false }: P) {
  return (
    <svg {...wrap('glaze', talking)}>
      <g stroke={BEAT} {...G}>
        <circle cx="60" cy="64" r="48" fill="#d98a4a" /><path d="M14 62Q16 18 60 18t46 44q-2 12-10 8-8 14-18 4-8 14-18 2-10 12-18-2-10 10-18-4-8 4-10-8z" fill="#ff8fc0" /><path d="M28 40q8-12 20-14" fill="none" stroke="#ffd0e6" strokeWidth="6" />
        <circle cx="60" cy="32" r="8" fill="#a8603c" />
        <path d="M30 46h26q2 18-12 18T30 46zM64 46h26q0 18-14 18T64 46z" fill={BEAT} /><path d="M56 48h8M30 47l-12-4M90 47l12-4" strokeWidth="4.4" /><path d="M36 51l5 6M70 51l5 6" stroke="#7fb8ff" strokeWidth="3.4" />
        <path className="mouth" d="M46 84q14 8 28 0-1 14-14 14T46 84z" fill="#8f2f1f" strokeWidth="2.6" /><path d="M52 86h16v4H52z" fill="#fff" stroke="none" />
      </g>
      <g strokeWidth="4.6" strokeLinecap="round"><path d="M26 54l2 5" stroke="#ffe34d" /><path d="M44 28l5 2" stroke="#7df0e4" /><path d="M78 27l5-2" stroke="#ffe34d" /><path d="M94 52l2 5" stroke="#7df0e4" /><path d="M60 68v5" stroke="#fff" /></g>
    </svg>
  );
}

/** Bao: a steamed bun who trains every single day. */
export function Bao({ talking = false }: P) {
  return (
    <svg {...wrap('bao', talking)}>
      <g stroke={DUST} {...G}>
        <path d="M12 96h96v10q-48 14-96 0z" fill="#d9a45f" /><path d="M14 104q46 10 92 0" fill="none" strokeWidth="3" />
        <path d="M14 84q-4-40 32-56 6-14 14-14t14 14q36 16 32 56-4 18-46 18T14 84z" fill="#fff6e8" /><path d="M60 16q-4 12-16 18M60 16q4 12 16 18M60 16v16" fill="none" strokeWidth="3" /><path d="M24 74q0-18 12-28" fill="none" stroke="#fff" strokeWidth="6" />
        <path d="M19 52q41-15 82 0l3 13q-44-15-88 0z" fill="#ff6a2f" /><path d="M100 54l17-7-5 11 6 9-16-3z" fill="#ff6a2f" strokeWidth="3" />
        <path d="M37 66l12 5M83 66l-12 5" strokeWidth="4" />
        <path className="mouth" d="M48 88q12 7 24 0-1 10-12 10T48 88z" fill="#8f2f1f" strokeWidth="2.6" />
      </g>
      <Eyes y={77} ink={DUST} /><circle cx="33" cy="88" r="5" fill="#ffb3a0" /><circle cx="87" cy="88" r="5" fill="#ffb3a0" />
      <path d="M100 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffe34d" stroke={DUST} strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  );
}

/** Oddie: one sock. Nobody has ever found the other one. */
export function Oddie({ talking = false }: P) {
  return (
    <svg {...wrap('oddie', talking)}>
      <g stroke={TOWN} {...G}>
        <path d="M30 24h50v46q2 8 14 12 20 6 16 20-2 12-24 12H56q-26-2-26-28z" fill="#5fc8ff" />
        <path d="M30 40h50v10H30z" fill="#ffd23f" strokeWidth="3" /><path d="M84 79q-16 12-12 35h14q22 0 24-12 4-14-16-20-6-2-10-3z" fill="#ff6fa0" strokeWidth="3" /><path d="M26 10h58v18H26z" fill="#ff7d4d" /><path d="M37 12v14M48 12v14M60 12v14M72 12v14" strokeWidth="3" />
        <path d="M34 92q4 16 20 20" fill="none" stroke="#a9ecff" strokeWidth="5" />
        <circle cx="42" cy="66" r="12" fill="#fff" strokeWidth="3.2" /><circle cx="68" cy="62" r="15" fill="#fff" strokeWidth="3.2" />
        <path className="mouth" d="M40 84q14 8 26-2 0 14-12 15-12 0-14-13z" fill="#8f2f4f" strokeWidth="2.6" /><path d="M46 86l3 6 5-5z" fill="#fff" strokeWidth="2" />
        <path d="M92 40q8-4 12 2M98 56q8-1 10 6" fill="none" strokeWidth="4" />
      </g>
      <circle cx="44" cy="67" r="5" fill={TOWN} /><circle cx="65" cy="63" r="6" fill={TOWN} /><circle cx="45.8" cy="65" r="1.8" fill="#fff" /><circle cx="67.4" cy="60.4" r="2.2" fill="#fff" />
    </svg>
  );
}

// ---------- page backgrounds ----------

const float = (n: number, size: number, spread: number, sec: number) =>
  Array.from({ length: n }, (_, i) => {
    const s = size + ((i * 7) % (spread || 1));
    return <span key={i} style={{ left: `${(i * 53 + 7) % 97}%`, width: s, height: s, animationDuration: `${sec + ((i * 7) % 11)}s`, animationDelay: `-${(i * 23) % 22}s` }} />;
  });

export function ArenaNight() {
  return (
    <div className="arena-bg" aria-hidden="true">
      <div className="beams"><span /><span /></div>
      <div className="sprinkle-rain">{float(14, 5, 2, 15)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none">
        {[[18, '#ff4d6d'], [56, '#fff'], [94, '#4db8ff']].map(([y, c]) => <g key={y} fill="none" strokeLinecap="round"><path d={`M-10 ${y}q610 26 1220 0`} stroke={RING} strokeWidth="18" /><path d={`M-10 ${y}q610 26 1220 0`} stroke={c as string} strokeWidth="8" /></g>)}
      </svg>
      {['rl', 'rr'].map((side) => <svg key={side} className={`roofs ${side}`} viewBox="0 0 130 420"><g stroke={RING} strokeWidth="6" {...J}><path d="M20 430V190h34v240z" fill="#ffd23f" /><path d="M12 196q0-16 25-16t25 16z" fill="#e8305a" />{[250, 306, 362].map((y) => <path key={y} d={`M10 ${y}h54v26H10z`} fill="#e8305a" />)}</g></svg>)}
    </div>
  );
}

export function ConcertNight() {
  const stick = (x: number, y: number, r: number, c: string) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-9 0H9l-3 130H-6z" fill="#fff" /><path d="M-13-12h26V6h-26z" fill="#ff5da8" /><circle cy="-42" r="33" fill={c} /><path d="M0-62l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffe34d" strokeWidth="4" /></g>;
  return (
    <div className="concert-bg" aria-hidden="true">
      <div className="beams"><span /><span /></div>
      <div className="sparks">{float(16, 12, 14, 18)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="xMidYMax slice"><g fill="#2a1560" stroke={NEON} strokeWidth="5">{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={i * 64} cy={100 + (i % 3) * 7} r="42" />)}</g></svg>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={NEON} strokeWidth="6" {...J}>{stick(30, 250, -12, '#8ff4ea')}{stick(82, 320, 10, '#ff9fd0')}</g></svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g stroke={NEON} strokeWidth="6" {...J}>{stick(30, 270, -12, '#ff9fd0')}{stick(82, 330, 10, '#8ff4ea')}</g></svg>
    </div>
  );
}

export function CharmNight() {
  const slip = (x: number, y: number, r: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-16 0h32v62h-32z" fill="#fff3dc" /><path d="M-7 12h14l-13 11h13l-13 11M-7 47q7 7 14 0" fill="none" stroke="#d8433a" strokeWidth="4" /></g>;
  const side = <g stroke={CHARM} strokeWidth="6" {...J}><path d="M-10 40q70 30 140-20" fill="none" strokeWidth="11" />{slip(28, 46, 5)}{slip(86, 36, -6)}<path d="M28 420V300h46v120z" fill="#aab2cf" /><path d="M14 300v-50h74v50z" fill="#8ff0ff" /><path d="M0 250q51-16 102 0l-22-34H22z" fill="#4c5590" /></g>;
  return (
    <div className="charm-bg" aria-hidden="true">
      <div className="sparks">{float(14, 9, 10, 20)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 70q160-90 330-20 150-70 300 0 170-80 330 10 130-50 240 10v70H0z" fill="#2c4a9c" stroke={CHARM} strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side}</svg>
    </div>
  );
}

export function CraterDay() {
  const rock = (c: string) => <g stroke={DUST} strokeWidth="6" {...J}><path d="M-10 430l8-210q36-44 84-10l40 220z" fill={c} /><path d="M10 270q34-14 74 0M4 330q44-16 92 2" fill="none" strokeWidth="5" /><path d="M-10 224q40-58 96-16l-8 22q-44-26-88 6z" fill="#f2b46a" /></g>;
  return (
    <div className="crater-bg" aria-hidden="true">
      <div className="puffs">{float(6, 90, 80, 34)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 46q300-44 600-10t600-12v110H0z" fill="#f2b46a" stroke={DUST} strokeWidth="5" /><path d="M0 92q300-30 600-4t600-6v50H0z" fill="#e89a4f" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{rock('#e0793f')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{rock('#d0683a')}</svg>
    </div>
  );
}

export function PlayNight() {
  const side = (
    <g stroke={PLAY} strokeWidth="6" {...J}>
      <path d="M26 424V150M104 424V150" strokeWidth="15" /><path d="M26 424V150M104 424V150" stroke="#ff6fa0" strokeWidth="5" />
      <path d="M26 196h78M26 246h78M26 296h78M26 346h78" strokeWidth="13" /><path d="M26 196h78M26 246h78M26 296h78M26 346h78" stroke="#ffe34d" strokeWidth="4.6" />
      <path d="M4 156L65 92l61 64z" fill="#58c9a8" /><path d="M65 92V66l26 9-26 9" fill="#8f7cf0" strokeWidth="5" />
    </g>
  );
  return (
    <div className="play-bg" aria-hidden="true">
      <div className="puffs">{float(6, 90, 80, 34)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 50q300-46 600-10t600-12v110H0z" fill="#ffc68a" stroke={PLAY} strokeWidth="5" /><path d="M0 94q300-30 600-4t600-6v50H0z" fill="#ffdcae" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side}</svg>
    </div>
  );
}

export function WardRain() {
  const block = (c: string, d: string) => (
    <g stroke={WARD} strokeWidth="6" {...J}>
      <path d="M6 430V150h104v280z" fill={c} /><path d="M-4 150h124v-18H-4z" fill={d} />
      <g strokeWidth="4">{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${20 + (i % 3) * 29} ${172 + Math.floor(i / 3) * 48}h20v28h-20z`} fill={(i * 7) % 4 ? '#bfe6f5' : '#ffe08a'} />)}</g>
    </g>
  );
  return (
    <div className="ward-bg" aria-hidden="true">
      <div className="puffs">{float(6, 90, 80, 34)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 92L120 30l90 50 100-62 130 66 110-44 120 50 110-58 130 62 100-46 90 40 100-30v50H0z" fill="#7fa6c9" stroke={WARD} strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{block('#6fa3cb', '#2fa7a0')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{block('#5f93bd', '#ff5d73')}</svg>
    </div>
  );
}

export function GardenDay() {
  const side = (
    <g stroke={BALL} strokeWidth="6" {...J}>
      <path d="M50 430V300h30v130z" fill="#d9e4f4" /><path d="M36 300h58l-8-34H44z" fill="#9fb8ff" />
      <path d="M12 268q-22-40 14-58-10-46 39-50 49 4 39 50 36 18 14 58-53 22-106 0z" fill="#4f9f63" />
      {[[38, 204], [88, 200], [64, 240], [30, 246], [100, 246], [64, 178]].map(([x, y], i) => <g key={i} strokeWidth="4"><circle cx={x} cy={y} r="11" fill={['#ff8fb4', '#fff', '#ffd0e2'][i % 3]} /><path d={`M${x - 4} ${y}q4-6 8 0`} fill="none" strokeWidth="3" /></g>)}
    </g>
  );
  return (
    <div className="garden-bg" aria-hidden="true">
      <div className="puffs">{float(6, 90, 80, 34)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 60q60-46 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0v70H0z" fill="#4f9f63" stroke={BALL} strokeWidth="5" /><path d="M0 100q300-26 600-4t600-6v40H0z" fill="#8fd48a" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side}</svg>
    </div>
  );
}

export function StationDay() {
  const block = (c: string) => (
    <g stroke={BEAT} strokeWidth="6" {...J}>
      <path d="M8 430V164h102v266z" fill={c} /><path d="M-2 164h122v-20H-2z" fill="#f1d3a8" />
      <path d="M70 144v-26M92 144v-26" strokeWidth="5" /><path d="M58 118V82h46v36z" fill="#b9793f" /><path d="M52 84l29-24 29 24z" fill="#8a5233" />
      <g strokeWidth="4">{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${24 + (i % 2) * 44} ${186 + Math.floor(i / 2) * 48}h26v30h-26z`} fill={(i * 7) % 3 ? '#a9dcf0' : '#ffe08a'} />)}</g>
    </g>
  );
  return (
    <div className="station-bg" aria-hidden="true">
      <div className="puffs">{float(6, 90, 80, 34)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 96V58h70V34h60v40h80V22h70v44h90V40h60v34h80V18h70v50h90V44h70v30h80V26h70v46h90V38h70v30h80V30h70v66z" fill="#8fb6d8" stroke={BEAT} strokeWidth="5" /><path d="M0 92h1200v40H0z" fill="#5a6478" stroke={BEAT} strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{block('#c4593f')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{block('#a8503f')}</svg>
    </div>
  );
}

export function SillyDay() {
  const side = (c: string, r: string) => (
    <g stroke={TOWN} strokeWidth="6" {...J}>
      <path d="M18 430L4 214l112-10 2 226z" fill={c} /><path d="M-12 220l72-76 74 62z" fill={r} /><path d="M80 158v-40h22v58" fill="#c9b8ff" /><path d="M90 104q-12-12 2-22t2-20" fill="none" />
      <circle cx="38" cy="258" r="13" fill="#fff" /><circle cx="84" cy="252" r="17" fill="#fff" /><circle cx="40" cy="260" r="4" fill={TOWN} /><circle cx="81" cy="254" r="5" fill={TOWN} /><path d="M36 296q26 22 54-4-2 34-28 34-24 0-26-30z" fill="#ff6a4d" />
      <path d="M44 430v-58q18-22 36 0v58z" fill="#ffe34d" />
    </g>
  );
  return (
    <div className="silly-bg" aria-hidden="true">
      <div className="puffs">{float(6, 90, 80, 34)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 60q150-56 300-10t300-10 300 10 300-14v94H0z" fill="#6fd07a" stroke={TOWN} strokeWidth="5" /><path d="M0 102q300-24 600-4t600-6v40H0z" fill="#c9b8ff" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{side('#ff8fb4', '#8f6cf0')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{side('#5fe0c8', '#ff7d4d')}</svg>
    </div>
  );
}

export function JazzNight() {
  const house = (c: string, t: string) => (
    <g stroke={JAZZ} strokeWidth="6" {...J}>
      <path d="M8 430V140h108v290z" fill={c} /><path d="M-4 140h132v-20H-4z" fill={t} />
      {[172, 300].map((y) => <g key={y}><path d={`M26 ${y}h28v62H26zM72 ${y}h28v62H72z`} fill="#ffe08a" strokeWidth="5" /><path d={`M-6 ${y + 62}h136v12H-6z`} fill="#3a1d55" strokeWidth="5" /><path d={`M-6 ${y + 38}h136`} strokeWidth="6" /><path d={`M4 ${y + 38}v24M20 ${y + 38}v24M36 ${y + 38}v24M52 ${y + 38}v24M68 ${y + 38}v24M84 ${y + 38}v24M100 ${y + 38}v24M118 ${y + 38}v24`} strokeWidth="3.6" /></g>)}
      <path d="M12 246h36q0 20-18 24-18-4-18-24zM78 246h36q0 20-18 24-18-4-18-24z" fill="#5fc46a" strokeWidth="5" />
    </g>
  );
  return (
    <div className="jazz-bg" aria-hidden="true">
      <div className="sparks">{float(14, 9, 10, 20)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 130V74h90V48h80v30h100V40h70v36h90V54h80V34l24-26 24 26v44h90V46h90v32h80V38h80v38h100V50h90v28h90v52z" fill="#4a2a6a" stroke={JAZZ} strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{house('#c9486a', '#3f8f7a')}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{house('#8a5fd0', '#e0a03f')}</svg>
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

/** Arena theme: the ring ropes, all the way round. */
export function RopeDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'rope', ink: RING, rim: '#3a2270', face: ['#ffffff', '#ffe9ef'], trim: <>{ring(12, (i) => <path d="M-13 0H13" stroke={RING} strokeWidth="11" strokeLinecap="round" key={i} />)}{ring(12, (i) => <path d="M-13 0H13" stroke={['#ff4d6d', '#fff', '#4db8ff'][i % 3]} strokeWidth="6" strokeLinecap="round" />)}</> }} />;
}

/** Concert theme: the bouncing bars of a music player. */
export function BeatDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'beat', ink: NEON, rim: '#5a2a94', face: ['#ffffff', '#f6e4ff'], trim: <>{ring(24, (i) => { const h = [5, 8, 6, 9][i % 4]; return <path d={`M-3.4-${h}h6.8v${h * 2}h-6.8z`} fill={['#8ff4ea', '#ff5da8', '#ffe34d'][i % 3]} stroke={NEON} strokeWidth="2" strokeLinejoin="round" />; })}</> }} />;
}

/** Charm theme: a ring of paper charms. */
export function CharmDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'charm', ink: CHARM, rim: '#39406e', face: ['#ffffff', '#e2ebff'], trim: <>{ring(12, (i) => <><path d="M-5.5-8h11V8h-11z" fill="#fff3dc" stroke={CHARM} strokeWidth="2.2" strokeLinejoin="round" /><path d="M-2.4-4h5L-2.4 0h5L-2.4 4h5" fill="none" strokeLinejoin="round" stroke={i % 2 ? '#d8433a' : '#3f63c9'} strokeWidth="2.2" strokeLinecap="round" /></>)}</> }} />;
}

/** Crater theme: spikes of energy, all the way round. */
export function PowerDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'power', ink: DUST, rim: '#c9501f', face: ['#ffffff', '#fff0cf'], trim: <>{ring(18, (i) => <path d={`M-6 8L0-${i % 2 ? 11 : 7}L6 8z`} fill={i % 2 ? '#ffe34d' : '#ff9a3d'} stroke={DUST} strokeWidth="2.2" strokeLinejoin="round" />)}</> }} />;
}

/** Play theme: a ring of marbles. */
export function MarbleDial(props: DialProps) {
  const C = ['#ff6fa0', '#ffe34d', '#58c9a8', '#8f7cf0'];
  return <Dial {...props} look={{ id: 'marble', ink: PLAY, rim: '#4db8e8', face: ['#ffffff', '#fff0d9'], trim: <>{ring(16, (i) => <><circle r="7" fill={C[i % 4]} stroke={PLAY} strokeWidth="2.2" /><path d="M-3.4 0q3-4.6 6.8 0" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" /></>)}</> }} />;
}

/** Ward theme: plasters and little hearts. */
export function WardDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'ward', ink: WARD, rim: '#2fa7a0', face: ['#ffffff', '#e6f6fa'], trim: <>{ring(14, (i) => (i % 2 ? <path d="M0 6.5Q-9-.5-6-6q3.6-4 6 1 2.4-5 6-1 3 5.5-6 12.5z" fill="#ff5d73" stroke={WARD} strokeWidth="2.2" strokeLinejoin="round" /> : <><rect x="-4.6" y="-8.5" width="9.2" height="17" rx="4.6" fill="#ffe1b8" stroke={WARD} strokeWidth="2.2" /><path d="M-4-2.6h8M-4 2.6h8" stroke={WARD} strokeWidth="1.5" /></>))}</> }} />;
}

/** Garden theme: a ring of roses. */
export function GardenDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'garden', ink: BALL, rim: '#7f9df0', face: ['#ffffff', '#fff0f6'], trim: <>{ring(14, (i) => <><circle r="7.4" fill={['#ff8fb4', '#ffffff', '#ffd0e2'][i % 3]} stroke={BALL} strokeWidth="2.2" /><path d="M-3.4.6q3.4-5.4 6.8 0-3.4 4.4-6.8 0" fill="none" stroke={BALL} strokeWidth="1.7" strokeLinecap="round" /></>)}</> }} />;
}

/** Station theme: an iced doughnut, sprinkles and all. */
export function IcingDial(props: DialProps) {
  const C = ['#ffe34d', '#7df0e4', '#ffffff', '#7fb8ff'];
  return <Dial {...props} look={{ id: 'icing', ink: BEAT, rim: '#ff8fc0', face: ['#ffffff', '#fff0df'], trim: <>{ring(18, (i) => <rect x="-3.2" y="-7" width="6.4" height="14" rx="3.2" fill={C[i % 4]} stroke={BEAT} strokeWidth="2" transform={`rotate(${((i * 67) % 120) - 60})`} />)}</> }} />;
}

/** Silly theme: shapes that don't match. */
export function OddDial(props: DialProps) {
  const C = ['#ff7d4d', '#ffe34d', '#ff8fb4', '#5fe0c8'];
  return <Dial {...props} look={{ id: 'odd', ink: TOWN, rim: '#8f6cf0', face: ['#ffffff', '#f1ffdf'], trim: <>{ring(16, (i) => <path d={['M0-8.5L7.5 6h-15z', 'M-6-6H6V6H-6z', 'M0-7.5A7.5 7.5 0 1 1-.1-7.5z', 'M-8 0Q-4-9 0 0T8 0Q4 9 0 2T-8 0z'][i % 4]} fill={C[(i * 3) % 4]} stroke={TOWN} strokeWidth="2.2" strokeLinejoin="round" />)}</> }} />;
}

/** Jazz theme: a string of party beads. */
export function BeadDial(props: DialProps) {
  const C = ['#ffd23f', '#a88cff', '#5fe08f'];
  return <Dial {...props} look={{ id: 'bead', ink: JAZZ, rim: '#5a3a9c', face: ['#ffffff', '#fff0df'], trim: <>{ring(18, (i) => <><circle r="7.2" fill={C[i % 3]} stroke={JAZZ} strokeWidth="2.2" /><circle cx="-2.2" cy="-2.4" r="1.9" fill="#fff" /></>)}</> }} />;
}
