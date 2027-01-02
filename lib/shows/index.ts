import type { ShowConfig } from '../types';
import { bundesliga } from './bundesliga';
import { championsleague } from './championsleague';
import { europaleague } from './europaleague';
import { euros } from './euros';
import { laliga } from './laliga';
import { ligue1 } from './ligue1';
import { npfl } from './npfl';
import { premierleague } from './premierleague';
import { seriea } from './seriea';
import { worldcup } from './worldcup';
import { aot } from './aot';
import { avatar } from './avatar';
import { BARBIE_FILMS } from './barbie';
import { MARVEL_FILMS } from './marvel';
import { DC_QUIZZES } from './dc';
import { HARRY_POTTER_FILMS } from './harrypotter';
import { childrenOfBloodAndBone } from './cobab';
import { onePiece } from './onepiece';
import { jujutsuKaisen } from './jjk';
import { kpopDemonHunters } from './kpop';
import { merlin } from './merlin';
import { naruto } from './naruto';
import { iCarly } from './icarly';
import { nba } from './nba';
import { dragonBallZ } from './dbz';
import { drakeAndJosh } from './drakejosh';
import { suits } from './suits';
import { deathNote } from './deathnote';
import { adventureTime } from './advtime';
import { theOriginals } from './originals';
import { myHeroAcademia } from './mha';
import { brooklynNineNine } from './b99';
import { gumball } from './gumball';
import { bridgerton } from './bridgerton';
import { greysAnatomy } from './greys';
import { pokemon } from './pokemon';
import { squidGame } from './squidgame';
import { emilyInParis } from './emily';
import { fromShow } from './from';
import { ben10 } from './ben10';
import { bigBangTheory } from './bigbang';
import { demonSlayer } from './demonslayer';
import { friends } from './friends';
import { moneyHeist } from './moneyheist';
import { prisonBreak } from './prisonbreak';
import { twoBrokeGirls } from './twobrokegirls';
import { wednesday } from './wednesday';
import { wwe } from './wwe';
import { gameOfThrones } from './gameofthrones';
import { gameShakers } from './gameshakers';
import { henryDanger } from './henrydanger';
import { miraculous } from './miraculous';
import { spongebob } from './spongebob';
import { strangerThings } from './strangerthings';
import { teenTitansGo } from './titansgo';
import { theBody } from './thebody';
import { samAndCat } from './samandcat';
import { thundermans } from './thundermans';
import { tvd } from './tvd';
import { victorious } from './victorious';

export const SHOWS: ShowConfig[] = [
  spongebob, avatar, aot, teenTitansGo, ...BARBIE_FILMS, ...MARVEL_FILMS, ...DC_QUIZZES, ...HARRY_POTTER_FILMS, tvd, theOriginals, emilyInParis, fromShow, onePiece, childrenOfBloodAndBone, naruto, demonSlayer, jujutsuKaisen, myHeroAcademia, deathNote, dragonBallZ, pokemon, ben10, gumball, adventureTime, iCarly, nba, friends, gameOfThrones, prisonBreak, moneyHeist, squidGame, greysAnatomy, bridgerton, suits, brooklynNineNine, bigBangTheory, wednesday, merlin, twoBrokeGirls, wwe, kpopDemonHunters, gameShakers, drakeAndJosh, thundermans, victorious, henryDanger, miraculous, strangerThings, samAndCat, theBody,
  premierleague, championsleague, laliga, seriea, bundesliga, ligue1, npfl, europaleague, euros, worldcup
];

/** The quizzes in a family, such as all the football competitions. */
export function familyOf(id: string): ShowConfig[] {
  return SHOWS.filter((s) => s.family?.id === id);
}


export function getShow(id: string) {
  return SHOWS.find((s) => s.id === id);
}

/** The home page's categories. */
export type Group = 'Cartoons' | 'Anime' | 'TV' | 'Movies' | 'Football' | 'Basketball';
export const GROUPS: Group[] = ['Cartoons', 'Anime', 'TV', 'Movies', 'Football', 'Basketball'];

export function groupOf(show: Pick<ShowConfig, 'kind'>): Group {
  const k = show.kind.toLowerCase();
  if (k.includes('football')) return 'Football';
  if (k.includes('basketball')) return 'Basketball';
  if (k.includes('anime')) return 'Anime';
  // a book quiz sits with the movies: people look for the story there, and a film is usually on its way
  if (k.includes('movie') || k.includes('film') || k.includes('book')) return 'Movies';
  if (k.includes('animated') || k.includes('cartoon')) return 'Cartoons';
  return 'TV';
}

/** Other words people might type in the home page search. */
export const SEARCH_WORDS: Record<string, string> = {
  spongebob: 'sponge bob squarepants bikini bottom patrick squidward krusty krab nickelodeon',
  avatar: 'last airbender aang atla zuko katara toph nickelodeon',
  'attack-on-titan': 'aot shingeki no kyojin eren levi mikasa titans',
  'the-vampire-diaries': 'tvd vampire vampires elena damon stefan mystic falls',
  'game-shakers': 'gameshakers babe kenzie double g nickelodeon',
  'the-thundermans': 'thundermans phoebe max superheroes nickelodeon',
  victorious: 'tori vega hollywood arts nickelodeon',
  'henry-danger': 'captain man kid danger swellview nickelodeon',
  miraculous: 'ladybug cat noir marinette adrien paris',
  'sam-and-cat': 'sam and cat sam puckett cat valentine babysitting nona dice goomer icarly victorious nickelodeon',
  'teen-titans-go': 'teen titans go ttg robin starfire raven cyborg beast boy silkie jinx hive cartoon network dc',
  'emily-in-paris': 'emily in paris netflix emily cooper gabriel mindy sylvie camille alfie marcello savoir agence grateau rome fashion',
  from: 'from tv series horror mystery boyd fromville tabitha jade victor talisman creatures colony house man in yellow smiley mgm netflix',
  'one-piece': 'one piece onepiece luffy zoro nami sanji usopp chopper straw hat pirates anime manga wano netflix',
  'the-big-bang-theory': 'big bang theory tbbt sheldon cooper leonard penny howard raj amy bernadette bazinga sitcom science',
  'jujutsu-kaisen': 'jujutsu kaisen jjk yuji itadori gojo satoru sukuna megumi nobara nanami todo shibuya culling game mappa manga',
  'dragon-ball-z': 'dragon ball z dbz dragonball goku vegeta gohan frieza freeza cell buu piccolo saiyan kamehameha toriyama manga',
  'squid-game': 'squid game gi-hun 456 front man red light green light dalgona marbles korean kdrama k-drama netflix sang-woo thanos young-hee doll',
  pokemon: 'pokemon pokémon pikachu ash ketchum misty brock team rocket jessie james meowth charizard kanto johto horizons goh liko cartoon',
  'greys-anatomy': 'greys anatomy grey gray hospital doctors medical meredith derek mcdreamy cristina yang izzie karev bailey seattle grace sloan shonda rhimes',
  bridgerton: 'bridgerton netflix lady whistledown daphne simon duke anthony kate penelope colin polin benedict sophie eloise queen charlotte regency',
  'brooklyn-nine-nine': 'brooklyn nine nine 99 b99 jake peralta amy santiago holt rosa diaz terry boyle gina cheddar heist police andy samberg sitcom',
  'the-amazing-world-of-gumball': 'amazing world of gumball watterson darwin anais nicole richard penny elmore rob carrie tobias cartoon network',
  'the-originals': 'the originals klaus elijah rebekah mikaelson hayley hope marcel davina new orleans hybrid vampire diaries spin off legacies',
  'my-hero-academia': 'my hero academia mha bnha boku no hero deku izuku midoriya bakugo todoroki all might uraraka quirk ua plus ultra',
  'death-note': 'death note light yagami kira l ryuk misa near mello shinigami notebook detective',
  'adventure-time': 'adventure time finn jake ooo bubblegum marceline ice king bmo beemo lumpy space princess fionna cake cartoon network',
  'drake-and-josh': 'drake and josh drake & josh megan crazy steve helen premiere nickelodeon nick stepbrothers',
  suits: 'suits harvey specter mike ross louis litt donna rachel zane jessica pearson lawyer law firm meghan markle',
  wwe: 'wwe wwf wrestling wrestlemania royal rumble smackdown raw john cena undertaker roman reigns the rock cody rhodes sport',
  'kpop-demon-hunters': 'kpop k-pop demon hunters huntrix huntr x rumi mira zoey jinu saja boys golden movie film',
  merlin: 'merlin bbc arthur morgana gwen gaius uther camelot kilgharrah dragon excalibur knights colin morgan bradley james',
  '2-broke-girls': 'two broke girls 2 broke girls max caroline han oleg earl sophie cupcakes diner williamsburg kat dennings beth behrs sitcom',
  'demon-slayer': 'demon slayer kimetsu no yaiba tanjiro nezuko zenitsu inosuke hashira rengoku giyu muzan mugen train infinity castle anime manga',
  'ben-10': 'ben 10 ben ten omnitrix gwen kevin max vilgax heatblast four arms xlr8 alien force ultimate alien omniverse cartoon network',
  wednesday: 'wednesday addams family nevermore enid thing tyler hyde jenna ortega tim burton netflix',
  'prison-break': 'prison break michael scofield lincoln burrows fox river sona t-bag sucre escape tattoo',
  'money-heist': 'money heist la casa de papel professor tokyo berlin nairobi denver rio dali mask bella ciao spanish netflix',
  friends: 'friends ross rachel monica chandler joey phoebe central perk new york sitcom classic',
  'game-of-thrones': 'got game of thrones westeros stark lannister targaryen jon snow daenerys arya tyrion dragons winterfell hbo',
  naruto: 'naruto shippuden uzumaki sasuke sakura kakashi itachi hokage hidden leaf konoha ninja akatsuki gaara anime manga',
  icarly: 'icarly i carly shay sam puckett freddie benson spencer gibby nevel nickelodeon web show seattle',
  nba: 'nba basketball lakers warriors bulls celtics knicks lebron james jordan kobe curry giannis hoops finals america',
  'children-of-blood-and-bone': 'children of blood and bone zelie amari inan tzain orisha maji tomi adeyemi book film movie nigeria yoruba',
  'the-body': 'the body netflix anya lisbeth grace elise lions dance team catholic school halloween 2004',
  'stranger-things': 'stranger things eleven hawkins upside down demogorgon vecna netflix mike dustin lucas will max steve',
  "premier-league": "epl england english pl fa cup arsenal chelsea liverpool manchester united city tottenham newcastle",
  "la-liga": "spain spanish laliga primera division real madrid barcelona barca atletico clasico sevilla valencia",
  "serie-a": "italy italian calcio juventus juve inter milan ac milan napoli roma lazio atalanta scudetto",
  bundesliga: "germany german bayern munich dortmund bvb leverkusen leipzig schalke pokal",
  "ligue-1": "france french psg paris saint germain marseille lyon monaco lille ligue1",
  npfl: "nigeria nigerian naija premier football league enyimba rangers kano pillars shooting stars remo stars rivers united",
  "champions-league": "ucl european cup europe big ears real madrid finals",
  "europa-league": "uel uefa cup europe thursday sevilla",
  euros: "euro european championship euro 2024 euro 2020 euro 2016 nations",
  "world-cup": "fifa world cup mundial 2026 2022 qatar brazil argentina super eagles",
};

// every Barbie film can be found by "barbie", "princess" and the like, plus its own name's words
for (const f of BARBIE_FILMS) SEARCH_WORDS[f.id] = `barbie movies movie film princess ${f.name.toLowerCase().replace(/[^a-z0-9 ]/g, ' ')}`;
for (const f of DC_QUIZZES) SEARCH_WORDS[f.id] = `dc comics superhero heroes ${f.kind.includes('movie') ? 'movie film' : 'series show cartoon'} ${f.name.toLowerCase().replace(/[^a-z0-9 ]/g, ' ')} ${f.id.includes('bat') || f.id.includes('knight') ? 'batman gotham joker' : ''}`;
// every Marvel film can be found by "marvel", "mcu", "superhero" and the like, plus its own name's words
for (const f of MARVEL_FILMS) SEARCH_WORDS[f.id] = `marvel mcu movies movie film superhero heroes ${f.name.toLowerCase().replace(/[^a-z0-9 ]/g, ' ')}`;
// every Harry Potter film can be found by "harry potter", "hogwarts", "wizard" and the like, plus its own name's words
for (const f of HARRY_POTTER_FILMS) SEARCH_WORDS[f.id] = `harry potter hp hogwarts wizard wizards magic movies movie film ${f.name.toLowerCase().replace(/[^a-z0-9 ]/g, ' ')}`;
