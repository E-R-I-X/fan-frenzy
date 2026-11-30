export default function Switch({
  id,
  label,
  note,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  note?: string;
  checked: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <label className="switch" htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="sw" />
      <span>
        <b>{label}</b>
        {note ? <small>{note}</small> : null}
      </span>
    </label>
  );
}
