export default function Options({
  opts,
  correct,
  picked,
  reveal,
  removed = [],
  crowd = null,
  disabled = false,
  onPick,
}: {
  opts: string[];
  correct?: string;
  picked: string | null;
  reveal: boolean;
  removed?: number[];
  crowd?: Record<string, number> | null;
  disabled?: boolean;
  onPick: (choice: string, el: HTMLElement) => void;
}) {
  const votes = crowd ? opts.reduce((n, o) => n + (crowd[o] || 0), 0) : 0;
  return (
    <div className="opts">
      {opts.map((o, i) => {
        const gone = removed.includes(i);
        let state = '';
        if (reveal) state = o === correct ? ' right' : o === picked ? ' wrong' : ' dim';
        else if (picked === o) state = ' locked';
        const pct = crowd && votes ? Math.round((100 * (crowd[o] || 0)) / votes) : null;
        return (
          <button
            key={o}
            type="button"
            data-i={i}
            className={`opt${state}${gone ? ' gone' : ''}`}
            disabled={disabled || gone || (picked !== null && !reveal)}
            onClick={(e) => onPick(o, e.currentTarget)}
          >
            {pct !== null ? <span className="crowd" style={{ width: `${pct}%` }} aria-hidden="true" /> : null}
            <span className="k">{'ABCD'[i]}</span>
            <span className="ot">{o}</span>
            {pct !== null ? <span className="pct">{pct}%</span> : null}
          </button>
        );
      })}
    </div>
  );
}
