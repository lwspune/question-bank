-- Growth experiment `pyqs-tab` (lib/growth/registry.ts): the PYQs tab split
-- (lib/pyqs/tabSplit.ts). READ-ONLY. Run by hand (Supabase SQL editor or MCP
-- execute_sql). Set `live_at` to the push time; `days` to 14 for the first
-- look, 28 for the decision.
--
-- HALVES: the last character of the account id, even = old tab (/browse),
-- odd = new tab (the exam's PYQs page or the last chapter). Recomputed here
-- from user_id alone, the same rule as pyqsTabArm.
--
-- THE NOISE, measured before launch (2026-12-04, both halves on the same tab):
-- 14 days, ~1,250 students a half. Mean answers per student 11.8 vs 13.0 (sd
-- ~50: a few heavy students), too noisy to read. Capped at 50 a student:
-- 7.41 vs 8.00 (sd ~13), the halves 7% apart by chance, so 14 days can see a
-- change of about 15%; the fortnight before, 9.67 vs 9.21 the other way. Hence
-- section 2 reads each half against ITS OWN previous window as well.
--
-- 1. Tap check: the old half should only reach /browse, the new half never:
--    exam, chapter, or index (/questions, the exam picker, for a student with
--    no exam; 2026-12-04). Staff are left out (their tab is always /browse).
-- 2. Everyone (intention to treat): PYQ answers capped at 50, share answering,
--    share with 10+, days active, against the same window before launch.
-- 3. Students who tapped the tab (the sharp read): the same numbers, for the
--    students who used the tab at least once in the window.

with params as (
  select timestamptz '2026-12-05 00:00+05:30' as live_at, 28 as days
),
win as (
  select live_at as from_at, least(now(), live_at + make_interval(days => days)) as to_at,
         live_at - make_interval(days => days) as before_at
  from params
),
staff as (select user_id from org_members union select user_id from platform_admins),
arm_of as (
  select u as user_id,
         case when ('x' || right(u::text, 1))::bit(4)::int % 2 = 0 then 'old' else 'new' end as arm
  from (select distinct user_id as u from user_activity) s
),
taps as (
  select ua.user_id, ua.metadata->>'to' as dest, ua.metadata->>'arm' as logged_arm
  from user_activity ua, win
  where ua.kind = 'surface_viewed' and ua.metadata->>'surface' = 'pyqs_tab'
    and ua.created_at >= win.from_at and ua.created_at < win.to_at
    and ua.user_id not in (select user_id from staff)
),
per_student as (
  select ua.user_id,
         case when ua.created_at >= win.from_at then 'during' else 'before' end as period,
         count(*) filter (where ua.kind = 'question_practiced') as answers,
         count(distinct (ua.created_at at time zone 'Asia/Kolkata')::date) as days
  from user_activity ua, win
  where ua.created_at >= win.before_at and ua.created_at < win.to_at
    and ua.user_id not in (select user_id from staff)
  group by 1, 2
)
-- 1. Tap check
select '1 taps' as section, a.arm, t.dest as detail, count(*) as n, count(distinct t.user_id) as students,
       null::numeric as capped50_mean, null::numeric as pct_answering, null::numeric as pct_10plus, null::numeric as mean_days
from taps t join arm_of a using (user_id)
group by a.arm, t.dest
union all
-- 2. Everyone, before and during
select '2 all ' || p.period, a.arm, null, count(*), count(*),
       round(avg(least(p.answers, 50)), 2), round(100.0 * avg((p.answers > 0)::int), 1),
       round(100.0 * avg((p.answers >= 10)::int), 1), round(avg(p.days), 2)
from per_student p join arm_of a using (user_id)
group by p.period, a.arm
union all
-- 3. Students who tapped the tab, during
select '3 tappers', a.arm, null, count(*), count(*),
       round(avg(least(p.answers, 50)), 2), round(100.0 * avg((p.answers > 0)::int), 1),
       round(100.0 * avg((p.answers >= 10)::int), 1), round(avg(p.days), 2)
from per_student p join arm_of a using (user_id)
where p.period = 'during' and p.user_id in (select user_id from taps)
group by a.arm
order by 1, 2, 3;
