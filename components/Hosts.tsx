// Original host characters for the Attack on Titan, Barbie and Vampire Diaries quizzes.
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
