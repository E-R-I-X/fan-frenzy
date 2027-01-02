// Five worlds for five big TV shows: a city coffee house (Friends), a castle in the snow (Game of Thrones), a science flat
// (The Big Bang Theory), a watchtower at night (Prison Break) and a school in a storm (Wednesday).
// All original drawings: no characters, sets, crests, logos or props from any of them.
import type React from 'react';
import { Dial, at, type DialProps } from './Dial';

const CAFE = '#2d1738';
const FROST = '#17223a';
const LAB = '#1b1d4d';
const YARD = '#0f2136';
const GLOOM = '#1a1426';

/** A coffee house on a city corner, just after dark. */
export function CafeScene({ uid }: { uid: string }) {
  const sky = `cfsky-${uid}`;
  const ink = CAFE;
  const mug = (x: number, y: number, f: string, k = 1) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${k})`}><path d="M22 6q14-2 12 9t-14 9" fill="none" strokeWidth="5" /><path d="M0 0h24v20q0 8-8 8H8q-8 0-8-8z" fill={f} /></g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b2a78" /><stop offset="1" stopColor="#ff8f7a" /></linearGradient></defs>
      <rect width="480" height="320" fill="#a8435a" />
      <g stroke="#7d2c48" strokeWidth="3" opacity=".7"><path d="M0 26h480M0 52h480M0 78h480M0 104h480M0 130h480M0 156h480M0 182h480M0 208h480M0 234h480" /><path d="M40 0v26M120 0v26M200 0v26M280 0v26M360 0v26M440 0v26M0 26v26M80 26v26M320 26v26M400 26v26M360 52v26M440 52v26M400 78v26M320 78v26M360 104v26M440 104v26M400 130v26M320 130v26M440 156v26M360 156v26M10 130v26M10 182v26M400 182v26M320 182v26" /></g>
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        {/* the window on the city */}
        <path d="M30 30h230v150H30z" fill={`url(#${sky})`} />
        <path d="M30 180v-58h26v-26h30v34h22V82h34v62h24v-36h32v22h22v-42h40v92z" fill="#4a2a78" strokeWidth="4.5" />
        <g fill="#ffd978" stroke="none"><path d="M64 106h7v9h-7zM64 124h7v9h-7zM118 94h7v9h-7zM130 94h7v9h-7zM118 112h7v9h-7zM130 130h7v9h-7zM176 120h7v9h-7zM188 138h7v9h-7zM232 100h7v9h-7zM244 100h7v9h-7zM232 118h7v9h-7zM244 136h7v9h-7zM38 134h7v9h-7z" /></g>
        <circle cx="74" cy="62" r="14" fill="#fff3cf" strokeWidth="4.5" />
        <path d="M145 30v150M30 88h230" strokeWidth="5" /><path d="M30 30h230v150H30z" fill="none" strokeWidth="9" />
        {/* shelves and cups */}
        <path d="M300 74h152v11H300zM300 134h152v11H300z" fill="#8a5233" />
        {mug(312, 46, '#ffd23f')}{mug(354, 46, '#5ed3c6')}{mug(396, 46, '#fff6e6')}
        {mug(330, 106, '#ff8f7a')}{mug(370, 106, '#fff6e6')}<path d="M304 134v-24h14v24z" fill="#8fb8f0" strokeWidth="4.5" />
        {/* floor and rug */}
        <path d="M-8 236h496v92H-8z" fill="#7a452f" /><path d="M-8 262h496M-8 290h496" strokeWidth="3" opacity=".6" />
        <ellipse cx="226" cy="292" rx="196" ry="26" fill="#3aa79f" /><ellipse cx="226" cy="292" rx="146" ry="16" fill="#ffd978" strokeWidth="4" />
        {/* the sofa everybody wants */}
        <path d="M88 206q0-46 42-46h192q42 0 42 46v44H88z" fill="#3f6fd1" /><path d="M150 164v62M226 162v64M302 164v62" strokeWidth="4" />
        <path d="M104 216h244v34H104z" fill="#5b8cf0" /><path d="M226 218v30" strokeWidth="4" />
        <path d="M64 218q0-22 22-22t22 22v44H64zM344 218q0-22 22-22t22 22v44h-44z" fill="#3f6fd1" /><path d="M76 262v12M376 262v12" strokeWidth="9" />
        <path d="M118 188l34-6 6 32-34 6z" fill="#ffd23f" /><path d="M300 184l34 4-4 32-34-4z" fill="#ff8f7a" />
        {/* low table */}
        <path d="M150 262h152v13H150z" fill="#c47a45" /><path d="M166 275l-8 34M286 275l8 34" strokeWidth="8" />
        {mug(190, 236, '#fff6e6', .95)}{mug(244, 236, '#ffd23f', .95)}
        <path d="M198 226q-7-8 0-15t0-15M252 226q-7-8 0-15t0-15" fill="none" stroke="#fff" strokeWidth="4.5" />
        {/* lamp */}
        <path d="M432 300V166M412 302h40" strokeWidth="8" /><path d="M402 168l14-40h32l14 40z" fill="#ffe08a" />
      </g>
      <path d="M-6 6q82 30 164 6t164 0 164-6" fill="none" stroke={ink} strokeWidth="4" />
      {[[30, 18], [86, 24], [142, 20], [198, 11], [254, 14], [310, 17], [366, 13], [422, 9]].map(([x, y]) => <circle key={x} cx={x} cy={y + 8} r="7.5" fill="#ffe08a" stroke={ink} strokeWidth="4" />)}
    </svg>
  );
}

/** A castle on a cliff with the first snow falling, and something with wings very far away. */
export function FrostScene({ uid }: { uid: string }) {
  const sky = `frsky-${uid}`;
  const ink = FROST;
  const tower = (x: number, y: number, w: number, h: number, roof: string) => (
    <g key={x}><path d={`M${x} ${y}h${w}v${h}H${x}z`} fill="#8d97b8" /><path d={`M${x - 7} ${y + 4}L${x + w / 2} ${y - w * 1.25}l${w / 2 + 7} ${w * 1.25 + 4}z`} fill={roof} /><path d={`M${x + w / 2 - w * 0.18} ${y - w * 0.8}L${x + w / 2} ${y - w * 1.25}l${w * 0.2} ${w * 0.5}-${w * 0.12} ${w * 0.1}z`} fill="#fff" strokeWidth="3" /><path d={`M${x + w / 2 - 6} ${y + 38}v-15q6-9 12 0v15z`} fill="#ffcf5c" strokeWidth="4" /></g>
  );
  const pine = (x: number, y: number, k: number) => <g key={`${x}p`} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-5 0h10v16H-5z" fill="#6b4632" /><path d="M0-86l22 34H12l18 28H16L36 2h-72l20-26h-14l18-28h-10z" fill="#2f6a6b" /><path d="M0-86l22 34-12-4-10 6-10-6-12 4zM12-52l18 28-16-5-14 6-14-6-16 5 18-28z" fill="#fff" strokeWidth="3" /></g>;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33407e" /><stop offset=".55" stopColor="#8f7fc0" /><stop offset=".85" stopColor="#ffb59a" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="96" cy="76" r="34" fill="#fff1d6" stroke={ink} strokeWidth="5" />
      {/* far wings */}
      <g fill="#3c2f63" stroke={ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"><path d="M196 78Q176 40 140 44q12 10 10 26 12-6 20 2 8-4 14 6 6-4 12 4zM206 78q10-40 48-42-10 12-6 27-13-4-20 5-8-3-12 7-6-2-10 6z" /><path d="M190 74q12-10 22 0 4 16-10 28-10 10-26 6 12-2 14-14 2-8 0-20z" /><path d="M200 70q0-14 12-16l12 5-10 6q-4 4-4 10z" /></g>
      <g stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-10 214l66-84 40 46 42-58 60 92z" fill="#7582b5" /><path d="M56 130l-20 26 14 6 8-8 12 12 8-10zM138 118l-20 28 14 4 8-8 12 10 8-8z" fill="#fff" strokeWidth="4" />
        {/* the cliff */}
        <path d="M168 330q-2-70 42-96l10-22h216l24 34q34 30 40 84z" fill="#56608f" /><path d="M206 240l34 20 30-16 34 22 46-20 40 18 52-20-16-32H220z" fill="#fff" strokeWidth="4.5" />
        {/* the castle */}
        {tower(408, 142, 34, 76, '#7a3b57')}
        <path d="M236 218v-62h20v12h18v-12h20v12h18v-12h20v12h18v-12h20v12h18v-12h20v62z" fill="#a3adcc" />
        {tower(222, 120, 38, 98, '#7a3b57')}{tower(364, 128, 36, 90, '#7a3b57')}
        <path d="M288 218V96h52v122z" fill="#b7c0dc" /><path d="M282 100v-20h14v9h12v-9h12v9h12v-9h14v20z" fill="#b7c0dc" /><path d="M296 218v-30q18-24 36 0v30z" fill="#6b4632" /><path d="M314 176v42M302 200h24" strokeWidth="4" />
        <path d="M306 138v-16q8-11 16 0v16z" fill="#ffcf5c" strokeWidth="4" />
        <path d="M314 80V40" strokeWidth="5" /><path d="M314 40q20-12 42 2-12 6-8 18-18-8-34 2z" fill="#d8433a" />
        <path d="M268 172h14v30l-7-7-7 7zM350 172h10v30l-5-7-5 7z" fill="#d8433a" strokeWidth="3.6" />
      </g>
      <path d="M-10 272q110-34 210-8t290-2v70H-10z" fill="#eef4ff" stroke={ink} strokeWidth="5" />
      <path d="M210 332q-4-26 38-38t52-48" fill="none" stroke="#b6c5e6" strokeWidth="13" strokeLinecap="round" />
      <g stroke={ink} strokeWidth="4.5" strokeLinejoin="round">{pine(40, 284, .94)}{pine(92, 300, .74)}{pine(448, 296, .8)}{pine(142, 284, .5)}</g>
      <g fill="#fff">{[[24, 30], [70, 150], [126, 28], [186, 130], [200, 20], [250, 54], [268, 110], [382, 26], [412, 86], [452, 48], [466, 130], [352, 92], [160, 196], [22, 206], [300, 24], [110, 214]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={3 + (i % 3)} />)}</g>
    </svg>
  );
}

/** A flat where the whiteboard matters more than the television. */
export function LabScene({ uid }: { uid: string }) {
  const wall = `lbwall-${uid}`;
  const ink = LAB;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={wall} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35b6a8" /><stop offset="1" stopColor="#8fe0c0" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${wall})`} />
      <g fill="#fff" opacity=".18">{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={24 + (i % 10) * 48 + (Math.floor(i / 10) % 2) * 24} cy={24 + Math.floor(i / 10) * 52} r="7" />)}</g>
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        {/* night window */}
        <path d="M350 26h104v132H350z" fill="#2a2a86" /><circle cx="404" cy="82" r="23" fill="#ffb13d" /><path d="M368 96q34 12 72-26" fill="none" strokeWidth="9" /><path d="M368 96q34 12 72-26" fill="none" stroke="#ffe7a8" strokeWidth="3.6" />
        <path d="M368 46l3 6 6 1-5 5 1 6-5-3-6 3 1-6-4-5 6-1zM436 122l3 6 6 1-5 5 1 6-5-3-6 3 1-6-4-5 6-1z" fill="#fff" strokeWidth="2" /><circle cx="372" cy="136" r="3" fill="#fff" stroke="none" /><circle cx="432" cy="44" r="3" fill="#fff" stroke="none" />
        <path d="M350 26h104v132H350z" fill="none" strokeWidth="9" />
        {/* whiteboard */}
        <path d="M34 30h276v150H34z" fill="#fff" /><path d="M26 180h292v12H26z" fill="#c9d3ee" /><path d="M58 180h28M102 180h28" stroke="#e8402f" strokeWidth="8" /><path d="M102 180h28" stroke="#3f6fe0" strokeWidth="8" />
        <g fill="none" strokeWidth="5">
          <g stroke="#3f6fe0"><ellipse cx="98" cy="92" rx="42" ry="15" /><ellipse cx="98" cy="92" rx="42" ry="15" transform="rotate(60 98 92)" /><ellipse cx="98" cy="92" rx="42" ry="15" transform="rotate(120 98 92)" /></g><circle cx="98" cy="92" r="8" fill="#e8402f" stroke="none" />
          <path d="M170 132V58M170 132h108" /><path d="M176 124q30-4 46-34t48-34" stroke="#e8402f" /><path d="M258 54l14 1-4 13" stroke="#e8402f" />
          <path d="M62 144l8 10 9-10M70 154l-5 12M94 148h17M94 158h17M126 150l7 14 9-24h30M150 150q12-6 12 3v11M162 156q-14-2-14 5 4 6 14 0M186 153h18M195 144v18M218 147q3-8 11-4 7 6-3 13l-8 7h17M250 148l13 15M263 148l-13 15" strokeWidth="4.5" />
        </g>
        {/* floor and desk */}
        <path d="M-8 244h496v84H-8z" fill="#3b4bb0" /><path d="M30 232h250v16H30z" fill="#ffb95a" /><path d="M52 248v74M258 248v74" strokeWidth="11" />
        <path d="M100 232l-10-44h74l8 44z" fill="#cfd8f4" /><path d="M118 212q12 8 24 0" fill="none" strokeWidth="4" /><circle cx="118" cy="204" r="2.6" fill={ink} /><circle cx="141" cy="204" r="2.6" fill={ink} />
        {/* flask and tubes */}
        <path d="M208 196h20v14l16 22h-52l16-22z" fill="#e9fbff" /><path d="M200 221h36l8 11h-52z" fill="#ff6bb0" /><path d="M204 194h28" strokeWidth="7" />
        <path d="M44 232v-28h20v28z" fill="#ffd23f" /><path d="M50 204l-4-18M58 204l4-20" strokeWidth="5" stroke="#e8402f" />
        {/* toy rocket */}
        <path d="M304 262l-16 26h16zM344 262l16 26h-16z" fill="#e8402f" /><path d="M304 290v-58q0-34 20-52 20 18 20 52v58z" fill="#fff" /><path d="M308 210q4-18 16-30 12 12 16 30z" fill="#e8402f" /><circle cx="324" cy="234" r="10" fill="#5ed3f0" />
        {/* telescope */}
        <path d="M420 246l-26 64M420 246l26 64M420 246v64" strokeWidth="7" /><path d="M376 250l74-52 14 20-74 52z" fill="#8f6bff" /><path d="M446 192l20-10 18 26-18 14z" fill="#ffd23f" /><circle cx="420" cy="240" r="9" fill="#ffd23f" />
      </g>
    </svg>
  );
}

/** A watchtower, a searchlight and, far below, a very good plan. */
export function YardScene({ uid }: { uid: string }) {
  const sky = `ydsky-${uid}`;
  const ink = YARD;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12386e" /><stop offset="1" stopColor="#3b86c9" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <g stroke="#bfe3ff" strokeWidth="1.6" opacity=".3">{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 32} 0v220`} />)}{Array.from({ length: 7 }, (_, i) => <path key={`h${i}`} d={`M0 ${i * 32}h480`} />)}</g>
      <circle cx="414" cy="58" r="30" fill="#fff1cf" stroke={ink} strokeWidth="5" /><circle cx="404" cy="52" r="5" fill="#e6d3a2" /><circle cx="424" cy="66" r="7" fill="#e6d3a2" />
      <path d="M128 78L486 128v98z" fill="#fff3b0" opacity=".62" />
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        {/* wall and wire */}
        <path d="M-8 158h496v62H-8z" fill="#8a93a6" /><path d="M-8 158h496v13H-8z" fill="#b6bfd0" />
        <path d="M30 190h30M84 204h30M190 188h30M262 204h30M330 188h30M398 204h30M440 186h26M232 192h12" strokeWidth="4" opacity=".55" />
        <path d="M150 156q8-26 20-8t18 8q8-26 20-8t18 8q8-26 20-8t18 8q8-26 20-8t18 8q8-26 20-8t18 8q8-26 20-8t18 8q8-26 20-8t18 8q8-26 20-8t18 8q8-26 20-8t18 8" fill="none" stroke="#dfe8f5" strokeWidth="4" />
        {/* tower */}
        <path d="M58 220l10-112h56l10 112z" fill="#6d7890" /><path d="M64 158h64M66 132l60 54M126 132l-60 54" strokeWidth="4" />
        <path d="M46 68h100v42H46z" fill="#ffd978" /><path d="M80 68v42M112 68v42" strokeWidth="5" /><path d="M36 70l20-32h80l20 32z" fill="#d1483a" /><path d="M38 110h116v12H38z" fill="#b6bfd0" />
        <path d="M134 66l22 4-3 20-22-4z" fill="#dfe8f5" />
        {/* the ground, cut open */}
        <path d="M-8 220h496v108H-8z" fill="#8c5a36" /><path d="M-8 220h496v13H-8z" fill="#69ad55" />
        <path d="M26 226q-4 62 52 62h260q30 0 36-22l4-40h44l-4 52q-8 40-56 40H74q-88 0-92-90z" fill="#3a2418" />
        <g strokeWidth="4.5"><circle cx="60" cy="250" r="0" /><path d="M392 232v70M412 232v66M392 246h20M392 262h20M392 278h20" stroke="#ffcf7a" /></g>
        {/* lantern and a spade */}
        <path d="M150 286v10" /><path d="M140 296h20v20h-20z" fill="#ffe08a" /><path d="M144 296q6-10 12 0" fill="none" strokeWidth="4" />
        <path d="M232 312l34-26" strokeWidth="7" /><path d="M262 276l20 6-6 14-16-2z" fill="#dfe8f5" />
        <path d="M58 300l40-8 8 20-44 6z" fill="#3f8ad6" /><path d="M70 303l20-4M74 311l16-3" stroke="#fff" strokeWidth="3" />
      </g>
      <g fill="#b98255" stroke={ink} strokeWidth="3"><circle cx="300" cy="256" r="6" /><circle cx="186" cy="252" r="5" /><circle cx="450" cy="292" r="7" /><circle cx="118" cy="256" r="6" /><circle cx="244" cy="262" r="4" /></g>
    </svg>
  );
}

/** A school on a hill where it is always about to thunder. */
export function GloomScene({ uid }: { uid: string }) {
  const sky = `glsky-${uid}`;
  const ink = GLOOM;
  const arch = (x: number, y: number, k = 1, f = '#d6f27a') => <path key={`${x}${y}`} d={`M${x} ${y}v${-22 * k}q0-${14 * k} ${9 * k}-${22 * k} ${9 * k} ${8 * k} ${9 * k} ${22 * k}v${22 * k}z`} fill={f} strokeWidth="4" />;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2b5c" /><stop offset=".7" stopColor="#8677b5" /><stop offset="1" stopColor="#c3b5d8" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="240" cy="96" r="58" fill="#f4ecd2" stroke={ink} strokeWidth="5" />
      <g fill="#57467f" stroke={ink} strokeWidth="5" strokeLinejoin="round"><path d="M-20 62q4-28 36-24 12-28 46-18 30-16 44 12 32-4 32 22 0 20-26 20H2q-22 0-22-12zM336 52q4-26 34-22 14-28 48-16 34-12 42 16 34 0 32 26-4 18-28 18H362q-28 0-26-22z" /></g>
      <path d="M402 78l-20 42h18l-14 42 40-56h-20l16-28z" fill="#ffe34d" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <g stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        {/* school */}
        <path d="M130 252v-84h220v84z" fill="#6a5f88" /><path d="M118 170l34-42h176l34 42z" fill="#3d3358" />
        <path d="M206 252V124h68v128z" fill="#7d719d" /><path d="M196 128l44-90 44 90z" fill="#3d3358" /><path d="M240 38V14" strokeWidth="5" /><path d="M240 14l22 7-22 8z" fill="#d6f27a" strokeWidth="4" /><circle cx="240" cy="106" r="13" fill="#f4ecd2" /><path d="M240 99v8l6 3" fill="none" strokeWidth="3.6" />
        <path d="M112 252V140h38v112zM330 252V140h38v112z" fill="#7d719d" /><path d="M104 144l27-66 27 66zM322 144l27-66 27 66z" fill="#3d3358" />
        {arch(122, 196)}{arch(340, 196)}{arch(168, 218)}{arch(292, 218)}{arch(217, 176, .9)}{arch(246, 176, .9)}
        <path d="M222 252v-32q0-16 18-26 18 10 18 26v32z" fill="#4a2a3a" /><path d="M240 196v56" strokeWidth="4" /><circle cx="247" cy="228" r="2.6" fill="#ffe34d" strokeWidth="2" />
        <path d="M-10 262q120-30 250-14t250 8v72H-10z" fill="#4d6b52" /><path d="M222 252h36l30 76h-96z" fill="#b6a9c9" />
        {/* bare trees */}
        <path d="M52 276q6-50-2-88M50 226q-22-14-26-42M50 214q22-14 24-44M30 196l-16-6M72 190l16-10" fill="none" strokeWidth="10" /><path d="M432 282q-8-50 0-92M432 232q20-16 22-44M430 222q-22-12-26-38M452 200l14-10" fill="none" strokeWidth="10" />
        {/* iron fence */}
        <g strokeWidth="5.5"><path d="M-8 296h196M292 296h196M-8 316h196M292 316h196" />{[8, 32, 56, 80, 104, 128, 152, 176, 304, 328, 352, 376, 400, 424, 448, 472].map((x) => <path key={x} d={`M${x} 330v-50l-5 7M${x} 280l5 7`} />)}</g>
        {/* a spider, on her way down */}
        <path d="M92 0v44" strokeWidth="2.6" /><circle cx="92" cy="54" r="11" fill="#1a1426" /><path d="M82 50l-12-6M81 56H67M84 62l-9 9M102 50l12-6M103 56h14M100 62l9 9" strokeWidth="3.6" /><circle cx="88" cy="53" r="2.2" fill="#fff" stroke="none" /><circle cx="96" cy="53" r="2.2" fill="#fff" stroke="none" />
      </g>
      <g stroke="#dcd3f0" strokeWidth="3.4" strokeLinecap="round" opacity=".75"><path d="M30 104l-6 20M78 132l-6 20M150 86l-6 20M182 46l-6 20M306 72l-6 20M326 22l-6 20M382 190l-6 20M456 110l-6 20M16 170l-6 20M200 20l-6 20M288 34l-6 20M466 210l-6 20M96 176l-6 20" /></g>
    </svg>
  );
}

const float = (n: number, a: number, b: number, sec: number) =>
  Array.from({ length: n }, (_, i) => {
    const s = a + ((i * 37) % b);
    return <span key={i} style={{ left: `${(i * 53 + 7) % 97}%`, width: s, height: s, animationDuration: `${sec + ((i * 7) % 11)}s`, animationDelay: `-${(i * 23) % 22}s` }} />;
  });

export function CafeEvening() {
  return (
    <div className="cafe-bg" aria-hidden="true">
      <div className="steam">{float(13, 20, 26, 17)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={CAFE} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M52 420V190M22 422h60" strokeWidth="11" /><path d="M10 192l22-70h40l22 70z" fill="#ffe08a" /></g></svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g stroke={CAFE} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M10 300h100v16H10z" fill="#c47a45" /><path d="M26 316v110M94 316v110" strokeWidth="10" /><path d="M74 254q24-2 22 15t-24 14" fill="none" strokeWidth="8" /><path d="M30 244h46v40q0 16-16 16H46q-16 0-16-16z" fill="#fff6e6" /><path d="M44 230q-10-12 0-24t0-24M62 230q-10-12 0-24t0-24" fill="none" stroke="#fff" /></g></svg>
    </div>
  );
}

export function FrostFall() {
  const pine = <g stroke={FROST} strokeWidth="6" strokeLinejoin="round"><path d="M44 380h20v50H44z" fill="#6b4632" /><path d="M54 120l44 78H80l36 70H90l36 116H-18l36-116H-8l36-70H10z" fill="#2f6a6b" /><path d="M54 120l44 78-24-8-20 12-20-12-24 8zM80 198l36 70-34-10-28 14-28-14-34 10 36-70 26 4 26 0z" fill="#fff" strokeWidth="4.5" /></g>;
  return (
    <div className="frost-bg" aria-hidden="true">
      <div className="flakes">{float(26, 5, 9, 15)}</div>
      <svg className="snowline" viewBox="0 0 1200 130" preserveAspectRatio="none"><path d="M0 70q150-50 320-16t320-10 300 12 260-18v92H0z" fill="#eef4ff" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420">{pine}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{pine}</svg>
    </div>
  );
}

export function LabWall() {
  return (
    <div className="lab-bg" aria-hidden="true">
      <div className="protons">{float(16, 9, 17, 17)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={LAB} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M30 196h40v60l36 110q6 26-22 26H16q-28 0-22-26l36-110z" fill="#e9fbff" /><path d="M16 312h68l18 54q6 26-22 26H20q-28 0-22-26z" fill="#ff6bb0" /><path d="M22 194h56" strokeWidth="13" /><circle cx="52" cy="166" r="9" fill="#ff6bb0" /><circle cx="68" cy="132" r="6" fill="#ff6bb0" /></g></svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g stroke={LAB} strokeWidth="6" strokeLinejoin="round"><path d="M28 320L2 390h26zM88 320l26 70H88z" fill="#e8402f" /><path d="M28 396V250q0-56 30-96 30 40 30 96v146z" fill="#fff" /><path d="M31 220q6-38 27-66 21 28 27 66z" fill="#e8402f" /><circle cx="58" cy="270" r="16" fill="#5ed3f0" /></g></svg>
    </div>
  );
}

export function YardNight() {
  return (
    <div className="yard-bg" aria-hidden="true">
      <div className="beams"><span /><span /></div>
      <svg className="wallwire" viewBox="0 0 1200 130" preserveAspectRatio="xMidYMax slice"><path d="M0 52h1200v90H0z" fill="#56637c" /><path d="M0 52h1200v14H0z" fill="#8a98b3" /><path d={`M0 50${Array.from({ length: 30 }, () => 'q11-34 26-10t14 10').join('')}`} fill="none" stroke="#c9d8ee" strokeWidth="5" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={YARD} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M14 430l12-216h56l12 216z" fill="#6d7890" /><path d="M24 260l62 74M84 260l-62 74M20 340l70 80M88 340l-70 80" strokeWidth="5" /><path d="M6 150h96v56H6z" fill="#ffd978" /><path d="M38 150v56M70 150v56" /><path d="M-6 152l22-44h76l22 44z" fill="#d1483a" /><path d="M-4 206h116v16H-4z" fill="#b6bfd0" /></g></svg>
    </div>
  );
}

export function GloomStorm() {
  const tree = <g fill="none" stroke="#1a1426" strokeLinecap="round"><path d="M46 430q10-120-4-250" strokeWidth="24" /><path d="M44 300q-34-26-44-80M44 260q44-20 56-84M84 214q18-8 34-6M14 246q-10-4-24 0M42 200q-16-30-14-64M42 190q16-26 14-60" strokeWidth="12" /></g>;
  return (
    <div className="gloom-bg" aria-hidden="true">
      <div className="rain">{float(34, 2, 2, 1)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420">{tree}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420">{tree}</svg>
    </div>
  );
}

/** Mugsy: a coffee mug who has heard every story in the café. */
export function Mugsy({ talking = false }: { talking?: boolean }) {
  const ink = CAFE;
  return (
    <svg className={`lumi mugsy${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M44 22q-8-7 0-13M60 20q-8-8 0-15M76 22q-8-7 0-13" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M90 46q24-4 22 18T88 84" fill="none" strokeWidth="14" /><path d="M90 46q24-4 22 18T88 84" fill="none" stroke="#ffd23f" strokeWidth="6.4" />
        <path d="M20 34h74v52q0 26-26 26H46q-26 0-26-26z" fill="#ffd23f" /><ellipse cx="57" cy="34" rx="37" ry="10" fill="#fff6e6" /><ellipse cx="57" cy="35" rx="28" ry="6" fill="#8a4b2f" strokeWidth="3" />
        <path d="M18 92q39 16 78 0l-2 13q-37 14-74 0z" fill="#e2452f" /><path d="M34 103l-5 14 9-3 7 5 2-14z" fill="#e2452f" /><path d="M46 100l2 7M66 100l-1 7M82 97l1 6" stroke="#fff" strokeWidth="3" />
        <path className="mouth" d="M46 75q11 7 22 0-1 11-11 11T46 75z" fill="#8f2f1f" strokeWidth="2.8" />
      </g>
      <ellipse cx="42" cy="61" rx="5.2" ry="6.6" fill={ink} /><ellipse cx="72" cy="61" rx="5.2" ry="6.6" fill={ink} /><circle cx="44" cy="58.6" r="2" fill="#fff" /><circle cx="74" cy="58.6" r="2" fill="#fff" /><circle cx="33" cy="72" r="4.4" fill="#ff8f5a" opacity=".8" /><circle cx="81" cy="72" r="4.4" fill="#ff8f5a" opacity=".8" />
    </svg>
  );
}

/** Sir Clank: a suit of armour. There is nobody inside, and he would rather not discuss it. */
export function Clank({ talking = false }: { talking?: boolean }) {
  const ink = FROST;
  return (
    <svg className={`lumi clank${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 114q0-26 24-28h28q24 2 24 28z" fill="#a9b6d3" /><path d="M14 104q2-18 20-18l4 16-12 12zM106 104q-2-18-20-18l-4 16 12 12z" fill="#dbe4f5" /><path d="M52 90h16l-3 24H55z" fill="#d8433a" />
        <path d="M58 20Q50-2 82 6q24 6 22 30-10-12-22-12-10 0-14 2z" fill="#d8433a" />
        <path d="M24 84V52q0-36 36-36t36 36v32q-16 10-36 10T24 84z" fill="#dbe4f5" />
        <path d="M30 50h60v24q-14 8-30 8t-30-8z" fill="#22305a" />
        <path d="M22 50q38-15 76 0v-8q-38-22-76 0z" fill="#a9b6d3" /><path d="M60 17v20" strokeWidth="5" />
        <path className="mouth" d="M47 86h26M50 90h20" strokeWidth="3.4" /><circle cx="28" cy="46" r="3" fill="#ffd23f" strokeWidth="2.4" /><circle cx="92" cy="46" r="3" fill="#ffd23f" strokeWidth="2.4" />
      </g>
      <ellipse cx="47" cy="63" rx="7" ry="8" fill="#ffe08a" /><ellipse cx="73" cy="63" rx="7" ry="8" fill="#ffe08a" /><circle cx="48.5" cy="64" r="3.4" fill="#22305a" /><circle cx="74.5" cy="64" r="3.4" fill="#22305a" />
    </svg>
  );
}

/** Quark: a hamster with four degrees and one very small lab coat. */
export function Quark({ talking = false }: { talking?: boolean }) {
  const ink = LAB;
  return (
    <svg className={`lumi quark${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M24 114q0-28 36-28t36 28z" fill="#fff" /><path d="M48 88l12 16 12-16 4 26H44z" fill="#3fa9e0" /><path d="M60 104v10" /><path d="M78 102h10" stroke="#e8402f" strokeWidth="4" /><path d="M48 88l-8 10 14 8M72 88l8 10-14 8" fill="#fff" />
        <circle cx="28" cy="26" r="14" fill="#f0a24e" /><circle cx="92" cy="26" r="14" fill="#f0a24e" /><circle cx="28" cy="27" r="6.4" fill="#ffc9c0" strokeWidth="2.6" /><circle cx="92" cy="27" r="6.4" fill="#ffc9c0" strokeWidth="2.6" />
        <path d="M14 62q0-46 46-46t46 46q0 32-46 32T14 62z" fill="#f0a24e" /><path d="M20 74q2-16 22-14 8 8 18 8t18-8q20-2 22 14-10 20-40 20T20 74z" fill="#fff3df" />
        <path d="M50 20q10 8 20 0l-4 16H54z" fill="#fff3df" strokeWidth="2.8" />
        <circle cx="41" cy="54" r="14" fill="#fff" fillOpacity=".85" /><circle cx="79" cy="54" r="14" fill="#fff" fillOpacity=".85" /><path d="M55 52q5-4 10 0M27 50l-11-5M93 50l11-5" fill="none" strokeWidth="4" />
        <path d="M55 67h10l-5 5z" fill="#ff7d8a" strokeWidth="2.8" /><path className="mouth" d="M51 77q9 6 18 0-1 10-9 10t-9-10z" fill="#8f2f1f" strokeWidth="2.6" /><path d="M57 78.5h6v4.6h-6z" fill="#fff" strokeWidth="1.8" />
      </g>
      <ellipse cx="43" cy="55" rx="4.6" ry="5.8" fill={ink} /><ellipse cx="77" cy="55" rx="4.6" ry="5.8" fill={ink} /><circle cx="44.8" cy="53" r="1.8" fill="#fff" /><circle cx="78.8" cy="53" r="1.8" fill="#fff" />
    </svg>
  );
}

/** Digby: a mole with a hard hat who always knows another way out. */
export function Digby({ talking = false }: { talking?: boolean }) {
  const ink = YARD;
  return (
    <svg className={`lumi digby${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 114q0-30 38-30t38 30z" fill="#3f8ad6" /><path d="M44 86v28M76 86v28" stroke="#ffd23f" strokeWidth="7" />
        <path d="M6 96q-2-16 14-16 12 2 12 16-4 12-14 12T6 96zM114 96q2-16-14-16-12 2-12 16 4 12 14 12t12-12z" fill="#ffb8a8" /><path d="M13 86v8M20 83v9M107 86v8M100 83v9" strokeWidth="3" />
        <path d="M18 60q0-40 42-40t42 40q0 34-42 34T18 60z" fill="#7a5d78" /><path d="M32 74q4-18 28-18t28 18q-6 20-28 20T32 74z" fill="#cdb0c0" />
        <path d="M16 46q0-36 44-36t44 36z" fill="#ffb92e" /><path d="M10 46h100v9H10z" fill="#ffd978" /><path d="M52 11h16v35H52z" fill="#ffd978" /><circle cx="60" cy="34" r="9" fill="#fff" />
        <ellipse cx="60" cy="68" rx="10" ry="7.4" fill="#ff7d8a" /><path className="mouth" d="M50 81q10 6 20 0-1 8-10 8t-10-8z" fill="#8f2f1f" strokeWidth="2.6" /><path d="M36 72l-14-3M36 78l-13 4M84 72l14-3M84 78l13 4" strokeWidth="2.6" />
      </g>
      <circle cx="41" cy="63" r="4.2" fill={ink} /><circle cx="79" cy="63" r="4.2" fill={ink} /><circle cx="42.4" cy="61.4" r="1.6" fill="#fff" /><circle cx="80.4" cy="61.4" r="1.6" fill="#fff" />
    </svg>
  );
}

/** Drizzle: a small, serious rain cloud. Sunshine gives her a headache. */
export function Drizzle({ talking = false }: { talking?: boolean }) {
  const ink = GLOOM;
  return (
    <svg className={`lumi drizzle${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M34 92l-5 14M54 94l-5 18M74 94l-5 14M92 90l-5 16" stroke={ink} strokeWidth="8" /><path d="M34 92l-5 14M54 94l-5 18M74 94l-5 14M92 90l-5 16" stroke="#8fd0ff" strokeWidth="3.6" />
        <path d="M28 92Q6 92 6 70q0-18 20-20Q28 18 58 18q28 0 34 26 22 2 22 24 0 24-24 24z" fill="#a397c4" /><path d="M28 50q4-22 28-23M94 54q12 2 12 14" fill="none" stroke="#cfc6e6" strokeWidth="5" />
        <path d="M44 97h32l-5 9 5 9-16-7-16 7 5-9z" fill="#fff" /><circle cx="60" cy="106" r="5" fill="#2a2038" />
        <path d="M34 52l16 5M86 52l-16 5" strokeWidth="5" />
        <path className="mouth" d="M52 82q8-6 16 0-1 6-8 6t-8-6z" fill="#5a2340" strokeWidth="2.8" />
      </g>
      <ellipse cx="44" cy="68" rx="7.4" ry="8" fill="#fff" stroke={ink} strokeWidth="3" /><ellipse cx="76" cy="68" rx="7.4" ry="8" fill="#fff" stroke={ink} strokeWidth="3" /><path d="M36 64q8-6 16 0v-6H36zM68 64q8-6 16 0v-6H68z" fill="#a397c4" /><circle cx="45" cy="69" r="3.8" fill={ink} /><circle cx="75" cy="69" r="3.8" fill={ink} /><circle cx="46.4" cy="67.4" r="1.4" fill="#fff" /><circle cx="76.4" cy="67.4" r="1.4" fill="#fff" />
    </svg>
  );
}

const ring = (n: number, draw: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => {
    const deg = (i * 360) / n;
    const p = at(deg, 73);
    return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${deg})`}>{draw(i)}</g>;
  });

/** Café theme: a full cup, seen from above. */
export function CupDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'cup', ink: CAFE, rim: '#fff6e6', face: ['#fffaf0', '#ffe2bd'], trim: <>{ring(10, () => <path d="M0 6Q-9-1-5-5T0-3q1-6 5-2T0 6z" fill="#e2452f" stroke={CAFE} strokeWidth="2" strokeLinejoin="round" />)}</> }} />;
}

/** Frost theme: a round shield with studs. */
export function ShieldDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'shield', ink: FROST, rim: '#8d97b8', face: ['#ffffff', '#dbe6fa'], trim: <>{ring(12, (i) => (i % 3 ? <circle r="4.4" fill="#ffd978" stroke={FROST} strokeWidth="2.2" /> : <path d="M0-8L7 0 0 8-7 0z" fill="#d8433a" stroke={FROST} strokeWidth="2.2" strokeLinejoin="round" />))}</> }} />;
}

/** Lab theme: electrons going round and round. */
export function AtomDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'atom', ink: LAB, rim: '#8f6bff', face: ['#ffffff', '#d9f7ec'], trim: <>{ring(12, (i) => <circle r={i % 2 ? 3.2 : 6} fill={i % 2 ? '#fff' : i % 4 ? '#ffd23f' : '#5ef0d0'} stroke={LAB} strokeWidth="2.2" />)}</> }} />;
}

/** Yard theme: the dial of a combination lock. */
export function LockDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'lock', ink: YARD, rim: '#56637c', face: ['#ffffff', '#d6e8fa'], trim: <>{ring(24, (i) => <path d={i % 4 ? 'M0-4V4' : 'M0-8V8'} stroke={i % 4 ? '#dfe8f5' : '#ffd23f'} strokeWidth={i % 4 ? 2.6 : 4.4} strokeLinecap="round" />)}</> }} />;
}

/** Gloom theme: a round stained-glass window. */
export function RoseDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'rose', ink: GLOOM, rim: '#3d3358', face: ['#fdfaff', '#ddd3ee'], trim: <>{ring(14, (i) => <path d="M0 8Q-8 0 0-8 8 0 0 8z" fill={['#d6f27a', '#c59bff', '#8fd0ff'][i % 3]} stroke={GLOOM} strokeWidth="2.2" strokeLinejoin="round" />)}</> }} />;
}
