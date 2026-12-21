-- ========== Fan Frenzy v18: daily reminders ==========
-- Run after v17.sql. Players who tap "Remind me tomorrow" after a daily get one notification a day,
-- at the time they picked, only on days they haven't played yet. Reminders stop by themselves after a week
-- with no daily played, and start again when they play one.
--
-- The sending is done by the Supabase Edge Function "send-reminders" (supabase/functions/send-reminders),
-- called every hour by a pg_cron job. Its keys live in Supabase Vault, never in this repository: the cron
-- secret is made at the end of this file, and the function makes the sending keys on its first run.

create table if not exists public.push_subs (
  device uuid primary key,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  hour_utc smallint not null check (hour_utc between 0 and 23),
  quiz text not null,
  quiz_name text not null,
  streak integer not null default 0,
  played_day date,
  sent_day date,
  misses smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
create index if not exists push_subs_hour_idx on public.push_subs (hour_utc);

-- Turn reminders on, or change their time or quiz. p_sub is the browser's push subscription as JSON.
create or replace function public.push_set(
  p_device uuid, p_sub jsonb, p_hour integer, p_quiz text, p_name text, p_streak integer, p_day date)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_device is null or p_sub is null or p_hour is null or p_hour < 0 or p_hour > 23
     or coalesce(p_sub->>'endpoint', '') !~ '^https://' or length(p_sub->>'endpoint') > 1000
     or coalesce(p_sub->'keys'->>'p256dh', '') = '' or coalesce(p_sub->'keys'->>'auth', '') = '' then
    return false;
  end if;
  -- the same browser can only belong to one device
  delete from public.push_subs where endpoint = p_sub->>'endpoint' and device <> p_device;
  insert into public.push_subs (device, endpoint, p256dh, auth, hour_utc, quiz, quiz_name, streak, played_day, misses)
  values (p_device, p_sub->>'endpoint', left(p_sub->'keys'->>'p256dh', 200), left(p_sub->'keys'->>'auth', 100), p_hour,
          left(coalesce(p_quiz, ''), 60), left(coalesce(p_name, ''), 60), greatest(coalesce(p_streak, 0), 0), p_day, 0)
  on conflict (device) do update set
    endpoint = excluded.endpoint, p256dh = excluded.p256dh, auth = excluded.auth, hour_utc = excluded.hour_utc,
    quiz = excluded.quiz, quiz_name = excluded.quiz_name, streak = excluded.streak,
    played_day = greatest(public.push_subs.played_day, excluded.played_day), misses = 0, updated_at = now();
  return true;
end;
$$;

-- After every daily: remember the quiz and streak for tomorrow's reminder, and start reminding again.
create or replace function public.push_played(p_device uuid, p_quiz text, p_name text, p_streak integer, p_day date)
returns void
language sql
security definer
set search_path = public
as $$
  update public.push_subs
     set quiz = left(coalesce(p_quiz, quiz), 60), quiz_name = left(coalesce(p_name, quiz_name), 60),
         streak = greatest(coalesce(p_streak, 0), 0), played_day = greatest(played_day, p_day), misses = 0, updated_at = now()
   where device = p_device;
$$;

create or replace function public.push_off(p_device uuid)
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.push_subs where device = p_device;
$$;

grant execute on function public.push_set(uuid, jsonb, integer, text, text, integer, date) to anon, authenticated;
grant execute on function public.push_played(uuid, text, text, integer, date) to anon, authenticated;
grant execute on function public.push_off(uuid) to anon, authenticated;

-- ---------- for the sender only (the Edge Function, with the service role) ----------

-- This hour's reminders: not played today, not already reminded today, and fewer than 7 reminders ignored.
-- Marks them sent as it hands them over, so a retry in the same hour can't send twice.
create or replace function public.push_due(p_hour integer, p_day date)
returns table (endpoint text, p256dh text, auth text, quiz text, quiz_name text, streak integer, alive boolean)
language sql
security definer
set search_path = public
as $$
  update public.push_subs s
     set sent_day = p_day, misses = s.misses + 1
   where s.hour_utc = p_hour
     and (s.played_day is null or s.played_day < p_day)
     and (s.sent_day is null or s.sent_day < p_day)
     and s.misses < 7
  returning s.endpoint, s.p256dh, s.auth, s.quiz, s.quiz_name, s.streak,
            -- the streak is still alive if the last daily was yesterday
            coalesce(s.played_day = p_day - 1, false);
$$;

-- A browser said this subscription no longer exists (410 Gone): forget it.
create or replace function public.push_gone(p_endpoint text)
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.push_subs where endpoint = p_endpoint;
$$;

-- One device's subscription, for a test notification.
create or replace function public.push_one(p_device uuid)
returns table (endpoint text, p256dh text, auth text, quiz text, quiz_name text, streak integer, alive boolean)
language sql
security definer
set search_path = public
as $$
  select endpoint, p256dh, auth, quiz, quiz_name, streak, true from public.push_subs where device = p_device;
$$;

-- The sender's keys, from Supabase Vault (stored by the setup step, never in this file).
create or replace function public.push_config()
returns jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'public', (select decrypted_secret from vault.decrypted_secrets where name = 'ff_vapid_public'),
    'private', (select decrypted_secret from vault.decrypted_secrets where name = 'ff_vapid_private'),
    'cron', (select decrypted_secret from vault.decrypted_secrets where name = 'ff_push_cron'),
    'subject', 'https://fan-frenzy-2.vercel.app');
$$;

revoke all on function public.push_due(integer, date) from public, anon, authenticated;
revoke all on function public.push_gone(text) from public, anon, authenticated;
revoke all on function public.push_one(uuid) from public, anon, authenticated;
revoke all on function public.push_config() from public, anon, authenticated;
grant execute on function public.push_due(integer, date) to service_role;
grant execute on function public.push_gone(text) to service_role;
grant execute on function public.push_one(uuid) to service_role;
grant execute on function public.push_config() to service_role;

-- The sending keys: made once by the Edge Function and kept in the Vault. Only the public half is readable.
create or replace function public.push_save_keys(p_public text, p_private text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if exists (select 1 from vault.secrets where name = 'ff_vapid_private') then return; end if;
  perform vault.create_secret(p_public, 'ff_vapid_public');
  perform vault.create_secret(p_private, 'ff_vapid_private');
end;
$$;
revoke all on function public.push_save_keys(text, text) from public, anon, authenticated;
grant execute on function public.push_save_keys(text, text) to service_role;

create or replace function public.push_public_key()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select decrypted_secret from vault.decrypted_secrets where name = 'ff_vapid_public';
$$;
grant execute on function public.push_public_key() to anon, authenticated;

-- The secret the hourly job sends to the Edge Function (random, made here, kept in the Vault).
do $$
begin
  if not exists (select 1 from vault.secrets where name = 'ff_push_cron') then
    perform vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'ff_push_cron');
  end if;
end;
$$;

-- Every hour at :01, run the sender (needs the pg_cron and pg_net extensions).
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('ff-reminders', '1 * * * *', $job$
  select net.http_post(
    url := 'https://ebgtsaeexcefqmsexlqp.supabase.co/functions/v1/send-reminders',
    headers := jsonb_build_object('Content-Type', 'application/json',
      'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'ff_push_cron')),
    body := '{}'::jsonb,
    timeout_milliseconds := 30000)
$job$);
