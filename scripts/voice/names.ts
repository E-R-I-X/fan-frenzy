// Player names the hosts can say in battles.
// Common names are listed here and recorded in every host's voice. Names people actually type are saved in
// Supabase (table player_names, see supabase/schema.sql) and copied into voice-data/player-names.json by
// the GitHub Action every hour, which then records them too. Until a name is recorded, the host says "Player 2".
//
//   npx tsx scripts/voice/names.ts fetch   copies new names from Supabase (needs SUPABASE_URL and SUPABASE_ANON_KEY)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

export const NAMES_FILE = join('voice-data', 'player-names.json');
const BLOCK_FILE = join('voice-data', 'blocked-names.txt');
/** At most this many typed names are kept (newest win), so the recordings can't grow without end. */
const MAX_TYPED = 3000;

// Nigerian (Yoruba, Igbo, Hausa and more), wider African and international names.
const SEED = `
Toyosi Ayomide Ayodele Adebayo Adeola Adewale Adunni Afolabi Akin Akinola Ayo Bayo Bisi Bimpe Bolaji Bunmi Damilola Dami
Dayo Deji Demilade Dotun Eniola Femi Folake Funke Funmi Gbenga Ibukun Ifeoluwa Ife Iyanu Jide Jumoke Kayode Kehinde Taiwo
Kemi Kunle Lanre Lola Mayowa Mojisola Moyo Niyi Nifemi Olamide Olu Oluwaseun Seun Seyi Shola Simi Sola Tade Temi Temitope
Tope Tobi Tobiloba Tolu Toluwani Tunde Wale Wumi Yemi Yetunde Tomi Tosin Timi Busola Bukola Ronke Remi Segun Sade Dele Ade
Abiodun Babatunde Opeyemi Ope Oyin Morenike Titi Tiwa Fisayo Feyi Pelumi Dara Darasimi Inioluwa Ini Oreoluwa Ore Oluwatobi
Mofe Fola Bolu Boluwatife Tife Anu Anuoluwapo Eyitayo Ireoluwa Kanyinsola Kike Laide Moji Oyinda Peju Tejumola Yinka
Chidi Chidinma Chiamaka Chioma Chinedu Chinonso Chukwuemeka Emeka Ebuka Ifeanyi Ike Ikenna Kelechi Nkechi Ngozi Obinna Obi
Ogechi Uche Uchenna Chinwe Adaeze Ada Amara Chika Nnamdi Somto Tochukwu Tochi Nneka Ebube Kosi Chisom Munachi Zikora Kamsi
Ugo Onyinye Ifunanya Nonso Chuka Ebere Ezinne Ugochi Amaka Ijeoma Obiora Chibuzor Chinaza Ekene Ifeoma Kene Ndidi Nkem Odera
Aisha Amina Abubakar Bello Fatima Halima Hauwa Ibrahim Musa Sani Usman Yusuf Zainab Maryam Khadija Hadiza Aliyu Abdul
Abdullahi Mohammed Muhammad Ahmed Umar Hassan Hussain Habiba Rukayya Safiya Salisu Nafisa Jamila Kabir Lawal Rabiu Sadiq
Efe Ese Oghene Osas Osaze Eki Itohan Ejiro Tega Ufuoma Kofi Kwame Ama Akua Esi Thabo Zola Amani Imani Nia Zuri Jabari Kamau
Wanjiru Tendai Sipho Lerato Naledi Ayanda Kwabena Yaw Abena Kojo
Adam Alex Alice Amelia Amy Andrew Anna Ava Ben Bella Brian Caleb Charlotte Chloe Chris Daniel David Daisy Dylan Elijah Ella
Emily Emma Ethan Eva Faith Grace Hannah Harry Isaac Isabella Jack Jacob Jade James Jason Jayden Jessica John Jordan Joseph
Joshua Joy Kate Kevin Liam Lily Lucas Lucy Luke Mark Mary Mason Matthew Mia Michael Mike Nathan Noah Olivia Oliver Paul
Peter Rachel Rebecca Ruth Ryan Sam Samuel Sarah Sophia Sophie Stephen Tom Victor Victoria William Zoe Esther Deborah
Precious Blessing Favour Gift Goodness Mercy Peace Praise Divine Destiny Miracle Testimony Princess Prince Success Treasure
Wisdom Godswill Emmanuel Gabriel Michelle Daniella Timothy Joel Jeremiah Josiah Nathaniel Stephanie Vanessa Gloria Patience
Comfort Jennifer Janet Juliet Joan Judith Naomi Miriam Abigail Lydia Tabitha Dorcas Grace Hope Charity Kingsley Henry Felix
Moses Aaron Elisha Gideon Solomon David Benjamin Philip Simon Thomas Anthony Vincent Martin Richard Edward George Charles
`;

export const SEED_NAMES: string[] = [...new Set(SEED.split(/\s+/).filter(Boolean))];

// Never recorded as a name. Parts are matched anywhere; short words only on their own (so "Fagbemi" and
// "Dickson" are fine). Add more to voice-data/blocked-names.txt, one per line.
const BLOCKED_PARTS = ['fuck', 'shit', 'bitch', 'cunt', 'nigg', 'whore', 'slut', 'porn', 'penis', 'vagina', 'asshole', 'bastard', 'pussy'];
const BLOCKED_WORDS = ['fag', 'dick', 'sex', 'rape', 'ass', 'cock', 'tits', 'boobs', 'hitler', 'nazi'];

function blockList(): { parts: string[]; words: string[] } {
  const extra = existsSync(BLOCK_FILE)
    ? readFileSync(BLOCK_FILE, 'utf8')
        .split('\n')
        .map((l) => l.trim().toLowerCase())
        .filter((l) => l && !l.startsWith('#'))
    : [];
  return { parts: [...BLOCKED_PARTS, ...extra], words: BLOCKED_WORDS };
}

/** Tidies a typed name, or returns '' if it can't be recorded (too long, symbols, rude). */
export function cleanName(raw: string, blocked = blockList()): string {
  const n = String(raw ?? '')
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim();
  if (n.length < 1 || n.length > 20) return '';
  if (!/^\p{L}[\p{L} '\u2019-]*$/u.test(n)) return '';
  const plain = n
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  const flat = plain.replace(/[^a-z]/g, '');
  const words = plain.split(/[^a-z]+/).filter(Boolean);
  if (blocked.parts.some((b) => flat.includes(b))) return '';
  if (words.some((w) => blocked.words.includes(w))) return '';
  return n;
}

/** Names people have typed, as saved by the GitHub Action. */
export function typedNames(): string[] {
  if (!existsSync(NAMES_FILE)) return [];
  try {
    const j = JSON.parse(readFileSync(NAMES_FILE, 'utf8')) as { names?: unknown };
    const blocked = blockList();
    return Array.isArray(j.names) ? j.names.map((n) => cleanName(String(n), blocked)).filter(Boolean) : [];
  } catch {
    return [];
  }
}

/** Every name to record, plus the "Player N" stand-ins and the fallback "Someone". */
export function allNames(): string[] {
  const slots = Array.from({ length: 12 }, (_, i) => `Player ${i + 1}`);
  // "Team Red wins the battle!" in team battles
  return [...SEED_NAMES, ...typedNames(), ...slots, 'Someone', 'Team Red', 'Team Blue'];
}

async function fetchNames() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, '');
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.log('SUPABASE_URL or SUPABASE_ANON_KEY is not set, so no typed names were fetched.');
    return;
  }
  const res = await fetch(`${url}/rest/v1/player_names?select=name&order=created_at.desc&limit=${MAX_TYPED}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!res.ok) {
    console.log(`Could not read player names (${res.status}). Did you run supabase/schema.sql?`);
    return;
  }
  const rows = (await res.json()) as { name: string }[];
  const blocked = blockList();
  const seen = new Set(SEED_NAMES.map((n) => n.toLowerCase()));
  const names: string[] = [];
  for (const r of rows) {
    const n = cleanName(r.name, blocked);
    if (n && !seen.has(n.toLowerCase())) {
      seen.add(n.toLowerCase());
      names.push(n);
    }
  }
  names.sort((a, b) => a.localeCompare(b));
  const before = typedNames();
  if (before.length === names.length && before.every((n, i) => n === names[i])) {
    console.log(`No new player names (${names.length} saved).`);
    return;
  }
  mkdirSync(dirname(NAMES_FILE), { recursive: true });
  writeFileSync(NAMES_FILE, `${JSON.stringify({ names }, null, 1)}\n`);
  console.log(`Saved ${names.length} player names.`);
}

if (process.argv[2] === 'fetch') {
  fetchNames().catch((e) => {
    // never fail the recording run over names
    console.log(`Could not fetch player names: ${e}`);
  });
}
