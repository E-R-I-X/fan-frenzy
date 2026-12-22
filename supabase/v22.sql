-- ========== Fan Frenzy v22: closing the old doors ==========
-- Run once the v41 site is live (it posts scores and votes through the checked functions in v21.sql).
drop policy if exists "Anyone can post a score" on public.scores;
revoke insert on public.scores from anon, authenticated;
drop function if exists public.vote_show(text);
