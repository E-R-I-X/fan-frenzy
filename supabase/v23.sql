-- ========== Fan Frenzy v23: names typed in battles are private ==========
-- Visitors can no longer read this list. The site stopped adding to it in v52.
drop policy if exists "Anyone can read player names" on public.player_names;
revoke all on public.player_names from anon, authenticated;
