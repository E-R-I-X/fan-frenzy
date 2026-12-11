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
