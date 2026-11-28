import type { CSSProperties } from 'react';
import type { ThemeId } from '@/lib/types';

/** Full-screen background for each theme. The hub's sunburst is pure CSS (see .bg-hub). */
export default function Backdrop({ theme }: { theme: ThemeId | 'hub' }) {
  if (theme === 'hub') return <div className="bg-hub" aria-hidden="true" />;
  if (theme === 'scroll') return <Dusk />;
  if (theme === 'wall') return <Walls />;
  if (theme === 'dream') return <Dreamy />;
  if (theme === 'night') return <Nightfall />;
  const bubbles = Array.from({ length: 14 }, (_, i) => {
    const size = 6 + ((i * 37) % 18);
    return (
      <span
        key={i}
        style={{
          left: `${(i * 71) % 100}%`,
          width: size,
          height: size,
          animationDuration: `${9 + ((i * 13) % 9)}s`,
          animationDelay: `-${(i * 29) % 14}s`,
        }}
      />
    );
  });
  return (
    <div className="sea" aria-hidden="true">
      <svg className="rays" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polygon points="10,0 20,0 38,100 16,100" />
        <polygon points="40,0 45,0 60,100 50,100" />
        <polygon points="66,0 76,0 98,100 80,100" />
      </svg>
      <div className="bubbles">{bubbles}</div>
      <svg className="kelp kl" viewBox="0 0 120 420">
        <g fill="none" strokeLinecap="round">
          <path d="M34 430C12 370 54 330 32 270S56 170 34 110 50 40 40 10" stroke="#0e2a47" strokeWidth="20" />
          <path d="M34 430C12 370 54 330 32 270S56 170 34 110 50 40 40 10" stroke="#1fb36e" strokeWidth="12" />
          <path d="M86 430c-18-50 18-80 0-130s16-70 4-110" stroke="#0e2a47" strokeWidth="18" />
          <path d="M86 430c-18-50 18-80 0-130s16-70 4-110" stroke="#2ccd84" strokeWidth="10" />
        </g>
      </svg>
      <svg className="kelp kr" viewBox="0 0 120 420">
        <g fill="none" strokeLinecap="round">
          <path d="M40 430C20 380 60 340 40 290S62 200 44 150" stroke="#0e2a47" strokeWidth="20" />
          <path d="M40 430C20 380 60 340 40 290S62 200 44 150" stroke="#1fb36e" strokeWidth="12" />
        </g>
      </svg>
    </div>
  );
}

/** The scroll theme: a dusk sky over misty peaks, with paper lanterns drifting up. */
function Dusk() {
  const lanterns = Array.from({ length: 11 }, (_, i) => {
    const w = 12 + ((i * 7) % 12);
    return (
      <span
        key={i}
        style={
          {
            left: `${(i * 67 + 5) % 96}%`,
            width: w,
            height: w * 1.25,
            animationDuration: `${20 + ((i * 11) % 14)}s`,
            animationDelay: `-${(i * 37) % 30}s`,
            '--dx': `${((i % 3) - 1) * 40}px`,
          } as CSSProperties
        }
      />
    );
  });
  return (
    <div className="dusk" aria-hidden="true">
      <div className="lanterns">{lanterns}</div>
      <svg className="peaks" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice">
        <path d="M0 210L120 90l110 90 150-150 140 130 130-110 150 140 140-100 130 120 130-60v250H0z" fill="#6b4c8a" opacity=".55" />
        <path d="M0 290l140-90 120 60 160-120 150 130 140-80 130 60 170-110 190 120v140H0z" fill="#3e2c66" opacity=".9" />
        <path d="M0 340q150-40 300-10t300-14 300 8 300-20v96H0z" fill="#241a3e" />
      </svg>
    </div>
  );
}

// Silhouettes for the Dreamland and Nightfall backdrops, drawn across the full 1200-wide strip.
const TOWERS = (() => {
  const hs = [130, 90, 170, 110, 150, 80, 140, 100, 160, 120, 95, 135];
  let d = 'M0 300V232';
  hs.forEach((h, i) => {
    const x = 20 + i * 100;
    d += `H${x}V${300 - h}L${x + 20} ${262 - h}L${x + 40} ${300 - h}V232`;
  });
  return `${d}H1200V300Z`;
})();
const PINES = (() => {
  const hs = [150, 110, 190, 130, 170, 100, 160, 140, 120, 180];
  let d = 'M-40 300';
  for (let i = 0, x = -30; x < 1240; i++, x += 46) {
    const h = hs[i % hs.length];
    d += `L${x} ${300 - h * 0.3}L${x + 24} ${300 - h}L${x + 48} ${300 - h * 0.3}`;
  }
  return `${d}L1240 300Z`;
})();

/** Walls theme: a pale dawn sky over a towering stone wall, with birds drifting past. */
function Walls() {
  const birds = Array.from({ length: 6 }, (_, i) => (
    <span
      key={i}
      style={{ top: `${8 + ((i * 13) % 30)}%`, animationDuration: `${26 + ((i * 7) % 16)}s`, animationDelay: `-${(i * 11) % 30}s`, transform: `scale(${0.7 + (i % 3) * 0.25})` }}
    />
  ));
  return (
    <div className="walls" aria-hidden="true">
      <div className="birds">{birds}</div>
      <svg className="stone" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice">
        <defs>
          <pattern id="bg-bricks" width="80" height="44" patternUnits="userSpaceOnUse">
            <rect width="80" height="44" fill="#b9ae9c" />
            <path d="M0 0h80M0 22h80M40 0v22M0 22v22M80 22v22" stroke="#8c8270" strokeWidth="3" fill="none" />
          </pattern>
        </defs>
        <rect y="20" width="1200" height="340" fill="url(#bg-bricks)" />
        <path d="M0 20h1200" stroke="#6e6556" strokeWidth="10" />
        <path d="M0 0h60v20H0zM100 0h60v20h-60zM200 0h60v20h-60zM300 0h60v20h-60zM400 0h60v20h-60zM500 0h60v20h-60zM600 0h60v20h-60zM700 0h60v20h-60zM800 0h60v20h-60zM900 0h60v20h-60zM1000 0h60v20h-60zM1100 0h60v20h-60z" fill="#a39886" />
      </svg>
    </div>
  );
}

/** Dreamland theme: a candy-coloured sky with twinkling sparkles and a castle on the horizon. */
function Dreamy() {
  const sparkles = Array.from({ length: 16 }, (_, i) => {
    const s = 10 + ((i * 7) % 14);
    return (
      <span
        key={i}
        style={{ left: `${(i * 61 + 7) % 97}%`, top: `${(i * 37 + 5) % 80}%`, width: s, height: s, animationDuration: `${2.4 + ((i * 3) % 5) * 0.6}s`, animationDelay: `-${(i * 5) % 7}s` }}
      />
    );
  });
  return (
    <div className="dreamy" aria-hidden="true">
      <div className="sparkles">{sparkles}</div>
      <svg className="towers" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <path d={TOWERS} fill="#fff" opacity=".45" />
        <path d="M0 300q300-50 600-10t600-10v20z" fill="#ffd0e6" />
      </svg>
    </div>
  );
}

/** Nightfall theme: a moonlit sky over a dark forest, with fog and crows. */
function Nightfall() {
  const crows = Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      style={{ top: `${10 + ((i * 17) % 28)}%`, animationDuration: `${22 + ((i * 9) % 14)}s`, animationDelay: `-${(i * 13) % 26}s`, transform: `scale(${0.7 + (i % 3) * 0.3})` }}
    />
  ));
  return (
    <div className="nightfall" aria-hidden="true">
      <div className="birds crows">{crows}</div>
      <svg className="pines" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
        <path d={PINES} fill="#0d0a14" />
      </svg>
      <div className="fog" />
    </div>
  );
}
