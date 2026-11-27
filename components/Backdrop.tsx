import type { ThemeId } from '@/lib/types';

/** Full-screen background for each theme. The hub's sunburst is pure CSS (see .bg-hub). */
export default function Backdrop({ theme }: { theme: ThemeId | 'hub' }) {
  if (theme === 'hub') return <div className="bg-hub" aria-hidden="true" />;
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
