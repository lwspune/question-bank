-- Readout for the v-practice-hourly experiment (2026-12-22): the Practice Pass lifts
-- V's hourly limit and the card at the limit offers it. Read-only; run it in the
-- Supabase SQL editor or psql. Staff left out. The bar: 10%+ of free students shown
-- the card open checkout (registry V_PRACTICE_HOURLY_CHECKOUT_KEEP_PCT); before it,
-- the Premium card had 2 of 70 (3%), 7 Nov to 22 Dec.

-- 1. The card: free students shown it, who opened checkout, who paid (surface v_hourly).
with staff as (select user_id from public.org_members union select user_id from public.platform_admins),
pa as (
  select u.user_id, u.metadata ->> 'step' step
  from public.user_activity u
  where u.kind = 'paywall_event' and u.metadata ->> 'gate' = 'v_hourly'
    and u.created_at >= '2026-12-22T18:00:00+05:30'
    and u.user_id not in (select user_id from staff)
)
select step, count(*) events, count(distinct user_id) students from pa group by step order by students desc;

-- 2. Passes paid from it (site_events checkout_paid, surface v_hourly; the event names no plan).
select count(*) paid, count(distinct user_id) students
from public.site_events e
where e.event = 'checkout_paid' and e.props ->> 'surface' = 'v_hourly'
  and e.created_at >= '2026-12-22T18:00:00+05:30';

-- 3. Practice sales a week, before and after (the rule's second test).
select date_trunc('week', created_at at time zone 'Asia/Kolkata') week, count(*) practice_sales
from public.entitlements
where scope = 'practice' and source = 'razorpay' and created_at >= '2026-11-24'
group by 1 order by 1;

-- 4. The cost guard: Practice holders' hours past 5 messages, and the messages past 5.
with ent as (
  select user_id from public.entitlements
  where scope = 'practice' and status = 'active' and (expires_at is null or expires_at > now())
),
hrs as (
  select c.user_id, date_trunc('hour', c.created_at) h, count(*) n
  from public.chat_interactions c join ent using (user_id)
  where c.event_type = 'typed_question' and c.created_at >= '2026-12-22T18:00:00+05:30'
  group by 1, 2
)
select count(*) filter (where n > 5) hours_past_5, coalesce(sum(n - 5) filter (where n > 5), 0) messages_past_5, max(n) most_in_an_hour from hrs;
