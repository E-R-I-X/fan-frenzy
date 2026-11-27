import Lumi from './Lumi';

export default function HostBubble({ name, text, talking = false }: { name: string; text: string; talking?: boolean }) {
  if (!text) return null;
  return (
    <div className="host" role="status" aria-live="polite">
      <Lumi talking={talking} />
      <p className="bubble">
        <b>{name}</b>
        <span key={text}>{text}</span>
      </p>
    </div>
  );
}
