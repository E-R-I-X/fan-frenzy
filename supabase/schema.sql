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
