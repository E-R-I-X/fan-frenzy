-- ========== Fan Frenzy v21: locking the database down ==========
-- Run after v20.sql. Then, once the v41 site is live, run v22.sql.
--  * Reminders, scores and votes need the player's private key (profile ids are public, on leaderboards).
--  * Scores can't be higher than the game can give, and a daily counts once per player.
--  * Everything a visitor can write has a limit per connection, and rude names never reach a leaderboard.

-- ---------- limits per connection ----------
-- Only a scrambled form of the address is kept, for a day at most.
create table if not exists public.rate_hits (
  what text not null,
  who text not null,
  win timestamptz not null,
  n integer not null default 1,
  primary key (what, who, win)
);
alter table public.rate_hits enable row level security;
revoke all on public.rate_hits from anon, authenticated;

create table if not exists public.rate_salt (id integer primary key default 1 check (id = 1), salt text not null);
alter table public.rate_salt enable row level security;
revoke all on public.rate_salt from anon, authenticated;
insert into public.rate_salt (id, salt) values (1, encode(extensions.gen_random_bytes(24), 'hex')) on conflict (id) do nothing;

create or replace function public.caller_hash()
returns text
language plpgsql stable security definer
set search_path = public, extensions
as $$
declare h jsonb; ip text;
begin
  h := nullif(current_setting('request.headers', true), '')::jsonb;
  -- set by the network in front of Supabase, so a visitor can't choose it
  ip := coalesce(h->>'cf-connecting-ip', nullif(btrim(split_part(h->>'x-forwarded-for', ',', 1)), ''));
  if ip is null then return null; end if;
  return encode(extensions.digest(ip || (select salt from public.rate_salt where id = 1), 'sha256'), 'hex');
exception when others then
  return null;
end;
$$;

-- True while this connection has done `p_what` at most p_max times in the current p_secs window.
create or replace function public.rate_ok(p_what text, p_max integer, p_secs integer)
returns boolean
language plpgsql security definer
set search_path = public
as $$
declare w text := public.caller_hash(); c integer;
begin
  if w is null then return true; end if;
  insert into public.rate_hits as r (what, who, win) values (p_what, w, to_timestamp(floor(extract(epoch from now()) / p_secs) * p_secs))
  on conflict (what, who, win) do update set n = r.n + 1
  returning n into c;
  return c <= p_max;
end;
$$;

-- ---------- names ----------
-- The words themselves are only in the database, not in this public repository:
--   insert into public.blocked_words (word, anywhere) values ('…', true);   -- anywhere: also inside other words
create table if not exists public.blocked_words (word text primary key check (word ~ '^[a-z]{2,30}$'), anywhere boolean not null default false);
alter table public.blocked_words enable row level security;
revoke all on public.blocked_words from anon, authenticated;

create or replace function public.name_ok(p_name text)
returns boolean
language sql stable security definer
set search_path = public
as $$
  with a as (select translate(lower(coalesce(p_name, '')), '0134578@$!|', 'oieasbtasil') as t),
       b as (select t, regexp_replace(t, '[^a-z]', '', 'g') as j from a)
  select not exists (
    select 1 from public.blocked_words w, b
     where (w.anywhere and (position(w.word in b.j) > 0
                            or (w.word !~ '(.)\1' and position(w.word in regexp_replace(b.j, '(.)\1+', '\1', 'g')) > 0)))
        or w.word = any (regexp_split_to_array(b.t, '[^a-z]+')));
$$;

-- A tidy name for a leaderboard: control characters out, rude ones swapped for "Player 123".
create or replace function public.tidy_name(p_name text)
returns text
language plpgsql stable security definer
set search_path = public
as $$
declare n text := btrim(left(btrim(regexp_replace(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]\u200b-\u200f\u202a-\u202e\u2066-\u2069]', '', 'g'), '\s+', ' ', 'g')), 20));
begin
  if n = '' or not public.name_ok(n) then return 'Player ' || (100 + abs(hashtext(coalesce(p_name, ''))) % 900); end if;
  return n;
end;
$$;

-- ---------- whose id is it? ----------
alter table public.profile_keys drop constraint if exists profile_keys_id_fkey;

-- True when p_key is the private key for p_id. The first key an unused id shows up with becomes its key.
create or replace function public.owns_id(p_id uuid, p_key text)
returns boolean
language plpgsql security definer
set search_path = public, extensions
as $$
declare h text := encode(extensions.digest(coalesce(p_key, ''), 'sha256'), 'hex'); old text;
begin
  if p_id is null or char_length(coalesce(p_key, '')) < 16 then return false; end if;
  select key_hash into old from public.profile_keys where id = p_id;
  if old is not null then return old = h; end if;
  if not public.rate_ok('new_id', 60, 3600) then return false; end if;
  insert into public.profile_keys (id, key_hash) values (p_id, h) on conflict (id) do nothing;
  return exists (select 1 from public.profile_keys where id = p_id and key_hash = h);
end;
$$;

-- ---------- reminders ----------
drop function if exists public.push_set(uuid, jsonb, integer, text, text, integer, date);
drop function if exists public.push_played(uuid, text, text, integer, date);
drop function if exists public.push_off(uuid);

create or replace function public.push_set(
  p_device uuid, p_key text, p_sub jsonb, p_hour integer, p_quiz text, p_name text, p_streak integer, p_day date)
returns boolean
language plpgsql security definer
set search_path = public
as $$
declare e text := p_sub->>'endpoint';
begin
  if not public.rate_ok('push', 60, 3600) or not public.owns_id(p_device, p_key) then return false; end if;
  if p_hour is null or p_hour not between 0 and 23 or length(coalesce(e, '')) > 1000
     -- only the browsers' own notification services
     or coalesce(e, '') !~ '^https://(fcm\.googleapis\.com|android\.googleapis\.com|[a-z0-9.-]+\.push\.services\.mozilla\.com|updates\.push\.services\.mozilla\.com|[a-z0-9.-]+\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)/'
     or coalesce(p_sub->'keys'->>'p256dh', '') = '' or coalesce(p_sub->'keys'->>'auth', '') = ''
     or coalesce(p_quiz, '') !~ '^[a-z0-9-]{1,40}$' or coalesce(p_name, '') !~ '^[[:alnum:] &''’:.,!()*-]{1,60}$'
     or coalesce(p_streak, 0) not between 0 and 5000 or p_day > current_date + 1 then
    return false;
  end if;
  delete from public.push_subs where endpoint = e and device <> p_device;
  insert into public.push_subs (device, endpoint, p256dh, auth, hour_utc, quiz, quiz_name, streak, played_day, misses)
  values (p_device, e, left(p_sub->'keys'->>'p256dh', 200), left(p_sub->'keys'->>'auth', 100), p_hour, p_quiz, p_name, coalesce(p_streak, 0), p_day, 0)
  on conflict (device) do update set
    endpoint = excluded.endpoint, p256dh = excluded.p256dh, auth = excluded.auth, hour_utc = excluded.hour_utc,
    quiz = excluded.quiz, quiz_name = excluded.quiz_name, streak = excluded.streak,
    played_day = greatest(public.push_subs.played_day, excluded.played_day), misses = 0, updated_at = now();
  return true;
end;
$$;

create or replace function public.push_played(p_device uuid, p_key text, p_quiz text, p_name text, p_streak integer, p_day date)
returns boolean
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.rate_ok('push', 60, 3600) or not public.owns_id(p_device, p_key)
     or coalesce(p_quiz, '') !~ '^[a-z0-9-]{1,40}$' or coalesce(p_name, '') !~ '^[[:alnum:] &''’:.,!()*-]{1,60}$'
     or coalesce(p_streak, 0) not between 0 and 5000 or p_day > current_date + 1 then
    return false;
  end if;
  update public.push_subs
     set quiz = p_quiz, quiz_name = p_name, streak = coalesce(p_streak, 0), played_day = greatest(played_day, p_day), misses = 0, updated_at = now()
   where device = p_device;
  return found;
end;
$$;

create or replace function public.push_off(p_device uuid, p_key text)
returns boolean
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.owns_id(p_device, p_key) then return false; end if;
  delete from public.push_subs where device = p_device;
  return true;
end;
$$;

-- ---------- scores ----------
-- The most points a round of n can give (lib/scoring.ts): every question expert, answered instantly, never wrong.
create or replace function public.max_points(p_n integer, p_mode text)
returns integer
language sql immutable
set search_path = public
as $$
  select (coalesce(sum(300 * case when i >= 5 then 2 when i >= 3 then 1.5 else 1 end), 0) * case when p_mode = 'type' then 1.5 else 1 end)::integer
    from generate_series(1, greatest(least(p_n, 400), 0)) i;
$$;

create or replace function public.post_score(
  p_id uuid, p_key text, p_show text, p_mode text, p_kind text, p_day date, p_name text, p_score integer, p_correct integer, p_total integer default 10)
returns boolean
language plpgsql security definer
set search_path = public
as $$
declare t integer := case when p_kind = 'solo' then coalesce(p_total, 10) else 10 end;
begin
  if not public.rate_ok('score', 90, 600) or not public.owns_id(p_id, p_key) then return false; end if;
  if coalesce(p_show, '') !~ '^[a-z0-9-]{1,40}$' or p_mode not in ('mcq', 'type') or p_kind not in ('solo', 'daily', 'survival')
     or p_score is null or p_score < 0 or p_correct is null or p_correct < 0
     or p_score > public.max_points(p_correct, p_mode) then
    return false;
  end if;
  if p_kind = 'survival' then
    if p_correct > 400 then return false; end if;
  elsif t not between 5 and 30 or p_correct > t then
    return false;
  end if;
  if p_kind = 'daily' then
    if p_day is null or p_day not between current_date - 1 and current_date + 1 then return false; end if;
    -- one try a day: the first one counts
    perform pg_advisory_xact_lock(hashtext(p_id::text || p_show || p_day));
    if exists (select 1 from public.scores where profile_id = p_id and show = p_show and kind = 'daily' and day = p_day) then return true; end if;
  end if;
  insert into public.scores (show, mode, kind, day, name, score, correct, total, profile_id)
  values (p_show, p_mode, p_kind, case when p_kind = 'daily' then p_day end, public.tidy_name(p_name), p_score, p_correct,
          case when p_kind = 'solo' and t <> 10 then t end, p_id);
  return true;
end;
$$;

-- ---------- votes ----------
create table if not exists public.vote_casts (
  player uuid not null,
  show_id text not null references public.show_votes (id) on delete cascade,
  at timestamptz not null default now(),
  primary key (player, show_id)
);
alter table public.vote_casts enable row level security;
revoke all on public.vote_casts from anon, authenticated;

-- Up to three shows each, once per show.
create or replace function public.vote_show(p_id text, p_player uuid, p_key text)
returns boolean
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.rate_ok('vote', 30, 86400) or not public.owns_id(p_player, p_key) then return false; end if;
  if not exists (select 1 from public.show_votes where id = p_id and made_at is null) then return false; end if;
  perform pg_advisory_xact_lock(hashtext('vote' || p_player::text));
  if (select count(*) from public.vote_casts c join public.show_votes v on v.id = c.show_id where c.player = p_player and v.made_at is null) >= 3 then return false; end if;
  insert into public.vote_casts (player, show_id) values (p_player, p_id) on conflict do nothing;
  if not found then return false; end if;
  update public.show_votes set votes = votes + 1 where id = p_id;
  return true;
end;
$$;

-- the old way of voting, until v22.sql removes it
create or replace function public.vote_show(p_id text)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  if public.rate_ok('vote_old', 6, 86400) then
    update public.show_votes set votes = votes + 1 where id = p_id and made_at is null;
  end if;
end;
$$;

-- ---------- what visitors add straight to a table ----------
create or replace function public.guard_insert()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.rate_ok(tg_table_name, tg_argv[0]::integer, 3600) then
    raise exception 'Too many for now. Try again later.' using errcode = 'P0001';
  end if;
  new.created_at := now();
  if tg_table_name in ('challenges', 'challenge_results') then
    new.name := public.tidy_name(new.name);
    if new.score > public.max_points(new.correct, 'type') then raise exception 'That score is not possible' using errcode = '23514'; end if;
  elsif tg_table_name = 'question_reports' then new.resolved := false;
  elsif tg_table_name = 'show_suggestions' then
    new.handled := false;
    if not public.name_ok(new.name) then new.handled := true; end if;   -- kept out of the admin list
  end if;
  return new;
end;
$$;
drop trigger if exists guard on public.challenges;
create trigger guard before insert on public.challenges for each row execute function public.guard_insert('60');
drop trigger if exists guard on public.challenge_results;
create trigger guard before insert on public.challenge_results for each row execute function public.guard_insert('120');
drop trigger if exists guard on public.question_reports;
create trigger guard before insert on public.question_reports for each row execute function public.guard_insert('40');
drop trigger if exists guard on public.show_suggestions;
create trigger guard before insert on public.show_suggestions for each row execute function public.guard_insert('20');

-- ---------- the other things a visitor can save ----------
create or replace function public.save_profile(p_id uuid, p_key text, p_name text, p_avatar text, p_color integer, p_fav text, p_stats jsonb)
returns boolean
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.rate_ok('profile', 400, 3600) or not public.owns_id(p_id, p_key) then return false; end if;
  insert into public.profiles (id, name, avatar, color, fav, stats, updated_at)
  values (p_id, public.tidy_name(p_name), p_avatar, p_color, nullif(left(coalesce(p_fav, ''), 40), ''), coalesce(p_stats, '{}'::jsonb), now())
  on conflict (id) do update set
    name = excluded.name, avatar = excluded.avatar, color = excluded.color, fav = excluded.fav, stats = excluded.stats, updated_at = now();
  return true;
end;
$$;

create or replace function public.save_progress(p_key text, p_id uuid, p_data jsonb)
returns text
language plpgsql security definer
set search_path = public, extensions
as $$
declare
  h text := encode(extensions.digest(coalesce(p_key, ''), 'sha256'), 'hex');
  c text;
begin
  if char_length(coalesce(p_key, '')) < 16 or p_data is null or jsonb_typeof(p_data) <> 'object' or pg_column_size(p_data) > 200000
     or not public.rate_ok('save', 600, 3600) then
    return null;
  end if;
  update public.cloud_saves set data = p_data, owner_id = p_id, updated_at = now() where key_hash = h returning code into c;
  if c is not null then return c; end if;
  if not public.rate_ok('new_save', 40, 3600) then return null; end if;
  for attempt in 1..5 loop
    begin
      c := public.new_save_code();
      insert into public.cloud_saves (code, key_hash, owner_id, data) values (c, h, p_id, p_data);
      return c;
    exception when unique_violation then
      select code into c from public.cloud_saves where key_hash = h;
      if c is not null then return c; end if;
    end;
  end loop;
  return null;
end;
$$;

create or replace function public.load_progress(p_code text)
returns jsonb
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.rate_ok('load', 60, 3600) then return null; end if;
  return (select data from public.cloud_saves where code = upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')));
end;
$$;

create or replace function public.record_answer(p_show text, p_qid text, p_choice text)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  if coalesce(p_show, '') !~ '^[a-z0-9-]{1,40}$' or coalesce(p_qid, '') !~ '^[A-Za-z0-9_-]{1,40}$' or coalesce(p_choice, '') = ''
     or not public.rate_ok('answer', 1500, 600) then
    return;
  end if;
  update public.answer_stats set votes = votes + 1 where show = p_show and qid = p_qid and choice = left(p_choice, 120);
  if found then return; end if;
  -- a question has four choices (a few more over time, when it's edited)
  if (select count(*) from public.answer_stats where show = p_show and qid = p_qid) >= 8 then return; end if;
  insert into public.answer_stats (show, qid, choice, votes) values (p_show, p_qid, left(p_choice, 120), 1)
  on conflict (show, qid, choice) do update set votes = public.answer_stats.votes + 1;
end;
$$;

create or replace function public.remember_name(p_name text)
returns void
language plpgsql security definer
set search_path = public
as $$
declare n text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  if char_length(n) between 1 and 20 and n ~ '^[[:alpha:]][[:alpha:] ''’-]*$' and public.name_ok(n) and public.rate_ok('name', 30, 3600) then
    insert into public.player_names (key, name) values (lower(n), n) on conflict (key) do nothing;
  end if;
end;
$$;

-- (log_event keeps its own limit per player; this one stops a stream of made-up players)
create or replace function public.guard_event()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.rate_ok('event', 3000, 600) then return null; end if;
  return new;
end;
$$;
drop trigger if exists guard on public.events;
create trigger guard before insert on public.events for each row execute function public.guard_event();

-- ---------- the admin passphrase ----------
-- Ten wrong tries lock out that connection for 15 minutes, so a stranger can't keep you out of your own dashboard.
-- Sixty from anywhere lock it for everyone.
create or replace function public.admin_ok(p_pass text)
returns boolean
language plpgsql security definer
set search_path = public, extensions
as $$
declare
  st public.admin_settings;
  w text := public.caller_hash();
  win_now timestamptz := to_timestamp(floor(extract(epoch from now()) / 900) * 900);
  cap integer := case when w is null then 10 else 60 end;
begin
  if w is not null and exists (select 1 from public.rate_hits where what = 'admin_fail' and who = w and win = win_now and n >= 10) then return false; end if;
  select * into st from public.admin_settings where id = 1 for update;
  if st.pass_hash is null or (st.locked_until is not null and st.locked_until > now()) then return false; end if;
  if extensions.crypt(coalesce(p_pass, ''), st.pass_hash) = st.pass_hash then
    update public.admin_settings set fails = 0, locked_until = null where id = 1;
    return true;
  end if;
  perform public.rate_ok('admin_fail', 10, 900);
  update public.admin_settings
     set fails = case when st.fails + 1 >= cap then 0 else st.fails + 1 end,
         locked_until = case when st.fails + 1 >= cap then now() + interval '15 minutes' else null end
   where id = 1;
  return false;
end;
$$;

-- ---------- who may call what ----------
do $$
declare f text;
begin
  foreach f in array array['caller_hash()', 'rate_ok(text,integer,integer)', 'name_ok(text)', 'tidy_name(text)', 'owns_id(uuid,text)',
                           'max_points(integer,text)', 'guard_insert()', 'guard_event()', 'admin_ok(text)'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
  end loop;
  foreach f in array array['push_set(uuid,text,jsonb,integer,text,text,integer,date)', 'push_played(uuid,text,text,text,integer,date)', 'push_off(uuid,text)',
                           'post_score(uuid,text,text,text,text,date,text,integer,integer,integer)', 'vote_show(text,uuid,text)', 'vote_show(text)',
                           'save_profile(uuid,text,text,text,integer,text,jsonb)', 'save_progress(text,uuid,jsonb)', 'load_progress(text)',
                           'record_answer(text,text,text)', 'remember_name(text)'] loop
    execute format('revoke all on function public.%s from public', f);
    execute format('grant execute on function public.%s to anon, authenticated', f);
  end loop;
end;
$$;
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;

-- ---------- tidying up: yesterday's counts go every night ----------
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('ff-tidy', '17 3 * * *', 'delete from public.rate_hits where win < now() - interval ''1 day''');
  end if;
end;
$$;
