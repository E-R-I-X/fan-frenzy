-- ========== Fan Frenzy v17: real visitors only, and the welcome screen on the dashboard ==========
-- Run after v16.sql. Paste this whole file into Supabase → SQL Editor → New query, then press Run.
-- Safe to run more than once. Nothing is deleted: bots' visits stay in the table, just left out of the numbers.
--
-- Crawlers that run the page's code (Google after Search Console, Facebook's link previews, uptime checks)
-- were being counted as visitors. The site now skips obvious ones and records an 'engaged' event the first
-- time a visitor touches, scrolls or presses a key. The dashboard counts a device only once it has done
-- something (engaged, played, shared...), never for a bare page load.

-- 1. Accept the two new events: 'engaged' (first touch or scroll) and 'intro' (the welcome screen's choice).
create or replace function public.log_event(
  p_device uuid, p_event text, p_show text default null, p_kind text default null, p_mode text default null,
  p_n integer default null, p_score integer default null, p_correct integer default null, p_secs real default null,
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
    'streak_banner_shown', 'streak_banner_clicked', 'install_prompt_shown',
    'engaged', 'intro') then
    return;
  end if;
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

-- 2. Every dashboard number goes through this: now real visitors only (a device that did more than load a page),
--    as well as leaving out your own devices like before, and test visits made with ?src=claude-check.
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
    and exists (select 1 from public.events h where h.device = e.device and h.event <> 'session')
    and not exists (select 1 from public.events c where c.device = e.device and c.event = 'session'
                      and c.info->>'src' = 'claude-check');
$$;

-- 3. The players funnel (each step counts people, not rounds), and how many devices were left out as bots
--    in the period (they only ever loaded a page), so the drop is visible.
create or replace function public.admin_a_quality(t0 timestamptz)
returns jsonb
language sql
stable
set search_path = public
as $$
  with c as (select device, event from public.admin_counted() where at >= t0),
  dev as (
    select e.device, bool_or(e.event <> 'session') as real
    from public.events e
    where e.at >= t0
      and not exists (select 1 from public.staff_devices s where s.device = e.device and s.staff)
      and not exists (select 1 from public.events c where c.device = e.device and c.event = 'session'
                        and c.info->>'src' = 'claude-check')
    group by e.device
  )
  select jsonb_build_object('quality', jsonb_build_object(
    'real', (select count(*) from dev where real),
    'left_out', (select count(*) from dev where not real),
    'visitors', (select count(distinct device) from c),
    'started', (select count(distinct device) from c where event in ('round_start', 'battle_start', 'battle_join')),
    'finished', (select count(distinct device) from c where event = 'round_end'),
    'shared', (select count(distinct device) from c where event in ('share', 'challenge_make'))));
$$;

-- 4. The welcome screen: what first-time visitors picked, and how many went on to start and finish a round.
create or replace function public.admin_a_welcome(t0 timestamptz)
returns jsonb
language sql
stable
set search_path = public
as $$
  with picks as (
    select device, info->>'choice' as choice, min(at) as at
    from public.admin_counted()
    where event = 'intro' and at >= t0
    group by device, info->>'choice'
  )
  select jsonb_build_object('welcome', coalesce(jsonb_agg(jsonb_build_object(
    'choice', choice, 'picked', picked, 'started', started, 'finished', finished) order by picked desc, choice), '[]'::jsonb))
  from (
    select p.choice, count(*) as picked,
      count(*) filter (where exists (select 1 from public.events r where r.device = p.device
                                     and r.event in ('round_start', 'battle_start', 'battle_join') and r.at >= p.at)) as started,
      count(*) filter (where exists (select 1 from public.events r where r.device = p.device and r.event = 'round_end' and r.at >= p.at)) as finished
    from picks p
    group by p.choice
  ) x;
$$;

-- 5. The dashboard's data, with the two new parts added.
create or replace function public.admin_analytics(p_pass text, p_days integer default 30, p_tz text default 'Africa/Lagos')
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
         || public.admin_a_sources(t0, tz) || public.admin_a_quality(t0) || public.admin_a_welcome(t0);
end;
$$;

revoke all on function public.admin_a_quality(timestamptz) from public, anon, authenticated;
revoke all on function public.admin_a_welcome(timestamptz) from public, anon, authenticated;
