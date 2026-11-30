import Sprite from './Sprite';

/** Original underwater scene for the SpongeBob ticket and menu. `uid` keeps the gradient id unique on the page. */
export default function SeaScene({ uid }: { uid: string }) {
  const g = `sg-${uid}`;
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6ae6fa" />
          <stop offset="1" stopColor="#0b7cc4" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#${g})`} />
      <g fill="#fff" opacity=".18">
        <path d="M50 0h44l70 320h-64z" />
        <path d="M200 0h24l60 320h-40z" />
        <path d="M330 0h44l64 320h-60z" />
      </g>
      <path d="M0 248q40-40 80-12t90-22 100 12 110-22 100 22v100H0z" fill="#0a6aa8" opacity=".5" />
      <g fill="none" strokeLinecap="round">
        <path d="M40 330c-18-50 22-80 4-130s20-80 6-120" stroke="#0e2a47" strokeWidth="18" />
        <path d="M40 330c-18-50 22-80 4-130s20-80 6-120" stroke="#22c07a" strokeWidth="10" />
        <path d="M80 330c-14-40 16-60 2-100s14-50 4-80" stroke="#0e2a47" strokeWidth="15" />
        <path d="M80 330c-14-40 16-60 2-100s14-50 4-80" stroke="#30d68b" strokeWidth="8" />
        <path d="M448 330c-16-46 18-70 4-116s16-60 6-96" stroke="#0e2a47" strokeWidth="18" />
        <path d="M448 330c-16-46 18-70 4-116s16-60 6-96" stroke="#22c07a" strokeWidth="10" />
      </g>
      <path d="M0 272q120-34 240-8t240-16v80H0z" fill="#ffe29a" stroke="#0e2a47" strokeWidth="3" />
      <g fill="#f3c766">
        <ellipse cx="120" cy="290" rx="5" ry="2.5" />
        <ellipse cx="200" cy="302" rx="4" ry="2" />
        <ellipse cx="330" cy="286" rx="5" ry="2.5" />
        <ellipse cx="410" cy="300" rx="4" ry="2" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M380 284v-50m0 22l-22-26m22 12l20-30" stroke="#0e2a47" strokeWidth="17" />
        <path d="M380 284v-50m0 22l-22-26m22 12l20-30" stroke="#ff6b5b" strokeWidth="10" />
        <path d="M130 282v-34m0 14l-16-18m16 8l14-20" stroke="#0e2a47" strokeWidth="15" />
        <path d="M130 282v-34m0 14l-16-18m16 8l14-20" stroke="#ff9ec4" strokeWidth="8" />
      </g>
      <g transform="translate(240 22) scale(1.3)">
        <Sprite name="jellyfish" />
      </g>
      <g transform="translate(150 96) scale(.6)">
        <Sprite name="jellyfish" />
      </g>
      <g transform="translate(60 132)" stroke="#0e2a47" strokeWidth="3" strokeLinejoin="round">
        <path d="M54 20l18-14v28z" fill="#ffd23f" />
        <path d="M0 20c10-18 40-18 56 0-16 18-46 18-56 0z" fill="#ffd23f" />
        <path d="M20 8c4 8 4 16 0 24" fill="none" />
        <circle cx="12" cy="17" r="3" fill="#0e2a47" stroke="none" />
      </g>
      <g transform="translate(410 170) scale(-.8 .8)" stroke="#0e2a47" strokeWidth="3.5" strokeLinejoin="round">
        <path d="M54 20l18-14v28z" fill="#ff8a5b" />
        <path d="M0 20c10-18 40-18 56 0-16 18-46 18-56 0z" fill="#ff8a5b" />
        <circle cx="12" cy="17" r="3.5" fill="#0e2a47" stroke="none" />
      </g>
      <g transform="translate(276 236) scale(.42)">
        <Sprite name="shell" />
      </g>
      <g transform="translate(196 228) scale(.5) rotate(-18 60 60)">
        <Sprite name="anchor" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="2.5">
        <circle cx="112" cy="70" r="7" />
        <circle cx="124" cy="48" r="4" />
        <circle cx="350" cy="90" r="6" />
        <circle cx="360" cy="64" r="3.5" />
        <circle cx="214" cy="190" r="5" />
      </g>
    </svg>
  );
}
