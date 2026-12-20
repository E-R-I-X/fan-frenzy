-- ========== Fan Frenzy v16: link a cloud save to a Google account ==========
-- Run after v15.sql. Paste this whole file into Supabase → SQL Editor → New query, then press Run.
-- Safe to run more than once.
--
-- A player who signs in with Google gets their save linked to that account, so signing in on any phone
-- brings their progress back with no save code. One Google account is linked to one save.
-- Both functions only work for a signed-in player, and only ever touch that player's own save.

-- The save linked to the signed-in Google account: { code, data }, or null if none is linked yet.
create or replace function public.my_save()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object('code', code, 'data', data)
  from public.cloud_saves
  where auth.uid() is not null and user_id = auth.uid();
$$;
revoke all on function public.my_save() from public, anon;
grant execute on function public.my_save() to authenticated;

-- Links this device's save (found by its secret key) to the signed-in Google account.
-- Returns the save code; 'TAKEN' if the account is already linked to a different save (pass
-- p_force => true to move the link to this save instead); or null if this device has no save yet.
create or replace function public.link_save(p_key text, p_force boolean default false)
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  uid uuid := auth.uid();
  h text := encode(extensions.digest(coalesce(p_key, ''), 'sha256'), 'hex');
  mine text;
  linked text;
begin
  if uid is null or char_length(coalesce(p_key, '')) < 16 then
    return null;
  end if;
  select code into mine from public.cloud_saves where key_hash = h;
  if mine is null then
    return null;
  end if;
  select code into linked from public.cloud_saves where user_id = uid;
  if linked = mine then
    return mine;
  end if;
  if linked is not null then
    if not p_force then
      return 'TAKEN';
    end if;
    update public.cloud_saves set user_id = null where user_id = uid;
  end if;
  update public.cloud_saves set user_id = uid where code = mine;
  return mine;
end;
$$;
revoke all on function public.link_save(text, boolean) from public, anon;
grant execute on function public.link_save(text, boolean) to authenticated;
