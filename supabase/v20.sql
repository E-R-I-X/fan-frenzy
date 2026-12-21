-- ========== Fan Frenzy v20: the Classic leaderboard ==========
-- Run after v19.sql. Normal rounds of any length (5 to 30 questions) go on the Classic board, ranked by points
-- per question, so short and long rounds compete fairly. Scores posted before this were all 10-question rounds.

alter table public.scores add column if not exists total smallint;

alter table public.scores drop constraint if exists scores_round_check;
alter table public.scores add constraint scores_round_check check (
  kind = 'survival'
  or (coalesce(total, 10) between 5 and 30
      and correct <= coalesce(total, 10)
      and score <= 1000 * coalesce(total, 10)
      and (kind = 'solo' or coalesce(total, 10) = 10))
);

-- The Classic board: each row's points per question, best first (the page keeps each player's best).
create or replace function public.classic_scores(p_show text, p_mode text default 'mcq')
returns table (name text, score integer, correct integer, total integer, created_at timestamptz, profile_id uuid)
language sql
stable
set search_path = public
as $$
  select s.name, round(s.score::numeric / coalesce(s.total, 10))::integer, s.correct, coalesce(s.total, 10)::integer,
         s.created_at, s.profile_id
    from public.scores s
   where s.show = p_show and s.kind = 'solo' and s.mode = p_mode
   order by s.score::numeric / coalesce(s.total, 10) desc, s.created_at
   limit 300;
$$;
grant execute on function public.classic_scores(text, text) to anon, authenticated;
