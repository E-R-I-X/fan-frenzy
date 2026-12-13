// Small icons that pages without any game code can use.

export function BackIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4l-6 6 6 6" />
    </svg>
  );
}

/** The streak flame. */
export function Flame() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="flame">
      <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff6b5b" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
