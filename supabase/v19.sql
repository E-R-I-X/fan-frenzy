-- ========== Fan Frenzy v19: managing "Vote for the next show" from the admin page ==========
-- Run after v18.sql. Shows that have been made leave the vote (players no longer see them or vote for
-- them) but keep their row and votes, so they can be put back. The admin page can also add shows, and see
-- what players suggested (until each suggestion is added or dismissed).

alter table public.show_votes add column if not exists made_at timestamptz;
alter table public.show_suggestions add column if not exists handled boolean not null default false;

-- players only see the shows still up for a vote
drop policy if exists "Anyone can read show votes" on public.show_votes;
create policy "Anyone can read show votes" on public.show_votes
  for select using (made_at is null);

create or replace function public.vote_show(p_id text)
returns void
language sql
security definer
set search_path = public
as $$
  update public.show_votes set votes = votes + 1 where id = p_id and made_at is null;
$$;

-- Everything on the vote (open and made) and the open suggestions, grouped by name.
create or replace function public.admin_votes(p_pass text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_ok(p_pass) then return null; end if;
  return jsonb_build_object(
    'shows', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'votes', votes, 'made_at', made_at)
                                        order by made_at nulls first, votes desc, name)
                         from public.show_votes), '[]'::jsonb),
    'suggestions', coalesce((select jsonb_agg(jsonb_build_object('name', name, 'n', n, 'last', last) order by n desc, last desc)
                               from (select min(btrim(name)) as name, count(*) as n, max(created_at) as last
                                       from public.show_suggestions
                                      where not handled
                                      group by lower(btrim(name))) s), '[]'::jsonb));
end;
$$;

-- Mark a show as made (it leaves the vote), or put it back.
create or replace function public.admin_vote_made(p_pass text, p_id text, p_made boolean)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_ok(p_pass) then return false; end if;
  update public.show_votes set made_at = case when p_made then coalesce(made_at, now()) end where id = p_id;
  return found;
end;
$$;

-- Add a show to the vote (from a suggestion or typed in). Its suggestions are dealt with too.
create or replace function public.admin_vote_add(p_pass text, p_name text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  n text := left(regexp_replace(btrim(coalesce(p_name, '')), '\s+', ' ', 'g'), 60);
  slug text := left(trim(both '-' from regexp_replace(lower(n), '[^a-z0-9]+', '-', 'g')), 40);
begin
  if not public.admin_ok(p_pass) then return null; end if;
  if char_length(n) < 2 then return null; end if;
  if slug = '' then slug := 'show-' || substr(md5(n), 1, 8); end if;
  insert into public.show_votes (id, name) values (slug, n)
  on conflict (id) do update set made_at = null;
  update public.show_suggestions set handled = true where lower(btrim(name)) = lower(n);
  return slug;
end;
$$;

-- Dismiss a suggestion without adding it.
create or replace function public.admin_suggestion_done(p_pass text, p_name text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_ok(p_pass) then return false; end if;
  update public.show_suggestions set handled = true where lower(btrim(name)) = lower(btrim(p_name));
  return found;
end;
$$;

revoke all on function public.admin_votes(text) from public;
revoke all on function public.admin_vote_made(text, text, boolean) from public;
revoke all on function public.admin_vote_add(text, text) from public;
revoke all on function public.admin_suggestion_done(text, text) from public;
grant execute on function public.admin_votes(text) to anon, authenticated;
grant execute on function public.admin_vote_made(text, text, boolean) to anon, authenticated;
grant execute on function public.admin_vote_add(text, text) to anon, authenticated;
grant execute on function public.admin_suggestion_done(text, text) to anon, authenticated;

-- The three already made: Sam & Cat (v34), Stranger Things (v33) and the Harry Potter films (v32).
update public.show_votes set made_at = coalesce(made_at, now()) where id in ('sam-and-cat', 'stranger-things', 'harry-potter');
