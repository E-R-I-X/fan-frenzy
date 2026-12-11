-- Fan Frenzy database setup.
-- Paste this whole file into Supabase → SQL Editor → New query, then press Run.
-- It is safe to run more than once.
-- Live battles use Supabase Realtime (broadcast + presence) and need no tables.

-- ---------- leaderboards ----------
create table if not exists public.scores (
  id bigint generated always as identity primary key,
  show text not null check (char_length(show) between 1 and 40),
  mode text not null check (mode in ('mcq', 'type')),
  kind text not null check (kind in ('solo', 'daily')),
  day date,
  name text not null check (char_length(btrim(name)) between 1 and 20),
  score integer not null check (score between 0 and 10000),
  correct integer not null check (correct between 0 and 10),
  created_at timestamptz not null default now(),
  check ((kind = 'daily') = (day is not null))
);

create index if not exists scores_board_idx on public.scores (show, kind, mode, day, score desc);

alter table public.scores enable row level security;

drop policy if exists "Anyone can read scores" on public.scores;
create policy "Anyone can read scores" on public.scores
  for select using (true);

drop policy if exists "Anyone can post a score" on public.scores;
create policy "Anyone can post a score" on public.scores
  for insert with check (
    -- daily scores can only be posted for today or yesterday (time zones)
    kind = 'solo' or day between (current_date - 1) and (current_date + 1)
  );

grant select, insert on public.scores to anon, authenticated;

-- ---------- "Ask the crowd" ----------
create table if not exists public.answer_stats (
  show text not null,
  qid text not null,
  choice text not null,
  votes integer not null default 0,
  primary key (show, qid, choice)
);

alter table public.answer_stats enable row level security;

drop policy if exists "Anyone can read answer stats" on public.answer_stats;
create policy "Anyone can read answer stats" on public.answer_stats
  for select using (true);

grant select on public.answer_stats to anon, authenticated;

-- Players can't write to answer_stats directly; this function adds one vote at a time.
create or replace function public.record_answer(p_show text, p_qid text, p_choice text)
returns void
language sql
security definer
set search_path = public
as $$
  insert into public.answer_stats (show, qid, choice, votes)
  values (left(p_show, 40), left(p_qid, 40), left(p_choice, 120), 1)
  on conflict (show, qid, choice) do update set votes = public.answer_stats.votes + 1;
$$;

revoke all on function public.record_answer(text, text, text) from public;
grant execute on function public.record_answer(text, text, text) to anon, authenticated;

-- ---------- players' names (so the hosts can say them in battles) ----------
-- Names typed in battles and on leaderboards are saved here. Every hour the GitHub Action
-- "Record host voices" reads this list and records each new name in every host's voice.
create table if not exists public.player_names (
  key text primary key,
  name text not null check (char_length(name) between 1 and 20),
  created_at timestamptz not null default now()
);

alter table public.player_names enable row level security;

drop policy if exists "Anyone can read player names" on public.player_names;
create policy "Anyone can read player names" on public.player_names
  for select using (true);

grant select on public.player_names to anon, authenticated;

-- Players can't write to player_names directly; this function adds one tidy name at a time.
create or replace function public.remember_name(p_name text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  n text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  if char_length(n) between 1 and 20 and n ~ '^[[:alpha:]][[:alpha:] ''’-]*$' then
    insert into public.player_names (key, name) values (lower(n), n)
    on conflict (key) do nothing;
  end if;
end;
$$;

revoke all on function public.remember_name(text) from public;
grant execute on function public.remember_name(text) to anon, authenticated;
-- ========== Fan Frenzy v8: survival scores, question reports, show votes ==========
-- Safe to run more than once.

-- ---------- survival scores on the leaderboard ----------
-- Survival rounds go on until you lose three lives, so they can score more than a 10-question round.
alter table public.scores drop constraint if exists scores_kind_check;
alter table public.scores add constraint scores_kind_check check (kind in ('solo', 'daily', 'survival'));
alter table public.scores drop constraint if exists scores_score_check;
alter table public.scores add constraint scores_score_check check (score between 0 and 250000);
alter table public.scores drop constraint if exists scores_correct_check;
alter table public.scores add constraint scores_correct_check check (correct between 0 and 400);
-- solo and daily rounds keep the old limits
alter table public.scores drop constraint if exists scores_round_check;
alter table public.scores add constraint scores_round_check check (kind = 'survival' or (score <= 10000 and correct <= 10));

drop policy if exists "Anyone can post a score" on public.scores;
create policy "Anyone can post a score" on public.scores
  for insert with check (
    -- daily scores can only be posted for today or yesterday (time zones)
    kind in ('solo', 'survival') or day between (current_date - 1) and (current_date + 1)
  );

-- ---------- "Report this question" ----------
-- Players can send reports but nobody can read them through the site.
-- Read them in the Supabase dashboard: Table Editor, question_reports.
create table if not exists public.question_reports (
  id bigint generated always as identity primary key,
  show text not null check (char_length(show) between 1 and 40),
  qid text not null check (char_length(qid) between 1 and 40),
  question text not null check (char_length(question) between 1 and 400),
  reason text not null check (reason in ('wrong', 'unclear', 'typo', 'other')),
  note text check (char_length(note) <= 300),
  created_at timestamptz not null default now()
);

alter table public.question_reports enable row level security;

drop policy if exists "Anyone can report a question" on public.question_reports;
create policy "Anyone can report a question" on public.question_reports
  for insert with check (true);

grant insert on public.question_reports to anon, authenticated;

-- ---------- "Vote for the next show" ----------
-- The shows people can vote for. Add a row here to add a choice.
create table if not exists public.show_votes (
  id text primary key check (id ~ '^[a-z0-9-]{1,40}$'),
  name text not null check (char_length(name) between 1 and 60),
  votes integer not null default 0 check (votes >= 0)
);

insert into public.show_votes (id, name) values
  ('icarly', 'iCarly'),
  ('sam-and-cat', 'Sam & Cat'),
  ('big-time-rush', 'Big Time Rush'),
  ('danny-phantom', 'Danny Phantom'),
  ('loud-house', 'The Loud House'),
  ('gravity-falls', 'Gravity Falls'),
  ('phineas-and-ferb', 'Phineas and Ferb'),
  ('gumball', 'The Amazing World of Gumball'),
  ('teen-titans-go', 'Teen Titans Go!'),
  ('naruto', 'Naruto'),
  ('one-piece', 'One Piece'),
  ('demon-slayer', 'Demon Slayer'),
  ('stranger-things', 'Stranger Things'),
  ('wednesday', 'Wednesday'),
  ('harry-potter', 'Harry Potter films'),
  ('nba', 'NBA basketball')
on conflict (id) do nothing;

alter table public.show_votes enable row level security;

drop policy if exists "Anyone can read show votes" on public.show_votes;
create policy "Anyone can read show votes" on public.show_votes
  for select using (true);

grant select on public.show_votes to anon, authenticated;

-- Players can't change the votes directly; this adds one vote to one listed show.
create or replace function public.vote_show(p_id text)
returns void
language sql
security definer
set search_path = public
as $$
  update public.show_votes set votes = votes + 1 where id = p_id;
$$;

revoke all on function public.vote_show(text) from public;
grant execute on function public.vote_show(text) to anon, authenticated;

-- Shows people suggest that aren't on the list. Private, like the reports:
-- read them in the Supabase dashboard (Table Editor, show_suggestions).
create table if not exists public.show_suggestions (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 2 and 60),
  created_at timestamptz not null default now()
);

alter table public.show_suggestions enable row level security;

drop policy if exists "Anyone can suggest a show" on public.show_suggestions;
create policy "Anyone can suggest a show" on public.show_suggestions
  for insert with check (true);

grant insert on public.show_suggestions to anon, authenticated;


-- ========== Fan Frenzy v12: challenges, player profiles, analytics and the admin dashboard ==========
-- Paste this whole file into Supabase → SQL Editor → New query, then press Run. Safe to run more than once.
-- Then set your admin passphrase (see the last section) so you can open /admin.

create extension if not exists pgcrypto with schema extensions;

-- ---------- player profiles ----------
-- A profile belongs to one device. The device keeps a secret key; only the hash is stored here,
-- in a table nobody can read, so nobody else can change your profile.
create table if not exists public.profiles (
  id uuid primary key,
  name text not null check (char_length(btrim(name)) between 1 and 20),
  avatar text not null check (avatar ~ '^[a-z]{2,16}$'),
  color smallint not null check (color between 0 and 15),
  fav text check (char_length(fav) <= 40),
  stats jsonb not null default '{}'::jsonb check (jsonb_typeof(stats) = 'object' and pg_column_size(stats) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.profile_keys (
  id uuid primary key references public.profiles (id) on delete cascade,
  key_hash text not null
);

alter table public.profiles enable row level security;
alter table public.profile_keys enable row level security;

drop policy if exists "Anyone can read profiles" on public.profiles;
create policy "Anyone can read profiles" on public.profiles for select using (true);
grant select on public.profiles to anon, authenticated;
-- profile_keys has no policies: it can't be read or written through the site.

-- Creates or updates a profile. The first save sets the key; later saves must use the same key.
create or replace function public.save_profile(p_id uuid, p_key text, p_name text, p_avatar text, p_color int, p_fav text, p_stats jsonb)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  h text := encode(extensions.digest(coalesce(p_key, ''), 'sha256'), 'hex');
  old text;
begin
  if p_id is null or char_length(coalesce(p_key, '')) < 16 then
    return false;
  end if;
  select key_hash into old from public.profile_keys where id = p_id;
  if old is not null and old <> h then
    return false;
  end if;
  insert into public.profiles (id, name, avatar, color, fav, stats, updated_at)
  values (p_id, btrim(left(p_name, 20)), p_avatar, p_color, nullif(left(coalesce(p_fav, ''), 40), ''), coalesce(p_stats, '{}'::jsonb), now())
  on conflict (id) do update set
    name = excluded.name, avatar = excluded.avatar, color = excluded.color,
    fav = excluded.fav, stats = excluded.stats, updated_at = now();
  if old is null then
    insert into public.profile_keys (id, key_hash) values (p_id, h);
  end if;
  return true;
end;
$$;

revoke all on function public.save_profile(uuid, text, text, text, int, text, jsonb) from public;
grant execute on function public.save_profile(uuid, text, text, text, int, text, jsonb) to anon, authenticated;

-- Scores can point at the player's profile, so the leaderboard can show avatars.
alter table public.scores add column if not exists profile_id uuid;

-- ---------- challenge a friend ----------
create table if not exists public.challenges (
  code text primary key check (code ~ '^[A-Z0-9]{6}$'),
  show text not null check (char_length(show) between 1 and 40),
  mode text not null check (mode in ('mcq', 'type')),
  qids text[] not null check (array_length(qids, 1) between 5 and 30),
  seed bigint not null,
  name text not null check (char_length(btrim(name)) between 1 and 20),
  profile_id uuid,
  score integer not null check (score between 0 and 30000),
  correct integer not null check (correct >= 0),
  total integer not null check (total between 5 and 30),
  marks text not null check (marks ~ '^[01]{5,30}$'),
  created_at timestamptz not null default now(),
  check (correct <= total and char_length(marks) = total and array_length(qids, 1) = total)
);

create table if not exists public.challenge_results (
  id bigint generated always as identity primary key,
  code text not null references public.challenges (code) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 20),
  profile_id uuid,
  score integer not null check (score between 0 and 30000),
  correct integer not null check (correct >= 0),
  total integer not null check (total between 1 and 30),
  marks text not null check (marks ~ '^[01]{1,30}$'),
  created_at timestamptz not null default now(),
  check (correct <= total and char_length(marks) = total)
);

create index if not exists challenge_results_code_idx on public.challenge_results (code, score desc);

alter table public.challenges enable row level security;
alter table public.challenge_results enable row level security;

drop policy if exists "Anyone can read challenges" on public.challenges;
create policy "Anyone can read challenges" on public.challenges for select using (true);
drop policy if exists "Anyone can make a challenge" on public.challenges;
create policy "Anyone can make a challenge" on public.challenges for insert with check (true);

drop policy if exists "Anyone can read challenge results" on public.challenge_results;
create policy "Anyone can read challenge results" on public.challenge_results for select using (true);
drop policy if exists "Anyone can answer a challenge" on public.challenge_results;
create policy "Anyone can answer a challenge" on public.challenge_results for insert with check (true);

grant select, insert on public.challenges to anon, authenticated;
grant select, insert on public.challenge_results to anon, authenticated;

-- ---------- analytics: a private log of what happens on the site ----------
-- Each row is one thing a device did (finished a round, shared a score, hosted a battle...).
-- "device" is the random id the site made for that phone or computer: no names, emails or IP addresses.
-- Nobody can read this table through the site; only the admin dashboard (with your passphrase) can.
create table if not exists public.events (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  device uuid not null,
  event text not null,
  show text,
  kind text,
  mode text,
  n smallint,
  score integer,
  correct smallint,
  secs real,
  won boolean,
  info jsonb not null default '{}'::jsonb
);
create index if not exists events_at_idx on public.events (at);
create index if not exists events_device_at_idx on public.events (device, at);
create index if not exists events_event_at_idx on public.events (event, at);
alter table public.events enable row level security;
-- no policies: the site can only add rows, through log_event below.

create or replace function public.log_event(
  p_device uuid, p_event text, p_show text default null, p_kind text default null, p_mode text default null,
  p_n int default null, p_score int default null, p_correct int default null, p_secs real default null,
  p_won boolean default null, p_info jsonb default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_device is null or p_event not in (
    'session', 'round_start', 'round_end', 'round_quit',
    'battle_host', 'battle_join', 'battle_start', 'battle_end',
    'challenge_make', 'challenge_open', 'challenge_play',
    'share', 'install', 'report', 'vote', 'profile') then
    return;
  end if;
  -- a device can't flood the log: at most 120 events a minute
  if (select count(*) from public.events where device = p_device and at > now() - interval '1 minute') >= 120 then
    return;
  end if;
  if p_info is null or jsonb_typeof(p_info) <> 'object' or pg_column_size(p_info) > 1000 then
    p_info := '{}'::jsonb;
  end if;
  insert into public.events (device, event, show, kind, mode, n, score, correct, secs, won, info)
  values (p_device, p_event, left(p_show, 40), left(p_kind, 16), left(p_mode, 8),
          least(greatest(p_n, 0), 500), least(greatest(p_score, 0), 1000000), least(greatest(p_correct, 0), 500),
          least(greatest(p_secs, 0), 3600), p_won, p_info);
end;
$$;
revoke all on function public.log_event(uuid, text, text, text, text, int, int, int, real, boolean, jsonb) from public;
grant execute on function public.log_event(uuid, text, text, text, text, int, int, int, real, boolean, jsonb) to anon, authenticated;

-- ---------- question reports can be marked as dealt with ----------
alter table public.question_reports add column if not exists resolved boolean not null default false;

-- ---------- the admin dashboard ----------
-- One row holding the hash of your passphrase. Nobody can read this table through the site.
create table if not exists public.admin_settings (
  id smallint primary key default 1 check (id = 1),
  pass_hash text,
  fails integer not null default 0,
  locked_until timestamptz
);
alter table public.admin_settings enable row level security;
insert into public.admin_settings (id) values (1) on conflict (id) do nothing;

-- Checks the passphrase. Ten wrong tries in a row lock the dashboard for 15 minutes.
create or replace function public.admin_ok(p_pass text)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  st public.admin_settings;
begin
  select * into st from public.admin_settings where id = 1 for update;
  if st.pass_hash is null or (st.locked_until is not null and st.locked_until > now()) then
    return false;
  end if;
  if extensions.crypt(coalesce(p_pass, ''), st.pass_hash) = st.pass_hash then
    update public.admin_settings set fails = 0, locked_until = null where id = 1;
    return true;
  end if;
  update public.admin_settings
    set fails = case when st.fails + 1 >= 10 then 0 else st.fails + 1 end,
        locked_until = case when st.fails + 1 >= 10 then now() + interval '15 minutes' else null end
    where id = 1;
  return false;
end;
$$;
revoke all on function public.admin_ok(text) from public, anon, authenticated;

-- Everything the dashboard shows apart from per-question accuracy (that comes from answer_stats).
create or replace function public.admin_overview(p_pass text, p_days int default 30)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  since date := current_date - greatest(1, least(coalesce(p_days, 30), 365)) + 1;
begin
  if not public.admin_ok(p_pass) then
    return jsonb_build_object('error', 'wrong');
  end if;
  return jsonb_build_object(
    'since', since,
    'reports', coalesce((select jsonb_agg(r order by r.created_at desc) from (
                          select id, show, qid, question, reason, note, created_at from public.question_reports
                          where not resolved order by created_at desc limit 300) r), '[]'::jsonb),
    'scores', coalesce((select jsonb_agg(jsonb_build_object('show', show, 'kind', kind, 'n', n)) from (
                          select show, kind, count(*) n from public.scores group by show, kind) s), '[]'::jsonb),
    'profiles', (select count(*) from public.profiles),
    'challenges', (select count(*) from public.challenges),
    'challenge_results', (select count(*) from public.challenge_results)
  );
end;
$$;
revoke all on function public.admin_overview(text, int) from public;
grant execute on function public.admin_overview(text, int) to anon, authenticated;

-- The analytics on the dashboard, worked out for the last p_days days (and the same span before it,
-- for the "vs previous" figures). Days and hours are in your time zone (p_tz).
create or replace function public.admin_analytics(p_pass text, p_days int default 30, p_tz text default 'Africa/Lagos')
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  d int := greatest(1, least(coalesce(p_days, 30), 365));
  tz text := coalesce(nullif(p_tz, ''), 'UTC');
  t1 timestamptz := now();
  t0 timestamptz;
  tp timestamptz;
  result jsonb;
begin
  if not public.admin_ok(p_pass) then
    return jsonb_build_object('error', 'wrong');
  end if;
  begin
    perform now() at time zone tz;
  exception when others then
    tz := 'UTC';
  end;
  -- "today" means since local midnight; 7 days means today and the 6 before it, and so on
  t0 := (((now() at time zone tz)::date - (d - 1))::timestamp) at time zone tz;
  tp := t0 - make_interval(days => d);

  with
  first_seen as (select device, min(at) as first_at from public.events group by device),
  cur as (select e.*, (e.at at time zone tz) as lt from public.events e where e.at >= t0),
  prev as (select * from public.events where at >= tp and at < t0),
  days as (select gs::date as day from generate_series((t0 at time zone tz)::date, (t1 at time zone tz)::date, interval '1 day') gs),
  agg as (
    select lt::date as day, count(distinct device) as players,
           count(*) filter (where event = 'round_end') as rounds,
           count(*) filter (where event = 'session') as sessions,
           count(*) filter (where event = 'battle_start') as battles
    from cur group by 1),
  newd as (select (first_at at time zone tz)::date as day, count(*) as n from first_seen where first_at >= t0 group by 1),
  backers as (select device from cur group by device having count(distinct lt::date) >= 2),
  r1 as (
    select f.device,
           exists (select 1 from public.events e where e.device = f.device and (e.at at time zone tz)::date = (f.first_at at time zone tz)::date + 1) as back
    from first_seen f where f.first_at >= t0 and (f.first_at at time zone tz)::date < (t1 at time zone tz)::date),
  r7 as (
    select f.device,
           exists (select 1 from public.events e where e.device = f.device
                   and (e.at at time zone tz)::date between (f.first_at at time zone tz)::date + 7 and (f.first_at at time zone tz)::date + 13) as back
    from first_seen f where f.first_at >= t0 - interval '7 days' and (f.first_at at time zone tz)::date <= (t1 at time zone tz)::date - 7)
  select jsonb_build_object(
    'days', d,
    'tz', tz,
    'from', (t0 at time zone tz)::date,
    'kpi', jsonb_build_object(
      'players', (select count(distinct device) from cur),
      'players_prev', (select count(distinct device) from prev),
      'new_players', (select count(*) from first_seen where first_at >= t0),
      'new_players_prev', (select count(*) from first_seen where first_at >= tp and first_at < t0),
      'returning', (select count(*) from backers),
      'sessions', (select count(*) from cur where event = 'session'),
      'sessions_prev', (select count(*) from prev where event = 'session'),
      'starts', (select count(*) from cur where event = 'round_start'),
      'rounds', (select count(*) from cur where event = 'round_end'),
      'rounds_prev', (select count(*) from prev where event = 'round_end'),
      'quits', (select count(*) from cur where event = 'round_quit'),
      'accuracy', (select round(100.0 * sum(correct) / nullif(sum(n), 0), 1) from cur where event = 'round_end' and kind <> 'survival'),
      'avg_secs', (select round(avg(secs)::numeric, 1) from cur where event = 'round_end'),
      'dau', (select count(distinct device) from public.events where at >= (((now() at time zone tz)::date)::timestamp at time zone tz)),
      'wau', (select count(distinct device) from public.events where at >= now() - interval '7 days'),
      'mau', (select count(distinct device) from public.events where at >= now() - interval '30 days'),
      'all_players', (select count(*) from first_seen),
      'd1', (select round(100.0 * count(*) filter (where back) / nullif(count(*), 0)) from r1),
      'd1_base', (select count(*) from r1),
      'd7', (select round(100.0 * count(*) filter (where back) / nullif(count(*), 0)) from r7),
      'd7_base', (select count(*) from r7)
    ),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object(
                'day', days.day, 'players', coalesce(agg.players, 0), 'new', coalesce(newd.n, 0),
                'rounds', coalesce(agg.rounds, 0), 'sessions', coalesce(agg.sessions, 0), 'battles', coalesce(agg.battles, 0))
                order by days.day), '[]'::jsonb)
              from days left join agg using (day) left join newd using (day)),
    'shows', (select coalesce(jsonb_agg(x order by x.rounds desc), '[]'::jsonb) from (
                select show,
                       count(*) filter (where event = 'round_start') as starts,
                       count(*) filter (where event = 'round_end') as rounds,
                       count(*) filter (where event = 'round_quit') as quits,
                       count(distinct device) filter (where event = 'round_end') as players,
                       count(*) filter (where event = 'round_end' and mode = 'mcq') as mcq,
                       count(*) filter (where event = 'round_end' and mode = 'type') as typed,
                       round(100.0 * sum(correct) filter (where event = 'round_end' and kind <> 'survival')
                             / nullif(sum(n) filter (where event = 'round_end' and kind <> 'survival'), 0), 1) as accuracy,
                       round(avg(score) filter (where event = 'round_end')) as avg_score
                from cur where show is not null and event in ('round_start', 'round_end', 'round_quit')
                group by show) x),
    'kinds', (select coalesce(jsonb_object_agg(kind, c), '{}'::jsonb) from (
                select coalesce(kind, 'other') as kind, count(*) as c from cur where event = 'round_end' group by 1) x),
    'modes', (select coalesce(jsonb_object_agg(mode, c), '{}'::jsonb) from (
                select coalesce(mode, 'other') as mode, count(*) as c from cur where event = 'round_end' group by 1) x),
    'lengths', (select coalesce(jsonb_object_agg(n::text, c), '{}'::jsonb) from (
                select n, count(*) as c from cur where event = 'round_start' and kind = 'solo' and n is not null group by n) x),
    'hours', (select coalesce(jsonb_agg(jsonb_build_array(dow, hr, c)), '[]'::jsonb) from (
                select extract(isodow from lt)::int as dow, extract(hour from lt)::int as hr, count(*) as c
                from cur where event in ('round_end', 'battle_end') group by 1, 2) x),
    'challenges', jsonb_build_object(
      'made', (select count(*) from cur where event = 'challenge_make'),
      'opened', (select count(distinct (device, info->>'code')) from cur where event = 'challenge_open'),
      'played', (select count(*) from cur where event = 'challenge_play'),
      'beaten', (select count(*) from cur where event = 'challenge_play' and won)
    ),
    'battles', jsonb_build_object(
      'hosted', (select count(*) from cur where event = 'battle_host'),
      'joined', (select count(*) from cur where event = 'battle_join'),
      'started', (select count(*) from cur where event = 'battle_start'),
      'avg_players', (select round(avg(n)::numeric, 1) from cur where event = 'battle_start'),
      'teams', (select count(*) from cur where event = 'battle_start' and info->>'teams' = 'true'),
      'mixed', (select count(*) from cur where event = 'battle_start' and info->>'mix' = 'true'),
      'finished', (select count(*) from cur where event = 'battle_end')
    ),
    'shares', (select coalesce(jsonb_agg(jsonb_build_object('via', via, 'what', what, 'n', c) order by c desc), '[]'::jsonb) from (
                select coalesce(info->>'via', 'other') as via, coalesce(info->>'what', 'score') as what, count(*) as c
                from cur where event = 'share' group by 1, 2) x),
    'growth', jsonb_build_object(
      'installs', (select count(*) from cur where event = 'install'),
      'reports', (select count(*) from cur where event = 'report'),
      'votes', (select count(*) from cur where event = 'vote'),
      'profiles', (select count(distinct device) from cur where event = 'profile')
    ),
    'tech', (select jsonb_build_object(
                'sessions', count(*),
                'app', count(*) filter (where info->>'app' = 'true'),
                'mobile', count(*) filter (where info->>'mobile' = 'true'),
                'read', count(*) filter (where info->>'read' = 'true'),
                'hands', count(*) filter (where info->>'hands' = 'true'),
                'voice', count(*) filter (where info->>'voice' = 'true'))
              from cur where event = 'session'),
    'refs', (select coalesce(jsonb_agg(jsonb_build_object('ref', ref, 'n', c) order by c desc), '[]'::jsonb) from (
                select coalesce(nullif(info->>'ref', ''), 'direct') as ref, count(*) as c
                from cur where event = 'session' group by 1 order by 2 desc limit 10) x),
    'pages', (select coalesce(jsonb_agg(jsonb_build_object('page', page, 'n', c) order by c desc), '[]'::jsonb) from (
                select coalesce(nullif(info->>'page', ''), '/') as page, count(*) as c
                from cur where event = 'session' group by 1 order by 2 desc limit 12) x)
  ) into result;
  return result;
end;
$$;
revoke all on function public.admin_analytics(text, int, text) from public;
grant execute on function public.admin_analytics(text, int, text) to anon, authenticated;

-- The raw event log, for downloading as a spreadsheet (newest first, up to 50,000 rows).
create or replace function public.admin_events(p_pass text, p_days int default 30, p_limit int default 20000)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_ok(p_pass) then
    return jsonb_build_object('error', 'wrong');
  end if;
  return coalesce((select jsonb_agg(to_jsonb(e) - 'id' order by e.at desc) from (
    select * from public.events
    where at >= now() - make_interval(days => greatest(1, least(coalesce(p_days, 30), 3650)))
    order by at desc
    limit greatest(1, least(coalesce(p_limit, 20000), 50000))) e), '[]'::jsonb);
end;
$$;
revoke all on function public.admin_events(text, int, int) from public;
grant execute on function public.admin_events(text, int, int) to anon, authenticated;

-- Marks reports as dealt with.
create or replace function public.admin_resolve(p_pass text, p_ids bigint[])
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_ok(p_pass) then
    return false;
  end if;
  update public.question_reports set resolved = true where id = any (p_ids);
  return true;
end;
$$;
revoke all on function public.admin_resolve(text, bigint[]) from public;
grant execute on function public.admin_resolve(text, bigint[]) to anon, authenticated;

-- Sets the admin passphrase. Only works from the SQL Editor (the site can't call it).
create or replace function public.set_admin_passphrase(p_pass text)
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  if char_length(coalesce(p_pass, '')) < 10 then
    raise exception 'Use at least 10 characters';
  end if;
  update public.admin_settings set pass_hash = extensions.crypt(p_pass, extensions.gen_salt('bf')), fails = 0, locked_until = null where id = 1;
  return 'Admin passphrase saved';
end;
$$;
revoke all on function public.set_admin_passphrase(text) from public, anon, authenticated;

-- ==== Run this line on its own, with your own passphrase (at least 10 characters), to set or change it: ====
-- select public.set_admin_passphrase('put-your-own-passphrase-here');

-- ========== Fan Frenzy v13: the dashboard leaves out your own devices and the admin page ==========
-- Run after v12.sql. Safe to run more than once. Each part below can be run as its own query.

-- 1. your own devices: any that opened the dashboard, or that you've marked from it
create table if not exists public.staff_devices (
  device uuid primary key,
  staff boolean not null default true,
  added_at timestamptz not null default now()
);
alter table public.staff_devices enable row level security;

create or replace function public.admin_staff_device(p_pass text, p_device uuid, p_on boolean default true)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_device is null or not public.admin_ok(p_pass) then
    return false;
  end if;
  insert into public.staff_devices (device, staff) values (p_device, coalesce(p_on, true))
  on conflict (device) do update set staff = excluded.staff, added_at = now();
  return true;
end;
$$;
revoke all on function public.admin_staff_device(text, uuid, boolean) from public;
grant execute on function public.admin_staff_device(text, uuid, boolean) to anon, authenticated;

-- 2. the events that count: everything except your own devices
create or replace function public.admin_counted()
returns setof public.events
language sql
stable
set search_path = public
as $$
  select e.* from public.events e
  where not exists (select 1 from public.staff_devices s where s.device = e.device and s.staff)
    and not exists (
      select 1 from public.events a
      where a.device = e.device and a.event = 'session' and a.info->>'page' like '/admin%'
        and not exists (select 1 from public.staff_devices s2 where s2.device = a.device and not s2.staff))
$$;
revoke all on function public.admin_counted() from public, anon, authenticated;

-- 3. headline numbers
create or replace function public.admin_a_kpi(t0 timestamptz, tp timestamptz, tz text)
returns jsonb
language sql
stable
set search_path = public
as $$
  with ev as (select * from public.admin_counted()),
  first_seen as (select device, min(at) as first_at from ev group by device),
  cur as (select * from ev where at >= t0),
  prev as (select * from ev where at >= tp and at < t0),
  backers as (select device from cur group by device having count(distinct (at at time zone tz)::date) >= 2),
  r1 as (
    select f.device, exists (select 1 from ev e where e.device = f.device
             and (e.at at time zone tz)::date = (f.first_at at time zone tz)::date + 1) as back
    from first_seen f where f.first_at >= t0 and (f.first_at at time zone tz)::date < (now() at time zone tz)::date),
  r7 as (
    select f.device, exists (select 1 from ev e where e.device = f.device
             and (e.at at time zone tz)::date between (f.first_at at time zone tz)::date + 7 and (f.first_at at time zone tz)::date + 13) as back
    from first_seen f where f.first_at >= t0 - interval '7 days' and (f.first_at at time zone tz)::date <= (now() at time zone tz)::date - 7)
  select jsonb_build_object(
    'players', (select count(distinct device) from cur),
    'players_prev', (select count(distinct device) from prev),
    'new_players', (select count(*) from first_seen where first_at >= t0),
    'new_players_prev', (select count(*) from first_seen where first_at >= tp and first_at < t0),
    'returning', (select count(*) from backers),
    'sessions', (select count(*) from cur where event = 'session'),
    'sessions_prev', (select count(*) from prev where event = 'session'),
    'starts', (select count(*) from cur where event = 'round_start'),
    'rounds', (select count(*) from cur where event = 'round_end'),
    'rounds_prev', (select count(*) from prev where event = 'round_end'),
    'quits', (select count(*) from cur where event = 'round_quit'),
    'accuracy', (select round(100.0 * sum(correct) / nullif(sum(n), 0), 1) from cur where event = 'round_end' and kind <> 'survival'),
    'avg_secs', (select round(avg(secs)::numeric, 1) from cur where event = 'round_end'),
    'dau', (select count(distinct device) from ev where at >= (((now() at time zone tz)::date)::timestamp at time zone tz)),
    'wau', (select count(distinct device) from ev where at >= now() - interval '7 days'),
    'mau', (select count(distinct device) from ev where at >= now() - interval '30 days'),
    'all_players', (select count(*) from first_seen),
    'd1', (select round(100.0 * count(*) filter (where back) / nullif(count(*), 0)) from r1),
    'd1_base', (select count(*) from r1),
    'd7', (select round(100.0 * count(*) filter (where back) / nullif(count(*), 0)) from r7),
    'd7_base', (select count(*) from r7))
$$;
revoke all on function public.admin_a_kpi(timestamptz, timestamptz, text) from public, anon, authenticated;

-- 4. day by day
create or replace function public.admin_a_daily(t0 timestamptz, tz text)
returns jsonb
language sql
stable
set search_path = public
as $$
  with ev as (select * from public.admin_counted()),
  first_seen as (select device, min(at) as first_at from ev group by device),
  cur as (select e.*, (e.at at time zone tz) as lt from ev e where e.at >= t0),
  days as (select gs::date as day from generate_series((t0 at time zone tz)::date, (now() at time zone tz)::date, interval '1 day') gs),
  agg as (
    select lt::date as day, count(distinct device) as players,
           count(*) filter (where event = 'round_end') as rounds,
           count(*) filter (where event = 'session') as sessions,
           count(*) filter (where event = 'battle_start') as battles
    from cur group by 1),
  newd as (select (first_at at time zone tz)::date as day, count(*) as n from first_seen where first_at >= t0 group by 1)
  select coalesce(jsonb_agg(jsonb_build_object(
           'day', days.day, 'players', coalesce(agg.players, 0), 'new', coalesce(newd.n, 0),
           'rounds', coalesce(agg.rounds, 0), 'sessions', coalesce(agg.sessions, 0), 'battles', coalesce(agg.battles, 0))
           order by days.day), '[]'::jsonb)
  from days left join agg using (day) left join newd using (day)
$$;
revoke all on function public.admin_a_daily(timestamptz, text) from public, anon, authenticated;

-- 5. how people play
create or replace function public.admin_a_play(t0 timestamptz, tz text)
returns jsonb
language sql
stable
set search_path = public
as $$
  with cur as (select e.*, (e.at at time zone tz) as lt from public.admin_counted() e where e.at >= t0)
  select jsonb_build_object(
    'shows', (select coalesce(jsonb_agg(x order by x.rounds desc), '[]'::jsonb) from (
      select show,
             count(*) filter (where event = 'round_start') as starts,
             count(*) filter (where event = 'round_end') as rounds,
             count(*) filter (where event = 'round_quit') as quits,
             count(distinct device) filter (where event = 'round_end') as players,
             count(*) filter (where event = 'round_end' and mode = 'mcq') as mcq,
             count(*) filter (where event = 'round_end' and mode = 'type') as typed,
             round(100.0 * sum(correct) filter (where event = 'round_end' and kind <> 'survival')
                   / nullif(sum(n) filter (where event = 'round_end' and kind <> 'survival'), 0), 1) as accuracy,
             round(avg(score) filter (where event = 'round_end')) as avg_score
      from cur where show is not null and event in ('round_start', 'round_end', 'round_quit')
      group by show) x),
    'kinds', (select coalesce(jsonb_object_agg(kind, c), '{}'::jsonb) from (
      select coalesce(kind, 'other') as kind, count(*) as c from cur where event = 'round_end' group by 1) x),
    'modes', (select coalesce(jsonb_object_agg(mode, c), '{}'::jsonb) from (
      select coalesce(mode, 'other') as mode, count(*) as c from cur where event = 'round_end' group by 1) x),
    'lengths', (select coalesce(jsonb_object_agg(n::text, c), '{}'::jsonb) from (
      select n, count(*) as c from cur where event = 'round_start' and kind = 'solo' and n is not null group by n) x),
    'hours', (select coalesce(jsonb_agg(jsonb_build_array(dow, hr, c)), '[]'::jsonb) from (
      select extract(isodow from lt)::int as dow, extract(hour from lt)::int as hr, count(*) as c
      from cur where event in ('round_end', 'battle_end') group by 1, 2) x))
$$;
revoke all on function public.admin_a_play(timestamptz, text) from public, anon, authenticated;

-- 6. challenges, battles, sharing and growth
create or replace function public.admin_a_social(t0 timestamptz)
returns jsonb
language sql
stable
set search_path = public
as $$
  with cur as (select * from public.admin_counted() e where e.at >= t0)
  select jsonb_build_object(
    'challenges', jsonb_build_object(
      'made', (select count(*) from cur where event = 'challenge_make'),
      'opened', (select count(distinct (device, info->>'code')) from cur where event = 'challenge_open'),
      'played', (select count(*) from cur where event = 'challenge_play'),
      'beaten', (select count(*) from cur where event = 'challenge_play' and won)),
    'battles', jsonb_build_object(
      'hosted', (select count(*) from cur where event = 'battle_host'),
      'joined', (select count(*) from cur where event = 'battle_join'),
      'started', (select count(*) from cur where event = 'battle_start'),
      'avg_players', (select round(avg(n)::numeric, 1) from cur where event = 'battle_start'),
      'teams', (select count(*) from cur where event = 'battle_start' and info->>'teams' = 'true'),
      'mixed', (select count(*) from cur where event = 'battle_start' and info->>'mix' = 'true'),
      'finished', (select count(*) from cur where event = 'battle_end')),
    'shares', (select coalesce(jsonb_agg(jsonb_build_object('via', via, 'what', what, 'n', c) order by c desc), '[]'::jsonb) from (
      select coalesce(info->>'via', 'other') as via, coalesce(info->>'what', 'score') as what, count(*) as c
      from cur where event = 'share' group by 1, 2) x),
    'growth', jsonb_build_object(
      'installs', (select count(*) from cur where event = 'install'),
      'reports', (select count(*) from cur where event = 'report'),
      'votes', (select count(*) from cur where event = 'vote'),
      'profiles', (select count(distinct device) from cur where event = 'profile')))
$$;
revoke all on function public.admin_a_social(timestamptz) from public, anon, authenticated;

-- 7. visits: phones, the app, settings, where people come from and which pages
create or replace function public.admin_a_visits(t0 timestamptz)
returns jsonb
language sql
stable
set search_path = public
as $$
  with cur as (select * from public.admin_counted() e where e.at >= t0 and e.event = 'session')
  select jsonb_build_object(
    'tech', (select jsonb_build_object(
      'sessions', count(*),
      'app', count(*) filter (where info->>'app' = 'true'),
      'mobile', count(*) filter (where info->>'mobile' = 'true'),
      'read', count(*) filter (where info->>'read' = 'true'),
      'hands', count(*) filter (where info->>'hands' = 'true'),
      'voice', count(*) filter (where info->>'voice' = 'true')) from cur),
    'refs', (select coalesce(jsonb_agg(jsonb_build_object('ref', ref, 'n', c) order by c desc), '[]'::jsonb) from (
      select coalesce(nullif(info->>'ref', ''), 'direct') as ref, count(*) as c
      from cur group by 1 order by 2 desc limit 10) x),
    'pages', (select coalesce(jsonb_agg(jsonb_build_object('page', page, 'n', c) order by c desc), '[]'::jsonb) from (
      select coalesce(nullif(info->>'page', ''), '/') as page, count(*) as c
      from cur where coalesce(info->>'page', '') not like '/admin%' group by 1 order by 2 desc limit 12) x))
$$;
revoke all on function public.admin_a_visits(timestamptz) from public, anon, authenticated;

-- 8. the dashboard's numbers, put together
create or replace function public.admin_analytics(p_pass text, p_days int default 30, p_tz text default 'Africa/Lagos')
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  d int := greatest(1, least(coalesce(p_days, 30), 365));
  tz text := coalesce(nullif(p_tz, ''), 'UTC');
  t0 timestamptz;
  tp timestamptz;
begin
  if not public.admin_ok(p_pass) then
    return jsonb_build_object('error', 'wrong');
  end if;
  begin
    perform now() at time zone tz;
  exception when others then
    tz := 'UTC';
  end;
  t0 := (((now() at time zone tz)::date - (d - 1))::timestamp) at time zone tz;
  tp := t0 - make_interval(days => d);
  return jsonb_build_object('days', d, 'tz', tz, 'from', (t0 at time zone tz)::date,
           'kpi', public.admin_a_kpi(t0, tp, tz), 'daily', public.admin_a_daily(t0, tz))
         || public.admin_a_play(t0, tz) || public.admin_a_social(t0) || public.admin_a_visits(t0);
end;
$$;
revoke all on function public.admin_analytics(text, int, text) from public;
grant execute on function public.admin_analytics(text, int, text) to anon, authenticated;

-- ========== Fan Frenzy v14: where players come from (?src= links) ==========
-- Run after v13.sql. Safe to run more than once.
-- On a phone, run each part as its own query, in order.

-- ---------- Part 1 of 3: the event log accepts the reminder and install-tip events ----------
create or replace function public.log_event(
  p_device uuid, p_event text, p_show text default null, p_kind text default null, p_mode text default null,
  p_n int default null, p_score int default null, p_correct int default null, p_secs real default null,
  p_won boolean default null, p_info jsonb default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_device is null or p_event not in (
    'session', 'round_start', 'round_end', 'round_quit',
    'battle_host', 'battle_join', 'battle_start', 'battle_end',
    'challenge_make', 'challenge_open', 'challenge_play',
    'share', 'install', 'report', 'vote', 'profile',
    'streak_banner_shown', 'streak_banner_clicked', 'install_prompt_shown') then
    return;
  end if;
  -- a device can't flood the log: at most 120 events a minute
  if (select count(*) from public.events where device = p_device and at > now() - interval '1 minute') >= 120 then
    return;
  end if;
  if p_info is null or jsonb_typeof(p_info) <> 'object' or pg_column_size(p_info) > 1000 then
    p_info := '{}'::jsonb;
  end if;
  insert into public.events (device, event, show, kind, mode, n, score, correct, secs, won, info)
  values (p_device, p_event, left(p_show, 40), left(p_kind, 16), left(p_mode, 8),
          least(greatest(p_n, 0), 500), least(greatest(p_score, 0), 1000000), least(greatest(p_correct, 0), 500),
          least(greatest(p_secs, 0), 3600), p_won, p_info);
end;
$$;
revoke all on function public.log_event(uuid, text, text, text, text, int, int, int, real, boolean, jsonb) from public;
grant execute on function public.log_event(uuid, text, text, text, text, int, int, int, real, boolean, jsonb) to anon, authenticated;

-- ---------- Part 2 of 3: one row per source, for the dashboard ----------
-- A player's source is the first ?src= tag their device arrived with, or 'direct'.
create or replace function public.admin_a_sources(t0 timestamptz, tz text)
returns jsonb
language sql
stable
set search_path = public
as $$
  with cur as (select * from public.admin_counted() e where e.at >= t0),
  dsrc as (
    select device,
           coalesce((array_agg(info->>'src' order by at) filter (where coalesce(info->>'src', 'direct') <> 'direct'))[1], 'direct') as src
    from cur group by device),
  per as (
    select s.src,
           count(distinct c.device) filter (where c.event = 'session') as visitors,
           count(distinct c.device) filter (where c.event in ('round_start', 'battle_start', 'battle_join')) as starters,
           count(*) filter (where c.event = 'round_start') as starts,
           count(*) filter (where c.event = 'round_end') as rounds,
           count(*) filter (where c.event = 'share') as shares,
           count(*) filter (where c.event = 'challenge_make') as made
    from cur c join dsrc s using (device) group by s.src),
  opens as (
    select s.src, count(distinct (o.device, o.info->>'code')) as opened
    from cur m join dsrc s on s.device = m.device
    join cur o on o.event = 'challenge_open' and o.info->>'code' = m.info->>'code' and o.device <> m.device
    where m.event = 'challenge_make' and m.info ? 'code'
    group by s.src),
  back as (
    select s.src, count(*) as returning
    from (select device from cur group by device having count(distinct (at at time zone tz)::date) >= 2) r
    join dsrc s using (device) group by s.src)
  select jsonb_build_object('sources', coalesce((
    select jsonb_agg(jsonb_build_object(
             'src', p.src, 'visitors', p.visitors, 'starters', p.starters, 'starts', p.starts, 'rounds', p.rounds,
             'shares', p.shares, 'made', p.made, 'opened', coalesce(o.opened, 0), 'returning', coalesce(b.returning, 0))
           order by p.visitors desc, p.rounds desc, p.src)
    from per p left join opens o using (src) left join back b using (src)), '[]'::jsonb))
$$;
revoke all on function public.admin_a_sources(timestamptz, text) from public, anon, authenticated;

-- ---------- Part 3 of 3: the dashboard function, now with sources ----------
create or replace function public.admin_analytics(p_pass text, p_days int default 30, p_tz text default 'Africa/Lagos')
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  d int := greatest(1, least(coalesce(p_days, 30), 365));
  tz text := coalesce(nullif(p_tz, ''), 'UTC');
  t0 timestamptz;
  tp timestamptz;
begin
  if not public.admin_ok(p_pass) then
    return jsonb_build_object('error', 'wrong');
  end if;
  begin
    perform now() at time zone tz;
  exception when others then
    tz := 'UTC';
  end;
  t0 := (((now() at time zone tz)::date - (d - 1))::timestamp) at time zone tz;
  tp := t0 - make_interval(days => d);
  return jsonb_build_object('days', d, 'tz', tz, 'from', (t0 at time zone tz)::date,
           'kpi', public.admin_a_kpi(t0, tp, tz), 'daily', public.admin_a_daily(t0, tz))
         || public.admin_a_play(t0, tz) || public.admin_a_social(t0) || public.admin_a_visits(t0)
         || public.admin_a_sources(t0, tz);
end;
$$;
revoke all on function public.admin_analytics(text, int, text) from public;
grant execute on function public.admin_analytics(text, int, text) to anon, authenticated;
