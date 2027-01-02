import type { RefObject } from 'react';
import type { ThemeId } from '@/lib/types';
import { Cabinet, Cupcake, Emblem, Fairylights, RoseWindow, Portal, Gauge, Locket, MacaronDial, LampDial, Marquee, Matchday, PizzaDial, PlateDial, PocketWatch, Radar, Spire } from './Dial';
import { HoopDial, RingLightDial, UmbrellaDial } from './VoteWorlds';
import { AtomDial, CupDial, LockDial, RoseDial, ShieldDial } from './ClassicWorlds';
import { BeatDial, RopeDial, CharmDial, PowerDial, MarbleDial, WardDial, GardenDial, IcingDial, OddDial, BeadDial } from './PartyWorlds';
import { WindowDial } from './MetroWorld';
import { TrailDial, BurstDial, InkDial, GumdropDial, PickDial, ButtonDial } from './SundayWorlds';
import { FlowerDial, GlowDial, SprinkleDial, TableDial, VaultDial } from './LegendWorlds';
import { CompassDial, SunDial } from './SeaWorlds';
import Medallion from './Medallion';
import Porthole from './Porthole';

export { RING } from './Porthole';

/** Picks the timer that fits the show's theme. All of them use the same ring size, so the countdown works the same. */
export default function TimerFrame(props: {
  theme: ThemeId;
  sprite: string;
  secs: number;
  hurry: boolean;
  reading: boolean;
  ringRef: RefObject<SVGCircleElement | null>;
}) {
  const { theme, ...rest } = props;
  switch (theme) {
    case 'scroll':
      return <Medallion {...rest} />;
    case 'wall':
      return <Gauge {...rest} />;
    case 'dream':
      return <Locket {...rest} />;
    case 'night':
      return <PocketWatch {...rest} />;
    case 'arcade':
      return <Cabinet {...rest} />;
    case 'hero':
      return <Emblem {...rest} />;
    case 'cosmic':
      return <Portal {...rest} />;
    case 'stage':
      return <Marquee {...rest} />;
    case 'lair':
      return <Radar {...rest} />;
    case 'paris':
      return <MacaronDial {...rest} />;
    case 'castle':
      return <Spire {...rest} />;
    case 'upside':
      return <Fairylights {...rest} />;
    case 'candle':
      return <RoseWindow {...rest} />;
    case 'pizza':
      return <PizzaDial {...rest} />;
    case 'bistro':
      return <PlateDial {...rest} />;
    case 'lantern':
      return <LampDial {...rest} />;
    case 'cafe':
      return <CupDial {...rest} />;
    case 'frost':
      return <ShieldDial {...rest} />;
    case 'lab':
      return <AtomDial {...rest} />;
    case 'yard':
      return <LockDial {...rest} />;
    case 'gloom':
      return <RoseDial {...rest} />;
    case 'vault':
      return <VaultDial {...rest} />;
    case 'lake':
      return <TableDial {...rest} />;
    case 'road':
      return <GlowDial {...rest} />;
    case 'wisteria':
      return <FlowerDial {...rest} />;
    case 'diner':
      return <SprinkleDial {...rest} />;
    case 'arena':
      return <RopeDial {...rest} />;
    case 'concert':
      return <BeatDial {...rest} />;
    case 'charm':
      return <CharmDial {...rest} />;
    case 'crater':
      return <PowerDial {...rest} />;
    case 'metro':
      return <WindowDial {...rest} />;
    case 'play':
      return <MarbleDial {...rest} />;
    case 'trail':
      return <TrailDial {...rest} />;
    case 'ward':
      return <WardDial {...rest} />;
    case 'garden':
      return <GardenDial {...rest} />;
    case 'station':
      return <IcingDial {...rest} />;
    case 'silly':
      return <OddDial {...rest} />;
    case 'jazz':
      return <BeadDial {...rest} />;
    case 'academy':
      return <BurstDial {...rest} />;
    case 'study':
      return <InkDial {...rest} />;
    case 'kingdom':
      return <GumdropDial {...rest} />;
    case 'street':
      return <PickDial {...rest} />;
    case 'office':
      return <ButtonDial {...rest} />;
    case 'bamboo':
      return <UmbrellaDial {...rest} />;
    case 'webcam':
      return <RingLightDial {...rest} />;
    case 'court':
      return <HoopDial {...rest} />;
    case 'lagoon':
      return <SunDial {...rest} />;
    case 'voyage':
      return <CompassDial {...rest} />;
    case 'sitter':
      return <Cupcake {...rest} />;
    case 'floodlit':
    case 'starnight':
    case 'golden':
    case 'pitch':
      return <Matchday {...rest} variant={theme} />;
    default:
      return <Porthole {...rest} />;
  }
}
