// Hosts for the three newest worlds: Pep, Colette and Wick. Original characters.

/** Pep: a slice of pizza who is sure that a mask and a cape make a superhero (hosts Teen Titans Go!). */
export function Pep({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi pep${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#2a1147" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M34 34C12 58 8 88 12 110q12-9 20 0 9-10 18-2l20 0q9-8 18 2 8-9 20 0C112 88 108 58 86 34z" fill="#2fc46b" />
        <path d="M20 34Q60 10 100 34L60 114z" fill="#ffd23f" />
        <path d="M14 34Q60-4 106 34q4 12-8 13Q60 24 22 47 10 46 14 34z" fill="#dd8a32" />
        <path d="M30 28q6-5 12-7M56 17h9M78 21q6 2 11 6" fill="none" stroke="#ffd08a" />
        <circle cx="46" cy="88" r="0" />
        <circle cx="62" cy="97" r="5.5" fill="#e8452c" strokeWidth="2.6" />
        <path d="M27 47q33-13 66 0 0 17-15 19-11 1-18-9-7 10-18 9-15-2-15-19z" fill="#7d3fe0" />
        <ellipse cx="44" cy="54" rx="8.5" ry="7.5" fill="#fff" strokeWidth="2.8" />
        <ellipse cx="76" cy="54" rx="8.5" ry="7.5" fill="#fff" strokeWidth="2.8" />
        <path className="mouth" d="M48 72q12 6 24 0-2 15-12 15T48 72z" fill="#8a1f33" strokeWidth="2.8" />
      </g>
      <circle cx="46" cy="55" r="4" fill="#2a1147" />
      <circle cx="78" cy="55" r="4" fill="#2a1147" />
    </svg>
  );
}

/** Colette: a poodle with a red scarf, very big sunglasses and opinions about everything (hosts Emily in Paris). */
export function Colette({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi colette${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#3a1626" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M30 118q2-24 14-30h32q12 6 14 30z" fill="#fff" />
        <path d="M13 62a12 12 0 0 1 3-21 12 12 0 0 1 19-4l2 44a13 13 0 0 1-19 3 12 12 0 0 1-5-22z" fill="#ffc2d4" />
        <path d="M107 62a12 12 0 0 0-3-21 12 12 0 0 0-19-4l-2 44a13 13 0 0 0 19 3 12 12 0 0 0 5-22z" fill="#ffc2d4" />
        <path d="M34 52Q34 30 60 30t26 22v18q0 24-26 24T34 70z" fill="#fff" />
        <path d="M35 36a12 12 0 0 1 4-19 14 14 0 0 1 20-10 14 14 0 0 1 22 10 12 12 0 0 1 4 19q-6 7-14 3-10 6-20 1-10 4-16-4z" fill="#ffc2d4" />
        <path d="M29 48h62q3 0 3 4-2 16-16 16-12 0-15-12h-6q-3 12-15 12-14 0-16-16 0-4 3-4z" fill="#3a1626" />
        <path d="M46 72q-4 8 2 12 8 4 12-1 4 5 12 1 6-4 2-12-14-7-28 0z" fill="#fff" />
        <path d="M54 69h12q0 7-6 7t-6-7z" fill="#3a1626" strokeWidth="2.4" />
        <path className="mouth" d="M53 84q7 4 14 0-1 9-7 9t-7-9z" fill="#c2304a" strokeWidth="2.6" />
        <path d="M34 96q26 14 52 0l3 11q-29 15-58 0z" fill="#e23a52" />
        <path d="M76 104l14 14H76l-8-10z" fill="#e23a52" />
      </g>
      <path d="M37 53l9 9M70 53l9 9" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}

/** Wick: a small storm lantern who never lets the light go out (hosts From). */
export function Wick({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi wick${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="66" r="52" fill="#ffcf6b" opacity=".3" />
      <g stroke="#071a1c" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M30 56C24 18 40 6 60 6s36 12 30 50" fill="none" strokeWidth="9" />
        <path d="M30 56C24 18 40 6 60 6s36 12 30 50" fill="none" stroke="#c9d6d2" strokeWidth="3.6" />
        <path d="M46 30h28l8 12H38z" fill="#d8573c" />
        <rect x="52" y="20" width="16" height="11" rx="4" fill="#d8573c" />
        <path d="M36 42h48q9 24 0 52H36q-9-28 0-52z" fill="#ffe9a8" />
        <path d="M60 45c16 15 21 25 18 34-3 10-10 13-18 13s-15-3-18-13c-3-9 2-19 18-34z" fill="#ffb52e" strokeWidth="2.8" />
        <path d="M32 94h56l6 18H26z" fill="#d8573c" />
        <path d="M34 60l-6 0M92 60h-6" />
      </g>
      <ellipse cx="51" cy="70" rx="5" ry="6" fill="#071a1c" />
      <ellipse cx="69" cy="70" rx="5" ry="6" fill="#071a1c" />
      <circle cx="53" cy="67.5" r="1.9" fill="#fff" />
      <circle cx="71" cy="67.5" r="1.9" fill="#fff" />
      <path className="mouth" d="M53 80q7 4 14 0-1 8-7 8t-7-8z" fill="#8f2f1f" stroke="#071a1c" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M45 50q-6 14-3 32" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" fill="none" opacity=".8" />
    </svg>
  );
}
