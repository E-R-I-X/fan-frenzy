// Three worlds built like SpongeBob's: a place, and the things that live in it.
// Pizza (Teen Titans Go!), Bistro (Emily in Paris) and Lantern (From). All original drawings.

/** Pizza: a comic-book city by the bay at sunset, with a rooftop feast of waffles, burgers, burritos and pizza. */
export function PizzaScene({ uid }: { uid: string }) {
  const sky = `pzsky-${uid}`;
  const dots = `pzdot-${uid}`;
  const ink = '#2a1147';
  const towers: [number, number, number, string][] = [
    [-8, 150, 58, '#6a35b8'], [48, 116, 44, '#7d45cf'], [90, 160, 52, '#5c2ca6'], [140, 96, 40, '#7d45cf'], [178, 142, 56, '#6a35b8'],
    [232, 112, 40, '#5c2ca6'], [270, 154, 54, '#7d45cf'], [322, 88, 44, '#6a35b8'], [364, 138, 50, '#5c2ca6'], [412, 108, 42, '#7d45cf'], [452, 148, 40, '#6a35b8'],
  ];
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff4fa0" />
          <stop offset=".55" stopColor="#ff8b4a" />
          <stop offset="1" stopColor="#ffd34d" />
        </linearGradient>
        <pattern id={dots} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2.6" fill="#fff" opacity=".28" />
          <circle cx="12" cy="12" r="2.6" fill="#fff" opacity=".28" />
        </pattern>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <rect width="480" height="170" fill={`url(#${dots})`} />
      <circle cx="240" cy="150" r="62" fill="#fff3b8" stroke={ink} strokeWidth="4" />
      {towers.map(([x, y, w, c], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height="130" fill={c} stroke={ink} strokeWidth="3.5" />
          {Array.from({ length: 6 }, (_, k) => (
            <rect key={k} x={x + 9 + (k % 2) * (w / 2 - 4)} y={y + 12 + Math.floor(k / 2) * 22} width="9" height="12" fill={(i + k) % 3 ? '#ffe27a' : '#3d1c78'} />
          ))}
        </g>
      ))}
      <path d="M0 226h480v40H0z" fill="#1fb6c9" stroke={ink} strokeWidth="4" />
      <path d="M16 240h34M92 236h26M168 242h40M260 236h30M330 243h36M412 237h30" stroke="#a9f1f0" strokeWidth="4" strokeLinecap="round" />
      <path d="M-6 262h492v64H-6z" fill="#4a2590" stroke={ink} strokeWidth="5" />
      <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
        {/* waffles */}
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <ellipse cx="66" cy={250 - k * 15} rx="48" ry="15" fill={k % 2 ? '#f2b04a' : '#e79a34'} />
            <path d={`M34 ${246 - k * 15}l64 8M46 ${240 - k * 15}l50 18M52 ${262 - k * 15}l40-24M30 ${254 - k * 15}l34-17`} fill="none" stroke="#a85f16" strokeWidth="2.4" />
          </g>
        ))}
        <path d="M34 216c10-14 58-14 66 0 2 10-6 8-8 20-3 9-11 5-11-3-4-9-10-3-12 3-4 10-13 6-12-3-2-9-20-4-23-17z" fill="#8a4210" strokeWidth="3.4" />
        <path d="M55 208l20-3 3 12-20 4z" fill="#fff3a3" strokeWidth="3" />
        {/* burger */}
        <g transform="translate(372 178)">
          <path d="M0 74q34 12 78 0l-2-14H2z" fill="#e99a3a" />
          <path d="M-5 62q10-12 20-4t20 0 20 0 20 0 10 0l-2 8H-2z" fill="#5fcf4a" strokeWidth="3.2" />
          <rect x="-3" y="44" width="84" height="15" rx="7" fill="#7a3a1a" />
          <path d="M2 45h74l-16 12-12-12z" fill="#ffd23f" strokeWidth="3.2" />
          <path d="M-2 42C2 4 76 4 80 42z" fill="#f2b04a" />
          <path d="M20 26l6-3M38 18h7M56 25l6 3M31 33l6-1M50 34l6 1" stroke="#fff3cf" strokeLinecap="round" />
        </g>
        {/* pizza flying past */}
        <g transform="translate(300 160) rotate(24)">
          <path d="M-34-22Q0-42 34-22L2 44z" fill="#ffd23f" />
          <path d="M-38-24Q0-50 38-24l-5 11Q0-34-33-13z" fill="#d9822b" />
          <circle cx="-8" cy="-10" r="6.5" fill="#e8452c" strokeWidth="3" />
          <circle cx="12" cy="-6" r="6.5" fill="#e8452c" strokeWidth="3" />
          <circle cx="2" cy="14" r="6" fill="#e8452c" strokeWidth="3" />
        </g>
        {/* burrito */}
        <g transform="translate(150 214) rotate(-18)">
          <rect x="-34" y="-16" width="70" height="32" rx="16" fill="#f7dca4" />
          <path d="M4-17h20a16 16 0 0 1 0 33H4z" fill="#ff5c8a" />
          <path d="M-22-6q8 6 16 0M-26 5q8 5 14 1" fill="none" stroke="#c98f3e" strokeWidth="2.6" />
        </g>
      </g>
      <g fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round"><path d="M336 132l14-10M342 150l18-4M330 118l6-14" /></g>
    </svg>
  );
}

/** Bistro: a sunny Paris street corner, with a striped awning, window boxes and a little table for two. */
export function BistroScene({ uid }: { uid: string }) {
  const sky = `bssky-${uid}`;
  const ink = '#3a1626';
  const house = (x: number, w: number, y: number, wall: string, key: number) => (
    <g key={key}>
      <path d={`M${x} ${y}l10-40h${w - 20}l10 40z`} fill="#6f86a8" stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x={x + w / 2 - 9} y={y - 31} width="18" height="25" rx="9" fill="#fff6dc" stroke={ink} strokeWidth="3" />
      <rect x={x} y={y} width={w} height="200" fill={wall} stroke={ink} strokeWidth="3.5" />
      {[0, 1].map((r) =>
        [0.27, 0.73].map((f) => (
          <g key={`${r}${f}`}>
            <rect x={x + w * f - 10} y={y + 12 + r * 48} width="20" height="31" rx="3" fill="#bfe3f5" stroke={ink} strokeWidth="3" />
            <path d={`M${x + w * f} ${y + 13 + r * 48}v30`} stroke={ink} strokeWidth="2.4" />
            <g stroke={ink} strokeWidth="2.4">
              {[-9, 0, 9].map((d) => (
                <circle key={d} cx={x + w * f + d} cy={y + 43 + r * 48} r="5.4" fill={d ? '#ff5c8a' : '#ff9ab8'} />
              ))}
            </g>
          </g>
        )),
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7ecbf2" />
          <stop offset="1" stopColor="#e9f8ff" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <g fill="#fff"><path d="M150 60c4-18 32-20 38-4 16-6 28 12 14 20h-60c-14-2-10-18 8-16z" /><path d="M262 104c3-13 24-15 29-3 12-4 21 9 10 15h-45c-10-2-7-14 6-12z" /></g>
      {[house(-24, 104, 118, '#fdeccb', 1), house(80, 92, 92, '#fbdcc6', 2), house(172, 84, 132, '#fff2d9', 3)]}
      {/* the bistro on the corner */}
      <rect x="258" y="72" width="240" height="200" fill="#c2304a" stroke={ink} strokeWidth="4" />
      <rect x="276" y="184" width="86" height="80" fill="#ffe9b0" stroke={ink} strokeWidth="4" />
      <rect x="376" y="184" width="54" height="86" fill="#8c1f36" stroke={ink} strokeWidth="4" />
      <rect x="384" y="192" width="38" height="46" fill="#ffe9b0" stroke={ink} strokeWidth="3" />
      <path d="M319 184v80M276 214h86" stroke={ink} strokeWidth="3" />
      <rect x="290" y="92" width="160" height="34" rx="6" fill="#fff6e6" stroke={ink} strokeWidth="4" />
      <path d="M310 109h26M344 109h42M394 109h36" stroke="#c2304a" strokeWidth="7" strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${254 + i * 26} 146h26v34q-13 17-26 0z`} fill={i % 2 ? '#fff' : '#ff5c72'} stroke={ink} strokeWidth="3.4" strokeLinejoin="round" />
      ))}
      <path d="M250 146h242" stroke={ink} strokeWidth="6" />
      {/* the street */}
      <path d="M-6 262h492v64H-6z" fill="#e2cfc0" stroke={ink} strokeWidth="5" />
      <path d="M30 284h60M130 296h70M250 282h60M350 298h70" stroke="#c4aa98" strokeWidth="5" strokeLinecap="round" />
      {/* table for two */}
      <g stroke={ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M46 268l6-46q22-14 32 0l4 46M50 244h36" fill="none" strokeWidth="6" />
        <path d="M176 268l-6-46q-22-14-32 0l-4 46M172 244h-36" fill="none" strokeWidth="6" />
        <path d="M112 212v58M92 272h40" strokeWidth="7" />
        <ellipse cx="112" cy="210" rx="44" ry="10" fill="#fffaf2" />
        <path d="M82 184h24q0 22-12 22t-12-22zM106 188q9 2 2 11" fill="#fff" />
        <path d="M118 204q2-15 16-13t14 13q-7-4-10 0-4-5-9-1-5-4-11 1z" fill="#e79a34" strokeWidth="3.2" />
        <path d="M88 176q-4-7 0-12M97 176q-4-7 0-12" fill="none" stroke="#fff" strokeWidth="3.4" />
      </g>
      {/* a lamp post with a basket of flowers */}
      <g stroke={ink} strokeLinejoin="round">
        <path d="M222 268v-128" strokeWidth="9" /><path d="M222 268v-128" stroke="#2f7a5c" strokeWidth="4" />
        <path d="M210 140l4-30h16l4 30z" fill="#fff3b8" strokeWidth="4" /><path d="M208 110h28l-14-12z" fill="#2f7a5c" strokeWidth="4" />
        <circle cx="210" cy="172" r="10" fill="#ff5c8a" strokeWidth="3.4" /><circle cx="234" cy="172" r="10" fill="#ff9ab8" strokeWidth="3.4" /><circle cx="222" cy="180" r="11" fill="#ffd23f" strokeWidth="3.4" />
      </g>
    </svg>
  );
}

/** Lantern: a small town after dark, with one warm diner, a fallen tree on the road, crows and a wall of forest. */
export function LanternScene({ uid }: { uid: string }) {
  const sky = `lnsky-${uid}`;
  const glow = `lnglow-${uid}`;
  const ink = '#071a1c';
  const pines = (y: number, h: number, step: number, fill: string, off: number) =>
    Array.from({ length: Math.ceil(520 / step) }, (_, i) => {
      const x = i * step - off;
      const t = h + ((i * 37) % 34);
      return <path key={i} d={`M${x} ${y}l${step * 0.34} ${-t * 0.42}h${-step * 0.12}l${step * 0.26} ${-t * 0.34}h${-step * 0.1}l${step * 0.24} ${-t * 0.3} ${step * 0.24} ${t * 0.3}h${-step * 0.1}l${step * 0.26} ${t * 0.34}h${-step * 0.12}l${step * 0.34} ${t * 0.42}z`} fill={fill} />;
    });
  const crow = (x: number, y: number, k: number) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${k} ${Math.abs(k)})`} fill={ink}>
      <path d="M-15 1Q-8-14 7-13q5-8 13-4l9 4-9 3Q17 4 2 5l-16 7z" />
      <circle cx="17" cy="-12" r="1.8" fill="#ffd98a" />
      <path d="M2 5v6M7 4v7" stroke={ink} strokeWidth="2" />
    </g>
  );
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b2c33" />
          <stop offset="1" stopColor="#2f7a78" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffcf6b" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffcf6b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${sky})`} />
      <circle cx="70" cy="182" r="27" fill="#f3f0d2" opacity=".95" />
      <path d="M40 192q28-9 60 0M42 176q16 5 32 0" stroke="#2a6d6d" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".8" />
      {pines(262, 130, 46, '#14484c', 20)}
      {pines(266, 92, 38, '#0c3238', 8)}
      {/* eyes between the trees: just curious crows, probably */}
      <g fill="#ffd98a" opacity=".9"><circle cx="196" cy="214" r="2.6" /><circle cx="206" cy="214" r="2.6" /><circle cx="42" cy="222" r="2.4" /><circle cx="51" cy="222" r="2.4" /></g>
      {/* the diner */}
      <circle cx="358" cy="212" r="120" fill={`url(#${glow})`} />
      <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
        <rect x="282" y="184" width="156" height="82" fill="#d8573c" />
        <path d="M274 184h172l-10-20H284z" fill="#f2e3bf" />
        <rect x="294" y="200" width="60" height="34" fill="#ffdf8c" />
        <rect x="398" y="200" width="30" height="34" fill="#ffdf8c" />
        <rect x="362" y="198" width="28" height="68" fill="#7e2a1f" />
        <rect x="367" y="204" width="18" height="24" fill="#ffdf8c" strokeWidth="3" />
        <path d="M324 200v34" strokeWidth="3" />
        <path d="M322 164v-16h76v16z" fill="#1d5a5c" />
      </g>
      <path d="M334 156h14M354 156h20M380 156h8" stroke="#ffdf8c" strokeWidth="5" strokeLinecap="round" />
      {/* the wire */}
      <path d="M232 262V122M220 132h24" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M-4 118q120 26 236 14 130 24 252-6" fill="none" stroke={ink} strokeWidth="3" />
      {[crow(150, 126, 1.05), crow(186, 124, -0.9), crow(268, 130, 0.95)]}
      {/* the road, and what's blocking it */}
      <path d="M-6 262h492v64H-6z" fill="#23383b" stroke={ink} strokeWidth="5" />
      <path d="M20 296h50M110 296h50M200 296h50M290 296h50M380 296h50" stroke="#f2d27a" strokeWidth="6" strokeLinecap="round" />
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M-8 252L170 238M60 246l-14-30M96 243l16-34M130 241l4-26M46 216l-14-8M112 209l14-10" stroke={ink} strokeWidth="27" />
        <path d="M-8 252L170 238" stroke="#7a5137" strokeWidth="18" />
        <path d="M60 246l-14-30M96 243l16-34M130 241l4-26M46 216l-14-8M112 209l14-10" stroke={ink} strokeWidth="13" />
        <path d="M60 246l-14-30M96 243l16-34M130 241l4-26M46 216l-14-8M112 209l14-10" stroke="#7a5137" strokeWidth="6" />
        <path d="M14 248l30-3M66 250l34-3M120 241l26-2" stroke="#a87650" strokeWidth="3.4" />
        <ellipse cx="170" cy="238" rx="7" ry="10" fill="#d9ab78" stroke={ink} strokeWidth="4" />
      </g>
    </svg>
  );
}
