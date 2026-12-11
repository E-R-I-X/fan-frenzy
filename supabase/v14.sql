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
