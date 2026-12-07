-- 0333_daily_reveals_via.sql
--
-- The daily check "no student without a pass went past the answer limit"
-- (reveal_limit_overruns, 0229/0294; tests/reveal-limit-holds.test.ts) now
-- leaves out answers the browser opened WITHOUT a claim.
--
-- WHY: it named a student at "11 of 10" on 2026-11-29, 12-02, 12-05 and
-- 12-06. Every time, the 11th row was written by 0228's trigger on
-- user_activity (the practice beacon), not by claim_reveal. On 12-06 the
-- edge log shows the order: the beacon's row at 14:55:15.070 UTC, then the
-- student's claim at 15.184, which found the row and answered "repeat". The
-- page lets ONE answer through when its claim cannot be made
-- (useRevealMeter claimForPage: "the server could not be asked"), by design.
-- That is about 1% of counted answers (72 of ~7,700 in the week to 12-06),
-- and it reaches the limit on a few days a fortnight. The owner chose
-- (2026-12-07) to keep that fail-open and stop the check naming it.
--
-- HOW: daily_reveals.via says who wrote the row: 'claim' (claim_reveal, and
-- the default, so any new writer is checked until it says otherwise) or
-- 'beacon' (the trigger). A beacon row still COUNTS toward the student's day
-- (claim_reveal counts every row, as before); only the overrun check skips
-- it. Claimed rows can never pass the limit, because claim_reveal counts the
-- beacon rows too, so a claimed count over the limit is a real leak.
--
-- WHAT THIS GIVES UP: an answer opened through the beacon alone (a page that
-- skips the claim, or a scripted call to /api/activity/practice) is no
-- longer named.
--
-- EXISTING ROWS default to 'claim'. On production, rows from 2026-11-23 on
-- were marked 'beacon' by hand after this ran (18,198, mostly pass holders,
-- whose answers the claim never records): a row written 0-1 s AFTER its
-- question_practiced event is the trigger's, since a claim always comes before
-- the beacon. reveal_limit_overruns then returned 0 for every day 11-23..12-07.
-- Older rows stay 'claim'; the check reads yesterday only.

alter table public.daily_reveals
  add column via text not null default 'claim' check (via in ('claim', 'beacon'));

comment on column public.daily_reveals.via is
  'Who wrote the row (0333): claim = claim_reveal (default), beacon = the user_activity trigger, for an answer the page opened without a claim. Both count toward the day; reveal_limit_overruns reads claim rows only.';

-- ── the trigger marks its rows (0228's body + via) ─────────────────────
create or replace function private.mirror_daily_reveal()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  qid uuid;
begin
  if new.ref_id is null
     or new.ref_id !~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then
    return null;
  end if;
  qid := new.ref_id::uuid;
  insert into public.daily_reveals (user_id, ist_day, question_id, surface, counts, via)
  values (
    new.user_id,
    (new.created_at at time zone 'Asia/Kolkata')::date,
    qid,
    coalesce(new.metadata->>'surface', 'bank'),
    private.reveal_counts(qid),
    'beacon'
  )
  on conflict do nothing;
  return null;
exception when others then
  -- The activity row is the student's action; never lose it over the copy.
  raise warning 'mirror_daily_reveal: %', sqlerrm;
  return null;
end;
$$;

-- ── the overrun check reads claimed rows only (0294's body + via) ──────
create or replace function public.reveal_limit_overruns(p_day date)
returns table (user_id uuid, used integer, day_limit integer)
language sql
stable
security definer
set search_path = ''
as $$
  with lim as (select s.free_reveals_per_day as n from public.paywall_settings s)
  select r.user_id, count(*)::integer as used, (select n from lim) as day_limit
  from public.daily_reveals r
  left join public.study_path_days d on d.user_id = r.user_id and d.day = r.ist_day
  where r.ist_day = p_day
    and r.counts
    and r.via = 'claim'
    and (select n from lim) is not null
    and not (r.question_id = any (coalesce(d.exempt_question_ids, array[]::uuid[])))
    and not exists (select 1 from public.org_members m where m.user_id = r.user_id)
    and not exists (select 1 from public.platform_admins p where p.user_id = r.user_id)
    and not exists (
      select 1 from public.entitlements e
      where e.user_id = r.user_id
        and e.scope in ('all', 'mocks', 'practice', 'teacher')
        and e.status in ('active', 'expired')
        and e.granted_at <= r.created_at
        and (e.expires_at is null or e.expires_at > r.created_at)
    )
  group by r.user_id
  having count(*) > (select n from lim)
  order by count(*) desc;
$$;

revoke all on function public.reveal_limit_overruns(date) from public, anon, authenticated;
grant execute on function public.reveal_limit_overruns(date) to service_role;
