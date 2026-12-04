-- Readout for growth experiment `download-pass` (migration 0303).
-- Read-only. Run in the Supabase SQL editor or via the MCP execute_sql tool.
-- Set the window in `win` (the baseline was read for 2026-11-03 to 2026-12-01).
--
-- Met       = students (staff left out) shown a download box's pass offer
--             (paywall_event shown, gate teacher) in the window.
-- Paid      = of those, a paid pass (source 'razorpay', INR) granted after
--             their first offer in the window, by scope.
-- Takings   = what those passes paid (amount_paise, refunds left out), per Met.
-- Offer     = the Download Pass offer after a "why not" reason: seen, tapped
--             (surface_viewed download_pass), checkout opened (paywall_event
--             checkout_opened with the Download Pass's plan id).
--
-- Baseline (2026-11-03 to 2026-12-01, before the offer): 402 met, 16 paid
-- (4.0%: 9 Premium, 7 Practice), Rs 5,866 = Rs 14.6 per student met;
-- 129 (32%) tapped a reason.

with win as (
  select timestamptz '2026-12-01 00:00+05:30' as since, timestamptz '2026-12-29 00:00+05:30' as until
),
met as (
  select ua.user_id, min(ua.created_at) as first_at
  from public.user_activity ua, win
  where ua.kind = 'paywall_event'
    and ua.metadata->>'step' = 'shown'
    and ua.metadata->>'gate' = 'teacher'
    and ua.created_at >= win.since and ua.created_at < win.until
    and not exists (select 1 from public.org_members m where m.user_id = ua.user_id)
    and not exists (select 1 from public.platform_admins p where p.user_id = ua.user_id)
  group by ua.user_id
),
paid as (
  select met.user_id, e.scope, e.amount_paise, e.status
  from met
  join public.entitlements e on e.user_id = met.user_id
  where e.source = 'razorpay' and e.currency = 'INR' and e.granted_at >= met.first_at
),
offer as (
  select ua.metadata->>'action' as action, count(distinct ua.user_id) as students
  from public.user_activity ua, win
  where ua.kind = 'surface_viewed'
    and ua.metadata->>'surface' = 'download_pass'
    and ua.created_at >= win.since and ua.created_at < win.until
  group by 1
),
checkout as (
  select count(distinct ua.user_id) as students
  from public.user_activity ua, win
  where ua.kind = 'paywall_event'
    and ua.metadata->>'step' = 'checkout_opened'
    and ua.ref_id in (select p.id from public.plans p where p.scope = 'download_pass')
    and ua.created_at >= win.since and ua.created_at < win.until
)
select
  (select count(*) from met) as met,
  (select count(distinct user_id) from paid) as paid_students,
  round(100.0 * (select count(distinct user_id) from paid) / nullif((select count(*) from met), 0), 1) as paid_pct,
  (select count(distinct user_id) from paid where scope = 'mocks') as premium,
  (select count(distinct user_id) from paid where scope = 'practice') as practice,
  (select count(distinct user_id) from paid where scope = 'download_pass') as download_pass,
  (select coalesce(sum(amount_paise), 0) / 100 from paid where status <> 'revoked') as rupees,
  round((select coalesce(sum(amount_paise), 0) / 100.0 from paid where status <> 'revoked') / nullif((select count(*) from met), 0), 1) as rupees_per_met,
  (select students from offer where action = 'shown') as offer_shown,
  (select students from offer where action = 'tap') as offer_tapped,
  (select students from checkout) as offer_checkout;

-- ---------------------------------------------------------------------------
-- By box (2026-12-04): which download box met the student, so a change to one
-- box can be read on its own. /browse and the PYQs chapter pages are ONE
-- question-download box on two pages ("browse" + "pyqs", read together); the
-- site-wide cart ("cart") is read apart, since its students chose each
-- question themselves. A student met in several boxes counts in each, so the
-- rows do not add up to `met` above. Run this block on its own; set the same
-- window.
with win as (
  select timestamptz '2026-12-01 00:00+05:30' as since, timestamptz '2026-12-29 00:00+05:30' as until
),
shown as (
  select ua.user_id,
         case when ua.metadata->>'box' in ('browse', 'pyqs') then 'browse+pyqs'
              else coalesce(ua.metadata->>'box', '(none)') end as box,
         min(ua.created_at) as first_at
  from public.user_activity ua, win
  where ua.kind = 'paywall_event'
    and ua.metadata->>'step' = 'shown'
    and ua.metadata->>'gate' = 'teacher'
    and ua.created_at >= win.since and ua.created_at < win.until
    and not exists (select 1 from public.org_members m where m.user_id = ua.user_id)
    and not exists (select 1 from public.platform_admins p where p.user_id = ua.user_id)
  group by 1, 2
)
select s.box,
       count(distinct s.user_id) as met,
       count(distinct e.user_id) as paid_students,
       round(100.0 * count(distinct e.user_id) / nullif(count(distinct s.user_id), 0), 1) as paid_pct
from shown s
left join public.entitlements e
  on e.user_id = s.user_id and e.source = 'razorpay' and e.currency = 'INR' and e.granted_at >= s.first_at
group by s.box
order by met desc;
