import type { HostPack } from '@/lib/types';
import Ember from './Ember';
import { Bitsy, Corvin, Encore, Gadget, Glimmer, Kestrel, Mimi, Zap } from './Hosts';
import Lumi from './Lumi';

/** The host's drawing for each show (see `avatar` in the show's host pack). */
export function HostAvatar({ avatar, talking = false }: { avatar: HostPack['avatar']; talking?: boolean }) {
  switch (avatar) {
    case 'ember':
      return <Ember talking={talking} />;
    case 'kestrel':
      return <Kestrel talking={talking} />;
    case 'glimmer':
      return <Glimmer talking={talking} />;
    case 'corvin':
      return <Corvin talking={talking} />;
    case 'bitsy':
      return <Bitsy talking={talking} />;
    case 'zap':
      return <Zap talking={talking} />;
    case 'encore':
      return <Encore talking={talking} />;
    case 'gadget':
      return <Gadget talking={talking} />;
    case 'mimi':
      return <Mimi talking={talking} />;
    default:
      return <Lumi talking={talking} />;
  }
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
