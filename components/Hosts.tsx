// Original host characters for the Attack on Titan, Barbie, Vampire Diaries, Game Shakers, Thundermans,
// Victorious, Henry Danger and Miraculous quizzes. None of them comes from the shows.
// Each has a `mouth` that moves while the host is talking (see .lumi.talking in globals.css).

/** Kestrel: a scout falcon in a red scarf. */
export function Kestrel({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi kestrel${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#1f2328" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 70c-14 4-18 22-10 30 8-2 16-10 20-20zM98 70c14 4 18 22 10 30-8-2-16-10-20-20z" fill="#7a4f2c" />
        <ellipse cx="60" cy="74" rx="34" ry="36" fill="#9a6a3e" />
        <ellipse cx="60" cy="84" rx="20" ry="22" fill="#f3e6cc" stroke="none" />
        <path d="M48 92l4 5 4-5M60 98l4 5 4-5M54 80l4 5 4-5" fill="none" stroke="#b08d57" strokeWidth="2.5" />
        <circle cx="60" cy="42" r="28" fill="#9a6a3e" />
        <path d="M38 40c6-14 38-14 44 0-4 10-12 14-22 14s-18-4-22-14z" fill="#f3e6cc" stroke="none" />
        <circle cx="49" cy="40" r="7" fill="#fff" />
        <circle cx="71" cy="40" r="7" fill="#fff" />
        <circle cx="50" cy="41" r="3.5" fill="#1f2328" stroke="none" />
        <circle cx="72" cy="41" r="3.5" fill="#1f2328" stroke="none" />
        <path d="M40 30l14 4M80 30l-14 4" fill="none" />
        <path d="M54 46h12l-6 9z" fill="#ffb02e" />
        <path className="mouth" d="M56 56h8l-4 5z" fill="#c98a3c" strokeWidth="2.5" />
        <path d="M34 64c16 8 36 8 52 0l-2 8c-16 6-32 6-48 0z" fill="#d6342c" />
        <path d="M70 70l8 18-8 2-6-16z" fill="#d6342c" />
      </g>
    </svg>
  );
}

/** Glimmer: a butterfly fairy with a tiny crown. */
export function Glimmer({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi glimmer${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#4a2350" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M46 60C30 28 4 26 4 46c0 18 22 26 42 18zM74 60c16-32 42-34 42-14 0 18-22 26-42 18z" fill="#ff8fc0" />
        <path d="M46 70c-22 0-36 12-30 26 6 12 24 6 32-16zM74 70c22 0 36 12 30 26-6 12-24 6-32-16z" fill="#c86bd6" />
        <circle cx="22" cy="44" r="5" fill="#fff" stroke="none" />
        <circle cx="98" cy="44" r="5" fill="#fff" stroke="none" />
        <path d="M52 30c-4-10-10-16-16-18M68 30c4-10 10-16 16-18" fill="none" />
        <circle cx="36" cy="12" r="4" fill="#ffd23f" />
        <circle cx="84" cy="12" r="4" fill="#ffd23f" />
        <rect x="50" y="62" width="20" height="44" rx="10" fill="#ffb3d4" />
        <circle cx="60" cy="50" r="22" fill="#ffe3ef" />
        <path d="M48 30l4 8 8-10 8 10 4-8v10H48z" fill="#ffd23f" strokeWidth="2.5" />
        <circle cx="52" cy="50" r="3.5" fill="#4a2350" stroke="none" />
        <circle cx="68" cy="50" r="3.5" fill="#4a2350" stroke="none" />
        <circle cx="53" cy="49" r="1.2" fill="#fff" stroke="none" />
        <circle cx="69" cy="49" r="1.2" fill="#fff" stroke="none" />
        <ellipse cx="46" cy="57" rx="4.5" ry="2.5" fill="#ff6fa5" opacity=".5" stroke="none" />
        <ellipse cx="74" cy="57" rx="4.5" ry="2.5" fill="#ff6fa5" opacity=".5" stroke="none" />
        <path className="mouth" d="M54 58q6 7 12 0z" fill="#4a2350" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/** Corvin: a dapper crow with a monocle and a crimson bow tie. */
export function Corvin({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi corvin${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#0b0a10" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M20 74c-12 8-12 26-2 30 8-4 14-14 16-24zM100 74c12 8 12 26 2 30-8-4-14-14-16-24z" fill="#1c1a26" />
        <ellipse cx="60" cy="78" rx="32" ry="34" fill="#2a2638" />
        <path d="M44 90c6 8 26 8 32 0" fill="none" stroke="#4b4466" strokeWidth="2.5" />
        <circle cx="60" cy="42" r="27" fill="#2a2638" />
        <path d="M40 26c4-10 12-14 18-14-2 4-2 8 0 10" fill="#2a2638" />
        <circle cx="49" cy="40" r="7" fill="#ffcf5a" />
        <circle cx="71" cy="40" r="7" fill="#ffcf5a" />
        <circle cx="50" cy="40" r="3.2" fill="#0b0a10" stroke="none" />
        <circle cx="72" cy="40" r="3.2" fill="#0b0a10" stroke="none" />
        <circle cx="71" cy="40" r="11" fill="none" stroke="#c9b37a" strokeWidth="2.5" />
        <path d="M82 44c4 8 4 16 2 22" fill="none" stroke="#c9b37a" strokeWidth="1.8" />
        <path d="M50 48l10-2 10 2-10 12z" fill="#8f97a3" />
        <path className="mouth" d="M53 52h14l-7 6z" fill="#5d6470" strokeWidth="2" />
        <path d="M46 70l14 6-14 6zM74 70l-14 6 14 6z" fill="#8b1e2f" />
        <circle cx="60" cy="76" r="3.5" fill="#b8263b" />
      </g>
    </svg>
  );
}

/** Bitsy: a little pixel robot with a screen for a face. */
export function Bitsy({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi bitsy${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#1b1233" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M60 22V10" fill="none" />
        <circle cx="60" cy="9" r="6" fill="#ff5cc8" />
        <path d="M38 98l-14 8M82 98l14 8" fill="none" />
        <rect x="36" y="86" width="48" height="26" rx="8" fill="#7b5cff" />
        <circle cx="52" cy="99" r="3.5" fill="#ffe14d" />
        <circle cx="68" cy="99" r="3.5" fill="#5ef0ff" />
        <rect x="13" y="44" width="10" height="20" rx="3" fill="#ffe14d" />
        <rect x="97" y="44" width="10" height="20" rx="3" fill="#ffe14d" />
        <rect x="22" y="22" width="76" height="64" rx="16" fill="#9a86ff" />
        <rect x="31" y="31" width="58" height="46" rx="9" fill="#1b1233" />
        <rect x="41" y="41" width="11" height="11" fill="#5ef0ff" stroke="none" />
        <rect x="68" y="41" width="11" height="11" fill="#5ef0ff" stroke="none" />
        <rect className="mouth" x="49" y="60" width="22" height="8" rx="2" fill="#ff5cc8" stroke="none" />
      </g>
    </svg>
  );
}

/** Zap: a lightning bolt with a tiny red cape. */
export function Zap({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi zap${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#13203a" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M44 44C24 50 12 70 8 94q10-6 18 2 6-10 16-6l12-30z" fill="#e23b2e" />
        <path d="M74 4L22 66h30l-12 50 58-70H66L84 4z" fill="#ffd23f" />
        <path d="M70 12L40 50" fill="none" stroke="#fff" strokeWidth="4" opacity=".7" />
        <circle cx="50" cy="54" r="6" fill="#fff" />
        <circle cx="68" cy="54" r="6" fill="#fff" />
        <circle cx="51" cy="55" r="2.8" fill="#13203a" stroke="none" />
        <circle cx="69" cy="55" r="2.8" fill="#13203a" stroke="none" />
        <path d="M43 45l10 3M75 45l-10 3" fill="none" />
        <path className="mouth" d="M53 64q6 7 12 0z" fill="#13203a" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/** Encore: a stage spotlight in a little top hat. */
export function Encore({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi encore${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#2a0f1a" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M60 98v12M42 112h36" fill="none" />
        <path d="M20 58v18q0 22 40 22t40-22V58" fill="none" strokeWidth="11" />
        <path d="M20 58v18q0 22 40 22t40-22V58" fill="none" stroke="#c9b37a" strokeWidth="5" />
        <circle cx="60" cy="58" r="38" fill="#3a2430" />
        <circle cx="60" cy="58" r="28" fill="#fff1c4" />
        <path d="M98 26l12-8M102 38l14-2M94 16l6-12" fill="none" stroke="#ffcf5a" strokeWidth="4" />
        <circle cx="50" cy="54" r="4" fill="#2a0f1a" stroke="none" />
        <circle cx="70" cy="54" r="4" fill="#2a0f1a" stroke="none" />
        <circle cx="51.4" cy="52.6" r="1.4" fill="#fff" stroke="none" />
        <circle cx="71.4" cy="52.6" r="1.4" fill="#fff" stroke="none" />
        <ellipse cx="44" cy="63" rx="4.5" ry="2.5" fill="#ff8fb0" opacity=".6" stroke="none" />
        <ellipse cx="76" cy="63" rx="4.5" ry="2.5" fill="#ff8fb0" opacity=".6" stroke="none" />
        <path className="mouth" d="M53 64q7 8 14 0z" fill="#a3123f" strokeWidth="2.5" />
        <rect x="44" y="4" width="32" height="16" rx="2" fill="#2a0f1a" />
        <rect x="44" y="14" width="32" height="5" fill="#a3123f" stroke="none" />
        <path d="M36 22h48" fill="none" strokeWidth="5" />
      </g>
    </svg>
  );
}

/** Gadget: a round hover drone with two rotors. */
export function Gadget({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi gadget${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#0d1b24" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M38 44L24 24M82 44l14-20" fill="none" />
        <ellipse className="rotor" cx="22" cy="20" rx="18" ry="5" fill="#cfe9ee" />
        <ellipse className="rotor" cx="98" cy="20" rx="18" ry="5" fill="#cfe9ee" />
        <circle cx="60" cy="66" r="36" fill="#4fe3c1" />
        <path d="M30 80q30 18 60 0" fill="none" stroke="#2bb39a" strokeWidth="4" />
        <rect x="32" y="44" width="56" height="26" rx="13" fill="#0d1b24" />
        <circle cx="48" cy="57" r="6" fill="#bff8ff" stroke="none" />
        <circle cx="72" cy="57" r="6" fill="#bff8ff" stroke="none" />
        <circle cx="49.5" cy="55.5" r="2" fill="#fff" stroke="none" />
        <circle cx="73.5" cy="55.5" r="2" fill="#fff" stroke="none" />
        <path className="mouth" d="M53 80q7 7 14 0z" fill="#0d1b24" strokeWidth="2.5" />
        <path d="M60 30V22" fill="none" />
        <circle className="alarm" cx="60" cy="19" r="5" fill="#ff4b3e" />
        <path d="M30 96l-6 10M90 96l6 10" fill="none" />
      </g>
    </svg>
  );
}

/** Mimi: a strawberry macaron in a little beret. */
export function Mimi({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi mimi${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#2b1630" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="60" cy="90" rx="44" ry="16" fill="#ff8fb8" />
        <rect x="20" y="66" width="80" height="20" rx="10" fill="#fff4e6" />
        <ellipse cx="60" cy="58" rx="44" ry="24" fill="#ffb3d1" />
        <path d="M30 48c8-8 20-12 32-12" fill="none" stroke="#fff" strokeWidth="4" opacity=".7" />
        <circle cx="46" cy="60" r="4.2" fill="#2b1630" stroke="none" />
        <circle cx="74" cy="60" r="4.2" fill="#2b1630" stroke="none" />
        <circle cx="47.4" cy="58.6" r="1.4" fill="#fff" stroke="none" />
        <circle cx="75.4" cy="58.6" r="1.4" fill="#fff" stroke="none" />
        <ellipse cx="36" cy="68" rx="5" ry="2.6" fill="#ff5c8a" opacity=".55" stroke="none" />
        <ellipse cx="84" cy="68" rx="5" ry="2.6" fill="#ff5c8a" opacity=".55" stroke="none" />
        <path className="mouth" d="M53 72q7 8 14 0z" fill="#d6336c" strokeWidth="2.5" />
        <path d="M34 30c4-14 44-18 54-4 2 6-6 10-28 10s-30-1-26-6z" fill="#3b2a5e" />
        <path d="M62 20l2-8" fill="none" />
      </g>
    </svg>
  );
}

/** Pip: a referee's whistle on a lanyard. */
export function Pip({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi pip${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#12172b" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M30 30C34 10 70 6 84 24" fill="none" stroke="#e23b2e" strokeWidth="6" />
        <path d="M64 46h44a8 8 0 0 1 0 16H84" fill="#c9d1db" />
        <circle cx="54" cy="70" r="38" fill="#e6ebf2" />
        <circle cx="54" cy="70" r="24" fill="#f7f9ff" stroke="none" />
        <circle cx="38" cy="46" r="7" fill="#c9d1db" />
        <circle cx="44" cy="66" r="4.2" fill="#12172b" stroke="none" />
        <circle cx="64" cy="66" r="4.2" fill="#12172b" stroke="none" />
        <circle cx="45.4" cy="64.6" r="1.4" fill="#fff" stroke="none" />
        <circle cx="65.4" cy="64.6" r="1.4" fill="#fff" stroke="none" />
        <ellipse cx="36" cy="78" rx="5" ry="2.6" fill="#ff8fa3" opacity=".6" stroke="none" />
        <ellipse cx="72" cy="78" rx="5" ry="2.6" fill="#ff8fa3" opacity=".6" stroke="none" />
        <path className="mouth" d="M47 79q7 8 14 0z" fill="#12172b" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/** Jules: a shiny silver cup with big handles. */
export function Jules({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi jules${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#0e1a33" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M34 20C6 20 2 56 30 62M86 20c28 0 32 36 4 42" fill="none" strokeWidth="11" />
        <path d="M34 20C6 20 2 56 30 62M86 20c28 0 32 36 4 42" fill="none" stroke="#e6ebf2" strokeWidth="5" />
        <path d="M30 10h60v34c0 22-13 36-30 36S30 66 30 44z" fill="#e6ebf2" />
        <path d="M40 16v26" fill="none" stroke="#fff" strokeWidth="5" opacity=".8" />
        <circle cx="50" cy="40" r="4.2" fill="#0e1a33" stroke="none" />
        <circle cx="70" cy="40" r="4.2" fill="#0e1a33" stroke="none" />
        <circle cx="51.4" cy="38.6" r="1.4" fill="#fff" stroke="none" />
        <circle cx="71.4" cy="38.6" r="1.4" fill="#fff" stroke="none" />
        <path className="mouth" d="M53 52q7 8 14 0z" fill="#0e1a33" strokeWidth="2.5" />
        <path d="M52 80h16v12H52z" fill="#c9d1db" />
        <path d="M36 92h48l6 20H30z" fill="#1d3a8a" />
        <path d="M50 100l2 4 4 .5-3 2.6.8 4-3.8-2-3.8 2 .8-4-3-2.6 4-.5z" fill="#ffe27a" strokeWidth="1.5" />
        <path d="M70 100l2 4 4 .5-3 2.6.8 4-3.8-2-3.8 2 .8-4-3-2.6 4-.5z" fill="#ffe27a" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/** Kix: a speedy football boot with studs. */
export function Kix({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi kix${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#2a1608" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 30h30l8 20c14 2 36 6 50 14 10 6 12 14 10 20-1 4-4 6-8 6H18c-6 0-8-4-8-8V38c0-5 2-8 4-8z" fill="#ff6b5b" />
        <path d="M14 90h98" fill="none" />
        <path d="M50 52l8-8M60 55l8-8M70 58l8-8" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M14 72c30 2 60 2 96 0" fill="none" stroke="#ffd23f" strokeWidth="5" />
        <rect x="20" y="94" width="8" height="10" rx="2" fill="#2a1608" />
        <rect x="42" y="94" width="8" height="10" rx="2" fill="#2a1608" />
        <rect x="74" y="94" width="8" height="10" rx="2" fill="#2a1608" />
        <rect x="96" y="94" width="8" height="10" rx="2" fill="#2a1608" />
        <circle cx="24" cy="48" r="4.2" fill="#2a1608" stroke="none" />
        <circle cx="40" cy="48" r="4.2" fill="#2a1608" stroke="none" />
        <circle cx="25.4" cy="46.6" r="1.4" fill="#fff" stroke="none" />
        <circle cx="41.4" cy="46.6" r="1.4" fill="#fff" stroke="none" />
        <path className="mouth" d="M26 58q6 7 12 0z" fill="#2a1608" strokeWidth="2.5" />
        <path d="M2 50h6M0 60h8M2 70h6" fill="none" stroke="#2a1608" strokeWidth="2.5" opacity=".5" />
      </g>
    </svg>
  );
}

/** Bola: a cheerful football. */
export function Bola({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi bola${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#0f2a14" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="60" cy="62" r="50" fill="#fff" />
        <path d="M60 14l10 8-4 12H54l-4-12z" fill="#0f2a14" />
        <path d="M14 50l10-4 8 8-2 12-10 2zM106 50l-10-4-8 8 2 12 10 2z" fill="#0f2a14" />
        <path d="M34 98l4-10h12l4 8-8 8zM86 98l-4-10H70l-4 8 8 8z" fill="#0f2a14" />
        <circle cx="48" cy="60" r="4.2" fill="#0f2a14" stroke="none" />
        <circle cx="72" cy="60" r="4.2" fill="#0f2a14" stroke="none" />
        <circle cx="49.4" cy="58.6" r="1.4" fill="#fff" stroke="none" />
        <circle cx="73.4" cy="58.6" r="1.4" fill="#fff" stroke="none" />
        <ellipse cx="40" cy="72" rx="5" ry="2.6" fill="#ff8fa3" opacity=".6" stroke="none" />
        <ellipse cx="80" cy="72" rx="5" ry="2.6" fill="#ff8fa3" opacity=".6" stroke="none" />
        <path className="mouth" d="M53 72q7 9 14 0z" fill="#e23b2e" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/** Spark: a little golden star in a domino mask and a red cape (the Marvel films). */
export function Spark({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi spark${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#1b1033" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M34 70c-10 14-12 30-6 40 10-2 22-10 32-18 10 8 22 16 32 18 6-10 4-26-6-40z" fill="#e23636" />
        <path d="M60 10l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z" fill="#ffd23f" />
        <path d="M48 24l4-8" fill="none" stroke="#fff" strokeWidth="4" opacity=".7" />
        <path d="M34 50c8-6 18-8 26-4 8-4 18-2 26 4-2 8-8 12-14 12-6 0-10-4-12-6-2 2-6 6-12 6s-12-4-14-12z" fill="#2a1463" />
        <ellipse cx="48" cy="53" rx="5" ry="4" fill="#fff" stroke="none" />
        <ellipse cx="72" cy="53" rx="5" ry="4" fill="#fff" stroke="none" />
        <circle cx="49" cy="53.5" r="2.2" fill="#1b1033" stroke="none" />
        <circle cx="73" cy="53.5" r="2.2" fill="#1b1033" stroke="none" />
        <ellipse cx="42" cy="66" rx="4.5" ry="2.4" fill="#ff8a5c" opacity=".55" stroke="none" />
        <ellipse cx="78" cy="66" rx="4.5" ry="2.4" fill="#ff8a5c" opacity=".55" stroke="none" />
        <path className="mouth" d="M53 68q7 8 14 0z" fill="#b8282a" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/** Quill: a small owl in a pointed hat and a striped scarf (hosts the Harry Potter quiz). */
export function Quill({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi quill${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#1d1830" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M24 72c-12 6-14 22-6 28 8-2 14-10 16-20zM96 72c12 6 14 22 6 28-8-2-14-10-16-20z" fill="#6b5a7e" />
        <ellipse cx="60" cy="78" rx="34" ry="34" fill="#8a76a0" />
        <ellipse cx="60" cy="88" rx="20" ry="20" fill="#efe4d0" stroke="none" />
        <path d="M50 86q4 4 8 0M62 86q4 4 8 0M56 96q4 4 8 0" fill="none" stroke="#b9a487" strokeWidth="2.5" />
        <circle cx="60" cy="50" r="28" fill="#8a76a0" />
        <circle cx="48" cy="50" r="11" fill="#fff8e6" />
        <circle cx="72" cy="50" r="11" fill="#fff8e6" />
        <circle cx="49" cy="51" r="5" fill="#1d1830" stroke="none" />
        <circle cx="71" cy="51" r="5" fill="#1d1830" stroke="none" />
        <circle cx="50.6" cy="49.4" r="1.6" fill="#fff" stroke="none" />
        <circle cx="72.6" cy="49.4" r="1.6" fill="#fff" stroke="none" />
        <path d="M55 58h10l-5 7z" fill="#ffb02e" />
        <path className="mouth" d="M56 66q4 4 8 0z" fill="#c9752c" strokeWidth="2.5" />
        <path d="M36 70c16 8 32 8 48 0l-2 9c-14 6-30 6-44 0z" fill="#7b2d6e" />
        <path d="M44 74l2 8M56 76v8M68 76v8M78 73l-2 8" fill="none" stroke="#f2c14e" strokeWidth="3" />
        <path d="M74 78l8 18-8 2-5-16z" fill="#7b2d6e" />
        <path d="M34 30q26-8 52 0l-26-28z" fill="#3d2f5c" />
        <path d="M30 31q30-10 60 0" fill="none" strokeWidth="5" />
        <path d="M62 12l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#f2c14e" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/** Static: a retro walkie-talkie with a glowing antenna (hosts the Stranger Things quiz). */
export function Static({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi static${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#1a1020" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M76 30V6" fill="none" strokeWidth="6" />
        <circle cx="76" cy="6" r="5" fill="#ff3b3b" />
        <rect x="30" y="26" width="60" height="88" rx="12" fill="#ffcf3b" />
        <rect x="38" y="34" width="44" height="34" rx="6" fill="#2a1f2c" />
        <circle cx="50" cy="50" r="5" fill="#9cf0a8" stroke="none" />
        <circle cx="70" cy="50" r="5" fill="#9cf0a8" stroke="none" />
        <circle cx="51.6" cy="48.4" r="1.6" fill="#fff" stroke="none" />
        <circle cx="71.6" cy="48.4" r="1.6" fill="#fff" stroke="none" />
        <path className="mouth" d="M53 58q7 6 14 0z" fill="#9cf0a8" strokeWidth="2" />
        <g fill="none" strokeWidth="3">
          <path d="M42 80h36M42 88h36M42 96h36M42 104h36" />
        </g>
        <rect x="88" y="40" width="8" height="22" rx="3" fill="#d6342c" />
        <path d="M14 46q-6 10 0 20M6 40q-10 16 0 32" fill="none" stroke="#ff3b3b" strokeWidth="3" opacity=".8" />
      </g>
    </svg>
  );
}

/** Sprinkles: a cupcake with a cherry on top (hosts the Sam & Cat quiz). */
export function Sprinkles({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi sprinkles${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#3a1530" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M26 66h68l-10 46H36z" fill="#ff5fa2" />
        <path d="M40 66l4 46M54 66l2 46M66 66l-2 46M80 66l-4 46" fill="none" stroke="#d63c82" strokeWidth="3" />
        <circle cx="49" cy="86" r="4" fill="#3a1530" stroke="none" />
        <circle cx="71" cy="86" r="4" fill="#3a1530" stroke="none" />
        <circle cx="50.4" cy="84.6" r="1.4" fill="#fff" stroke="none" />
        <circle cx="72.4" cy="84.6" r="1.4" fill="#fff" stroke="none" />
        <ellipse cx="42" cy="94" rx="4.5" ry="2.5" fill="#fff" opacity=".5" stroke="none" />
        <ellipse cx="78" cy="94" rx="4.5" ry="2.5" fill="#fff" opacity=".5" stroke="none" />
        <path className="mouth" d="M53 94q7 8 14 0z" fill="#a3123f" strokeWidth="2.5" />
        <path d="M20 68q-6-22 18-26q-2-18 22-18q24 0 22 18q24 4 18 26z" fill="#fff4f8" />
        <path d="M36 52q12 6 24 0q12 6 24 0" fill="none" stroke="#f3d2e0" strokeWidth="3" />
        <circle cx="60" cy="16" r="9" fill="#e0213b" />
        <path d="M60 7q4-6 12-6" fill="none" strokeWidth="3" />
        <circle cx="57" cy="13" r="2.5" fill="#fff" opacity=".7" stroke="none" />
      </g>
      <g stroke="none">
        <rect x="34" y="50" width="7" height="3" rx="1.5" fill="#5ec8ff" transform="rotate(-30 37 51)" />
        <rect x="76" y="46" width="7" height="3" rx="1.5" fill="#ffd23f" transform="rotate(25 79 47)" />
        <rect x="58" y="36" width="7" height="3" rx="1.5" fill="#7be07b" transform="rotate(-10 61 37)" />
        <rect x="44" y="38" width="7" height="3" rx="1.5" fill="#c77dff" transform="rotate(40 47 39)" />
        <rect x="84" y="58" width="7" height="3" rx="1.5" fill="#ff8a3b" transform="rotate(-20 87 59)" />
      </g>
    </svg>
  );
}

/** Sister Bea: a warm, sharp-eyed nun with a gold cross (hosts The Body quiz). */
export function Bea({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi bea${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#0f211b" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M28 116c-2-22 4-36 14-42h36c10 6 16 20 14 42z" fill="#2b3a55"/>
      <path d="M60 6C34 6 22 26 24 52c1 14-2 24-8 32 12 6 24 4 30-2h28c6 6 18 8 30 2-6-8-9-18-8-32C98 26 86 6 60 6z" fill="#2b3a55"/>
      <path d="M60 17c-19 0-28 13-28 32 0 20 11 33 28 33s28-13 28-33c0-19-9-32-28-32z" fill="#fffaf0"/>
      <path d="M60 30c-13 0-20 8-20 22 0 15 8 24 20 24s20-9 20-24c0-14-7-22-20-22z" fill="#c98a5e"/>
      <path d="M38 82q22 16 44 0l4 12q-26 14-52 0z" fill="#fffaf0"/>
      <path d="M49 43q4-3 7 0M64 43q4-3 7 0" fill="none" strokeWidth="2.6"/>
      <g stroke="none"><circle cx="52" cy="53" r="4.4" fill="#0f211b"/><circle cx="68" cy="53" r="4.4" fill="#0f211b"/><circle cx="53.8" cy="51" r="1.7" fill="#fff"/><circle cx="69.8" cy="51" r="1.7" fill="#fff"/></g>
      <path className="mouth" d="M53 63q7 7 14 0z" fill="#8f2f45" strokeWidth="2.2"/>
      <g stroke="none" fill="#e4577c" opacity=".45"><circle cx="46" cy="61" r="3.6"/><circle cx="74" cy="61" r="3.6"/></g>
      <path d="M60 98v16M54 103.5h12" stroke="#0f211b" strokeWidth="8"/><path d="M60 98v16M54 103.5h12" stroke="#ffd23f" strokeWidth="4"/>
      </g>
    </svg>
  );
}
