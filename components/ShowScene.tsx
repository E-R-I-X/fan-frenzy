import type { ThemeId } from '@/lib/types';
import { ArcadeScene, CastleScene, CosmicScene, DreamScene, HeroScene, LairScene, NightScene, ParisScene, CandleScene, SitterScene, StadiumScene, StageScene, UpsideScene, WallScene } from './Scenes';
import ScrollScene from './ScrollScene';
import { BambooScene, CourtScene, WebcamScene } from './VoteWorlds';
import { CafeScene, FrostScene, GloomScene, LabScene, YardScene } from './ClassicWorlds';
import { ArenaScene, EncoreScene, CharmScene, CraterScene, PlayScene, WardScene, GardenScene, StationScene, SillyScene, JazzScene } from './PartyWorlds';
import { MetroScene } from './MetroWorld';
import { TrailScene, AcademyScene, DeskScene, KingdomScene, BedroomScene, OfficeScene } from './SundayWorlds';
import { CamperScene, LakeScene, DinerScene, VaultScene, WisteriaScene } from './LegendWorlds';
import { LagoonScene, VoyageScene } from './SeaWorlds';
import SeaScene from './SeaScene';
import { BistroScene, LanternScene, PizzaScene } from './WorldScenes';

/** The picture for a show's ticket and menu, matched to its theme. */
export default function ShowScene({ theme, uid, bare = false }: { theme: ThemeId; uid: string; bare?: boolean }) {
  switch (theme) {
    case 'scroll':
      return <ScrollScene uid={uid} />;
    case 'wall':
      return <WallScene uid={uid} />;
    case 'dream':
      return <DreamScene uid={uid} bare={bare} />;
    case 'night':
      return <NightScene uid={uid} />;
    case 'arcade':
      return <ArcadeScene uid={uid} />;
    case 'hero':
      return <HeroScene uid={uid} />;
    case 'cosmic':
      return <CosmicScene uid={uid} bare={bare} />;
    case 'stage':
      return <StageScene uid={uid} />;
    case 'lair':
      return <LairScene uid={uid} />;
    case 'paris':
      return <ParisScene uid={uid} />;
    case 'castle':
      return <CastleScene uid={uid} />;
    case 'upside':
      return <UpsideScene uid={uid} />;
    case 'candle':
      return <CandleScene uid={uid} />;
    case 'pizza':
      return <PizzaScene uid={uid} />;
    case 'bistro':
      return <BistroScene uid={uid} />;
    case 'lantern':
      return <LanternScene uid={uid} />;
    case 'bamboo':
      return <BambooScene uid={uid} />;
    case 'webcam':
      return <WebcamScene uid={uid} />;
    case 'court':
      return <CourtScene uid={uid} />;
    case 'cafe':
      return <CafeScene uid={uid} />;
    case 'frost':
      return <FrostScene uid={uid} />;
    case 'lab':
      return <LabScene uid={uid} />;
    case 'yard':
      return <YardScene uid={uid} />;
    case 'gloom':
      return <GloomScene uid={uid} />;
    case 'vault':
      return <VaultScene uid={uid} />;
    case 'lake':
      return <LakeScene uid={uid} />;
    case 'road':
      return <CamperScene uid={uid} />;
    case 'wisteria':
      return <WisteriaScene uid={uid} />;
    case 'diner':
      return <DinerScene uid={uid} />;
    case 'arena':
      return <ArenaScene uid={uid} />;
    case 'concert':
      return <EncoreScene uid={uid} />;
    case 'charm':
      return <CharmScene uid={uid} />;
    case 'crater':
      return <CraterScene uid={uid} />;
    case 'metro':
      return <MetroScene uid={uid} />;
    case 'play':
      return <PlayScene uid={uid} />;
    case 'trail':
      return <TrailScene uid={uid} />;
    case 'ward':
      return <WardScene uid={uid} />;
    case 'garden':
      return <GardenScene uid={uid} />;
    case 'station':
      return <StationScene uid={uid} />;
    case 'silly':
      return <SillyScene uid={uid} />;
    case 'jazz':
      return <JazzScene uid={uid} />;
    case 'academy':
      return <AcademyScene uid={uid} />;
    case 'study':
      return <DeskScene uid={uid} />;
    case 'kingdom':
      return <KingdomScene uid={uid} />;
    case 'street':
      return <BedroomScene uid={uid} />;
    case 'office':
      return <OfficeScene uid={uid} />;
    case 'lagoon':
      return <LagoonScene uid={uid} />;
    case 'voyage':
      return <VoyageScene uid={uid} />;
    case 'sitter':
      return <SitterScene uid={uid} />;
    case 'floodlit':
    case 'starnight':
    case 'golden':
    case 'pitch':
    case 'sunset':
    case 'azure':
    case 'crimson':
    case 'riviera':
    case 'eagles':
    case 'amber':
    case 'continental':
      return <StadiumScene uid={uid} variant={theme} />;
    default:
      return <SeaScene uid={uid} />;
  }
}
