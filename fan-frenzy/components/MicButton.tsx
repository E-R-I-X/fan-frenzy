export default function MicButton({ listening, disabled, onClick }: { listening: boolean; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`life mic${listening ? ' on' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={listening}
      aria-label={listening ? 'Stop listening' : 'Say your answer'}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <rect x="9" y="3" width="6" height="11" rx="3" fill={listening ? '#ff6b5b' : '#ffd23f'} />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
      </svg>
      <span>
        <b>{listening ? 'Listening…' : 'Say it'}</b>
        <small>{listening ? 'Tap to stop' : 'Answer out loud'}</small>
      </span>
    </button>
  );
}
