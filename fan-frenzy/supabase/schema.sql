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
