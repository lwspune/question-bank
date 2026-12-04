-- 0316: the creator programme (owner, 2026-12-04).
--
-- Students who make short videos about PYQ Vault earn 50% of every purchase
-- made by a student who joined through their link, on the amount paid less
-- Razorpay's own fee (no GST: not registered). The owner's terms:
--   * no 25% off on a creator's link, and no 30 free days for the creator:
--     creators are paid in cash only;
--   * commission stops on purchases after a creator's end date;
--   * the first programme has 100 seats, a creator who leaves keeps theirs.
--
-- WHAT IT REUSES: the invite system (0249). A creator is an ordinary account
-- with an ordinary referral code; the friend is tied to them by the same
-- qb_ref cookie at sign-in. Only three things are new:
--
-- 1. creators: who is one, their handle, their percentage, start and end.
--    The handles are public social handles but they live HERE, not in the
--    repo, which is public, and the table has no student grant.
--
-- 2. referrals.via_creator: set by a BEFORE trigger, never by a caller, to
--    "the inviter was an active creator when this friend joined". Read by
--    readReferralDiscount (no 25% off) and complete_referral (no free days),
--    and by the commission report. A trigger rather than app code because
--    there are three sign-in paths that attach a referral, and a fourth would
--    silently hand a creator's friend 25% off.
--    ALTERNATIVE REJECTED: deciding at read time from creators.started_at /
--    ended_at. That works for the report but makes the friend's discount
--    change when a creator is added or ended AFTER the friend joined; the mark
--    freezes the terms the friend actually signed up under.
--
-- 3. creator_payouts: what was paid, when, against which UPI reference (unique,
--    so a payout cannot be recorded twice). The handle is copied in, and the
--    creator link is SET NULL on delete: a money record outlives an account.
--
-- The commission itself is NOT stored. It is computed by the report from the
-- purchases (entitlements source 'razorpay' + ebook_purchases) and Razorpay's
-- fee for each payment, so a refund is reflected the moment it lands, with no
-- second ledger to drift.
--
-- Safe before the code deploys: no creators row exists, so the trigger marks
-- nothing and complete_referral behaves exactly as before.

create table public.creator_settings (
  id        boolean primary key default true check (id),
  seat_cap  integer not null default 100 check (seat_cap between 0 and 10000)
);
insert into public.creator_settings (id) values (true);

create table public.creators (
  user_id         uuid        primary key references auth.users (id) on delete cascade,
  handle          text        not null unique check (handle ~ '^[a-z0-9._]{2,40}$'),
  commission_pct  integer     not null default 50 check (commission_pct between 1 and 100),
  started_at      timestamptz not null default now(),
  ended_at        timestamptz,
  note            text        check (note is null or char_length(note) <= 300),
  created_at      timestamptz not null default now(),
  constraint creators_end_after_start check (ended_at is null or ended_at > started_at)
);

create table public.creator_payouts (
  id            uuid        primary key default gen_random_uuid(),
  creator_id    uuid        references public.creators (user_id) on delete set null,
  handle        text        not null,
  amount_paise  integer     not null check (amount_paise > 0),
  paid_at       timestamptz not null default now(),
  reference     text        not null unique check (char_length(reference) between 1 and 100),
  note          text        check (note is null or char_length(note) <= 300),
  created_at    timestamptz not null default now()
);
create index creator_payouts_creator_idx on public.creator_payouts (creator_id);

alter table public.creator_settings enable row level security;
alter table public.creators enable row level security;
alter table public.creator_payouts enable row level security;
-- No policies and no grants: service role only (the report, the CLI, /r).
revoke all on public.creator_settings, public.creators, public.creator_payouts from anon, authenticated;

-- The seats. Counts every creator ever added, ended ones included: the owner's
-- 100 is the size of the first programme, not of the current roster. An
-- advisory lock so two adds at once cannot both take the last seat.
create or replace function public.creators_seat_check()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_cap   integer;
  v_count integer;
begin
  perform pg_advisory_xact_lock(hashtextextended('creators:seats', 0));
  select seat_cap into v_cap from public.creator_settings where id;
  select count(*) into v_count from public.creators;
  if v_count >= coalesce(v_cap, 0) then
    raise exception 'creator seats full (% of %)', v_count, v_cap using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger creators_seat_check
  before insert on public.creators
  for each row execute function public.creators_seat_check();

-- "Is this account a creator now?", in ONE place and on the DATABASE's clock.
-- The trigger, /r and the /me card all ask it, so they can never disagree; a
-- check in app code used the machine's clock, which on the owner's PC runs
-- about a second off the database's, and an end date set "now" by one clock
-- read as still active by the other.
create or replace function public.creator_is_active(p_user uuid)
returns boolean
language sql
stable
security invoker
set search_path = public
as $$
  select exists (
    select 1 from public.creators c
     where c.user_id = p_user
       and c.started_at <= now()
       and (c.ended_at is null or c.ended_at > now())
  );
$$;

-- End a creator, at p_at or the database's now. False when there was no
-- creator still running to end.
create or replace function public.end_creator(p_user uuid, p_at timestamptz default null)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
begin
  update public.creators
     set ended_at = coalesce(p_at, now())
   where user_id = p_user and ended_at is null;
  return found;
end;
$$;

-- The mark on a friend's referral.
alter table public.referrals add column via_creator boolean not null default false;

create or replace function public.referrals_set_via_creator()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    new.via_creator := public.creator_is_active(new.referrer_id);
  else
    new.via_creator := old.via_creator;
  end if;
  return new;
end;
$$;

create trigger referrals_set_via_creator
  before insert or update on public.referrals
  for each row execute function public.referrals_set_via_creator();

-- complete_referral (0249), one change: a creator's friend's purchase is
-- recorded as before but earns no free days ('creator'). It is only reached
-- for an order that carried the referral discount, which a creator's friend
-- never gets, so this is the database saying "cash only" a second time.
create or replace function public.complete_referral(
  p_friend uuid,
  p_payment text,
  p_days integer,
  p_max integer
)
returns text
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_referrer uuid;
  v_creator  boolean;
  v_rewards  integer;
  v_from     timestamptz;
  v_ent      uuid;
begin
  if p_payment is null or length(p_payment) = 0 or p_days <= 0 or p_max <= 0 then
    raise exception 'complete_referral: bad arguments';
  end if;

  update public.referrals
     set paid_payment_id = p_payment, paid_at = now()
   where friend_id = p_friend and paid_payment_id is null
  returning referrer_id, via_creator into v_referrer, v_creator;
  if v_referrer is null then
    return 'none';
  end if;
  if v_creator then
    return 'creator';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('referral:' || v_referrer::text, 0));

  select count(*) into v_rewards
    from public.entitlements
   where user_id = v_referrer and source = 'referral' and status <> 'revoked';
  if v_rewards >= p_max then
    return 'capped';
  end if;

  select greatest(now(), coalesce(max(expires_at), now())) into v_from
    from public.entitlements
   where user_id = v_referrer
     and status = 'active'
     and scope in ('mocks', 'all')
     and expires_at > now();

  insert into public.entitlements (user_id, scope, source, status, expires_at, provider_ref, note)
  values (v_referrer, 'mocks', 'referral', 'active', v_from + make_interval(days => p_days),
          'referral:' || p_payment, 'referral')
  returning id into v_ent;

  update public.referrals set reward_entitlement_id = v_ent where friend_id = p_friend;
  return 'rewarded';
end;
$$;

revoke all on function public.complete_referral(uuid, text, integer, integer) from public, anon, authenticated;
grant execute on function public.complete_referral(uuid, text, integer, integer) to service_role;
revoke all on function public.creators_seat_check() from public, anon, authenticated;
revoke all on function public.referrals_set_via_creator() from public, anon, authenticated;
revoke all on function public.creator_is_active(uuid) from public, anon, authenticated;
grant execute on function public.creator_is_active(uuid) to service_role;
revoke all on function public.end_creator(uuid, timestamptz) from public, anon, authenticated;
grant execute on function public.end_creator(uuid, timestamptz) to service_role;
