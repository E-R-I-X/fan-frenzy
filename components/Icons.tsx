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

/** A cog, for the Settings button. */
export function GearIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.8l1.6 2.3 2.7-.7.8 2.7 2.6 1-.6 2.7L21 12.6l-1.9 2 .6 2.7-2.6 1-.8 2.7-2.7-.7L12 22.6l-1.6-2.3-2.7.7-.8-2.7-2.6-1 .6-2.7L3 12.6l1.9-2-.6-2.7 2.6-1 .8-2.7 2.7.7z" />
      <circle cx="12" cy="12.7" r="3.4" />
    </svg>
  );
}

/** A cross, for closing a panel. */
export function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

/** WhatsApp's green bubble, on buttons that open WhatsApp. */
export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="#25d366" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8.6 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .5-.1.6l-.6.7c-.1.2-.2.3 0 .6.7 1.2 1.6 2.1 2.9 2.8.3.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.4.5 0 .5-.2 1.3-.9 1.7-.6.4-1.6.6-3.6-.3-2.4-1.1-3.9-3.4-4.2-3.9-.3-.5-.9-1.5-.9-2.6 0-1 .5-1.5.7-1.7z" fill="#fff" />
    </svg>
  );
}
