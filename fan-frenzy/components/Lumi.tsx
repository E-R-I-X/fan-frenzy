/** Lumi, the original anglerfish host. Her glowing lure is a microphone. */
export default function Lumi({ talking = false }: { talking?: boolean }) {
  return (
    <svg className={`lumi${talking ? ' talking' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#0e2a47" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M58 34C58 18 70 8 86 8" fill="none" />
        <g className="lure">
          <circle cx="90" cy="10" r="14" fill="#fff3a6" opacity=".45" stroke="none" />
          <rect x="82" y="2" width="16" height="20" rx="8" fill="#ffd23f" />
          <path d="M84 9h12M84 15h12" fill="none" strokeWidth="2" />
        </g>
        <path d="M14 66l-12-14v32z" fill="#2fb3c9" />
        <path d="M24 66c0-24 18-36 40-36s44 14 44 38-20 38-44 38-40-14-40-40z" fill="#2fb3c9" />
        <path d="M40 92c10 8 30 10 46 2" fill="none" stroke="#bff3ff" strokeWidth="5" opacity=".7" />
        <path d="M64 104l-6 12 16-8" fill="#1f8fa8" />
        <circle cx="74" cy="56" r="12" fill="#fff" />
        <circle cx="76" cy="57" r="5.5" fill="#0e2a47" stroke="none" />
        <circle cx="78" cy="54" r="2" fill="#fff" stroke="none" />
        <path className="mouth" d="M60 76q24 18 44-6" fill="#0e2a47" />
        <path d="M66 79l3 6 3-4 3 6 3-5 3 5 3-6 3 4 3-7" fill="#fff" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
