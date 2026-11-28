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
