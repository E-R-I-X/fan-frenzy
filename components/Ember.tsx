/** Ember, the original paper-lantern spirit who hosts the Avatar quiz. Her little flame flickers while she talks. */
export default function Ember({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi ember${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#2a1d17" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path className="lure" d="M60 2c7 6 12 11 8 18-3 4-8 4-11 2 2-2 2-5 0-7-2 4-7 4-7 0 0-6 6-9 10-13z" fill="#ffd23f" />
        <rect x="40" y="20" width="40" height="10" rx="4" fill="#8a3a1c" />
        <path d="M20 66c0-23 17-37 40-37s40 14 40 37-17 37-40 37-40-14-40-37z" fill="#ff7a3c" />
        <ellipse cx="60" cy="68" rx="26" ry="27" fill="#ffb067" stroke="none" />
        <path d="M24 50q36 9 72 0M23 84q37 9 74 0" fill="none" strokeWidth="2.5" opacity=".55" />
        <ellipse cx="47" cy="63" rx="5" ry="6.5" fill="#2a1d17" stroke="none" />
        <ellipse cx="73" cy="63" rx="5" ry="6.5" fill="#2a1d17" stroke="none" />
        <circle cx="49" cy="61" r="1.8" fill="#fff" stroke="none" />
        <circle cx="75" cy="61" r="1.8" fill="#fff" stroke="none" />
        <ellipse cx="37" cy="74" rx="6" ry="3.5" fill="#ff4f4f" opacity=".45" stroke="none" />
        <ellipse cx="83" cy="74" rx="6" ry="3.5" fill="#ff4f4f" opacity=".45" stroke="none" />
        <path className="mouth" d="M50 75q10 13 20 0z" fill="#2a1d17" strokeWidth="2.5" />
        <rect x="44" y="99" width="32" height="9" rx="3" fill="#8a3a1c" />
        <path d="M60 108v10" fill="none" stroke="#c8502a" strokeWidth="4" />
      </g>
    </svg>
  );
}
