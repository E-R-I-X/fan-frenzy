// Builds the four football question banks from data.ts plus hand-written questions.
//   npx tsx scripts/football/build.ts
// Writes lib/shows/<tile>/questions.ts and lib/shows/<tile>/spoken.ts (how seasons and scores are read aloud).
// Wrong choices are picked from real alternatives and checked with the game's own answer checker,
// so a wrong choice can never be accepted as the answer.
import { writeFileSync } from 'node:fs';
import { checkAnswer } from '../../lib/answer';
import type { Difficulty, Question } from '../../lib/types';
import * as D from './data';

type Tile = 'premierleague' | 'championsleague' | 'topleagues' | 'football';
const BANK: Record<Tile, Question[]> = { premierleague: [], championsleague: [], topleagues: [], football: [] };

// ---------- other names people type ----------
const ALIAS: Record<string, string[]> = {
  'Manchester United': ['man united', 'man utd', 'manchester utd'],
  'Manchester City': ['man city'],
  'Tottenham Hotspur': ['tottenham', 'spurs'],
  'Newcastle United': ['newcastle'],
  'Blackburn Rovers': ['blackburn'],
  'Leicester City': ['leicester'],
  'Leeds United': ['leeds'],
  'Nottingham Forest': ['forest', 'nottingham'],
  'West Ham United': ['west ham'],
  'Atlético Madrid': ['atletico', 'atleti'],
  Barcelona: ['barca', 'fc barcelona'],
  'Bayern Munich': ['bayern', 'bayern munchen', 'fc bayern'],
  'Borussia Dortmund': ['dortmund', 'bvb'],
  'Borussia Mönchengladbach': ['gladbach', 'monchengladbach'],
  'Inter Milan': ['inter', 'internazionale'],
  'Paris Saint-Germain': ['psg', 'paris sg'],
  Juventus: ['juve'],
  'Hamburger SV': ['hamburg'],
  'PSV Eindhoven': ['psv'],
  'Steaua București': ['steaua', 'steaua bucharest'],
  'Red Star Belgrade': ['red star'],
  'Eintracht Frankfurt': ['frankfurt'],
  'Bayer Leverkusen': ['leverkusen'],
  'VfL Wolfsburg': ['wolfsburg'],
  'VfB Stuttgart': ['stuttgart'],
  'Werder Bremen': ['bremen', 'werder'],
  'Schalke 04': ['schalke'],
  'FC Köln': ['koln', 'cologne', '1 fc koln'],
  'FC Kaiserslautern': ['kaiserslautern'],
  'FC Nürnberg': ['nurnberg', 'nuremberg'],
  'TSV 1860 Munich': ['1860 munich'],
  'Eintracht Braunschweig': ['braunschweig'],
  'RB Leipzig': ['leipzig'],
  'Hertha BSC': ['hertha', 'hertha berlin'],
  'Deportivo La Coruña': ['deportivo', 'depor'],
  'Athletic Bilbao': ['bilbao', 'athletic club'],
  'Real Sociedad': ['sociedad'],
  'Saint-Étienne': ['st etienne'],
  Roma: ['as roma'],
  Lyon: ['olympique lyonnais'],
  Marseille: ['olympique de marseille', 'om'],
  'United States': ['usa', 'america', 'us'],
  'Soviet Union': ['ussr'],
  'Czech Republic': ['czechia'],
  'Ivory Coast': ['cote d ivoire'],
  'DR Congo': ['congo kinshasa', 'zaire'],
  Congo: ['congo brazzaville'],
  'South Korea and Japan': ['japan and south korea', 'korea and japan'],
  'Cristiano Ronaldo': ['cristiano', 'ronaldo', 'cr7'],
  'Lionel Messi': ['messi'],
  'Luis Suárez Miramontes': ['luis suarez'],
  'Ruud van Nistelrooy': ['van nistelrooy'],
  'Robin van Persie': ['van persie', 'rvp'],
  'Marco van Basten': ['van basten'],
  'Jimmy Floyd Hasselbaink': ['hasselbaink'],
  'Son Heung-min': ['son', 'heung min son'],
  'Pierre-Emerick Aubameyang': ['aubameyang', 'auba'],
  'Karl-Heinz Rummenigge': ['rummenigge'],
  'Klaas-Jan Huntelaar': ['huntelaar'],
  'Alfredo Di Stéfano': ['di stefano'],
  'Antonio Di Natale': ['di natale'],
  'Alessandro Del Piero': ['del piero'],
  'Gerd Müller': ['gerd muller'],
  'Thomas Müller': ['thomas muller'],
  "Samuel Eto'o": ['eto o', 'etoo'],
};

const PARTICLES = new Set(['van', 'de', 'di', 'del', 'da', 'von', 'le']);

/** For people: also accept the surname ("Thierry Henry" → "henry"). */
function personAlts(name: string): string[] {
  if (ALIAS[name]) return ALIAS[name];
  const w = name.split(' ');
  if (w.length < 2) return [];
  const last = w[w.length - 2] && PARTICLES.has(w[w.length - 2].toLowerCase()) ? w.slice(-2).join(' ') : w[w.length - 1];
  return last.length >= 4 ? [last] : [];
}

// ---------- helpers ----------
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function shuffled<T>(arr: T[], seed: string): T[] {
  const a = [...arr];
  let x = hash(seed) || 1;
  for (let i = a.length - 1; i > 0; i--) {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    const j = (x >>> 0) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const uniq = <T,>(a: T[]) => [...new Set(a)];
const sameish = (x: string, y: string) => checkAnswer(x, { a: y, alt: ALIAS[y] }) || checkAnswer(y, { a: x, alt: ALIAS[x] });

/** Three wrong choices: preferred ones first, then from the pool, never anything the checker would accept. */
function wrongs(answer: string, alt: string[], pool: string[], seed: string, prefer: string[] = []): string[] {
  const out: string[] = [];
  for (const c of uniq([...prefer, ...shuffled(pool, seed)])) {
    if (!c || c === answer || out.includes(c)) continue;
    if (checkAnswer(c, { a: answer, alt })) continue;
    if (sameish(c, answer)) continue;
    if (out.some((o) => sameish(o, c))) continue;
    out.push(c);
    if (out.length === 3) return out;
  }
  throw new Error(`not enough wrong choices for "${answer}" (${seed})`);
}

interface Opts {
  alt?: string[];
  prefer?: string[];
  t0?: boolean;
  person?: boolean;
  f?: string;
}

function add(tile: Tile, d: Difficulty, q: string, a: string, pool: string[], p: string, o: Opts = {}): void {
  const alt = uniq((o.alt ?? (o.person ? personAlts(a) : ALIAS[a] ?? [])).filter((x) => x.toLowerCase() !== a.toLowerCase()));
  const w = wrongs(a, alt, pool, q, o.prefer);
  const item: Question = { d, q, a, w, p };
  if (alt.length) item.alt = alt;
  if (o.f) item.f = o.f;
  if (o.t0) item.t = 0;
  for (const x of alt) if (!checkAnswer(x, item)) throw new Error(`alt not accepted: ${x} for ${a}`);
  BANK[tile].push(item);
}

/** Hand-written question: [difficulty, question, answer, three wrong choices, picture, other accepted answers?, mcq only?] */
type Hand = [Difficulty, string, string, string[], string, string[]?, boolean?];
function hand(tile: Tile, list: Hand[]): void {
  for (const [d, q, a, w, p, alt, t0] of list) {
    if (w.length !== 3) throw new Error(`need 3 wrong choices: ${q}`);
    const item: Question = { d, q, a, w, p };
    const al = alt ?? ALIAS[a];
    if (al?.length) item.alt = al;
    if (t0) item.t = 0;
    for (const x of w) if (checkAnswer(x, item)) throw new Error(`wrong choice accepted: ${x} for ${q}`);
    BANK[tile].push(item);
  }
}

const yearOf = (season: string) => parseInt(season.slice(0, 4), 10);

/** Names from the rows within r places of row i, so wrong choices come from the same era. */
function around<T>(rows: T[], i: number, r: number, pick: (row: T) => string[], extra: string[] = []): string[] {
  return uniq(rows.slice(Math.max(0, i - r), i + r + 1).flatMap(pick).concat(extra)).filter(Boolean);
}
const endYear = (season: string) => yearOf(season) + 1;

// ================= Premier League =================
{
  const T: Tile = 'premierleague';
  const scorers = uniq(D.PL.flatMap((r) => r[3]).concat(['Wayne Rooney', 'Frank Lampard', 'Robbie Fowler', 'Les Ferdinand', 'Ian Wright', 'Fernando Torres', 'Romelu Lukaku']));
  const FAMOUS = new Set(['1994–95', '2003–04', '2011–12', '2015–16', '2019–20']);
  const BIG = ['Manchester United', 'Arsenal', 'Chelsea', 'Liverpool', 'Manchester City', 'Tottenham Hotspur'];
  D.PL.forEach(([s, champ, ru, gb, goals], i) => {
    const y = yearOf(s);
    const clubs = around(D.PL, i, 6, (r) => [r[1], r[2]], BIG.concat(y < 2005 ? ['Newcastle United', 'Leeds United', 'Blackburn Rovers', 'Aston Villa'] : ['Tottenham Hotspur', 'Newcastle United', 'Aston Villa', 'Leicester City']));
    const scorers = around(D.PL, i, 5, (r) => r[3], y < 2005 ? ['Robbie Fowler', 'Les Ferdinand', 'Ian Wright', 'Michael Owen'] : ['Wayne Rooney', 'Frank Lampard', 'Romelu Lukaku', 'Jamie Vardy', 'Son Heung-min']);
    const d: Difficulty = FAMOUS.has(s) || y >= 2016 ? 1 : y >= 2004 ? 2 : 3;
    add(T, d, `Which club won the ${s} Premier League?`, champ, clubs, 'trophy', { prefer: [ru] });
    if (y >= 1995) add(T, y >= 2016 ? 2 : 3, `Which club finished second in the ${s} Premier League?`, ru, clubs, 'star', { prefer: [champ] });
    if (gb.length === 1) {
      add(T, y >= 2015 ? 1 : y >= 2002 ? 2 : 3, `Who won the Premier League Golden Boot in ${s}?`, gb[0], scorers, 'cleat', { person: true });
      if (y <= 2024 && [1993, 1994, 1999, 2003, 2007, 2013, 2017, 2022].includes(y))
        add(T, 3, `How many goals did ${gb[0]} score to win the ${s} Golden Boot?`, String(goals), ['18', '20', '22', '24', '26', '28', '29', '30', '31', '32', '33', '34', '35', '36', '38'], 'cleat');
    }
  });
  add(T, 2, 'Who shared the 2021–22 Golden Boot with Mohamed Salah?', 'Son Heung-min', scorers, 'cleat', { prefer: ['Cristiano Ronaldo', 'Harry Kane'] });
  add(T, 3, 'Who shared the 2010–11 Golden Boot with Carlos Tevez?', 'Dimitar Berbatov', scorers, 'cleat', { person: true });
  add(T, 2, 'Which Arsenal striker shared the 2018–19 Golden Boot with two Liverpool players?', 'Pierre-Emerick Aubameyang', scorers, 'cleat', { prefer: ['Alexandre Lacazette', 'Olivier Giroud', 'Danny Welbeck'] });
  add(T, 3, "Which Sunderland striker won the 1999–2000 Golden Boot with 30 goals?", 'Kevin Phillips', scorers, 'cleat', { person: true });

  const MGRS = ['Sir Alex Ferguson', 'Arsène Wenger', 'José Mourinho', 'Pep Guardiola', 'Jürgen Klopp', 'Carlo Ancelotti', 'Antonio Conte', 'Roberto Mancini', 'Manuel Pellegrini', 'Claudio Ranieri', 'Kenny Dalglish', 'Arne Slot', 'Mikel Arteta', 'Rafael Benítez', 'Mauricio Pochettino', 'Thomas Tuchel', 'Unai Emery'];
  const mgr = (d: Difficulty, s: string, club: string, who: string) => add(T, d, `Who managed ${club} to the ${s} Premier League title?`, who, MGRS, 'tactics', { person: true });
  mgr(2, '1994–95', 'Blackburn Rovers', 'Kenny Dalglish');
  mgr(1, '2003–04', 'Arsenal', 'Arsène Wenger');
  mgr(2, '2004–05', 'Chelsea', 'José Mourinho');
  mgr(2, '2009–10', 'Chelsea', 'Carlo Ancelotti');
  mgr(2, '2011–12', 'Manchester City', 'Roberto Mancini');
  mgr(3, '2013–14', 'Manchester City', 'Manuel Pellegrini');
  mgr(1, '2015–16', 'Leicester City', 'Claudio Ranieri');
  mgr(2, '2016–17', 'Chelsea', 'Antonio Conte');
  mgr(1, '2019–20', 'Liverpool', 'Jürgen Klopp');
  mgr(1, '2024–25', 'Liverpool', 'Arne Slot');
  mgr(1, '2025–26', 'Arsenal', 'Mikel Arteta');

  hand(T, [
    [1, 'Which club went the whole 2003–04 Premier League season unbeaten?', 'Arsenal', ['Chelsea', 'Manchester United', 'Liverpool'], 'shield'],
    [1, "What nickname was given to Arsenal's unbeaten 2003–04 team?", 'The Invincibles', ['The Untouchables', 'The Immortals', 'The Galácticos'], 'shield', ['invincibles']],
    [2, 'How many league matches in a row did Arsenal go unbeaten between 2003 and 2004?', '49', ['38', '42', '56'], 'shield'],
    [2, 'Before Leicester won the 2015–16 title, what odds did bookmakers give them?', '5000–1', ['500–1', '1000–1', '100–1'], 'coins', [], true],
    [1, 'Who scored the stoppage-time goal that won Manchester City the 2011–12 title?', 'Sergio Agüero', ['Edin Džeko', 'Mario Balotelli', 'David Silva'], 'ball', ['aguero']],
    [3, 'Which club were Manchester City playing when Agüero scored his 2012 title winner?', 'Queens Park Rangers', ['Sunderland', 'Newcastle United', 'Stoke City'], 'ball', ['qpr']],
    [1, 'Who scored 260 Premier League goals, the all-time record?', 'Alan Shearer', ['Wayne Rooney', 'Harry Kane', 'Andy Cole'], 'cleat', ['shearer']],
    [2, 'How many points did Manchester City win in 2017–18, a Premier League record?', '100', ['95', '98', '102'], 'trophy'],
    [2, 'How many goals did Manchester City score in 2017–18, a Premier League record?', '106', ['98', '102', '110'], 'ball'],
    [2, 'Which club set the record for fewest points, with 11 in 2007–08?', 'Derby County', ['Sunderland', 'Aston Villa', 'Fulham'], 'card', ['derby']],
    [2, 'Who has the most Premier League assists, with 162?', 'Ryan Giggs', ['Frank Lampard', 'Cesc Fàbregas', 'Kevin De Bruyne'], 'cleat', ['giggs']],
    [2, 'Which goalkeeper kept a record 202 Premier League clean sheets?', 'Petr Čech', ['David de Gea', 'Edwin van der Sar', 'David James'], 'gloves', ['cech']],
    [3, 'Who scored the fastest Premier League goal, after 7.69 seconds in 2019?', 'Shane Long', ['Ledley King', 'Alan Shearer', 'Christian Eriksen'], 'hourglass', ['long']],
    [2, 'Who scored the fastest Premier League hat-trick, in 2 minutes 56 seconds?', 'Sadio Mané', ['Robbie Fowler', 'Sergio Agüero', 'Mohamed Salah'], 'hourglass', ['mane']],
    [3, 'Who scored the first ever Premier League goal, in August 1992?', 'Brian Deane', ['Alan Shearer', 'Teddy Sheringham', 'Ian Wright'], 'ball', ['deane']],
    [2, 'Who scored a record 12 Premier League hat-tricks?', 'Sergio Agüero', ['Alan Shearer', 'Harry Kane', 'Robbie Fowler'], 'ball', ['aguero']],
    [2, "Who scored five goals in Manchester United's 9–0 win over Ipswich Town in 1995?", 'Andy Cole', ['Eric Cantona', 'Ryan Giggs', 'Mark Hughes'], 'ball', ['cole']],
    [3, 'Which club won 9–0 away at Southampton in October 2019?', 'Leicester City', ['Liverpool', 'Manchester City', 'Chelsea'], 'ball', ['leicester']],
    [3, 'What was the score when Portsmouth played Reading in 2007, the highest-scoring Premier League game?', '7–4', ['6–5', '8–3', '7–3'], 'ball', [], true],
    [1, 'Which manager won 13 Premier League titles with Manchester United?', 'Sir Alex Ferguson', ['Arsène Wenger', 'José Mourinho', 'Pep Guardiola'], 'tactics', ['alex ferguson', 'ferguson']],
    [2, "Who was Arsenal's manager for over 21 years, from 1996 to 2018?", 'Arsène Wenger', ['George Graham', 'Mikel Arteta', 'Unai Emery'], 'tactics', ['wenger']],
    [1, 'Who managed Manchester City to four titles in a row, from 2020–21 to 2023–24?', 'Pep Guardiola', ['Roberto Mancini', 'Manuel Pellegrini', 'Enzo Maresca'], 'tactics', ['guardiola', 'pep']],
    [2, 'Which club won the treble of league, FA Cup and Champions League in 1998–99?', 'Manchester United', ['Arsenal', 'Chelsea', 'Liverpool'], 'bigcup', ['man united', 'man utd']],
    [1, 'Which club won the treble of league, FA Cup and Champions League in 2022–23?', 'Manchester City', ['Arsenal', 'Manchester United', 'Liverpool'], 'bigcup', ['man city']],
    [2, 'How many points did Liverpool get in 2018–19, when they still finished second?', '97', ['92', '95', '99'], 'star'],
    [2, 'Which club were the first to win four Premier League titles in a row?', 'Manchester City', ['Manchester United', 'Chelsea', 'Arsenal'], 'trophy', ['man city']],
    [2, 'Who scored in a record 11 Premier League games in a row in 2015?', 'Jamie Vardy', ['Ruud van Nistelrooy', 'Harry Kane', 'Riyad Mahrez'], 'ball', ['vardy']],
    [2, 'Since 1995–96, how many teams have played in each Premier League season?', '20', ['18', '22', '24'], 'stadium'],
    [3, 'How many teams played in the very first Premier League season, 1992–93?', '22', ['18', '20', '24'], 'stadium'],
    [1, 'How many teams are relegated from the Premier League each season?', '3', ['2', '4', '5'], 'card'],
    [2, "Which club were Liverpool playing when Steven Gerrard slipped in April 2014?", 'Chelsea', ['Manchester City', 'Crystal Palace', 'Norwich City'], 'ball'],
    [2, 'How many Premier League games in a row did Manchester City win in 2017, a record shared with Liverpool?', '18', ['14', '16', '20'], 'star'],
    [3, 'Which goalkeeper is the oldest player in Premier League history, at 43?', 'John Burridge', ['Brad Friedel', 'Kevin Poole', 'Mark Schwarzer'], 'gloves', ['burridge']],
    [2, "Who became the Premier League's youngest ever player in 2022, aged 15?", 'Ethan Nwaneri', ['Myles Lewis-Skelly', 'Rio Ngumoha', 'Bukayo Saka'], 'cleat', ['nwaneri']],
    [2, 'Which Arsenal striker won the Golden Boot three seasons in a row, from 2003–04 to 2005–06?', 'Thierry Henry', ['Robin van Persie', 'Ian Wright', 'Nicolas Anelka'], 'cleat', ['henry']],
    [2, 'Which striker won three Golden Boots in a row in the 1990s, for Blackburn and Newcastle?', 'Alan Shearer', ['Andy Cole', 'Les Ferdinand', 'Robbie Fowler'], 'cleat', ['shearer']],
    [1, 'Which Manchester City striker scored a record 36 league goals in 2022–23?', 'Erling Haaland', ['Sergio Agüero', 'Julián Álvarez', 'Gabriel Jesus'], 'cleat', ['haaland']],
    [3, 'How many Premier League titles had Chelsea won by the end of 2025–26?', '5', ['3', '4', '6'], 'trophy'],
    [2, 'How many Premier League titles did Manchester City win from 2011–12 to 2023–24?', '8', ['6', '7', '9'], 'trophy'],
    [2, 'Which country is Mohamed Salah from?', 'Egypt', ['Morocco', 'Senegal', 'Algeria'], 'globe'],
    [2, 'Which country is Erling Haaland from?', 'Norway', ['Sweden', 'Denmark', 'Iceland'], 'globe'],
    [2, 'Which country is Son Heung-min from?', 'South Korea', ['Japan', 'China', 'North Korea'], 'globe', []],
    [2, 'Which country is Didier Drogba from?', 'Ivory Coast', ['Ghana', 'Cameroon', 'Senegal'], 'globe', ['cote d ivoire']],
    [2, "Which Nigerian striker was part of Arsenal's unbeaten 2003–04 squad?", 'Nwankwo Kanu', ['Jay-Jay Okocha', 'Yakubu', 'Obafemi Martins'], 'globe', ['kanu']],
    [2, 'Which Nigerian midfielder won the Premier League with Chelsea in 2009–10 and 2014–15?', 'John Obi Mikel', ['Victor Moses', 'Sunday Oliseh', 'Wilfred Ndidi'], 'globe', ['mikel', 'obi mikel']],
    [3, 'Which Nigerian wing-back won the 2016–17 title with Chelsea?', 'Victor Moses', ['Ola Aina', 'Wilfred Ndidi', 'Alex Iwobi'], 'globe', ['moses']],
    [3, 'Which Nigerian playmaker starred for Bolton Wanderers in the 2000s?', 'Jay-Jay Okocha', ['Nwankwo Kanu', 'Taribo West', 'Celestine Babayaro'], 'globe', ['okocha']],
    [1, 'Which club plays at Anfield?', 'Liverpool', ['Everton', 'Manchester United', 'Chelsea'], 'stadium'],
    [1, 'Which club plays at Old Trafford?', 'Manchester United', ['Manchester City', 'Liverpool', 'Arsenal'], 'stadium', ['man united', 'man utd']],
    [1, 'Which club plays at Stamford Bridge?', 'Chelsea', ['Fulham', 'Arsenal', 'Tottenham Hotspur'], 'stadium'],
    [1, "Which club moved to the Emirates Stadium in 2006?", 'Arsenal', ['Tottenham Hotspur', 'West Ham United', 'Chelsea'], 'stadium'],
    [1, "Which club plays at St James' Park?", 'Newcastle United', ['Sunderland', 'Leeds United', 'Aston Villa'], 'stadium', ['newcastle']],
    [2, 'Which club plays at Villa Park?', 'Aston Villa', ['Birmingham City', 'Wolverhampton Wanderers', 'West Bromwich Albion'], 'stadium', ['villa']],
    [2, 'Which London club plays at Craven Cottage?', 'Fulham', ['Brentford', 'Crystal Palace', 'Queens Park Rangers'], 'stadium'],
    [2, 'Which club plays at Selhurst Park?', 'Crystal Palace', ['Fulham', 'Brentford', 'Charlton Athletic'], 'stadium', ['palace']],
    [2, 'Which club plays at Molineux?', 'Wolverhampton Wanderers', ['West Bromwich Albion', 'Aston Villa', 'Stoke City'], 'stadium', ['wolves']],
    [2, 'What was Arsenal\'s home ground before they moved in 2006?', 'Highbury', ['White Hart Lane', 'Upton Park', 'Maine Road'], 'stadium'],
    [2, 'Which ground did Manchester City leave in 2003?', 'Maine Road', ['Highbury', 'Upton Park', 'The Dell'], 'stadium'],
    [3, "What was Tottenham's home ground until 2017?", 'White Hart Lane', ['Highbury', 'The Valley', 'Loftus Road'], 'stadium'],
    [3, 'Which club played at Upton Park until 2016?', 'West Ham United', ['Tottenham Hotspur', 'Fulham', 'Charlton Athletic'], 'stadium', ['west ham']],
    [1, "Which club is nicknamed 'The Gunners'?", 'Arsenal', ['Chelsea', 'Tottenham Hotspur', 'West Ham United'], 'shirt'],
    [1, "Which club is nicknamed 'The Red Devils'?", 'Manchester United', ['Liverpool', 'Arsenal', 'Nottingham Forest'], 'shirt', ['man united', 'man utd']],
    [1, "Which club is nicknamed 'The Hammers'?", 'West Ham United', ['Fulham', 'Crystal Palace', 'Brentford'], 'shirt', ['west ham']],
    [2, "Which club is nicknamed 'The Toffees'?", 'Everton', ['Liverpool', 'Blackburn Rovers', 'Bolton Wanderers'], 'shirt'],
    [2, "Which club is nicknamed 'The Magpies'?", 'Newcastle United', ['Sunderland', 'Leeds United', 'West Bromwich Albion'], 'shirt', ['newcastle']],
    [2, "Which club is nicknamed 'The Foxes'?", 'Leicester City', ['Norwich City', 'Ipswich Town', 'Watford'], 'shirt', ['leicester']],
    [2, "Which club is nicknamed 'The Black Cats'?", 'Sunderland', ['Newcastle United', 'Hull City', 'Middlesbrough'], 'shirt'],
    [2, "Which club is nicknamed 'The Seagulls'?", 'Brighton & Hove Albion', ['Southampton', 'Bournemouth', 'Crystal Palace'], 'shirt', ['brighton']],
    [2, "Which club is nicknamed 'The Citizens'?", 'Manchester City', ['Leicester City', 'Stoke City', 'Hull City'], 'shirt', ['man city']],
    [2, "Which club is nicknamed 'The Saints'?", 'Southampton', ['Portsmouth', 'Brighton & Hove Albion', 'Reading'], 'shirt'],
    [3, "Which club is nicknamed 'The Cottagers'?", 'Fulham', ['Brentford', 'Watford', 'Burnley'], 'shirt'],
    [3, "Which club is nicknamed 'The Canaries'?", 'Norwich City', ['Watford', 'Ipswich Town', 'Leicester City'], 'shirt', ['norwich']],
    [3, "Which club is nicknamed 'The Cherries'?", 'Bournemouth', ['Brentford', 'Southampton', 'Burnley'], 'shirt'],
    [3, "Which club is nicknamed 'The Baggies'?", 'West Bromwich Albion', ['Wolverhampton Wanderers', 'Aston Villa', 'Stoke City'], 'shirt', ['west brom']],
    [3, "Which club is nicknamed 'The Hornets'?", 'Watford', ['Brentford', 'Norwich City', 'Burnley'], 'shirt'],
    [1, 'Which club do Arsenal face in the North London derby?', 'Tottenham Hotspur', ['Chelsea', 'West Ham United', 'Fulham'], 'ball', ['tottenham', 'spurs']],
    [1, 'Which club do Liverpool face in the Merseyside derby?', 'Everton', ['Manchester United', 'Tranmere Rovers', 'Manchester City'], 'ball'],
    [2, 'Which club do Newcastle United face in the Tyne–Wear derby?', 'Sunderland', ['Middlesbrough', 'Leeds United', 'Hull City'], 'ball'],
    [3, 'Which club do Aston Villa face in the Second City derby?', 'Birmingham City', ['West Bromwich Albion', 'Wolverhampton Wanderers', 'Coventry City'], 'ball', ['birmingham']],
    [1, 'In which season did Leicester City win the Premier League?', '2015–16', ['2014–15', '2016–17', '2013–14'], 'trophy', [], true],
    [2, "Which season gave Liverpool their first league title in 30 years?", '2019–20', ['2018–19', '2020–21', '2013–14'], 'trophy', [], true],
    [2, 'Which club won the league with 95 points in 2004–05, a record at the time?', 'Chelsea', ['Arsenal', 'Manchester United', 'Liverpool'], 'trophy'],
  ]);
}

// ================= Champions League =================
{
  const T: Tile = 'championsleague';
  const name = (season: string) => (endYear(season) < 1993 ? 'European Cup' : 'Champions League');
  const FAMOUS = new Set([1999, 2005, 2012, 1968, 1967]);
  D.UCL.forEach(([s, win, , ru, city], i) => {
    const y = endYear(s);
    const clubs = around(D.UCL, i, 8, (r) => [r[1], r[3]], y >= 1993 ? ['Barcelona', 'Real Madrid', 'Bayern Munich', 'Manchester United', 'Juventus', 'Chelsea'] : ['Real Madrid', 'Benfica', 'AC Milan', 'Liverpool', 'Bayern Munich']);
    const cities = around(D.UCL, i, 10, (r) => [r[4]], ['Lisbon', 'Paris', 'Berlin', 'Vienna', 'Rome', 'London']);
    const comp = name(s);
    const dw: Difficulty = y >= 2010 || FAMOUS.has(y) ? 1 : y >= 1993 ? 2 : y >= 1977 ? 3 : 3;
    add(T, dw, `Who won the ${y} ${comp} final?`, win, clubs, 'bigcup', { prefer: [ru] });
    if (y >= 1993 || [1960, 1967, 1968, 1985, 1986].includes(y)) add(T, y >= 2015 ? 2 : 3, `Who did ${win} beat in the ${y} ${comp} final?`, ru, clubs.filter((c) => c !== win), 'medal');
    if (y >= 1993) add(T, y >= 2015 || y === 2005 ? 2 : 3, `In which city was the ${y} ${comp} final played?`, city, cities, 'map', city === 'Saint-Denis' ? { alt: ['paris'] } : {});
  });
  const SC = ['1–0', '2–0', '2–1', '3–0', '3–1', '4–0', '4–1', '5–0', '3–3', '7–3', '2–2', '4–3', '5–3', '1–1'];
  const score = (d: Difficulty, y: number, text: string, sc: string) => add(T, d, text, sc, SC, 'net', { t0: true });
  score(2, 2005, 'What was the score after extra time in the 2005 final between Liverpool and AC Milan?', '3–3');
  score(3, 1960, 'Real Madrid beat Eintracht Frankfurt in the highest-scoring final ever, in 1960. What was the score?', '7–3');
  score(1, 2025, 'What was the score when PSG beat Inter Milan in the 2025 final?', '5–0');
  score(2, 1994, 'What was the score when AC Milan beat Barcelona in the 1994 final?', '4–0');
  score(2, 2017, 'What was the score when Real Madrid beat Juventus in the 2017 final?', '4–1');
  score(2, 1999, 'What was the final score when Manchester United beat Bayern Munich in 1999?', '2–1');

  const MGRS = ['Sir Alex Ferguson', 'Rafael Benítez', 'José Mourinho', 'Pep Guardiola', 'Luis Enrique', 'Frank Rijkaard', 'Roberto Di Matteo', 'Thomas Tuchel', 'Jupp Heynckes', 'Hansi Flick', 'Jürgen Klopp', 'Carlo Ancelotti', 'Zinedine Zidane', 'Ottmar Hitzfeld', 'Louis van Gaal', 'Marcello Lippi', 'Vicente del Bosque', 'Fabio Capello', 'Arrigo Sacchi', 'Johan Cruyff', 'Bob Paisley', 'Brian Clough', 'Jock Stein', 'Matt Busby', 'Diego Simeone', 'Arsène Wenger'];
  const mgr = (d: Difficulty, y: number, club: string, who: string) => add(T, d, `Who managed ${club} to the ${y} ${y < 1993 ? 'European Cup' : 'Champions League'}?`, who, MGRS, 'tactics', { person: true });
  mgr(2, 1999, 'Manchester United', 'Sir Alex Ferguson');
  mgr(2, 2005, 'Liverpool', 'Rafael Benítez');
  mgr(2, 2004, 'Porto', 'José Mourinho');
  mgr(2, 2010, 'Inter Milan', 'José Mourinho');
  mgr(1, 2009, 'Barcelona', 'Pep Guardiola');
  mgr(1, 2023, 'Manchester City', 'Pep Guardiola');
  mgr(2, 2015, 'Barcelona', 'Luis Enrique');
  mgr(1, 2025, 'Paris Saint-Germain', 'Luis Enrique');
  mgr(2, 2006, 'Barcelona', 'Frank Rijkaard');
  mgr(2, 2012, 'Chelsea', 'Roberto Di Matteo');
  mgr(2, 2021, 'Chelsea', 'Thomas Tuchel');
  mgr(3, 2013, 'Bayern Munich', 'Jupp Heynckes');
  mgr(2, 2020, 'Bayern Munich', 'Hansi Flick');
  mgr(1, 2019, 'Liverpool', 'Jürgen Klopp');
  mgr(2, 2014, 'Real Madrid', 'Carlo Ancelotti');
  mgr(1, 2016, 'Real Madrid', 'Zinedine Zidane');
  mgr(3, 1997, 'Borussia Dortmund', 'Ottmar Hitzfeld');
  mgr(3, 1995, 'Ajax', 'Louis van Gaal');
  mgr(3, 1996, 'Juventus', 'Marcello Lippi');
  mgr(3, 2000, 'Real Madrid', 'Vicente del Bosque');
  mgr(3, 1994, 'AC Milan', 'Fabio Capello');
  mgr(3, 1989, 'AC Milan', 'Arrigo Sacchi');
  mgr(3, 1992, 'Barcelona', 'Johan Cruyff');
  mgr(3, 1977, 'Liverpool', 'Bob Paisley');
  mgr(3, 1979, 'Nottingham Forest', 'Brian Clough');
  mgr(3, 1967, 'Celtic', 'Jock Stein');
  mgr(3, 1968, 'Manchester United', 'Matt Busby');

  hand(T, [
    [1, 'Which club won the first five European Cups, from 1956 to 1960?', 'Real Madrid', ['Benfica', 'AC Milan', 'Barcelona'], 'bigcup'],
    [2, 'Which Real Madrid winger won six European Cups between 1956 and 1966?', 'Paco Gento', ['Alfredo Di Stéfano', 'Ferenc Puskás', 'Raymond Kopa'], 'star', ['gento', 'francisco gento']],
    [1, "Who scored 140 Champions League goals, the competition's all-time record?", 'Cristiano Ronaldo', ['Lionel Messi', 'Robert Lewandowski', 'Karim Benzema'], 'ball', ['cristiano', 'ronaldo', 'cr7']],
    [2, 'How many Champions League goals did Lionel Messi score?', '129', ['105', '121', '140'], 'ball'],
    [1, 'Which club came back from 3–0 down at half-time to win the 2005 final?', 'Liverpool', ['AC Milan', 'Chelsea', 'Manchester United'], 'bigcup'],
    [2, "Which goalkeeper saved Andriy Shevchenko's penalty to win the 2005 final?", 'Jerzy Dudek', ['Iker Casillas', 'Pepe Reina', 'Dida'], 'gloves', ['dudek']],
    [1, 'Which two substitutes scored in stoppage time to win the 1999 final for Manchester United?', 'Teddy Sheringham and Ole Gunnar Solskjær', ['Dwight Yorke and Andy Cole', 'David Beckham and Paul Scholes', 'Ryan Giggs and Roy Keane'], 'ball', ['sheringham and solskjaer', 'solskjaer and sheringham'], true],
    [1, "Who scored Chelsea's late equaliser and the winning penalty in the 2012 final?", 'Didier Drogba', ['Frank Lampard', 'Juan Mata', 'Fernando Torres'], 'ball', ['drogba']],
    [2, "Who scored Real Madrid's stoppage-time equaliser in the 2014 final?", 'Sergio Ramos', ['Gareth Bale', 'Cristiano Ronaldo', 'Marcelo'], 'ball', ['ramos']],
    [1, 'Who scored a famous overhead kick in the 2018 final?', 'Gareth Bale', ['Cristiano Ronaldo', 'Karim Benzema', 'Mohamed Salah'], 'ball', ['bale']],
    [2, "Who scored Liverpool's penalty in the second minute of the 2019 final?", 'Mohamed Salah', ['Sadio Mané', 'Divock Origi', 'Roberto Firmino'], 'ball', ['salah']],
    [2, 'Who scored the only goal of the 2020 final, against his old club PSG?', 'Kingsley Coman', ['Robert Lewandowski', 'Thomas Müller', 'Serge Gnabry'], 'ball', ['coman']],
    [1, "Who scored Chelsea's winner in the 2021 final?", 'Kai Havertz', ['Mason Mount', 'Timo Werner', "N'Golo Kanté"], 'ball', ['havertz']],
    [2, 'Who scored the only goal of the 2022 final?', 'Vinícius Júnior', ['Karim Benzema', 'Luka Modrić', 'Federico Valverde'], 'ball', ['vinicius', 'vinicius jr']],
    [1, 'Who scored the only goal of the 2023 final for Manchester City?', 'Rodri', ['Erling Haaland', 'Kevin De Bruyne', 'Phil Foden'], 'ball'],
    [2, 'Which young PSG winger scored twice in the 2025 final?', 'Désiré Doué', ['Bradley Barcola', 'Senny Mayulu', 'Warren Zaïre-Emery'], 'ball', ['doue']],
    [2, "Who scored Arsenal's goal in the 2026 final?", 'Kai Havertz', ['Bukayo Saka', 'Viktor Gyökeres', 'Martin Ødegaard'], 'ball', ['havertz']],
    [2, 'Who equalised for PSG from the penalty spot in the 2026 final?', 'Ousmane Dembélé', ['Khvicha Kvaratskhelia', 'Achraf Hakimi', 'Gonçalo Ramos'], 'ball', ['dembele']],
    [3, 'Which Arsenal defender missed the deciding penalty in the 2026 final shootout?', 'Gabriel Magalhães', ['William Saliba', 'Ben White', 'Jurriën Timber'], 'gloves', ['gabriel']],
    [2, 'Who scored twice for Inter Milan in the 2010 final?', 'Diego Milito', ["Samuel Eto'o", 'Wesley Sneijder', 'Goran Pandev'], 'ball', ['milito']],
    [2, "Who scored Bayern Munich's late winner in the 2013 final?", 'Arjen Robben', ['Thomas Müller', 'Mario Mandžukić', 'Franck Ribéry'], 'ball', ['robben']],
    [2, 'Who scored twice for AC Milan in the 2007 final?', 'Filippo Inzaghi', ['Kaká', 'Andriy Shevchenko', 'Clarence Seedorf'], 'ball', ['inzaghi']],
    [2, 'Who scored a famous volley for Real Madrid in the 2002 final?', 'Zinedine Zidane', ['Raúl', 'Roberto Carlos', 'Luís Figo'], 'ball', ['zidane']],
    [2, "Who scored Ajax's winner in the 1995 final?", 'Patrick Kluivert', ['Jari Litmanen', 'Marc Overmars', 'Edgar Davids'], 'ball', ['kluivert']],
    [3, "Who scored Borussia Dortmund's famous lob in the 1997 final?", 'Lars Ricken', ['Karl-Heinz Riedle', 'Andreas Möller', 'Matthias Sammer'], 'ball', ['ricken']],
    [3, "Who scored Real Madrid's winner in the 1998 final?", 'Predrag Mijatović', ['Raúl', 'Fernando Morientes', 'Clarence Seedorf'], 'ball', ['mijatovic']],
    [2, "Who headed in Barcelona's second goal in the 2009 final?", 'Lionel Messi', ["Samuel Eto'o", 'Thierry Henry', 'Xavi'], 'ball', ['messi']],
    [3, 'Who scored the opening goal of the 2009 final for Barcelona?', "Samuel Eto'o", ['Lionel Messi', 'Thierry Henry', 'Andrés Iniesta'], 'ball', ['eto o', 'etoo']],
    [1, 'Which Portuguese star scored twice for Real Madrid in the 2017 final?', 'Cristiano Ronaldo', ['Pepe', 'Fábio Coentrão', 'Raphaël Varane'], 'ball', ['cristiano', 'ronaldo']],
    [2, 'Who scored the winning penalty in the 2016 final shootout?', 'Cristiano Ronaldo', ['Sergio Ramos', 'Gareth Bale', 'Marcelo'], 'gloves', ['cristiano', 'ronaldo']],
    [2, 'Which Chelsea captain slipped taking a penalty in the 2008 final shootout?', 'John Terry', ['Frank Lampard', 'Didier Drogba', 'Michael Ballack'], 'gloves', ['terry']],
    [2, 'Which manager won Champions League titles with both AC Milan and Real Madrid?', 'Carlo Ancelotti', ['Fabio Capello', 'Arrigo Sacchi', 'Zinedine Zidane'], 'tactics', ['ancelotti']],
    [2, 'By 2024, how many Champions League titles had Carlo Ancelotti won as a manager, a record?', '5', ['3', '4', '6'], 'tactics'],
    [2, 'Which Scottish club were the first British winners of the European Cup, in 1967?', 'Celtic', ['Rangers', 'Aberdeen', 'Hearts'], 'bigcup'],
    [2, "What nickname was given to Celtic's 1967 European Cup winners?", 'The Lisbon Lions', ['The Glasgow Giants', 'The Celtic Tigers', 'The Bhoys of Glory'], 'bigcup', ['lisbon lions']],
    [2, 'Which English club has won more European Cups than English league titles?', 'Nottingham Forest', ['Aston Villa', 'Chelsea', 'Liverpool'], 'bigcup', ['forest']],
    [2, "What is the Champions League trophy's famous nickname?", 'Big Ears', ['The Silver Lady', 'The Jug', 'Old Tin'], 'bigcup', ['old big ears']],
    [3, 'The Champions League anthem is adapted from which piece by Handel?', 'Zadok the Priest', ['Messiah', 'Water Music', 'Music for the Royal Fireworks'], 'note'],
    [2, 'In which year was the European Cup relaunched as the Champions League?', '1992', ['1988', '1995', '1999'], 'book'],
    [3, 'From which season did UEFA scrap the away goals rule?', '2021–22', ['2018–19', '2019–20', '2023–24'], 'book', [], true],
    [2, "How many teams play in the Champions League's league phase, introduced in 2024–25?", '36', ['32', '40', '48'], 'stadium'],
    [2, 'By 2026, which club had lost a record seven European Cup and Champions League finals?', 'Juventus', ['Benfica', 'Bayern Munich', 'Atlético Madrid'], 'medal', ['juve']],
    [3, 'Who scored the fastest Champions League goal, after 10.12 seconds in 2007?', 'Roy Makaay', ['Alessandro Del Piero', 'Gilberto Silva', 'Jonas'], 'hourglass', ['makaay']],
    [2, 'Which Romanian club were the first from Eastern Europe to win the European Cup, in 1986?', 'Steaua București', ['Dinamo Bucharest', 'Red Star Belgrade', 'Dynamo Kyiv'], 'bigcup', ['steaua', 'steaua bucharest']],
    [2, 'By 2026, clubs from which country had won the most European Cups and Champions Leagues?', 'Spain', ['England', 'Italy', 'Germany'], 'globe'],
    [1, 'Which club won three Champions Leagues in a row from 2016 to 2018?', 'Real Madrid', ['Barcelona', 'Bayern Munich', 'Juventus'], 'bigcup'],
    [2, 'Which club won three European Cups in a row from 1971 to 1973?', 'Ajax', ['Bayern Munich', 'Benfica', 'Inter Milan'], 'bigcup'],
    [2, 'Which club won three European Cups in a row from 1974 to 1976?', 'Bayern Munich', ['Ajax', 'Liverpool', 'Borussia Mönchengladbach'], 'bigcup', ['bayern']],
    [1, 'Which club won its first Champions League in 2025, beating Inter Milan?', 'Paris Saint-Germain', ['Arsenal', 'Barcelona', 'Manchester City'], 'bigcup', ['psg']],
    [2, 'Which French club won the very first Champions League final, in 1993?', 'Marseille', ['Paris Saint-Germain', 'Monaco', 'Lyon'], 'bigcup'],
    [1, "Which club won the 2010 treble under José Mourinho?", 'Inter Milan', ['AC Milan', 'Juventus', 'Roma'], 'bigcup', ['inter']],
    [2, 'Which club won the treble in both 2013 and 2020?', 'Bayern Munich', ['Barcelona', 'Real Madrid', 'Inter Milan'], 'bigcup', ['bayern']],
    [2, 'Which club won the treble in both 2009 and 2015?', 'Barcelona', ['Bayern Munich', 'Real Madrid', 'Manchester United'], 'bigcup', ['barca']],
    [2, 'Which Dutch club won the treble in 1972?', 'Ajax', ['PSV Eindhoven', 'Feyenoord', 'AZ Alkmaar'], 'bigcup'],
    [3, 'Which Dutch club won the treble in 1988?', 'PSV Eindhoven', ['Ajax', 'Feyenoord', 'Twente'], 'bigcup', ['psv']],
  ]);
}

// ================= Europe's top leagues =================
{
  const T: Tile = 'topleagues';
  const run = (label: string, rows: [string, string, string, string[]?][], hard: (y: number) => Difficulty, extra: string[], scorerDiff: (y: number) => Difficulty | 0) => {
    rows.forEach(([s, champ, ru, top], i) => {
      const y = yearOf(s);
      const clubs = around(rows, i, 8, (r) => [r[1], r[2]], extra);
      const scorers = around(rows, i, 7, (r) => r[3] ?? [], label === 'La Liga' && y >= 2005 ? ['Lionel Messi', 'Cristiano Ronaldo'] : []);
      add(T, hard(y), `Which club won the ${s} ${label}?`, champ, clubs, 'trophy', { prefer: ru ? [ru] : [] });
      const sd = scorerDiff(y);
      if (sd && top && top.length === 1) add(T, sd, `Who was the ${label} top scorer in ${s}?`, top[0], scorers, 'cleat', { person: true });
    });
  };
  run('La Liga', D.LALIGA, (y) => (y >= 2016 || y === 2013 ? 1 : y >= 2004 ? 2 : 3), ['Sevilla', 'Villarreal', 'Real Betis'], (y) => (y >= 1998 ? (y >= 2009 ? 2 : 3) : 0));
  run('Serie A', D.SERIEA, (y) => (y >= 2016 || y === 2022 ? 1 : y >= 2006 ? 2 : 3), ['Fiorentina', 'Atalanta', 'Parma'], (y) => (y >= 1998 && y !== 2022 ? (y >= 2015 ? 2 : 3) : 0));
  run('Bundesliga', D.BUNDESLIGA.map(([s, c, r, t]) => [s, c, r, t] as [string, string, string, string[]]), (y) => (y >= 2013 ? 1 : y >= 2000 ? 2 : 3), ['Hertha BSC', 'Eintracht Frankfurt'], (y) => (y >= 1996 && y <= 2024 ? (y >= 2013 ? 2 : 3) : 0));
  run('Ligue 1', D.LIGUE1.map(([s, c, r]) => [s, c, r] as [string, string, string]), (y) => (y >= 2013 ? 1 : y >= 2001 ? 2 : 3), ['Nice', 'Rennes', 'Saint-Étienne'], () => 0);
  for (const [s, , , top, g] of D.BUNDESLIGA)
    if (top.length === 1 && g && [1971, 2020, 2023, 2003, 1969].includes(yearOf(s)))
      add(T, yearOf(s) >= 2020 ? 2 : 3, `How many Bundesliga goals did ${top[0]} score in ${s}?`, String(g), ['22', '28', '30', '32', '34', '35', '36', '38', '40', '41', '42'], 'cleat');

  hand(T, [
    [1, 'Which club won nine Serie A titles in a row, from 2011–12 to 2019–20?', 'Juventus', ['Inter Milan', 'AC Milan', 'Napoli'], 'trophy', ['juve']],
    [1, 'Which club won eleven Bundesliga titles in a row, from 2012–13 to 2022–23?', 'Bayern Munich', ['Borussia Dortmund', 'RB Leipzig', 'Bayer Leverkusen'], 'trophy', ['bayern']],
    [1, 'Which club won the 2023–24 Bundesliga without losing a single league game?', 'Bayer Leverkusen', ['Bayern Munich', 'VfB Stuttgart', 'Borussia Dortmund'], 'shield', ['leverkusen']],
    [2, "Who managed Bayer Leverkusen's unbeaten 2023–24 title season?", 'Xabi Alonso', ['Julian Nagelsmann', 'Thomas Tuchel', 'Roger Schmidt'], 'tactics', ['alonso']],
    [2, "Who broke Gerd Müller's record with 41 Bundesliga goals in 2020–21?", 'Robert Lewandowski', ['Harry Kane', 'Erling Haaland', 'Pierre-Emerick Aubameyang'], 'cleat', ['lewandowski']],
    [1, 'Who scored a La Liga record 50 goals in 2011–12?', 'Lionel Messi', ['Cristiano Ronaldo', 'Luis Suárez', 'Radamel Falcao'], 'cleat', ['messi']],
    [2, 'Who scored 474 La Liga goals for Barcelona?', 'Lionel Messi', ['Luis Suárez', 'Samuel Eto\'o', 'Rivaldo'], 'cleat', ['messi']],
    [2, 'Which Bayern Munich legend scored 365 Bundesliga goals?', 'Gerd Müller', ['Karl-Heinz Rummenigge', 'Thomas Müller', 'Robert Lewandowski'], 'cleat', ['gerd muller']],
    [3, 'Who scored 274 Serie A goals, the all-time record?', 'Silvio Piola', ['Francesco Totti', 'Gunnar Nordahl', 'Giuseppe Meazza'], 'cleat', ['piola']],
    [3, 'Which striker scored 299 goals in the French top flight, the all-time record?', 'Delio Onnis', ['Bernard Lacombe', 'Jean-Pierre Papin', 'Zlatan Ibrahimović'], 'cleat', ['onnis']],
    [2, 'Which club won Serie A in 2022–23, their first title since the Maradona era?', 'Napoli', ['Lazio', 'Inter Milan', 'Roma'], 'trophy'],
    [2, 'Which Argentine legend led Napoli to Serie A titles in 1987 and 1990?', 'Diego Maradona', ['Gabriel Batistuta', 'Daniel Passarella', 'Mario Kempes'], 'star', ['maradona']],
    [1, 'Which club won seven Ligue 1 titles in a row, from 2001–02 to 2007–08?', 'Lyon', ['Marseille', 'Bordeaux', 'Monaco'], 'trophy'],
    [2, 'Which club was stripped of the 1992–93 French title?', 'Marseille', ['Paris Saint-Germain', 'Monaco', 'Bordeaux'], 'card'],
    [2, 'Which club, starring a teenage Kylian Mbappé, won Ligue 1 in 2016–17?', 'Monaco', ['Paris Saint-Germain', 'Lyon', 'Nice'], 'trophy'],
    [1, 'Which two clubs play El Clásico?', 'Real Madrid and Barcelona', ['Real Madrid and Atlético Madrid', 'Barcelona and Valencia', 'Sevilla and Real Betis'], 'ball', ['barcelona and real madrid'], true],
    [2, 'Which club shares the San Siro with AC Milan?', 'Inter Milan', ['Juventus', 'Atalanta', 'Torino'], 'stadium', ['inter']],
    [2, 'Which club do Bayern Munich face in Der Klassiker?', 'Borussia Dortmund', ['Bayer Leverkusen', 'Schalke 04', 'RB Leipzig'], 'ball', ['dortmund', 'bvb']],
    [2, 'Which club do PSG face in Le Classique?', 'Marseille', ['Lyon', 'Monaco', 'Lille'], 'ball'],
    [3, 'Which club do Borussia Dortmund face in the Revierderby?', 'Schalke 04', ['Bayern Munich', 'Bayer Leverkusen', 'VfL Bochum'], 'ball', ['schalke']],
    [2, "Which club do Juventus face in the Derby d'Italia?", 'Inter Milan', ['AC Milan', 'Torino', 'Roma'], 'ball', ['inter']],
    [2, 'Which club shares the Stadio Olimpico with Roma?', 'Lazio', ['Napoli', 'Fiorentina', 'Torino'], 'stadium'],
    [2, 'Which club do Juventus face in the Turin derby?', 'Torino', ['Sampdoria', 'Genoa', 'AC Milan'], 'ball'],
    [2, 'Which club do Real Madrid face in the Madrid derby?', 'Atlético Madrid', ['Getafe', 'Rayo Vallecano', 'Real Betis'], 'ball', ['atletico', 'atleti']],
    [3, 'Which club do Sevilla face in the Seville derby?', 'Real Betis', ['Málaga', 'Granada', 'Cádiz'], 'ball', ['betis']],
    [1, 'Which club plays at the Santiago Bernabéu?', 'Real Madrid', ['Atlético Madrid', 'Barcelona', 'Valencia'], 'stadium'],
    [1, 'Which club plays at the Camp Nou?', 'Barcelona', ['Real Madrid', 'Espanyol', 'Valencia'], 'stadium', ['barca']],
    [1, 'Which club plays at the Allianz Arena?', 'Bayern Munich', ['Borussia Dortmund', 'Juventus', 'Bayer Leverkusen'], 'stadium', ['bayern']],
    [2, "Whose stadium has the famous 'Yellow Wall' stand?", 'Borussia Dortmund', ['Bayern Munich', 'Bayer Leverkusen', 'Werder Bremen'], 'stadium', ['dortmund', 'bvb']],
    [1, 'Which club plays at the Parc des Princes?', 'Paris Saint-Germain', ['Marseille', 'Lyon', 'Monaco'], 'stadium', ['psg']],
    [2, 'Which club plays at the Stade Vélodrome?', 'Marseille', ['Lyon', 'Paris Saint-Germain', 'Nice'], 'stadium'],
    [2, 'Which club plays at the Mestalla?', 'Valencia', ['Villarreal', 'Levante', 'Sevilla'], 'stadium'],
    [3, 'Which club plays at San Mamés?', 'Athletic Bilbao', ['Real Sociedad', 'Osasuna', 'Alavés'], 'stadium', ['bilbao', 'athletic']],
    [2, 'In which city do Juventus play?', 'Turin', ['Milan', 'Rome', 'Genoa'], 'map'],
    [2, "Which club is nicknamed 'Los Blancos'?", 'Real Madrid', ['Valencia', 'Real Sociedad', 'Sevilla'], 'shirt'],
    [2, "Which club's colours are known as 'Blaugrana'?", 'Barcelona', ['Real Madrid', 'Atlético Madrid', 'Valencia'], 'shirt', ['barca']],
    [2, "Which Serie A club is nicknamed 'The Old Lady'?", 'Juventus', ['AC Milan', 'Inter Milan', 'Roma'], 'shirt', ['juve']],
    [2, "Which club is nicknamed the 'Rossoneri'?", 'AC Milan', ['Inter Milan', 'Roma', 'Genoa'], 'shirt'],
    [2, "Which club is nicknamed the 'Nerazzurri'?", 'Inter Milan', ['AC Milan', 'Juventus', 'Lazio'], 'shirt', ['inter']],
    [3, "Which club is nicknamed the 'Giallorossi'?", 'Roma', ['Lazio', 'Napoli', 'Fiorentina'], 'shirt'],
    [3, "Which club is nicknamed 'Los Colchoneros'?", 'Atlético Madrid', ['Real Madrid', 'Getafe', 'Valencia'], 'shirt', ['atletico', 'atleti']],
    [3, "Which club is nicknamed 'Die Werkself'?", 'Bayer Leverkusen', ['VfL Wolfsburg', 'Schalke 04', 'RB Leipzig'], 'shirt', ['leverkusen']],
    [2, 'By 2026, which club had won 36 Spanish league titles, the most of any?', 'Real Madrid', ['Barcelona', 'Atlético Madrid', 'Athletic Bilbao'], 'trophy'],
    [2, 'By 2026, which club had won 36 Italian league titles, the record?', 'Juventus', ['Inter Milan', 'AC Milan', 'Genoa'], 'trophy', ['juve']],
    [1, 'By 2026, which club had won 34 Bundesliga titles?', 'Bayern Munich', ['Borussia Dortmund', 'Borussia Mönchengladbach', 'Werder Bremen'], 'trophy', ['bayern']],
    [2, 'By 2026, which club had won a record 14 French league titles?', 'Paris Saint-Germain', ['Marseille', 'Saint-Étienne', 'Lyon'], 'trophy', ['psg']],
    [2, 'Who managed Atlético Madrid to La Liga titles in 2013–14 and 2020–21?', 'Diego Simeone', ['Luis Aragonés', 'Quique Sánchez Flores', 'Gregorio Manzano'], 'tactics', ['simeone']],
    [2, 'Who managed Barcelona to the 2024–25 La Liga title?', 'Hansi Flick', ['Xavi', 'Ernesto Valverde', 'Ronald Koeman'], 'tactics', ['flick']],
    [2, 'Who managed Napoli to the 2024–25 Serie A title?', 'Antonio Conte', ['Luciano Spalletti', 'Maurizio Sarri', 'Carlo Ancelotti'], 'tactics', ['conte']],
    [2, 'Who managed Napoli to the 2022–23 Serie A title?', 'Luciano Spalletti', ['Antonio Conte', 'Maurizio Sarri', 'Rafael Benítez'], 'tactics', ['spalletti']],
    [2, 'Who managed Inter Milan to the 2025–26 Serie A title?', 'Cristian Chivu', ['Simone Inzaghi', 'Antonio Conte', 'Stefano Pioli'], 'tactics', ['chivu']],
    [2, 'Who managed Borussia Dortmund to Bundesliga titles in 2010–11 and 2011–12?', 'Jürgen Klopp', ['Thomas Tuchel', 'Lucien Favre', 'Ottmar Hitzfeld'], 'tactics', ['klopp']],
    [2, 'Who managed Juventus to the first of their nine titles in a row, in 2011–12?', 'Antonio Conte', ['Massimiliano Allegri', 'Maurizio Sarri', 'Marcello Lippi'], 'tactics', ['conte']],
    [3, 'Who managed Lille to the 2020–21 Ligue 1 title?', 'Christophe Galtier', ['Rudi Garcia', 'Paulo Fonseca', 'Claude Puel'], 'tactics', ['galtier']],
    [1, 'In which country is the Bundesliga played?', 'Germany', ['Austria', 'Switzerland', 'Netherlands'], 'globe'],
    [1, 'In which country is Serie A played?', 'Italy', ['Spain', 'Portugal', 'Greece'], 'globe'],
    [1, 'In which country is La Liga played?', 'Spain', ['Portugal', 'Italy', 'Argentina'], 'globe'],
    [1, 'In which country is Ligue 1 played?', 'France', ['Belgium', 'Switzerland', 'Monaco'], 'globe'],
    [2, 'How many teams play in each Bundesliga season?', '18', ['16', '20', '22'], 'stadium'],
    [2, 'How many teams play in each La Liga season?', '20', ['18', '22', '16'], 'stadium'],
    [3, 'Since 2023–24, how many teams have played in each Ligue 1 season?', '18', ['16', '20', '22'], 'stadium'],
    [1, 'Which Nigerian striker was Serie A top scorer when Napoli won the 2022–23 title?', 'Victor Osimhen', ['Ademola Lookman', 'Kelechi Iheanacho', 'Samuel Chukwueze'], 'cleat', ['osimhen']],
  ]);
}

// ================= Football (international, legends, rules) =================
{
  const T: Tile = 'football';
  const hosts = uniq(D.WORLD_CUP.map((r) => r[3]).concat(['Germany', 'Italy', 'Spain', 'France', 'Argentina', 'Mexico', 'England']));
  const boots = ['Miroslav Klose', 'Davor Šuker', 'Gary Lineker', 'Rivaldo', 'Gabriel Batistuta', 'Thierry Henry'];
  D.WORLD_CUP.forEach(([y, win, ru, host, gb], i) => {
    const nations = around(D.WORLD_CUP, i, 4, (r) => [r[1], r[2]], ['Brazil', 'Germany', 'Italy', 'Argentina', 'France', 'Netherlands']);
    const boots = around(D.WORLD_CUP, i, 4, (r) => [r[4]], y >= 1990 ? ['Lionel Messi', 'Gabriel Batistuta', 'Thierry Henry'] : ['Pelé', 'Johan Cruyff', 'Diego Maradona']);
    const dw: Difficulty = y >= 1990 || y === 1966 ? 1 : y >= 1958 ? 2 : 3;
    add(T, dw, `Which country won the ${y} World Cup?`, win, nations, 'bigcup', { prefer: [ru] });
    add(T, y >= 1998 ? 2 : 3, `Who did ${win} beat in the ${y} World Cup final?`, ru, nations.filter((n) => n !== win), 'medal');
    add(T, y >= 1994 ? 1 : y >= 1966 ? 2 : 3, `Which ${host.includes(' and ') ? 'countries' : 'country'} hosted the ${y} World Cup?`, host, hosts, 'globe', { t0: host.includes(' and ') || host.includes(',') });
    if (gb && y !== 2002) add(T, y === 2022 ? 1 : y >= 2006 ? 2 : 3, `Who was the top scorer at the ${y} World Cup?`, gb, boots, 'cleat', { person: true });
  });
  add(T, 2, 'Which Brazilian was top scorer at the 2002 World Cup, with eight goals?', 'Ronaldo', boots, 'cleat');
  D.EUROS.forEach(([y, win, ru], i) => {
    const euroNations = around(D.EUROS, i, 4, (r) => [r[1], r[2]], ['Netherlands', 'Spain', 'France', 'Italy', 'Portugal']);
    add(T, y >= 2004 ? 1 : y >= 1984 ? 2 : 3, `Which country won Euro ${y}?`, win, euroNations, 'bigcup', { prefer: [ru] });
    if (y >= 1996) add(T, y >= 2016 ? 2 : 3, `Who did ${win} beat in the Euro ${y} final?`, ru, euroNations.filter((n) => n !== win), 'medal');
  });
  const wNations = uniq(D.WOMENS_WORLD_CUP.flatMap((r) => [r[1], r[2], r[3]]).filter((x) => !x.includes(' and ')).concat(['Canada', 'France', 'Australia']));
  for (const [y, win, ru, host] of D.WOMENS_WORLD_CUP) {
    add(T, y === 2023 ? 1 : y >= 2011 ? 2 : 3, `Which country won the ${y} Women's World Cup?`, win, wNations, 'bigcup', { prefer: [ru] });
    if (!host.includes(' and ')) add(T, y >= 2015 ? 2 : 3, `Which country hosted the ${y} Women's World Cup?`, host, wNations, 'globe');
  }
  D.AFCON.forEach(([y, win], i) => {
    const african = around(D.AFCON, i, 6, (r) => [r[1]], ['Nigeria', 'Ghana', 'Cameroon', 'Egypt', 'Senegal', 'Ivory Coast']);
    const d: Difficulty = win === 'Nigeria' ? (y === 2013 ? 1 : 2) : y >= 2010 ? 2 : 3;
    add(T, d, `Which country won the ${y} Africa Cup of Nations?`, win, african, 'bigcup');
  });
  D.BALLON_DOR.forEach(([y, who], i) => {
    const bdo = around(D.BALLON_DOR, i, 6, (r) => [r[1]], y >= 2018 ? ['Kylian Mbappé', 'Erling Haaland', 'Vinícius Júnior', 'Robert Lewandowski', 'Mohamed Salah'] : y >= 1995 ? ['Thierry Henry', 'Paolo Maldini', 'Xavi', 'Andrés Iniesta', 'Didier Drogba'] : ['Pelé', 'Diego Maradona', 'Franco Baresi', 'Bobby Moore']);
    add(T, y >= 2008 ? 1 : y >= 1990 ? 2 : 3, `Who won the ${y} Ballon d'Or?`, who, bdo, 'star', { person: !['Ronaldo', 'Rivaldo', 'Ronaldinho', 'Kaká', 'Rodri', 'Eusébio'].includes(who) });
  });
  const bdoW = ['Ada Hegerberg', 'Megan Rapinoe', 'Alexia Putellas', 'Aitana Bonmatí', 'Sam Kerr', 'Lucy Bronze', 'Pernille Harder', 'Mary Earps'];
  for (const [y, who] of D.BALLON_DOR_WOMEN) add(T, y >= 2023 ? 2 : 3, `Who won the ${y} women's Ballon d'Or?`, who, bdoW, 'star', { person: true });

  hand(T, [
    [1, 'How many players does each team start a match with on the pitch?', '11', ['10', '12', '9'], 'shirt'],
    [1, 'How long is a normal match, not counting stoppage time?', '90 minutes', ['80 minutes', '100 minutes', '60 minutes'], 'hourglass', ['90']],
    [1, 'How long is extra time in total?', '30 minutes', ['20 minutes', '15 minutes', '45 minutes'], 'hourglass', ['30']],
    [1, 'What colour card sends a player off?', 'Red', ['Yellow', 'Blue', 'Green'], 'card'],
    [1, 'How many yellow cards in one match add up to a red card?', '2', ['3', '1', '4'], 'card'],
    [1, 'What is it called when a player scores three goals in one match?', 'A hat-trick', ['A brace', 'A treble', 'A full house'], 'ball', ['hat trick', 'hattrick']],
    [1, 'What is it called when a player scores two goals in one match?', 'A brace', ['A hat-trick', 'A double act', 'A pair'], 'ball', ['brace']],
    [1, "What does it mean when a goalkeeper keeps a 'clean sheet'?", "They don't concede a goal", ['They make no mistakes', 'They save a penalty', 'They never touch the ball'], 'gloves', [], true],
    [2, 'How far is the penalty spot from the goal line?', '12 yards', ['10 yards', '9 yards', '15 yards'], 'net', ['11 metres']],
    [2, 'How wide is a full-size goal?', '8 yards', ['6 yards', '10 yards', '12 yards'], 'net', ['7.32 metres']],
    [2, 'How high is the crossbar of a full-size goal?', '8 feet', ['6 feet', '7 feet', '10 feet'], 'net', ['2.44 metres']],
    [2, 'What does VAR stand for?', 'Video Assistant Referee', ['Visual Action Replay', 'Video Analysis Review', 'Verified Assistant Ruling'], 'screen', [], true],
    [2, 'At which World Cup was VAR first used?', '2018', ['2014', '2010', '2022'], 'screen'],
    [1, 'Under the rules since 2022, how many substitutes can a team use in a normal match?', '5', ['3', '4', '6'], 'shirt'],
    [1, 'How does play restart when the ball goes out over the touchline?', 'A throw-in', ['A goal kick', 'A corner kick', 'A free kick'], 'cornerflag', ['throw in', 'throwin']],
    [2, 'What is awarded when a defender last touches the ball over their own goal line?', 'A corner kick', ['A goal kick', 'A throw-in', 'A penalty'], 'cornerflag', ['corner']],
    [3, 'What is the cheeky chipped penalty down the middle called?', 'A Panenka', ['A rabona', 'A Cruyff turn', 'A scorpion kick'], 'ball', ['panenka']],
    [2, "What is it called when you play the ball through an opponent's legs?", 'A nutmeg', ['A rabona', 'A step-over', 'A Marseille turn'], 'ball', ['nutmeg']],
    [3, "Which body writes football's Laws of the Game?", 'IFAB', ['UEFA', 'CAF', 'FIFPRO'], 'book', ['international football association board']],
    [3, 'How many Laws of the Game are there?', '17', ['11', '15', '21'], 'book'],
    [1, 'Which player may handle the ball inside their own penalty area?', 'The goalkeeper', ['The captain', 'The last defender', 'The striker'], 'gloves', ['goalkeeper', 'keeper', 'goalie']],
    [2, 'What is the most that half-time can last under the Laws of the Game?', '15 minutes', ['10 minutes', '20 minutes', '30 minutes'], 'hourglass', ['15']],
    [1, 'Which Brazilian won three World Cups as a player, in 1958, 1962 and 1970?', 'Pelé', ['Garrincha', 'Zico', 'Ronaldo'], 'star'],
    [1, "Which Argentine scored the 'Hand of God' goal in 1986?", 'Diego Maradona', ['Lionel Messi', 'Mario Kempes', 'Jorge Valdano'], 'star', ['maradona']],
    [1, "Against which country did Maradona score the 'Hand of God' goal?", 'England', ['West Germany', 'Belgium', 'Italy'], 'globe'],
    [1, 'Who headbutted Marco Materazzi in the 2006 World Cup final?', 'Zinedine Zidane', ['Thierry Henry', 'Patrick Vieira', 'Franck Ribéry'], 'card', ['zidane']],
    [2, 'Which German scored 16 World Cup goals between 2002 and 2014?', 'Miroslav Klose', ['Thomas Müller', 'Gerd Müller', 'Jürgen Klinsmann'], 'cleat', ['klose']],
    [2, 'Which Frenchman scored a record 13 goals at the 1958 World Cup?', 'Just Fontaine', ['Raymond Kopa', 'Michel Platini', 'Thierry Henry'], 'cleat', ['fontaine']],
    [1, 'Who scored a hat-trick in the 2022 World Cup final but still ended up losing?', 'Kylian Mbappé', ['Lionel Messi', 'Olivier Giroud', 'Antoine Griezmann'], 'cleat', ['mbappe']],
    [2, 'Who scored a hat-trick for England in the 1966 World Cup final?', 'Geoff Hurst', ['Bobby Charlton', 'Martin Peters', 'Roger Hunt'], 'cleat', ['hurst']],
    [1, 'What was the score when Germany beat Brazil in the 2014 World Cup semi-final?', '7–1', ['5–0', '4–1', '6–2'], 'net', [], true],
    [2, "Who scored Spain's winner in the 2010 World Cup final?", 'Andrés Iniesta', ['David Villa', 'Fernando Torres', 'Xavi'], 'ball', ['iniesta']],
    [1, "Who scored Spain's extra-time winner in the 2026 World Cup final?", 'Ferran Torres', ['Lamine Yamal', 'Nico Williams', 'Mikel Oyarzabal'], 'ball'],
    [2, "Who scored Germany's extra-time winner in the 2014 World Cup final?", 'Mario Götze', ['Thomas Müller', 'André Schürrle', 'Miroslav Klose'], 'ball', ['gotze']],
    [2, "Which Soviet goalkeeper was nicknamed the 'Black Spider'?", 'Lev Yashin', ['Rinat Dasayev', 'Oleg Blokhin', 'Anatoliy Zinchenko'], 'gloves', ['yashin']],
    [2, 'Which country is George Weah, the 1995 Ballon d\'Or winner, from?', 'Liberia', ['Ghana', 'Sierra Leone', 'Nigeria'], 'globe'],
    [2, "Who was the first African player to win the Ballon d'Or?", 'George Weah', ['Samuel Eto\'o', 'Didier Drogba', 'Roger Milla'], 'star', ['weah']],
    [1, "By 2026, how many Ballon d'Or awards had Lionel Messi won?", '8', ['5', '6', '7'], 'star'],
    [1, "By 2026, how many Ballon d'Or awards had Cristiano Ronaldo won?", '5', ['3', '4', '6'], 'star'],
    [2, 'By 2026, which country had won the most men\'s World Cups, with five?', 'Brazil', ['Germany', 'Italy', 'Argentina'], 'bigcup'],
    [2, 'Which famous Rio de Janeiro stadium hosted the 1950 and 2014 World Cup finals?', 'Maracanã', ['Morumbi', 'Mineirão', 'Arena Corinthians'], 'stadium', ['maracana']],
    [3, 'Which Mexico City stadium hosted the World Cup finals of 1970 and 1986?', 'Estadio Azteca', ['Estadio Jalisco', 'Estadio Universitario', 'Estadio Olímpico'], 'stadium', ['azteca']],
    [2, 'Which country won the men\'s football gold at the 1996 Atlanta Olympics?', 'Nigeria', ['Argentina', 'Brazil', 'Cameroon'], 'medal'],
    [3, "Who scored Nigeria's winner in the 1996 Olympic final against Argentina?", 'Emmanuel Amunike', ['Nwankwo Kanu', 'Daniel Amokachi', 'Celestine Babayaro'], 'ball', ['amunike']],
    [2, "Who scored Nigeria's first ever World Cup goal, in 1994?", 'Rashidi Yekini', ['Daniel Amokachi', 'Emmanuel Amunike', 'Finidi George'], 'ball', ['yekini']],
    [2, 'In which year did Nigeria first play at a World Cup?', '1994', ['1990', '1998', '1986'], 'globe'],
    [2, 'Who scored the only goal of the 2013 Africa Cup of Nations final for Nigeria?', 'Sunday Mba', ['Emmanuel Emenike', 'Victor Moses', 'John Obi Mikel'], 'ball', ['mba']],
    [2, 'Which country did Nigeria beat in the 2013 Africa Cup of Nations final?', 'Burkina Faso', ['Ghana', 'Mali', 'Ivory Coast'], 'globe'],
    [2, 'Who captained Nigeria to the 1994 Africa Cup of Nations and coached them to the 2013 title?', 'Stephen Keshi', ['Sunday Oliseh', 'Samson Siasia', 'Augustine Eguavoen'], 'tactics', ['keshi']],
    [1, "What is the nickname of Nigeria's men's national team?", 'The Super Eagles', ['The Black Stars', 'The Indomitable Lions', 'The Flying Eagles'], 'shirt', ['super eagles']],
    [1, "What is the nickname of Nigeria's women's national team?", 'The Super Falcons', ['The Black Queens', 'The Lionesses', 'The Banyana Banyana'], 'shirt', ['super falcons']],
    [2, "What is the nickname of Ghana's national team?", 'The Black Stars', ['The Super Eagles', 'The Pharaohs', 'The Elephants'], 'shirt', ['black stars']],
    [2, "What is the nickname of Cameroon's national team?", 'The Indomitable Lions', ['The Desert Foxes', 'The Atlas Lions', 'The Lions of Teranga'], 'shirt', ['indomitable lions']],
    [2, "What is the nickname of Morocco's national team?", 'The Atlas Lions', ['The Indomitable Lions', 'The Desert Warriors', 'The Eagles of Carthage'], 'shirt', ['atlas lions']],
    [2, 'How many U-17 World Cups did Nigeria win between 1985 and 2015?', '5', ['3', '4', '6'], 'bigcup'],
    [2, 'Which Nigerian was named African Footballer of the Year for 2023?', 'Victor Osimhen', ['Ademola Lookman', 'Wilfred Ndidi', 'Alex Iwobi'], 'star', ['osimhen']],
    [2, 'Which Nigerian was named African Footballer of the Year for 2024?', 'Ademola Lookman', ['Victor Osimhen', 'Samuel Chukwueze', 'Calvin Bassey'], 'star', ['lookman']],
    [2, 'Which Nigerian was African Footballer of the Year in 1996 and 1999?', 'Nwankwo Kanu', ['Jay-Jay Okocha', 'Rashidi Yekini', 'Victor Ikpeba'], 'star', ['kanu']],
    [2, 'Which African country reached the World Cup semi-finals for the first time in 2022?', 'Morocco', ['Senegal', 'Cameroon', 'Ghana'], 'globe'],
    [2, 'Which country won the 2024 Copa América?', 'Argentina', ['Colombia', 'Brazil', 'Uruguay'], 'bigcup'],
    [3, 'Which country won the Copa América in both 2015 and 2016?', 'Chile', ['Argentina', 'Colombia', 'Peru'], 'bigcup'],
    [2, "Which Brazilian striker is known as 'O Fenômeno'?", 'Ronaldo', ['Romário', 'Rivaldo', 'Adriano'], 'star'],
    [2, 'Which Dutch legend has a famous dribbling turn named after him?', 'Johan Cruyff', ['Marco van Basten', 'Ruud Gullit', 'Dennis Bergkamp'], 'star', ['cruyff']],
    [1, 'Which country is Lionel Messi from?', 'Argentina', ['Uruguay', 'Spain', 'Brazil'], 'globe'],
    [1, 'Which country is Cristiano Ronaldo from?', 'Portugal', ['Spain', 'Brazil', 'Italy'], 'globe'],
    [2, "Who scored the 'Goal of the Century' against England at the 1986 World Cup?", 'Diego Maradona', ['Jorge Valdano', 'Jorge Burruchaga', 'Gary Lineker'], 'ball', ['maradona']],
    [1, 'Who captained Argentina to the 2022 World Cup?', 'Lionel Messi', ['Ángel Di María', 'Emiliano Martínez', 'Nicolás Otamendi'], 'star', ['messi']],
  ]);
}

// ================= More tables (v9) =================
Object.assign(ALIAS, {
  'Crystal Palace': ['palace'], 'Wigan Athletic': ['wigan'], 'Sheffield Wednesday': ['sheffield wednesday', 'wednesday'],
  'Hull City': ['hull'], 'Stoke City': ['stoke'], 'Cardiff City': ['cardiff'], 'Celta Vigo': ['celta'], 'Real Betis': ['betis'],
  'Zenit Saint Petersburg': ['zenit'], 'Shakhtar Donetsk': ['shakhtar'], 'CSKA Moscow': ['cska'], 'Sporting CP': ['sporting lisbon', 'sporting'],
  'Austria Salzburg': ['salzburg'], 'SC Freiburg': ['freiburg'], 'Arminia Bielefeld': ['bielefeld'], 'Energie Cottbus': ['cottbus'],
  'MSV Duisburg': ['duisburg'], 'Union Berlin': ['union'], 'Alemannia Aachen': ['aachen'], 'Karlsruher SC': ['karlsruhe'],
  'Juninho Paulista': ['juninho'], 'Freddie Ljungberg': ['ljungberg'], 'Nemanja Vidić': ['vidic'], "N'Golo Kanté": ['kante'],
  'Virgil van Dijk': ['van dijk', 'vvd'], 'Kevin De Bruyne': ['de bruyne', 'kdb'], 'Rúben Dias': ['ruben dias', 'dias'],
  'Bruno Fernandes': ['bruno'], 'Peter Schmeichel': ['schmeichel'], 'Vincent Kompany': ['kompany'],
});
{
  // ----- FA Cup (Premier League tile) -----
  const T: Tile = 'premierleague';
  const FAMOUS = new Set([2005, 2008, 2013, 2019, 2021, 2025]);
  D.FA_CUP.forEach(([y, win, ru], i) => {
    const clubs = around(D.FA_CUP, i, 6, (r) => [r[1], r[2]], ['Arsenal', 'Chelsea', 'Manchester United', 'Liverpool', 'Manchester City', 'Tottenham Hotspur', 'Everton']);
    const d: Difficulty = FAMOUS.has(y) || y >= 2018 ? 1 : y >= 2004 ? 2 : 3;
    add(T, d, `Which club won the ${y} FA Cup final?`, win, clubs, 'bigcup', { prefer: [ru] });
    add(T, y >= 2015 ? 2 : 3, `Which club lost the ${y} FA Cup final to ${win}?`, ru, clubs.filter((c) => c !== win), 'medal');
  });
  hand(T, [
    [2, 'Which Welsh stadium hosted the FA Cup final from 2001 to 2006, while Wembley was rebuilt?', 'Millennium Stadium', ['Villa Park', 'Old Trafford', 'St James\' Park'], 'stadium', ['millennium', 'principality stadium']],
    [2, 'What was the score when Manchester City beat Watford in the 2019 FA Cup final?', '6–0', ['4–0', '5–1', '3–0'], 'net', [], true],
    [2, 'Which club won the 2013 FA Cup and were relegated from the Premier League in the same season?', 'Wigan Athletic', ['Portsmouth', 'Cardiff City', 'Hull City'], 'card', ['wigan']],
    [2, 'Which club won the first major trophy in its history with the 2025 FA Cup?', 'Crystal Palace', ['Brighton & Hove Albion', 'Aston Villa', 'Newcastle United'], 'bigcup', ['palace']],
    [3, 'Which second-tier club reached the 2004 FA Cup final?', 'Millwall', ['Cardiff City', 'Sunderland', 'Watford'], 'medal'],
    [3, 'Which Welsh club played in the 2008 FA Cup final?', 'Cardiff City', ['Swansea City', 'Wrexham', 'Newport County'], 'medal', ['cardiff']],
    [2, 'How did Arsenal beat Manchester United in the 2005 FA Cup final?', 'On penalties', ['In extra time', 'In a replay', 'With a late header'], 'net', ['penalties', 'a shoot-out'], true],
  ]);

  // ----- Premier League Player of the Season -----
  const players = uniq(D.PL_POTS.map((r) => r[1]).concat(['Steven Gerrard', 'Dennis Bergkamp', 'Didier Drogba', 'Harry Kane', 'Sergio Agüero', 'Son Heung-min', 'Bukayo Saka', 'Declan Rice', 'Cole Palmer']));
  D.PL_POTS.forEach(([s, who, club], i) => {
    const y = yearOf(s);
    const near = around(D.PL_POTS, i, 5, (r) => [r[1]], y < 2005 ? ['Dennis Bergkamp', 'Roy Keane', 'Steven Gerrard', 'Gianfranco Zola'] : ['Steven Gerrard', 'Didier Drogba', 'Harry Kane', 'Son Heung-min', 'Bukayo Saka']);
    add(T, y >= 2016 ? 1 : y >= 2004 ? 2 : 3, `Who was named Premier League Player of the Season for ${s}?`, who, near.length >= 4 ? near : players, 'medal', { person: true });
  });
  const once = D.PL_POTS.filter(([, who]) => D.PL_POTS.filter((r) => r[1] === who).length === 1);
  const potsClubs = uniq(D.PL_POTS.map((r) => r[2]).concat(['Newcastle United', 'Aston Villa', 'Everton']));
  once.forEach(([s, who, club]) => {
    if (['1996–97', '1999–2000', '2012–13', '2015–16', '2001–02', '2016–17'].includes(s))
      add(T, 3, `Which club was ${who} playing for when he was named Premier League Player of the Season in ${s}?`, club, potsClubs, 'shirt');
  });
}
{
  // ----- Champions League top scorers (Champions League tile) -----
  const T: Tile = 'championsleague';
  const names = uniq(D.UCL_SCORERS.flatMap((r) => r[1]).concat(['Thierry Henry', 'Filippo Inzaghi', 'Didier Drogba', 'Zlatan Ibrahimović', 'Mohamed Salah', 'Neymar']));
  D.UCL_SCORERS.forEach(([s, who, goals], i) => {
    if (who.length !== 1) return;
    const y = yearOf(s);
    const near = around(D.UCL_SCORERS, i, 5, (r) => r[1], ['Thierry Henry', 'Filippo Inzaghi', 'Didier Drogba', 'Zlatan Ibrahimović']);
    add(T, y >= 2017 ? 2 : y >= 2006 ? 2 : 3, `Who was the Champions League's top scorer in ${s}?`, who[0], near.length >= 4 ? near : names, 'cleat', { person: true });
  });
  hand(T, [
    [2, 'Who scored a record 17 goals in a single Champions League season, in 2013–14?', 'Cristiano Ronaldo', ['Lionel Messi', 'Robert Lewandowski', 'Karim Benzema'], 'cleat', ['ronaldo', 'cristiano']],
    [3, 'Which three players shared the Champions League top scorer award in 2014–15?', 'Neymar, Ronaldo and Messi', ['Suárez, Neymar and Messi', 'Benzema, Bale and Ronaldo', 'Müller, Lewandowski and Robben'], 'cleat', ['messi ronaldo and neymar', 'ronaldo messi and neymar'], true],
    [3, 'Which Liberian striker was the Champions League top scorer in 1994–95?', 'George Weah', ['Samuel Eto\'o', 'Didier Drogba', 'Nwankwo Kanu'], 'cleat', ['weah']],
    [3, 'Which New Zealander shared the Champions League top scorer award in 1993–94?', 'Wynton Rufer', ['Ronald Koeman', 'Chris Wood', 'Ryan Nelsen'], 'cleat', ['rufer']],
    [2, 'Which two players shared the 2024–25 Champions League top scorer award with 13 goals?', 'Serhou Guirassy and Raphinha', ['Harry Kane and Kylian Mbappé', 'Erling Haaland and Lewandowski', 'Lautaro Martínez and Raphinha'], 'cleat', ['guirassy and raphinha', 'raphinha and guirassy'], true],
  ]);

  // ----- UEFA Cup / Europa League finals -----
  const comp = (s: string) => (yearOf(s) >= 2009 ? 'Europa League' : 'UEFA Cup');
  D.EUROPA.forEach(([s, win, ru, city], i) => {
    const y = endYear(s);
    const clubs = around(D.EUROPA, i, 6, (r) => [r[1], r[2]], y >= 2005 ? ['Sevilla', 'Atlético Madrid', 'Chelsea', 'Manchester United', 'Porto', 'Villarreal'] : ['Inter Milan', 'Parma', 'Juventus', 'Liverpool', 'Valencia', 'Ajax']);
    add(T, y >= 2016 ? 1 : y >= 2001 ? 2 : 3, `Which club won the ${y} ${comp(s)}?`, win, clubs, 'trophy', { prefer: [ru] });
    add(T, y >= 2016 ? 2 : 3, `Which club did ${win} beat in the ${y} ${comp(s)} final?`, ru, clubs.filter((c) => c !== win), 'medal');
    if (city) {
      const cities = uniq(D.EUROPA.map((r) => r[3]).filter(Boolean).concat(['Madrid', 'Berlin', 'London', 'Rome', 'Vienna']));
      add(T, 3, `In which city was the ${y} ${comp(s)} final played?`, city, cities, 'map');
    }
  });
  hand(T, [
    [1, 'Which club has won the UEFA Cup and Europa League the most times?', 'Sevilla', ['Atlético Madrid', 'Inter Milan', 'Liverpool'], 'trophy'],
    [2, 'How many times has Sevilla won the UEFA Cup or Europa League?', '7', ['4', '5', '9'], 'trophy'],
    [3, 'What was the score when Liverpool beat Alavés in the 2001 UEFA Cup final?', '5–4', ['4–3', '3–2', '6–5'], 'net', [], true],
    [2, 'Which club beat Manchester United in the 2025 Europa League final?', 'Tottenham Hotspur', ['Athletic Bilbao', 'Chelsea', 'Lazio'], 'medal', ['spurs', 'tottenham']],
    [2, 'Which Turkish club won the UEFA Cup in 2000?', 'Galatasaray', ['Fenerbahçe', 'Beşiktaş', 'Trabzonspor'], 'trophy'],
  ]);
}
{
  // ----- Domestic cups (Europe's top leagues tile) -----
  const T: Tile = 'topleagues';
  const cup = <R extends [number | string, string, string]>(rows: R[], name: string, label: (r: R) => string, extra: string[], famous: string[]) => {
    rows.forEach((r, i) => {
      const [, win, ru] = r;
      const when = label(r);
      const y = typeof r[0] === 'number' ? r[0] : endYear(r[0]);
      const clubs = around(rows, i, 6, (x) => [x[1], x[2]], extra);
      add(T, famous.includes(when) || y >= 2020 ? 2 : 3, `Which club won the ${when} ${name}?`, win, clubs, 'bigcup', { prefer: [ru] });
      if (y >= 2005) add(T, 3, `Which club lost the ${when} ${name} final to ${win}?`, ru, clubs.filter((c) => c !== win), 'medal');
    });
  };
  cup(D.COPA_DEL_REY, 'Copa del Rey', (r) => String(r[0]), ['Real Madrid', 'Barcelona', 'Atlético Madrid', 'Sevilla', 'Valencia', 'Athletic Bilbao'], ['2014', '2025']);
  cup(D.COPPA_ITALIA, 'Coppa Italia', (r) => r[0], ['Juventus', 'Inter Milan', 'AC Milan', 'Roma', 'Lazio', 'Napoli'], ['2024–25']);
  cup(D.DFB_POKAL, 'DFB-Pokal', (r) => r[0], ['Bayern Munich', 'Borussia Dortmund', 'Werder Bremen', 'Schalke 04', 'VfB Stuttgart', 'Bayer Leverkusen'], ['2011–12']);
  cup(D.COUPE_DE_FRANCE, 'Coupe de France', (r) => String(r[0]), ['Paris Saint-Germain', 'Marseille', 'Lyon', 'Monaco', 'Nantes', 'Lille'], []);
  hand(T, [
    [3, 'Which amateur club from the fourth tier reached the 2000 Coupe de France final?', 'Calais', ['Quevilly', 'Les Herbiers', 'Sedan'], 'medal', ['calais rufc']],
    [2, 'Which club has won the most Coupe de France titles?', 'Paris Saint-Germain', ['Marseille', 'Lyon', 'Saint-Étienne'], 'bigcup', ['psg']],
    [2, 'Which club won its first major trophy for 51 years with the 2025 Coppa Italia?', 'Bologna', ['Atalanta', 'Fiorentina', 'Torino'], 'bigcup'],
    [3, 'Which second-tier club won the 2009 Coupe de France?', 'Guingamp', ['Rennes', 'Sochaux', 'Lorient'], 'bigcup'],
  ]);
}
{
  // ----- Copa América (Football Knowledge tile) -----
  const T: Tile = 'football';
  const teams = ['Brazil', 'Argentina', 'Uruguay', 'Chile', 'Colombia', 'Paraguay', 'Peru', 'Mexico', 'Bolivia', 'Ecuador'];
  D.COPA_AMERICA.forEach(([y, win, ru, host]) => {
    if (y !== 2024 && !(y === 2015 || y === 2016)) add(T, y >= 2007 ? 2 : 3, `Which country won the ${y} Copa América?`, win, teams, 'bigcup', { prefer: [ru] });
    if (y >= 1993) add(T, 3, `Which country lost the ${y} Copa América final to ${win}?`, ru, teams.filter((t) => t !== win), 'medal');
    if (host && y >= 1991) add(T, 3, `Which country hosted the ${y} Copa América?`, host, teams.concat(['United States', 'Venezuela']), 'globe');
  });
}

// ================= Headline matches: winners, red cards, saves, hat-tricks (v10) =================
hand('premierleague', [
  [2, 'Who was sent off and then kung-fu kicked a fan at Selhurst Park in January 1995?', 'Eric Cantona', ['Roy Keane', 'Mark Hughes', 'Paul Ince'], 'card', ['cantona']],
  [2, "Which Arsenal captain was sent off in the 0–0 'Battle of Old Trafford' in September 2003?", 'Patrick Vieira', ['Martin Keown', 'Ray Parlour', 'Sol Campbell'], 'card', ['vieira']],
  [2, "Who hit the bar with a stoppage-time penalty in the 'Battle of Old Trafford' in September 2003?", 'Ruud van Nistelrooy', ['Paul Scholes', 'Ryan Giggs', 'Cristiano Ronaldo'], 'net'],
  [2, "Which club ended Arsenal's 49-match unbeaten league run in October 2004?", 'Manchester United', ['Chelsea', 'Liverpool', 'Bolton Wanderers'], 'shield'],
  [2, 'Which 16-year-old scored a last-minute winner for Everton against Arsenal in October 2002?', 'Wayne Rooney', ['Francis Jeffers', 'Kevin Campbell', 'Tomasz Radzinski'], 'ball', ['rooney']],
  [1, 'Who scored an overhead kick to win the Manchester derby in February 2011?', 'Wayne Rooney', ['Dimitar Berbatov', 'Javier Hernández', 'Nani'], 'ball', ['rooney']],
  [2, 'What was the score when Manchester United beat Arsenal at Old Trafford in August 2011?', '8–2', ['6–1', '7–3', '5–0'], 'net', [], true],
  [2, "Who scored a hat-trick in Manchester United's 8–2 win over Arsenal in August 2011?", 'Wayne Rooney', ['Ashley Young', 'Danny Welbeck', 'Nani'], 'ball', ['rooney']],
  [2, 'What was the score when Manchester City won at Old Trafford in October 2011?', '6–1', ['4–1', '5–0', '3–2'], 'net', [], true],
  [2, "Which Manchester City striker showed a 'Why always me?' T-shirt after scoring at Old Trafford in October 2011?", 'Mario Balotelli', ['Edin Džeko', 'Carlos Tevez', 'Sergio Agüero'], 'shirt', ['balotelli']],
  [3, 'Which QPR midfielder was sent off on the final day of 2011–12, the day Agüero won City the title?', 'Joey Barton', ['Shaun Wright-Phillips', 'Adel Taarabt', 'Djibril Cissé'], 'card', ['barton']],
  [2, 'Whose slip let Demba Ba score for Chelsea at Anfield in April 2014?', 'Steven Gerrard', ['Jordan Henderson', 'Martin Škrtel', 'Lucas Leiva'], 'cleat', ['gerrard']],
  [3, "Who scored the stoppage-time winner in Liverpool's 4–3 win over Newcastle in April 1996?", 'Stan Collymore', ['Robbie Fowler', 'Steve McManaman', 'John Barnes'], 'ball', ['collymore']],
  [2, 'Who scored a hat-trick in four minutes 33 seconds against Arsenal in August 1994?', 'Robbie Fowler', ['Ian Rush', 'Alan Shearer', 'Andy Cole'], 'hourglass', ['fowler']],
  [3, "Whose long-range goal against Leicester in May 2019 kept Manchester City on course for the title?", 'Vincent Kompany', ['Kevin De Bruyne', 'İlkay Gündoğan', 'Bernardo Silva'], 'ball', ['kompany']],
  [2, "Whose equaliser for Chelsea against Tottenham in May 2016 handed Leicester the title?", 'Eden Hazard', ['Diego Costa', 'Willian', 'Cesc Fàbregas'], 'ball', ['hazard']],
  [3, "How many Tottenham players were booked in the 2–2 'Battle of the Bridge' in May 2016?", 'Nine', ['Five', 'Seven', 'Twelve'], 'card', ['9'], true],
  [2, 'What was the score when Liverpool beat Manchester United at Anfield in March 2023?', '7–0', ['5–0', '6–1', '4–0'], 'net', [], true],
  [3, "Which Dutch forward scored twice in Liverpool's 7–0 win over Manchester United in March 2023?", 'Cody Gakpo', ['Virgil van Dijk', 'Ryan Gravenberch', 'Georginio Wijnaldum'], 'ball', ['gakpo']],
  [2, "Which two players both scored hat-tricks in Manchester City's 6–3 win over Manchester United in October 2022?", 'Erling Haaland and Phil Foden', ['Haaland and Kevin De Bruyne', 'Phil Foden and Jack Grealish', 'Riyad Mahrez and Haaland'], 'ball', ['haaland and foden', 'foden and haaland'], true],
  [3, 'Who pushed referee Paul Alcock to the ground during Sheffield Wednesday against Arsenal in 1998?', 'Paolo Di Canio', ['Benito Carbone', 'Patrick Vieira', 'Martin Keown'], 'card', ['di canio']],
  [2, 'Who scored a famous flick-and-volley against Manchester United at Highbury in October 2000?', 'Thierry Henry', ['Dennis Bergkamp', 'Sylvain Wiltord', 'Robert Pires'], 'ball', ['henry']],
  [2, 'Who scored a famous pirouette goal against Newcastle at St James\' Park in March 2002?', 'Dennis Bergkamp', ['Thierry Henry', 'Robert Pires', 'Freddie Ljungberg'], 'ball', ['bergkamp']],
  [3, 'Who scored a hat-trick for Arsenal in a 3–3 draw at Leicester in August 1997?', 'Dennis Bergkamp', ['Ian Wright', 'Marc Overmars', 'Nicolas Anelka'], 'ball', ['bergkamp']],
  [2, "Which goalkeeper saved Dennis Bergkamp's late penalty in the 1999 FA Cup semi-final replay?", 'Peter Schmeichel', ['Edwin van der Sar', 'Mark Bosnich', 'David Seaman'], 'gloves', ['schmeichel']],
  [2, 'Who scored a famous solo winner against Arsenal in the 1999 FA Cup semi-final replay?', 'Ryan Giggs', ['David Beckham', 'Dwight Yorke', 'Teddy Sheringham'], 'ball', ['giggs']],
  [3, 'Which Manchester United captain was sent off in the 1999 FA Cup semi-final replay against Arsenal?', 'Roy Keane', ['Gary Neville', 'Jaap Stam', 'Paul Scholes'], 'card', ['keane']],
  [2, "Who scored Liverpool's long-range stoppage-time equaliser in the 2006 FA Cup final?", 'Steven Gerrard', ['Djibril Cissé', 'Peter Crouch', 'Xabi Alonso'], 'ball', ['gerrard']],
  [3, 'Which Liverpool goalkeeper saved three penalties in the 2006 FA Cup final shoot-out?', 'Pepe Reina', ['Jerzy Dudek', 'Chris Kirkland', 'Scott Carson'], 'gloves', ['reina']],
  [2, "Who scored Portsmouth's winner in the 2008 FA Cup final?", 'Nwankwo Kanu', ['Jermain Defoe', 'Peter Crouch', 'Lassana Diarra'], 'ball', ['kanu']],
  [2, "Who headed Wigan's stoppage-time winner in the 2013 FA Cup final?", 'Ben Watson', ['Callum McManaman', 'Shaun Maloney', 'Arouna Koné'], 'ball', ['watson']],
  [3, 'Which Manchester City defender was sent off in the 2013 FA Cup final?', 'Pablo Zabaleta', ['Vincent Kompany', 'Joleon Lescott', 'Gaël Clichy'], 'card', ['zabaleta']],
  [2, "Who scored Arsenal's extra-time winner in the 2014 FA Cup final?", 'Aaron Ramsey', ['Olivier Giroud', 'Santi Cazorla', 'Laurent Koscielny'], 'ball', ['ramsey']],
  [2, "Who volleyed Manchester United's extra-time winner in the 2016 FA Cup final?", 'Jesse Lingard', ['Juan Mata', 'Marcus Rashford', 'Wayne Rooney'], 'ball', ['lingard']],
  [3, 'Which Manchester United defender was sent off in the 2016 FA Cup final?', 'Chris Smalling', ['Phil Jones', 'Daley Blind', 'Marcos Rojo'], 'card', ['smalling']],
  [3, 'Which Chelsea player was sent off in the 2017 FA Cup final?', 'Victor Moses', ['Diego Costa', 'N\'Golo Kanté', 'Gary Cahill'], 'card', ['moses']],
  [2, 'Who scored the penalty that won the 2018 FA Cup final for Chelsea?', 'Eden Hazard', ['Olivier Giroud', 'Álvaro Morata', 'Willian'], 'net', ['hazard']],
  [2, 'Who scored both goals for Arsenal in the 2020 FA Cup final?', 'Pierre-Emerick Aubameyang', ['Alexandre Lacazette', 'Bukayo Saka', 'Nicolas Pépé'], 'ball', ['aubameyang', 'auba']],
  [3, 'Which Chelsea midfielder was sent off in the 2020 FA Cup final?', 'Mateo Kovačić', ['Jorginho', 'Mason Mount', 'N\'Golo Kanté'], 'card', ['kovacic']],
  [2, "Who scored Leicester's long-range winner in the 2021 FA Cup final?", 'Youri Tielemans', ['Jamie Vardy', 'James Maddison', 'Kelechi Iheanacho'], 'ball', ['tielemans']],
  [3, "Who scored Liverpool's winning penalty in the 2022 FA Cup final shoot-out?", 'Kostas Tsimikas', ['Andrew Robertson', 'Sadio Mané', 'Diogo Jota'], 'net', ['tsimikas']],
  [2, 'Who scored inside the first 15 seconds of the 2023 FA Cup final?', 'İlkay Gündoğan', ['Erling Haaland', 'Kevin De Bruyne', 'Bruno Fernandes'], 'hourglass', ['gundogan']],
  [2, "Which teenager scored Manchester United's second goal in the 2024 FA Cup final?", 'Kobbie Mainoo', ['Alejandro Garnacho', 'Rasmus Højlund', 'Amad Diallo'], 'ball', ['mainoo']],
  [2, "Who scored Crystal Palace's winner in the 2025 FA Cup final?", 'Eberechi Eze', ['Jean-Philippe Mateta', 'Ismaïla Sarr', 'Daniel Muñoz'], 'ball', ['eze']],
  [3, "Which goalkeeper saved Omar Marmoush's penalty in the 2025 FA Cup final?", 'Dean Henderson', ['Jordan Pickford', 'Sam Johnstone', 'Aaron Ramsdale'], 'gloves', ['henderson']],
  [3, 'Who scored for Everton after just 25 seconds of the 2009 FA Cup final?', 'Louis Saha', ['Tim Cahill', 'Marouane Fellaini', 'Steven Pienaar'], 'hourglass', ['saha']],
  [2, "Who scored Chelsea's extra-time winner in the 2007 FA Cup final, the first at the new Wembley?", 'Didier Drogba', ['Frank Lampard', 'Michael Ballack', 'Joe Cole'], 'ball', ['drogba']],
  [3, 'Which Portsmouth player had a penalty saved by Petr Čech in the 2010 FA Cup final?', 'Kevin-Prince Boateng', ['Kanu', 'Frédéric Piquionne', 'Aruna Dindane'], 'gloves', ['boateng']],
  [2, 'Who scored the only goal of the 2011 FA Cup final for Manchester City?', 'Yaya Touré', ['Carlos Tevez', 'David Silva', 'Mario Balotelli'], 'ball', ['yaya toure', 'toure']],
  [2, 'Who scored both of Liverpool\'s late goals to beat Arsenal in the 2001 FA Cup final?', 'Michael Owen', ['Emile Heskey', 'Robbie Fowler', 'Gary McAllister'], 'ball', ['owen']],
  [3, 'Which Arsenal player was sent off in the 2005 FA Cup final?', 'José Antonio Reyes', ['Ashley Cole', 'Lauren', 'Robin van Persie'], 'card', ['reyes']],
  [3, 'Who scored the winning penalty in the 2005 FA Cup final shoot-out?', 'Patrick Vieira', ['Thierry Henry', 'Ashley Cole', 'Lauren'], 'net', ['vieira']],
  [2, "Who scored Manchester United's late winner against Liverpool in the 1996 FA Cup final?", 'Eric Cantona', ['Andy Cole', 'Ryan Giggs', 'David Beckham'], 'ball', ['cantona']],
  [3, 'Who scored the only goal of the 2003 FA Cup final?', 'Robert Pires', ['Thierry Henry', 'Freddie Ljungberg', 'James Beattie'], 'ball', ['pires']],
  [3, "Who scored Arsenal's long-range opener against Chelsea in the 2002 FA Cup final?", 'Ray Parlour', ['Freddie Ljungberg', 'Thierry Henry', 'Patrick Vieira'], 'ball', ['parlour']],
]);
hand('championsleague', [
  [2, 'Which Arsenal goalkeeper became the first player sent off in a Champions League final, in 2006?', 'Jens Lehmann', ['David Seaman', 'Manuel Almunia', 'Łukasz Fabiański'], 'card', ['lehmann']],
  [3, "Who headed Arsenal's goal in the 2006 Champions League final?", 'Sol Campbell', ['Thierry Henry', 'Kolo Touré', 'Robert Pires'], 'ball', ['campbell']],
  [3, "Who scored Barcelona's winner in the 2006 Champions League final?", 'Juliano Belletti', ['Samuel Eto\'o', 'Ronaldinho', 'Henrik Larsson'], 'ball', ['belletti']],
  [2, 'Which Chelsea striker was sent off in extra time of the 2008 Champions League final?', 'Didier Drogba', ['Nicolas Anelka', 'Andriy Shevchenko', 'Salomon Kalou'], 'card', ['drogba']],
  [2, "Which goalkeeper saved Nicolas Anelka's penalty to win the 2008 Champions League final?", 'Edwin van der Sar', ['Petr Čech', 'Tomasz Kuszczak', 'Ben Foster'], 'gloves'],
  [2, "Who headed Manchester United's goal in the 2008 Champions League final?", 'Cristiano Ronaldo', ['Wayne Rooney', 'Carlos Tevez', 'Rio Ferdinand'], 'ball'],
  [2, 'Who scored for Chelsea in the 2008 Champions League final?', 'Frank Lampard', ['Didier Drogba', 'Michael Ballack', 'Joe Cole'], 'ball', ['lampard']],
  [2, "Which goalkeeper saved Arjen Robben's extra-time penalty in the 2012 Champions League final?", 'Petr Čech', ['Manuel Neuer', 'Ross Turnbull', 'Thibaut Courtois'], 'gloves', ['cech']],
  [3, "Who scored Bayern Munich's goal in the 2012 Champions League final?", 'Thomas Müller', ['Mario Gómez', 'Arjen Robben', 'Franck Ribéry'], 'ball'],
  [2, 'Whose header started Liverpool\'s comeback in the 2005 Champions League final?', 'Steven Gerrard', ['Vladimír Šmicer', 'Xabi Alonso', 'Milan Baroš'], 'ball', ['gerrard']],
  [2, 'Who scored for AC Milan inside the first minute of the 2005 Champions League final?', 'Paolo Maldini', ['Hernán Crespo', 'Andriy Shevchenko', 'Kaká'], 'hourglass', ['maldini']],
  [3, 'Who scored twice for AC Milan in the first half of the 2005 Champions League final?', 'Hernán Crespo', ['Andriy Shevchenko', 'Filippo Inzaghi', 'Kaká'], 'ball', ['crespo']],
  [3, "Who scored Liverpool's equaliser from the rebound of his own saved penalty in the 2005 final?", 'Xabi Alonso', ['Steven Gerrard', 'Dietmar Hamann', 'Djibril Cissé'], 'ball', ['alonso']],
  [2, "Whose mistakes gifted Real Madrid two goals in the 2018 Champions League final?", 'Loris Karius', ['Simon Mignolet', 'Alisson Becker', 'Dejan Lovren'], 'gloves', ['karius']],
  [2, 'Which Liverpool forward went off injured after a challenge from Sergio Ramos in the 2018 final?', 'Mohamed Salah', ['Sadio Mané', 'Roberto Firmino', 'Adam Lallana'], 'heart', ['salah']],
  [2, "Who scored Real Madrid's first goal after a throw from Karius in the 2018 final?", 'Karim Benzema', ['Gareth Bale', 'Cristiano Ronaldo', 'Isco'], 'ball', ['benzema']],
  [3, "Who scored Liverpool's goal in the 2018 Champions League final?", 'Sadio Mané', ['Mohamed Salah', 'Roberto Firmino', 'Virgil van Dijk'], 'ball', ['mane']],
  [2, "Which Liverpool substitute scored the second goal in the 2019 Champions League final?", 'Divock Origi', ['Xherdan Shaqiri', 'Daniel Sturridge', 'James Milner'], 'ball', ['origi']],
  [2, 'Which goalkeeper was named man of the match after his saves against Liverpool in the 2022 final?', 'Thibaut Courtois', ['Keylor Navas', 'Andriy Lunin', 'Alisson Becker'], 'gloves', ['courtois']],
  [2, "Who scored Real Madrid's first goal in the 2024 Champions League final?", 'Dani Carvajal', ['Jude Bellingham', 'Toni Kroos', 'Rodrygo'], 'ball', ['carvajal']],
  [3, 'Who scored for Real Madrid in both the 2022 and 2024 Champions League finals?', 'Vinícius Júnior', ['Karim Benzema', 'Rodrygo', 'Federico Valverde'], 'ball', ['vinicius', 'vini jr']],
  [3, 'Who scored the opening goal against his old club Inter in the 2025 Champions League final?', 'Achraf Hakimi', ['Ousmane Dembélé', 'Vitinha', 'Nuno Mendes'], 'ball', ['hakimi']],
  [3, "Which teenager scored PSG's fifth goal in the 2025 Champions League final?", 'Senny Mayulu', ['Désiré Doué', 'Warren Zaïre-Emery', 'Bradley Barcola'], 'ball', ['mayulu']],
  [3, "Who scored Bayern Munich's penalty in normal time of the 2001 Champions League final?", 'Stefan Effenberg', ['Giovane Élber', 'Mehmet Scholl', 'Bixente Lizarazu'], 'net', ['effenberg']],
  [2, 'Which goalkeeper saved three penalties in the 2001 Champions League final shoot-out?', 'Oliver Kahn', ['Santiago Cañizares', 'Jens Lehmann', 'Bodo Illgner'], 'gloves', ['kahn']],
  [3, 'Who scored the winning penalty for AC Milan in the 2003 Champions League final shoot-out?', 'Andriy Shevchenko', ['Paolo Maldini', 'Rui Costa', 'Filippo Inzaghi'], 'net'],
  [3, 'Who scored twice for Borussia Dortmund in the 1997 Champions League final?', 'Karl-Heinz Riedle', ['Lars Ricken', 'Andreas Möller', 'Stéphane Chapuisat'], 'ball', ['riedle']],
  [3, 'Who headed the only goal of the 1993 Champions League final for Marseille?', 'Basile Boli', ['Rudi Völler', 'Alen Bokšić', 'Didier Deschamps'], 'ball', ['boli']],
  [3, "Who scored twice in AC Milan's 4–0 win over Barcelona in the 1994 final?", 'Daniele Massaro', ['Dejan Savićević', 'Marcel Desailly', 'Marco van Basten'], 'ball', ['massaro']],
  [3, "Who scored Juventus's goal in the 1996 Champions League final against Ajax?", 'Fabrizio Ravanelli', ['Alessandro Del Piero', 'Gianluca Vialli', 'Didier Deschamps'], 'ball', ['ravanelli']],
  [2, 'Who scored after four minutes for Barcelona in the 2015 Champions League final?', 'Ivan Rakitić', ['Neymar', 'Lionel Messi', 'Andrés Iniesta'], 'hourglass', ['rakitic']],
  [2, "Who scored Barcelona's go-ahead goal against Juventus in the 2015 final?", 'Luis Suárez', ['Neymar', 'Lionel Messi', 'Ivan Rakitić'], 'ball', ['suarez']],
  [3, "Who scored Juventus's equaliser in the 2015 Champions League final?", 'Álvaro Morata', ['Carlos Tevez', 'Paul Pogba', 'Arturo Vidal'], 'ball', ['morata']],
  [3, 'Which Atlético Madrid player hit the bar with a penalty in the 2016 Champions League final?', 'Antoine Griezmann', ['Fernando Torres', 'Koke', 'Yannick Carrasco'], 'net', ['griezmann']],
  [3, 'Which Atlético Madrid defender missed in the 2016 Champions League final shoot-out?', 'Juanfran', ['Diego Godín', 'Filipe Luís', 'Stefan Savić'], 'net'],
  [3, 'Who scored an overhead kick for Juventus in the 2017 Champions League final?', 'Mario Mandžukić', ['Gonzalo Higuaín', 'Paulo Dybala', 'Miralem Pjanić'], 'ball', ['mandzukic']],
  [3, "Who headed Atlético Madrid's goal in the 2014 Champions League final?", 'Diego Godín', ['Diego Costa', 'Raúl García', 'Miranda'], 'ball', ['godin']],
  [2, 'Who scored five goals against Bayer Leverkusen in one Champions League match in March 2012?', 'Lionel Messi', ['Cristiano Ronaldo', 'Robert Lewandowski', 'Luiz Adriano'], 'ball'],
  [2, 'Who scored four goals for Dortmund against Real Madrid in the 2013 semi-final?', 'Robert Lewandowski', ['Marco Reus', 'Mario Götze', 'İlkay Gündoğan'], 'ball', ['lewandowski']],
  [2, 'Who scored a second-half hat-trick for Tottenham to knock out Ajax in the 2019 semi-final?', 'Lucas Moura', ['Harry Kane', 'Son Heung-min', 'Dele Alli'], 'ball', ['lucas', 'moura']],
  [2, "Who took the quick corner for Origi's goal when Liverpool beat Barcelona 4–0 in the 2019 semi-final?", 'Trent Alexander-Arnold', ['Andrew Robertson', 'James Milner', 'Jordan Henderson'], 'cornerflag', ['alexander-arnold', 'trent']],
  [2, "Who scored Barcelona's last-gasp sixth goal in the 6–1 comeback against PSG in March 2017?", 'Sergi Roberto', ['Neymar', 'Luis Suárez', 'Lionel Messi'], 'ball', ['roberto']],
  [2, 'Who scored a hat-trick for Juventus to overturn a 2–0 deficit against Atlético Madrid in March 2019?', 'Cristiano Ronaldo', ['Paulo Dybala', 'Mario Mandžukić', 'Federico Bernardeschi'], 'ball'],
  [2, "Who scored a 17-minute hat-trick as Real Madrid knocked out PSG in March 2022?", 'Karim Benzema', ['Vinícius Júnior', 'Luka Modrić', 'Rodrygo'], 'ball', ['benzema']],
  [3, 'Whose hat-trick overturned a 2–0 first-leg defeat to Wolfsburg in the 2016 quarter-final?', 'Cristiano Ronaldo', ['Karim Benzema', 'Gareth Bale', 'James Rodríguez'], 'ball'],
  [2, 'Who scored a hat-trick for Tottenham at the San Siro in October 2010, even though Inter won 4–3?', 'Gareth Bale', ['Peter Crouch', 'Rafael van der Vaart', 'Jermain Defoe'], 'ball', ['bale']],
  [2, "Whose stoppage-time goal for Manchester City was ruled out by VAR against Tottenham in the 2019 quarter-final?", 'Raheem Sterling', ['Sergio Agüero', 'Bernardo Silva', 'Kevin De Bruyne'], 'screen', ['sterling']],
  [3, "Who scored Liverpool's late winner in the 4–3 Europa League quarter-final against Dortmund in April 2016?", 'Dejan Lovren', ['Divock Origi', 'Daniel Sturridge', 'Mamadou Sakho'], 'ball', ['lovren']],
  [2, 'Who scored twice for Chelsea in the 2019 Europa League final against Arsenal?', 'Eden Hazard', ['Olivier Giroud', 'Pedro', 'N\'Golo Kanté'], 'ball', ['hazard']],
  [2, "Who scored Manchester United's opening goal in the 2017 Europa League final?", 'Paul Pogba', ['Henrikh Mkhitaryan', 'Marcus Rashford', 'Juan Mata'], 'ball', ['pogba']],
  [2, "Who scored Tottenham's winner in the 2025 Europa League final?", 'Brennan Johnson', ['Son Heung-min', 'Dominic Solanke', 'James Maddison'], 'ball', ['johnson']],
  [3, 'Who scored twice for Atlético Madrid in the 2018 Europa League final?', 'Antoine Griezmann', ['Diego Costa', 'Koke', 'Gabi'], 'ball', ['griezmann']],
  [3, 'Who scored both goals for Atlético Madrid in the 2010 Europa League final?', 'Diego Forlán', ['Sergio Agüero', 'Simão', 'José Antonio Reyes'], 'ball', ['forlan']],
  [3, 'Who scored twice for Atlético Madrid in the 2012 Europa League final?', 'Radamel Falcao', ['Diego', 'Arda Turan', 'Adrián'], 'ball', ['falcao']],
  [3, "Who headed Chelsea's stoppage-time winner in the 2013 Europa League final?", 'Branislav Ivanović', ['Fernando Torres', 'Frank Lampard', 'Gary Cahill'], 'ball', ['ivanovic']],
  [2, 'Who scored a hat-trick for Atalanta in the 2024 Europa League final?', 'Ademola Lookman', ['Charles De Ketelaere', 'Gianluca Scamacca', 'Teun Koopmeiners'], 'ball', ['lookman']],
  [3, "Whose own goal won the 2001 UEFA Cup final for Liverpool in extra time?", 'Delfí Geli', ['Jordi Cruyff', 'Javi Moreno', 'Iván Alonso'], 'net', ['geli']],
]);
hand('topleagues', [
  [2, 'Who scored a hat-trick, aged 19, in a 3–3 Clásico draw in March 2007?', 'Lionel Messi', ['Ronaldinho', 'Samuel Eto\'o', 'Deco'], 'ball'],
  [1, 'Who held up his shirt to the Bernabéu crowd after a stoppage-time Clásico winner in April 2017?', 'Lionel Messi', ['Neymar', 'Luis Suárez', 'Ivan Rakitić'], 'shirt'],
  [2, 'Which Barcelona star was applauded by Real Madrid fans at the Bernabéu in November 2005?', 'Ronaldinho', ['Samuel Eto\'o', 'Lionel Messi', 'Deco'], 'star'],
  [2, 'What was the score when Barcelona beat Real Madrid at the Camp Nou in November 2010?', '5–0', ['4–0', '3–0', '6–2'], 'net', [], true],
  [2, 'What was the score when Barcelona won at the Bernabéu in May 2009?', '6–2', ['5–0', '4–1', '3–2'], 'net', [], true],
  [2, 'Which Real Madrid winger had a pig\'s head thrown at him at the Camp Nou in November 2002?', 'Luís Figo', ['Zinedine Zidane', 'Roberto Carlos', 'Steve McManaman'], 'card', ['figo']],
  [3, "Who scored twice in Barcelona's 4–0 win at the Bernabéu in March 2022?", 'Pierre-Emerick Aubameyang', ['Ferran Torres', 'Ousmane Dembélé', 'Pedri'], 'ball', ['aubameyang', 'auba']],
  [2, 'Who scored five goals in nine minutes after coming on against Wolfsburg in September 2015?', 'Robert Lewandowski', ['Thomas Müller', 'Arjen Robben', 'Mario Götze'], 'hourglass', ['lewandowski']],
  [3, "Against which club did Lewandowski score his record 41st Bundesliga goal of 2020–21?", 'Augsburg', ['Freiburg', 'Mainz', 'Hoffenheim'], 'ball'],
  [3, 'Whose stoppage-time free kick at Hamburg on the last day of 2000–01 won Bayern the title ahead of Schalke?', 'Patrik Andersson', ['Stefan Effenberg', 'Giovane Élber', 'Mehmet Scholl'], 'ball', ['andersson']],
  [2, 'Who scored a hat-trick as Bayer Leverkusen sealed their first Bundesliga title, 5–0 against Werder Bremen in April 2024?', 'Florian Wirtz', ['Granit Xhaka', 'Victor Boniface', 'Jeremie Frimpong'], 'ball', ['wirtz']],
  [2, "Whose late winner at Köln on the final day of 2022–23 snatched the title from Dortmund?", 'Jamal Musiala', ['Kingsley Coman', 'Leroy Sané', 'Thomas Müller'], 'ball', ['musiala']],
  [2, "Who headed Atlético Madrid's title-winning equaliser at the Camp Nou on the last day of 2013–14?", 'Diego Godín', ['Diego Costa', 'Koke', 'David Villa'], 'ball', ['godin']],
  [3, 'Which club lost 4–2 at Lazio on the last day of 2001–02 and threw away the Serie A title?', 'Inter Milan', ['AC Milan', 'Roma', 'Juventus'], 'card'],
  [2, "Who scored a famous solo goal against Getafe in April 2007 that echoed Maradona's 1986 goal?", 'Lionel Messi', ['Ronaldinho', 'Samuel Eto\'o', 'Bojan Krkić'], 'ball'],
  [2, "Whose run from inside his own half won the 2014 Copa del Rey final against Barcelona?", 'Gareth Bale', ['Cristiano Ronaldo', 'Ángel Di María', 'Karim Benzema'], 'ball', ['bale']],
  [3, "Who scored Barcelona's extra-time winner in the 2025 Copa del Rey final against Real Madrid?", 'Jules Koundé', ['Lamine Yamal', 'Pedri', 'Ferran Torres'], 'ball', ['kounde']],
  [3, "Who scored a hat-trick in Dortmund's 5–2 win over Bayern in the 2012 DFB-Pokal final?", 'Robert Lewandowski', ['Shinji Kagawa', 'Marco Reus', 'Kevin Großkreutz'], 'ball', ['lewandowski']],
]);
hand('football', [
  [2, "Who scored Argentina's second goal in the 2022 World Cup final?", 'Ángel Di María', ['Julián Álvarez', 'Lautaro Martínez', 'Alexis Mac Allister'], 'ball', ['di maria']],
  [2, 'Who scored the winning penalty in the 2022 World Cup final shoot-out?', 'Gonzalo Montiel', ['Lionel Messi', 'Leandro Paredes', 'Paulo Dybala'], 'net', ['montiel']],
  [2, 'Which goalkeeper made a last-minute save from Randal Kolo Muani in the 2022 World Cup final?', 'Emiliano Martínez', ['Hugo Lloris', 'Franco Armani', 'Gerónimo Rulli'], 'gloves', ['emi martinez', 'dibu']],
  [3, 'Which Dutch defender was sent off in extra time of the 2010 World Cup final?', 'John Heitinga', ['Mark van Bommel', 'Giovanni van Bronckhorst', 'Joris Mathijsen'], 'card', ['heitinga']],
  [3, "Whose kung-fu kick on Xabi Alonso only earned a yellow card in the 2010 World Cup final?", 'Nigel de Jong', ['Mark van Bommel', 'Wesley Sneijder', 'Robin van Persie'], 'card', ['de jong']],
  [2, 'Who was sent off for a goal-line handball against Ghana at the 2010 World Cup?', 'Luis Suárez', ['Diego Forlán', 'Edinson Cavani', 'Diego Lugano'], 'card', ['suarez']],
  [2, "Which Ghana striker missed the last-minute penalty after Suárez's handball in 2010?", 'Asamoah Gyan', ['Kevin-Prince Boateng', 'Sulley Muntari', 'André Ayew'], 'net', ['gyan']],
  [2, 'Who scored the winning penalty in the 2006 World Cup final shoot-out?', 'Fabio Grosso', ['Andrea Pirlo', 'Alessandro Del Piero', 'Francesco Totti'], 'net', ['grosso']],
  [3, "Who scored Italy's equaliser in the 2006 World Cup final?", 'Marco Materazzi', ['Luca Toni', 'Fabio Cannavaro', 'Andrea Pirlo'], 'ball', ['materazzi']],
  [2, 'Who scored both of Brazil\'s goals in the 2002 World Cup final?', 'Ronaldo', ['Rivaldo', 'Ronaldinho', 'Roberto Carlos'], 'ball'],
  [2, 'Who scored two headers for France in the 1998 World Cup final?', 'Zinedine Zidane', ['Thierry Henry', 'Emmanuel Petit', 'Youri Djorkaeff'], 'ball', ['zidane']],
  [2, 'Who missed the deciding penalty in the 1994 World Cup final shoot-out?', 'Roberto Baggio', ['Franco Baresi', 'Paolo Maldini', 'Daniele Massaro'], 'net', ['baggio']],
  [3, 'Who scored the only goal of the 1990 World Cup final, from the penalty spot?', 'Andreas Brehme', ['Lothar Matthäus', 'Rudi Völler', 'Jürgen Klinsmann'], 'net', ['brehme']],
  [3, "Who scored twice in 69 seconds in Germany's 7–1 win over Brazil in 2014?", 'Toni Kroos', ['Thomas Müller', 'André Schürrle', 'Sami Khedira'], 'hourglass', ['kroos']],
  [2, 'Which Uruguayan bit Giorgio Chiellini at the 2014 World Cup?', 'Luis Suárez', ['Edinson Cavani', 'Diego Godín', 'Diego Forlán'], 'card', ['suarez']],
  [2, 'Who scored a flying header for the Netherlands against Spain at the 2014 World Cup?', 'Robin van Persie', ['Arjen Robben', 'Wesley Sneijder', 'Klaas-Jan Huntelaar'], 'ball'],
  [2, 'Who scored a hat-trick in a 3–3 draw against Spain at the 2018 World Cup?', 'Cristiano Ronaldo', ['Diego Costa', 'Gonçalo Guedes', 'Nacho'], 'ball'],
  [2, "Who scored Saudi Arabia's winner against Argentina at the 2022 World Cup?", 'Salem Al-Dawsari', ['Saleh Al-Shehri', 'Mohammed Al-Owais', 'Firas Al-Buraikan'], 'ball', ['al dawsari', 'aldawsari']],
  [2, "Who headed Morocco's winner against Portugal in the 2022 World Cup quarter-final?", 'Youssef En-Nesyri', ['Hakim Ziyech', 'Achraf Hakimi', 'Sofiane Boufal'], 'ball', ['en nesyri', 'ennesyri']],
  [3, 'Who scored a hat-trick for Portugal against Switzerland at the 2022 World Cup?', 'Gonçalo Ramos', ['Cristiano Ronaldo', 'Bruno Fernandes', 'Rafael Leão'], 'ball', ['goncalo ramos']],
  [2, 'Who scored a scissor-kick goal for Brazil against Serbia at the 2022 World Cup?', 'Richarlison', ['Neymar', 'Vinícius Júnior', 'Casemiro'], 'ball'],
  [3, "Who scored a famous chest-and-volley goal for Colombia against Uruguay at the 2014 World Cup?", 'James Rodríguez', ['Radamel Falcao', 'Juan Cuadrado', 'Carlos Bacca'], 'ball', ['james', 'james rodriguez']],
  [3, "Who scored a stunning half-volley for France against Argentina at the 2018 World Cup?", 'Benjamin Pavard', ['Kylian Mbappé', 'Antoine Griezmann', 'Lucas Hernandez'], 'ball', ['pavard']],
  [2, "Who scored Portugal's extra-time winner in the Euro 2016 final?", 'Éder', ['Cristiano Ronaldo', 'Nani', 'Ricardo Quaresma'], 'ball', ['eder']],
  [2, "Which goalkeeper saved Bukayo Saka's penalty to win the Euro 2020 final?", 'Gianluigi Donnarumma', ['Gianluigi Buffon', 'Salvatore Sirigu', 'Alex Meret'], 'gloves', ['donnarumma']],
  [2, 'Who scored for England in the second minute of the Euro 2020 final?', 'Luke Shaw', ['Harry Kane', 'Raheem Sterling', 'Kieran Trippier'], 'hourglass', ['shaw']],
  [2, "Who scored Spain's late winner in the Euro 2024 final?", 'Mikel Oyarzabal', ['Nico Williams', 'Lamine Yamal', 'Dani Olmo'], 'ball', ['oyarzabal']],
  [3, "Who scored England's equaliser in the Euro 2024 final?", 'Cole Palmer', ['Harry Kane', 'Jude Bellingham', 'Ollie Watkins'], 'ball', ['palmer']],
  [3, "Who scored Spain's opening goal in the Euro 2024 final?", 'Nico Williams', ['Mikel Oyarzabal', 'Lamine Yamal', 'Rodri'], 'ball'],
  [2, 'Who scored the only goal of the Euro 2004 final for Greece?', 'Angelos Charisteas', ['Theodoros Zagorakis', 'Giorgos Karagounis', 'Zisis Vryzas'], 'ball', ['charisteas']],
  [2, 'Who scored the only goal of the Euro 2008 final?', 'Fernando Torres', ['David Villa', 'Xavi', 'Cesc Fàbregas'], 'ball', ['torres']],
  [3, 'Who scored the winning goal for Spain in the 2023 Women\'s World Cup final?', 'Olga Carmona', ['Aitana Bonmatí', 'Alexia Putellas', 'Salma Paralluelo'], 'ball', ['carmona']],
  [3, 'Which England goalkeeper saved a penalty in the 2023 Women\'s World Cup final?', 'Mary Earps', ['Hannah Hampton', 'Ellie Roebuck', 'Karen Bardsley'], 'gloves', ['earps']],
  [2, "Who scored Ivory Coast's winner against Nigeria in the 2023 Africa Cup of Nations final?", 'Sébastien Haller', ['Franck Kessié', 'Simon Adingra', 'Wilfried Zaha'], 'ball', ['haller']],
  [2, 'Who headed Nigeria in front in the 2023 Africa Cup of Nations final?', 'William Troost-Ekong', ['Victor Osimhen', 'Ademola Lookman', 'Calvin Bassey'], 'ball', ['troost-ekong', 'troost ekong', 'ekong']],
  [2, 'Who scored the winning penalty for Senegal in the 2021 Africa Cup of Nations final shoot-out?', 'Sadio Mané', ['Kalidou Koulibaly', 'Idrissa Gueye', 'Ismaïla Sarr'], 'net', ['mane']],
  [3, "Who scored Algeria's goal in the 2019 Africa Cup of Nations final?", 'Baghdad Bounedjah', ['Riyad Mahrez', 'Islam Slimani', 'Youcef Belaïli'], 'ball', ['bounedjah']],
  [3, 'Who scored both goals for Nigeria in the 1994 Africa Cup of Nations final?', 'Emmanuel Amunike', ['Rashidi Yekini', 'Daniel Amokachi', 'Sunday Oliseh'], 'ball', ['amunike']],
  [2, 'Who scored the only goal of the 2021 Copa América final?', 'Ángel Di María', ['Lionel Messi', 'Lautaro Martínez', 'Rodrigo De Paul'], 'ball', ['di maria']],
  [2, "Who scored Argentina's extra-time winner in the 2024 Copa América final?", 'Lautaro Martínez', ['Julián Álvarez', 'Lionel Messi', 'Ángel Di María'], 'ball', ['lautaro']],
  [3, 'Which Argentine captain missed a penalty in the 2016 Copa América final shoot-out?', 'Lionel Messi', ['Javier Mascherano', 'Sergio Agüero', 'Gonzalo Higuaín'], 'net'],
  [3, 'Who scored the first goal of the 2010 World Cup, for South Africa against Mexico?', 'Siphiwe Tshabalala', ['Bernard Parker', 'Steven Pienaar', 'Katlego Mphela'], 'ball', ['tshabalala']],
  [2, 'Which 19-year-old scored France\'s fourth goal in the 2018 World Cup final?', 'Kylian Mbappé', ['Ousmane Dembélé', 'Antoine Griezmann', 'Paul Pogba'], 'ball', ['mbappe']],
  [3, 'Whose own goal opened the scoring in the 2018 World Cup final?', 'Mario Mandžukić', ['Ivan Perišić', 'Dejan Lovren', 'Domagoj Vida'], 'net', ['mandzukic']],
  [3, "Who scored Croatia's first goal in the 2018 World Cup final?", 'Ivan Perišić', ['Luka Modrić', 'Ivan Rakitić', 'Andrej Kramarić'], 'ball', ['perisic']],
]);

// ---------------- how seasons and scores are read aloud ----------------
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const two = (n: number) => (n < 10 ? `oh ${ONES[n]}` : n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ''}`);
function yearWords(y: number): string {
  if (y === 2000) return 'two thousand';
  if (y > 2000 && y < 2010) return `two thousand and ${ONES[y - 2000]}`;
  return `${y < 2000 ? 'nineteen' : 'twenty'} ${two(y % 100)}`;
}
const num = (n: number) => (n === 0 ? 'nil' : ONES[n]);
const ODDS: Record<number, string> = { 100: 'a hundred', 500: 'five hundred', 1000: 'a thousand', 5000: 'five thousand' };

function spokenMap(qs: Question[]): Record<string, string> {
  const map: Record<string, string> = {};
  const texts = qs.flatMap((q) => [q.q, q.a, ...q.w]);
  for (const t of texts) {
    for (const m of t.matchAll(/\b(\d{4})–(\d{2,4})\b/g)) {
      const y1 = +m[1];
      const y2 = m[2].length === 4 ? +m[2] : Math.floor(y1 / 100) * 100 + +m[2];
      map[m[0]] = `${yearWords(y1)} to ${y2 === 2000 ? 'two thousand' : two(y2 % 100)}`;
    }
    for (const m of t.matchAll(/(?<![\d–])(\d{1,2}|100|500|1000|5000)–(\d{1,2})(?![\d–])/g)) {
      const a = +m[1];
      const b = +m[2];
      map[m[0]] = a >= 100 ? `${ODDS[a]} to ${ONES[b]}` : `${num(a)} ${num(b)}`;
    }
  }
  return map;
}

// ---------------- write the files ----------------
const NAMES: Record<Tile, string> = {
  premierleague: 'PREMIER_LEAGUE_QUESTIONS',
  championsleague: 'CHAMPIONS_LEAGUE_QUESTIONS',
  topleagues: 'TOP_LEAGUES_QUESTIONS',
  football: 'FOOTBALL_QUESTIONS',
};
const TITLES: Record<Tile, string> = {
  premierleague: 'Premier League (1992–93 to 2025–26)',
  championsleague: 'European Cup and Champions League (1956 to 2026)',
  topleagues: "Europe's top leagues: La Liga, Serie A, Bundesliga and Ligue 1",
  football: 'World Cups, Euros, AFCON, Ballon d\'Or, legends and the Laws of the Game',
};

const lit = (q: Question) =>
  '{' +
  [
    `d:${q.d}`,
    `q:${JSON.stringify(q.q)}`,
    `a:${JSON.stringify(q.a)}`,
    `alt:${JSON.stringify(q.alt ?? [])}`,
    `w:${JSON.stringify(q.w)}`,
    `p:${JSON.stringify(q.p)}`,
    ...(q.f ? [`f:${JSON.stringify(q.f)}`] : []),
    ...(q.t === 0 ? ['t:0'] : []),
  ].join(',') +
  '}';

for (const tile of Object.keys(BANK) as Tile[]) {
  const qs = BANK[tile].sort((a, b) => a.d - b.d);
  const head = `import type { Question } from '../../types';

/*
  ${TITLES[tile]}.
  Made by scripts/football/build.ts from checked tables (scripts/football/data.ts). Edit there and run
  npx tsx scripts/football/build.ts rather than editing this file by hand.
*/
export const ${NAMES[tile]}: Question[] = [
`;
  writeFileSync(`lib/shows/${tile}/questions.ts`, head + qs.map(lit).join(',\n') + '\n];\n');
  writeFileSync(
    `lib/shows/${tile}/spoken.ts`,
    `// How seasons and scores in the ${tile} questions are read aloud (made by scripts/football/build.ts).\nexport const SPOKEN: Record<string, string> = ${JSON.stringify(spokenMap(qs), null, 1)};\n`,
  );
  const by = [1, 2, 3].map((d) => qs.filter((q) => q.d === d).length);
  console.log(`${tile}: ${qs.length} questions (${by.join('/')})`);
}
console.log(`total: ${Object.values(BANK).reduce((n, b) => n + b.length, 0)}`);
