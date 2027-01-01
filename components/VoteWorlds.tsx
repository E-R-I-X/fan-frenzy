// The three worlds players voted for: a hidden ninja village (Naruto), a loft web-show studio (iCarly) and a
// street court at sunset (NBA basketball). All original drawings: no characters, badges, logos or sets from any of them.
import type React from 'react';
import { Dial, at, type DialProps } from './Dial';

const NINJA = '#1d2a33';
const STUDIO = '#26104a';
const COURT = '#2a1630';

/** A village in the bamboo at sunrise, behind a big red gate. */
export function BambooScene({ uid }: { uid: string }) {
  const sky = `bbsky-${uid}`;
  const ink = NINJA;
  const house = (x: number, y: number, k: number, wall: string) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${k})`} stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 40h84v56H8z" fill={wall} /><path d="M-14 44q18-4 26-26h76q8 22 26 26-64 10-128 0z" fill="#3b6f8f" />
      <path d="M20 6h60q4 12 12 16H8q8-4 12-16z" fill="#4b86a8" /><path d="M36 60h28v36H36z" fill="#8a4b2f" /><path d="M50 60v36M36 78h28" strokeWidth="3" />
      <path d="M14 56h14v16H14zM72 56h14v16H72z" fill="#ffe08a" strokeWidth="4" />
    </g>
  );
  const bamboo = (x: number, h: number, w = 13) => (
    <g key={`b${x}`} stroke={ink} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x} 326V${326 - h}h${w}V326z`} fill="#6cbf5a" />
      {[0.2, 0.42, 0.64, 0.84].map((t) => <path key={t} d={`M${x - 2} ${326 - h * t}h${w + 4}`} strokeWidth="5" />)}
      <path d={`M${x + w} ${326 - h * 0.84}q26-22 44-4-24 12-44 4zM${x} ${326 - h * 0.64}q-26-18-42 2 24 10 42-2zM${x + w} ${326 - h * 0.42}q24-16 38 4-22 8-38-4z`} fill="#4aa252" strokeWidth="4" />
    </g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd6d0" /><stop offset=".6" stopColor="#ffe3a8" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="356" cy="72" r="40" fill="#ff6b4a" stroke={ink} strokeWidth="5" />
      <g stroke={ink} strokeWidth="5" strokeLinejoin="round">
        <path d="M-10 190L70 58l34 44 30-34 96 122z" fill="#5f9e8f" /><path d="M70 58l-20 33 16 8 10-10 14 12 5-10z" fill="#fff" />
        <path d="M250 196l90-84 46 36 40-28 70 76z" fill="#4c8a7d" />
      </g>
      <path d="M-10 178q120-30 250-6t250-4v160H-10z" fill="#8fce72" stroke={ink} strokeWidth="5" />
      {house(40, 104, 0.86, '#fff0cf')}{house(350, 112, 0.84, '#ffe0c2')}
      <path d="M196 330q10-90 30-128h28q20 38 30 128z" fill="#f4d9a0" stroke={ink} strokeWidth="5" />
      {/* the gate */}
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M172 224V88h20v136zM288 224V88h20v136z" fill="#e2452f" />
        <path d="M158 110h164v17H158z" fill="#e2452f" /><path d="M136 62q104 22 208 0l8 22q-112 24-224 0z" fill="#2f5f7d" /><path d="M150 84q90 16 180 0v12q-90 14-180 0z" fill="#e2452f" />
        <path d="M222 92h36v40h-36z" fill="#fff6dc" /><path d="M240 97l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#2f5f7d" strokeWidth="3" /><circle cx="240" cy="112" r="2.6" fill="#fff6dc" strokeWidth="2" />
        <path d="M166 218h32v12h-32zM282 218h32v12h-32z" fill="#7c8a8f" />
        <path d="M182 128v10M298 128v10" /><ellipse cx="182" cy="152" rx="12" ry="14" fill="#ffb23e" /><ellipse cx="298" cy="152" rx="12" ry="14" fill="#ffb23e" />
      </g>
      {bamboo(8, 250)}{bamboo(34, 180, 11)}{bamboo(454, 262)}{bamboo(432, 176, 11)}
      <g fill="#ffb3c7" stroke={ink} strokeWidth="3"><path d="M120 44q10-8 14 2-8 8-14-2zM280 34q10-8 14 2-8 8-14-2zM404 138q10-8 14 2-8 8-14-2zM150 250q10-8 14 2-8 8-14-2zM330 262q10-8 14 2-8 8-14-2z" /></g>
    </svg>
  );
}

/** A loft where three friends could film anything: lights, screens, a beanbag and a big record lamp. */
export function WebcamScene({ uid }: { uid: string }) {
  const wall = `wcwall-${uid}`;
  const ink = STUDIO;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={wall} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a3ff0" /><stop offset="1" stopColor="#ff5fa8" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${wall})`} />
      <g stroke="#fff" strokeWidth="3" opacity=".16"><path d="M0 40h480M0 80h480M0 120h480M0 160h480M0 200h480M40 0v40M120 0v40M200 0v40M280 0v40M360 0v40M440 0v40M80 40v40M160 40v40M240 40v40M320 40v40M400 40v40M40 80v40M120 80v40M200 80v40M280 80v40M360 80v40M440 80v40M80 120v40M160 120v40M320 120v40M400 120v40" /></g>
      <path d="M-6 8q80 44 164 12t164 0 164-12" fill="none" stroke={ink} strokeWidth="4.5" />
      {[[28, 22, '#ffe34d'], [76, 31, '#5ef0d0'], [124, 29, '#ff8f5a'], [172, 17, '#8fd0ff'], [220, 14, '#ffe34d'], [268, 27, '#5ef0d0'], [316, 22, '#ff8f5a'], [364, 18, '#8fd0ff'], [412, 19, '#ffe34d'], [456, 12, '#5ef0d0']].map(([x, y, f]) => <circle key={x} cx={x as number} cy={(y as number) + 8} r="8" fill={f as string} stroke={ink} strokeWidth="4" />)}
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        {/* the screens */}
        <path d="M152 52h176v108H152z" fill="#1c0c3a" /><path d="M164 64h152v84H164z" fill="#3ce0d2" /><path d="M222 84v44l38-22z" fill="#fff" />
        <path d="M240 160v20M206 184h68" />
        <path d="M44 70h84v58H44z" fill="#1c0c3a" transform="rotate(-5 86 99)" /><path d="M54 80h64v38H54z" fill="#ffe34d" transform="rotate(-5 86 99)" /><path d="M70 108q16 12 32-3" fill="none" strokeWidth="5" /><circle cx="75" cy="94" r="3" fill={ink} /><circle cx="97" cy="92" r="3" fill={ink} />
        <path d="M352 66h84v58h-84z" fill="#1c0c3a" transform="rotate(5 394 95)" /><path d="M362 76h64v38h-64z" fill="#ff8f5a" transform="rotate(5 394 95)" /><path d="M396 108q-26-16-12-26 8-4 12 4 4-8 12-4 14 10-12 26z" fill="#fff" strokeWidth="4" />
        {/* floor */}
        <path d="M-8 212h496v116H-8z" fill="#3b1a78" /><ellipse cx="240" cy="270" rx="176" ry="36" fill="#5ef0d0" /><ellipse cx="240" cy="270" rx="122" ry="23" fill="#ffe34d" />
        {/* camera on legs */}
        <path d="M402 262V186M402 196l-32 84M402 196l32 84" strokeWidth="7" /><path d="M366 146h62v42h-62z" fill="#ff4d6d" /><path d="M366 156l-26-10v42l26-10z" fill="#fff" /><circle cx="384" cy="138" r="13" fill="#fff" /><circle cx="412" cy="138" r="13" fill="#fff" /><circle cx="416" cy="176" r="4" fill="#ffe34d" strokeWidth="3" />
        {/* beanbag and a lamp */}
        <path d="M34 262q-8-50 34-64 20-16 34 4 34 18 24 60-46 16-92 0z" fill="#ff8f5a" /><path d="M72 198q-4 30-24 52M92 200q2 30 22 54" fill="none" strokeWidth="4" />
        <path d="M150 262v-70" strokeWidth="6" /><path d="M134 192l8-26h16l8 26z" fill="#ffe34d" /><path d="M136 264h28" strokeWidth="7" />
      </g>
    </svg>
  );
}

/** A street court at sunset, with one shot already in the air. */
export function CourtScene({ uid }: { uid: string }) {
  const sky = `ctsky-${uid}`;
  const ink = COURT;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3e6fd8" /><stop offset=".45" stopColor="#f58aa0" /><stop offset=".72" stopColor="#ffc46b" /></linearGradient></defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="330" cy="150" r="46" fill="#ffe08a" stroke={ink} strokeWidth="5" />
      <g stroke={ink} strokeWidth="5" strokeLinejoin="round" fill="#8a4a86">
        <path d="M-6 220V120h46v-26h40v46h34V84h50v60h42v-30h44v106zM262 220V136h40v-34h46v52h36V96h46v44h60v80z" />
      </g>
      <g fill="#ffe08a"><path d="M8 134h10v12H8zM24 134h10v12H24zM52 108h10v12H52zM52 130h10v12H52zM126 98h10v12h-10zM144 98h10v12h-10zM126 120h10v12h-10zM214 130h10v12h-10zM276 148h10v12h-10zM314 116h10v12h-10zM330 116h10v12h-10zM398 110h10v12h-10zM398 132h10v12h-10zM444 154h10v12h-10z" /></g>
      <g stroke={ink} strokeWidth="2.6" opacity=".5"><path d="M0 172l48 48M30 172l48 48M60 172l48 48M90 172l48 48M120 172l48 48M150 172l48 48M180 172l48 48M210 172l48 48M240 172l48 48M270 172l48 48M300 172l48 48M330 172l48 48M360 172l48 48M390 172l48 48M420 172l48 48M450 172l48 48M48 172L0 220M78 172l-48 48M108 172l-48 48M138 172l-48 48M168 172l-48 48M198 172l-48 48M228 172l-48 48M258 172l-48 48M288 172l-48 48M318 172l-48 48M348 172l-48 48M378 172l-48 48M408 172l-48 48M438 172l-48 48M468 172l-48 48" /></g>
      <path d="M-6 172h492M-6 218h492" stroke={ink} strokeWidth="5" />
      <path d="M-6 218h492v110H-6z" fill="#e0713c" stroke={ink} strokeWidth="5" />
      <path d="M90 330l56-76h188l56 76M146 254q94-50 188 0M-6 240h492" fill="none" stroke="#fff3dc" strokeWidth="6" />
      {/* hoop */}
      <g stroke={ink} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M84 262V96" strokeWidth="15" /><path d="M84 262V96" stroke="#4aa8d8" strokeWidth="6" /><path d="M84 110l34-16" strokeWidth="9" />
        <path d="M112 36h108v78H112z" fill="#fff" /><path d="M146 66h40v32h-40z" fill="none" stroke="#e8402f" strokeWidth="6" />
        <path d="M140 116l8 42 12-10 8 12 8-12 12 10 8-42z" fill="#fff" fillOpacity=".8" strokeWidth="4" /><path d="M150 116l16 32M182 116l-16 32M140 130l20 18M194 130l-20 18" strokeWidth="3" /><ellipse cx="167" cy="115" rx="31" ry="7" fill="none" stroke="#e8402f" strokeWidth="8" />
      </g>
      {/* the shot */}
      <path d="M214 66q66-34 124 22" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 15" />
      <g transform="translate(246 62)" stroke={ink} strokeWidth="5"><circle r="25" fill="#ff8a3d" /><path d="M-25 0h50M0-25v50M-17-18q14 18 0 36M17-18q-14 18 0 36" fill="none" strokeWidth="4" /></g>
    </svg>
  );
}

const float = (n: number, a: number, b: number, sec: number) =>
  Array.from({ length: n }, (_, i) => {
    const s = a + ((i * 37) % b);
    return <span key={i} style={{ left: `${(i * 53 + 7) % 97}%`, width: s, height: s, animationDuration: `${sec + ((i * 7) % 11)}s`, animationDelay: `-${(i * 23) % 22}s` }} />;
  });

export function BambooMorning() {
  const stalk = (x: number, w: number) => (
    <g key={x} stroke={NINJA} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"><path d={`M${x} 430V-10h${w}v440z`} fill="#6cbf5a" />{[50, 140, 230, 320].map((y) => <path key={y} d={`M${x - 3} ${y}h${w + 6}`} strokeWidth="6" />)}<path d={`M${x + w} 140q30-28 54-6-28 16-54 6zM${x + w} 320q28-24 50-4-26 14-50 4z`} fill="#4aa252" /></g>
  );
  return (
    <div className="bamboo-bg" aria-hidden="true">
      <div className="petals">{float(16, 9, 8, 18)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420">{stalk(8, 22)}{stalk(46, 17)}</svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g transform="translate(130 0) scale(-1 1)">{stalk(8, 22)}{stalk(46, 17)}</g></svg>
    </div>
  );
}

export function StudioWall() {
  return (
    <div className="webcam-bg" aria-hidden="true">
      <div className="reactions">{float(18, 14, 16, 16)}</div>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={STUDIO} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M50 430V150M50 200l-44 230M50 200l44 230" strokeWidth="9" /><path d="M8 84h84v60H8z" fill="#ff4d6d" /><circle cx="32" cy="70" r="18" fill="#fff" /><circle cx="70" cy="70" r="18" fill="#fff" /><circle cx="50" cy="114" r="17" fill="#5ef0d0" /></g></svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g stroke={STUDIO} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M74 430V150" strokeWidth="9" /><path d="M40 430h70" strokeWidth="11" /><path d="M36 150l18-70h40l18 70z" fill="#ffe34d" /></g></svg>
    </div>
  );
}

export function StreetCourt() {
  return (
    <div className="court-bg" aria-hidden="true">
      <div className="embers">{float(14, 5, 5, 17)}</div>
      <svg className="courtlines" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice"><path d="M0 60h1200v240H0z" fill="#e0713c" /><path d="M0 60h1200M330 300l80-150h380l80 150M410 150q190-90 380 0" fill="none" stroke="#fff3dc" strokeWidth="8" /></svg>
      <svg className="roofs rl" viewBox="0 0 130 420"><g stroke={COURT} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M14 430V60" strokeWidth="18" /><path d="M14 430V60" stroke="#4aa8d8" strokeWidth="7" /><path d="M26 30h74v92H26z" fill="#fff" /><path d="M48 62h32v36H48z" fill="none" stroke="#e8402f" /><path d="M46 126l8 46 20-12 20 12 8-46z" fill="#fff" fillOpacity=".8" strokeWidth="4" /><path d="M42 124h66" stroke="#e8402f" strokeWidth="10" /></g></svg>
      <svg className="roofs rr" viewBox="0 0 130 420"><g stroke={COURT} strokeWidth="6"><circle cx="80" cy="384" r="44" fill="#ff8a3d" /><path d="M36 384h88M80 340v88M50 352q26 32 0 64M110 352q-26 32 0 64" fill="none" strokeWidth="5" /></g></svg>
    </div>
  );
}

/** Mochi: a red panda who is almost a ninja. Almost. */
export function Mochi({ talking = false }: { talking?: boolean }) {
  const ink = NINJA;
  return (
    <svg className={`lumi mochi${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M88 98q28 2 22-26-6-12-16-4 4 12-8 18z" fill="#e0693a" /><path d="M110 78l-12 2M107 90l-12-3" strokeWidth="5" stroke="#8a3518" />
        <path d="M34 112q-2-30 26-30t26 30z" fill="#35618a" /><path d="M46 84l28 28M74 84l-28 28" stroke="#ffd23f" strokeWidth="5" />
        <path d="M24 40Q12 12 34 14q12 4 14 16zM96 40q12-28-10-26-12 4-14 16z" fill="#fff" /><path d="M29 34q-4-12 6-11 5 3 6 9zM91 34q4-12-6-11-5 3-6 9z" fill="#8a3518" strokeWidth="2.6" />
        <path d="M18 56q0-32 42-32t42 32q0 34-42 34T18 56z" fill="#e0693a" />
        <path d="M22 66q10-10 22-4 6 8 16 8t16-8q12-6 22 4-6 24-38 24T22 66z" fill="#fff" />
        <path d="M19 46q41-17 82 0l-1 11q-40-15-80 0z" fill="#35618a" /><path d="M46 37h28v13q-14-3-28 0z" fill="#dfe8ec" strokeWidth="3" /><path d="M54 44l6-4 6 4" fill="none" strokeWidth="2.6" />
        <path d="M100 50l16-8-4 12 6 6-17 0z" fill="#35618a" />
        <path d="M54 68h12l-6 6z" fill={ink} /><path className="mouth" d="M50 77q10 6 20 0-1 9-10 9t-10-9z" fill="#8f2f1f" strokeWidth="2.6" />
      </g>
      <ellipse cx="41" cy="62" rx="5" ry="6" fill={ink} /><ellipse cx="79" cy="62" rx="5" ry="6" fill={ink} /><circle cx="43" cy="60" r="1.9" fill="#fff" /><circle cx="81" cy="60" r="1.9" fill="#fff" /><circle cx="31" cy="73" r="4" fill="#ff9a8a" opacity=".8" /><circle cx="89" cy="73" r="4" fill="#ff9a8a" opacity=".8" />
    </svg>
  );
}

/** Blip: a webcam with headphones who thinks everything is going live. */
export function Blip({ talking = false }: { talking?: boolean }) {
  const ink = STUDIO;
  return (
    <svg className={`lumi blip${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M46 92h28l6 18H40z" fill="#8f6bff" /><path d="M32 112h56" strokeWidth="7" />
        <path d="M18 54Q18 10 60 10t42 44" fill="none" strokeWidth="11" /><path d="M18 54Q18 10 60 10t42 44" fill="none" stroke="#ffe34d" strokeWidth="4.4" />
        <rect x="20" y="20" width="80" height="76" rx="30" fill="#fff" />
        <rect x="30" y="32" width="60" height="52" rx="22" fill="#2b1560" />
        <rect x="8" y="44" width="18" height="32" rx="8" fill="#ff4d6d" /><rect x="94" y="44" width="18" height="32" rx="8" fill="#ff4d6d" />
        <path className="mouth" d="M49 66q11 7 22 0-1 11-11 11t-11-11z" fill="#ff8fb4" stroke="#5ef0d0" strokeWidth="2.6" />
      </g>
      <circle cx="47" cy="53" r="7.5" fill="#5ef0d0" /><circle cx="73" cy="53" r="7.5" fill="#5ef0d0" /><circle cx="48.5" cy="54" r="3.6" fill="#2b1560" /><circle cx="74.5" cy="54" r="3.6" fill="#2b1560" /><circle cx="50" cy="51.6" r="1.7" fill="#fff" /><circle cx="76" cy="51.6" r="1.7" fill="#fff" />
      <circle cx="60" cy="26" r="4" fill="#ff4d6d" stroke={ink} strokeWidth="2.4" />
    </svg>
  );
}

/** Stretch: a giraffe who has never needed to jump. */
export function Stretch({ talking = false }: { talking?: boolean }) {
  const ink = COURT;
  return (
    <svg className={`lumi stretch${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke={ink} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M44 64q-2 24-6 50h44q-4-26-6-50z" fill="#ffc94d" /><path d="M48 76q8-4 10 4-4 8-10 2zM66 84q8-2 8 6-6 4-9-1z" fill="#b8692c" strokeWidth="2.4" />
        <path d="M30 114q2-18 14-20 16 10 32 0 12 2 14 20z" fill="#3e6fd8" /><path d="M46 95q14 9 28 0" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M46 24V10M74 24V10" strokeWidth="6" /><circle cx="46" cy="9" r="5.5" fill="#b8692c" /><circle cx="74" cy="9" r="5.5" fill="#b8692c" />
        <path d="M30 36Q10 28 10 42q6 10 22 6zM90 36q20-8 20 6-6 10-22 6z" fill="#ffc94d" />
        <path d="M28 42q0-22 32-22t32 22q0 10-6 18-2 18-26 18T34 60q-6-8-6-18z" fill="#ffc94d" />
        <path d="M34 60q8-8 26-8t26 8q-2 18-26 18T34 60z" fill="#ffeac0" />
        <path d="M30 32q30-13 60 0l1 10q-31-12-62 0z" fill="#e8402f" /><path d="M31 36q29-12 58 0" fill="none" stroke="#fff" strokeWidth="2.6" />
        <path className="mouth" d="M50 66q10 6 20 0-1 9-10 9t-10-9z" fill="#8f2f1f" strokeWidth="2.6" />
      </g>
      <ellipse cx="44" cy="49" rx="4.8" ry="6" fill={ink} /><ellipse cx="76" cy="49" rx="4.8" ry="6" fill={ink} /><circle cx="45.8" cy="47" r="1.9" fill="#fff" /><circle cx="77.8" cy="47" r="1.9" fill="#fff" /><circle cx="54" cy="60" r="1.8" fill={ink} /><circle cx="66" cy="60" r="1.8" fill={ink} />
    </svg>
  );
}

const dots = (n: number, draw: (i: number, deg: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => {
    const deg = (i * 360) / n;
    const p = at(deg, 73);
    return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${deg})`}>{draw(i, deg)}</g>;
  });

/** Bamboo theme: a paper umbrella seen from above. */
export function UmbrellaDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'umbrella', ink: NINJA, rim: '#e2452f', face: ['#fffaf0', '#ffe3b8'], trim: <>{dots(16, (i) => <path d={i % 2 ? 'M0-9V9' : 'M-5 5Q0-9 5 5z'} fill="#ffd98a" stroke={NINJA} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />)}</> }} />;
}

/** Studio theme: a ring light. */
export function RingLightDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'ringlight', ink: STUDIO, rim: '#8f6bff', face: ['#ffffff', '#e4dcff'], trim: <>{dots(14, (i) => <circle r="4.6" fill={i % 2 ? '#fff' : '#ffe34d'} stroke={STUDIO} strokeWidth="2.2" />)}</> }} />;
}

/** Court theme: looking down into the hoop. */
export function HoopDial(props: DialProps) {
  return <Dial {...props} look={{ id: 'hoop', ink: COURT, rim: '#e8402f', face: ['#fffaf0', '#ffdcb0'], trim: <>{dots(12, () => <path d="M-6 8L0-4 6 8" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />)}</> }} />;
}
