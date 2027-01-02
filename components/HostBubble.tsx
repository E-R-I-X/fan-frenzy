import type { HostPack } from '@/lib/types';
import Ember from './Ember';
import { Bea, Bitsy, Bola, Corvin, Encore, Gadget, Glimmer, Jules, Kestrel, Kix, Mimi, Pip, Quill, Spark, Sprinkles, Static, Zap } from './Hosts';
import { Blip, Mochi, Stretch } from './VoteWorlds';
import { Clank, Digby, Drizzle, Mugsy, Quark } from './ClassicWorlds';
import { Beam, Dinger, Mamo, Bao, Rollo, Pulse, Duchess, Glaze, Oddie, Remy } from './PartyWorlds';
import { Ledge } from './MetroWorld';
import { Ruck, Tiffin, Blot, Wobble, Riff, Windsor } from './SundayWorlds';
import { Ayame, Nib, Buttercup, Tick, Zib } from './LegendWorlds';
import { Ayo, Pinch } from './SeaWorlds';
import { Colette, Pep, Wick } from './WorldHosts';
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
    case 'quill':
      return <Quill talking={talking} />;
    case 'static':
      return <Static talking={talking} />;
    case 'bea':
      return <Bea talking={talking} />;
    case 'pep':
      return <Pep talking={talking} />;
    case 'colette':
      return <Colette talking={talking} />;
    case 'wick':
      return <Wick talking={talking} />;
    case 'mugsy':
      return <Mugsy talking={talking} />;
    case 'clank':
      return <Clank talking={talking} />;
    case 'quark':
      return <Quark talking={talking} />;
    case 'digby':
      return <Digby talking={talking} />;
    case 'drizzle':
      return <Drizzle talking={talking} />;
    case 'tick':
      return <Tick talking={talking} />;
    case 'nib':
      return <Nib talking={talking} />;
    case 'zib':
      return <Zib talking={talking} />;
    case 'ayame':
      return <Ayame talking={talking} />;
    case 'buttercup':
      return <Buttercup talking={talking} />;
    case 'dinger':
      return <Dinger talking={talking} />;
    case 'beam':
      return <Beam talking={talking} />;
    case 'mamo':
      return <Mamo talking={talking} />;
    case 'bao':
      return <Bao talking={talking} />;
    case 'ledge':
      return <Ledge talking={talking} />;
    case 'rollo':
      return <Rollo talking={talking} />;
    case 'ruck':
      return <Ruck talking={talking} />;
    case 'pulse':
      return <Pulse talking={talking} />;
    case 'duchess':
      return <Duchess talking={talking} />;
    case 'glaze':
      return <Glaze talking={talking} />;
    case 'oddie':
      return <Oddie talking={talking} />;
    case 'remy':
      return <Remy talking={talking} />;
    case 'tiffin':
      return <Tiffin talking={talking} />;
    case 'blot':
      return <Blot talking={talking} />;
    case 'wobble':
      return <Wobble talking={talking} />;
    case 'riff':
      return <Riff talking={talking} />;
    case 'windsor':
      return <Windsor talking={talking} />;
    case 'mochi':
      return <Mochi talking={talking} />;
    case 'blip':
      return <Blip talking={talking} />;
    case 'stretch':
      return <Stretch talking={talking} />;
    case 'ayo':
      return <Ayo talking={talking} />;
    case 'pinch':
      return <Pinch talking={talking} />;
    case 'sprinkles':
      return <Sprinkles talking={talking} />;
    case 'gadget':
      return <Gadget talking={talking} />;
    case 'mimi':
      return <Mimi talking={talking} />;
    case 'pip':
      return <Pip talking={talking} />;
    case 'jules':
      return <Jules talking={talking} />;
    case 'kix':
      return <Kix talking={talking} />;
    case 'bola':
      return <Bola talking={talking} />;
    case 'spark':
      return <Spark talking={talking} />;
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
