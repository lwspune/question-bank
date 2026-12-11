-- 0346: at most 5 working API keys per data partner (2026-12-11, Phase 4).
--
-- The partner portal (data.pyqvault.com/keys) lets a company make its own
-- keys. A company needs one per environment (production, staging, a laptop)
-- and one more while it swaps a key; five covers that, and a cap keeps a
-- script that makes a key per run from filling the table with live secrets.
--
-- Enforced HERE, not only in the portal: two "New key" presses at once would
-- both pass an application check. The trigger takes a per-partner advisory
-- lock, so concurrent inserts for one company count one at a time. A cancelled
-- key (revoked_at set) does not count, so cancelling one frees a place.
--
-- Rejected alternatives: a partial unique index cannot count to five; a
-- CHECK cannot see other rows.

create function private.data_api_keys_cap() returns trigger
language plpgsql set search_path = public, pg_temp as $$
declare
  v_active integer;
begin
  -- Only a key becoming working counts: a new one, or a cancelled one restored.
  if new.revoked_at is not null or (tg_op = 'UPDATE' and old.revoked_at is null) then
    return new;
  end if;
  perform pg_advisory_xact_lock(hashtextextended('data_api_keys:' || new.partner_id::text, 0));
  select count(*) into v_active
    from public.data_api_keys
   where partner_id = new.partner_id and revoked_at is null;
  if v_active >= 5 then
    raise exception 'a company may hold at most 5 working keys: cancel one first'
      using errcode = '23514';
  end if;
  return new;
end $$;

create trigger data_api_keys_cap
  before insert or update of revoked_at on public.data_api_keys
  for each row execute function private.data_api_keys_cap();
