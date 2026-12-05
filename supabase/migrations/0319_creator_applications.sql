-- 0319: graduates apply to the creator program; the owner approves and tracks
-- (owner, 2026-12-05). Builds on 0316 (creators, seats, payouts).
--
-- The owner's rules:
--   * open to graduates, 18 or older (they say so with a tick, no proof);
--   * mobile number required; at least 1,000 followers (they type it, the owner
--     checks the profile before approving);
--   * the owner approves each one at /dashboard/creators (the 100 seats of 0316
--     still apply: approving inserts the creators row, the seat trigger runs);
--   * a free Practice Pass after 5 reels or shorts the owner has checked; it
--     lasts while they are a creator and ends when the owner ends them.
--
-- 1. creator_applications: one per account, ever. A rejected applicant is not
--    asked again (owner: the invitation does not come back), so the UNIQUE is on
--    user_id, not on "open" ones. The form's rules are CHECKs here too, so a
--    second write path cannot store an application the form would refuse.
-- 2. creator_videos: the links a creator posts. The owner marks each ok or
--    invalid. At most 20 waiting at once per creator (trigger), so a script
--    cannot flood the owner's queue.
-- 3. creators.pass_entitlement_id: the Practice Pass grant_creator_pass made,
--    so ending a creator can revoke exactly that row and nothing they bought.
-- 4. grant_creator_pass: refuses unless the creator is active and has 5 videos
--    marked ok. The rule lives HERE, not in the page, so no caller can skip it.
--    Idempotent: a second call returns the pass already given.
-- 5. end_creator: as 0316, and also revokes that pass.
-- 6. creator_payment_fees: Razorpay's fee per payment, cached. A captured
--    payment's fee never changes, and the dashboard lists every creator's
--    owed amount; without the cache each page load would ask Razorpay once per
--    sale. The commission is still computed, never stored (0316).
--
-- All service role: no student grants. Students reach these only through the
-- /api/me/creator routes, which check the session.

create table public.creator_applications (
  id                 uuid        primary key default gen_random_uuid(),
  user_id            uuid        not null unique references auth.users (id) on delete cascade,
  name               text        not null check (char_length(btrim(name)) between 2 and 80),
  mobile             text        not null check (mobile ~ '^[6-9][0-9]{9}$'),
  platform           text        not null check (platform in ('instagram', 'youtube', 'both')),
  channel            text        not null check (char_length(channel) between 2 and 200),
  followers          integer     not null check (followers >= 1000),
  declared_graduate  boolean     not null check (declared_graduate),
  status             text        not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reject_reason      text        check (reject_reason is null or char_length(reject_reason) <= 300),
  created_at         timestamptz not null default now(),
  decided_at         timestamptz,
  constraint creator_applications_decided check ((status = 'pending') = (decided_at is null))
);
create index creator_applications_pending_idx on public.creator_applications (created_at) where status = 'pending';

create table public.creator_videos (
  id              uuid        primary key default gen_random_uuid(),
  creator_id      uuid        not null references public.creators (user_id) on delete cascade,
  url             text        not null check (url ~ '^https://' and char_length(url) <= 300),
  status          text        not null default 'pending' check (status in ('pending', 'ok', 'invalid')),
  invalid_reason  text        check (invalid_reason is null or char_length(invalid_reason) <= 200),
  created_at      timestamptz not null default now(),
  decided_at      timestamptz,
  constraint creator_videos_decided check ((status = 'pending') = (decided_at is null)),
  unique (creator_id, url)
);
create index creator_videos_creator_idx on public.creator_videos (creator_id, created_at);

create table public.creator_payment_fees (
  payment_id  text        primary key check (payment_id ~ '^pay_[A-Za-z0-9]+$'),
  fee_paise   integer     not null check (fee_paise >= 0),
  read_at     timestamptz not null default now()
);

alter table public.creators
  add column pass_entitlement_id uuid references public.entitlements (id) on delete set null;

alter table public.creator_applications enable row level security;
alter table public.creator_videos enable row level security;
alter table public.creator_payment_fees enable row level security;
revoke all on public.creator_applications, public.creator_videos, public.creator_payment_fees from anon, authenticated;

-- At most 20 videos waiting for the owner per creator.
create or replace function public.creator_videos_pending_cap()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('creator_videos:' || new.creator_id::text, 0));
  if (select count(*) from public.creator_videos where creator_id = new.creator_id and status = 'pending') >= 20 then
    raise exception 'too many videos waiting' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger creator_videos_pending_cap
  before insert on public.creator_videos
  for each row execute function public.creator_videos_pending_cap();

-- Approve: the creators row (seat trigger) and the application's status in one
-- transaction. Raises when the application is not waiting, when seats are full
-- ('creator seats full') or the handle is taken (unique violation).
create or replace function public.approve_creator_application(p_id uuid, p_handle text)
returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_user uuid;
begin
  select user_id into v_user
    from public.creator_applications
   where id = p_id and status = 'pending'
   for update;
  if v_user is null then
    raise exception 'application not waiting' using errcode = 'P0001';
  end if;
  insert into public.creators (user_id, handle) values (v_user, p_handle);
  update public.creator_applications set status = 'approved', decided_at = now() where id = p_id;
  return v_user;
end;
$$;

-- The free Practice Pass. Returns the entitlement id.
create or replace function public.grant_creator_pass(p_user uuid, p_by uuid)
returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_ent  uuid;
  v_ok   integer;
begin
  select pass_entitlement_id into v_ent from public.creators where user_id = p_user for update;
  if not found or not public.creator_is_active(p_user) then
    raise exception 'not an active creator' using errcode = 'P0001';
  end if;
  if v_ent is not null and exists (select 1 from public.entitlements where id = v_ent and status = 'active') then
    return v_ent;
  end if;
  select count(*) into v_ok from public.creator_videos where creator_id = p_user and status = 'ok';
  if v_ok < 5 then
    raise exception 'needs 5 checked videos (has %)', v_ok using errcode = 'P0001';
  end if;
  insert into public.entitlements (user_id, scope, source, status, expires_at, note, granted_by)
  values (p_user, 'practice', 'comp', 'active', null, 'Creator program: 5 videos', p_by)
  returning id into v_ent;
  update public.creators set pass_entitlement_id = v_ent where user_id = p_user;
  return v_ent;
end;
$$;

-- end_creator (0316), and the pass goes with the creator.
create or replace function public.end_creator(p_user uuid, p_at timestamptz default null)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_ent uuid;
begin
  update public.creators
     set ended_at = coalesce(p_at, now())
   where user_id = p_user and ended_at is null
  returning pass_entitlement_id into v_ent;
  if not found then
    return false;
  end if;
  -- Ended now (or in the past): revoke. Ended at a later date: the pass runs
  -- until that date.
  if v_ent is not null then
    if coalesce(p_at, now()) <= now() then
      update public.entitlements set status = 'revoked' where id = v_ent and status = 'active';
    else
      update public.entitlements set expires_at = p_at where id = v_ent and status = 'active';
    end if;
  end if;
  return true;
end;
$$;

revoke all on function public.creator_videos_pending_cap() from public, anon, authenticated;
revoke all on function public.approve_creator_application(uuid, text) from public, anon, authenticated;
grant execute on function public.approve_creator_application(uuid, text) to service_role;
revoke all on function public.grant_creator_pass(uuid, uuid) from public, anon, authenticated;
grant execute on function public.grant_creator_pass(uuid, uuid) to service_role;
revoke all on function public.end_creator(uuid, timestamptz) from public, anon, authenticated;
grant execute on function public.end_creator(uuid, timestamptz) to service_role;
