import { useEffect, useRef, type ReactNode } from 'react';

export interface SheetInfo {
  ok: boolean;
  title: string;
  line: string;
  fact: string;
  gain: string;
}

export default function AnswerSheet({ sheet, nextLabel, onNext, extra }: { sheet: SheetInfo; nextLabel: string; onNext: () => void; extra?: ReactNode }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus({ preventScroll: true });
  }, [sheet]);
  return (
    <div className="sheet" data-s={sheet.ok ? 'ok' : 'no'} role="status" aria-live="polite">
      <div className="sheet-in">
        <div>
          <p className="verdict">{sheet.title}</p>
          <p className="ansline">{sheet.line}</p>
          {sheet.fact ? <p className="fact">{sheet.fact}</p> : null}
          {extra}
        </div>
        <div className="sheet-side">
          {sheet.gain ? <span className="gain">{sheet.gain}</span> : <span />}
          <button ref={btn} type="button" className="btn btn-sun" onClick={onNext}>
            {nextLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
