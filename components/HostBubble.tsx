import type { HostPack } from '@/lib/types';
import Ember from './Ember';
import Lumi from './Lumi';

/** The host's drawing for each show (see `avatar` in the show's host pack). */
export function HostAvatar({ avatar, talking = false }: { avatar: HostPack['avatar']; talking?: boolean }) {
  return avatar === 'ember' ? <Ember talking={talking} /> : <Lumi talking={talking} />;
}

export default function HostBubble({ host, text, talking = false }: { host: HostPack; text: string; talking?: boolean }) {
  if (!text) return null;
  return (
    <div className="host" role="status" aria-live="polite">
      <HostAvatar avatar={host.avatar} talking={talking} />
      <p className="bubble">
        <b>{host.name}</b>
        <span key={text}>{text}</span>
      </p>
    </div>
  );
}
