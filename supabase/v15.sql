-- ========== Fan Frenzy v15: cloud saves and save codes ==========
-- Paste this whole file into Supabase → SQL Editor → New query, then press Run. Safe to run more than once.
--
-- Each player's progress (stats, best scores, streak, badges, seen questions, settings) is copied here
-- after they play, so it can come back after they clear their browser or change phones.
-- A save belongs to the device's secret key (only its hash is stored). To restore, the player types their
-- save code (like K7QM-3XRP-9TDA), which only they can see on their profile page.
-- Nobody can read this table through the site: only the two functions below can touch it.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.cloud_saves (
  code text primary key check (code ~ '^[A-HJ-NP-Z2-9]{12}$'),
  key_hash text not null unique,
  owner_id uuid,
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  -- for Google sign-in later: the account this save is linked to
  user_id uuid unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.cloud_saves enable row level security;
-- no policies: the table can't be read or written through the site, only through the functions below
revoke all on public.cloud_saves from anon, authenticated;

-- A random 12-letter code with no look-alike letters (no I, O, 0 or 1).
create or replace function public.new_save_code()
returns text
language plpgsql
volatile
set search_path = public, extensions
as $$
declare
  abc constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  b bytea := extensions.gen_random_bytes(12);
  c text := '';
begin
  for i in 0..11 loop
    c := c || substr(abc, (get_byte(b, i) % 32) + 1, 1);
  end loop;
  return c;
end;
$$;
revoke all on function public.new_save_code() from public, anon, authenticated;

-- Saves this device's progress and returns its save code. The same key always gets the same code.
create or replace function public.save_progress(p_key text, p_id uuid, p_data jsonb)
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  h text := encode(extensions.digest(coalesce(p_key, ''), 'sha256'), 'hex');
  c text;
begin
  if char_length(coalesce(p_key, '')) < 16 or p_data is null or jsonb_typeof(p_data) <> 'object' then
    return null;
  end if;
  if pg_column_size(p_data) > 600000 then
    return null; -- too big: the app trims old dailies before sending, so this shouldn't happen
  end if;
  update public.cloud_saves set data = p_data, owner_id = p_id, updated_at = now()
  where key_hash = h
  returning code into c;
  if c is not null then
    return c;
  end if;
  for attempt in 1..5 loop
    begin
      c := public.new_save_code();
      insert into public.cloud_saves (code, key_hash, owner_id, data) values (c, h, p_id, p_data);
      return c;
    exception when unique_violation then
      -- a code clash (very unlikely), or the same key saving twice at once: look again
      select code into c from public.cloud_saves where key_hash = h;
      if c is not null then
        return c;
      end if;
    end;
  end loop;
  return null;
end;
$$;
revoke all on function public.save_progress(text, uuid, jsonb) from public;
grant execute on function public.save_progress(text, uuid, jsonb) to anon, authenticated;

-- Returns the progress for a save code, or null if there's no such code.
-- Dashes, spaces and lower case are fine ("k7qm 3xrp 9tda").
create or replace function public.load_progress(p_code text)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select data from public.cloud_saves
  where code = upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
$$;
revoke all on function public.load_progress(text) from public;
grant execute on function public.load_progress(text) to anon, authenticated;
