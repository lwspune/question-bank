-- Growth experiments `pyqs-tab` (ended 2026-12-05 after ~50 minutes) and its
-- rerun `pyqs-tab-2` (lib/growth/registry.ts): the PYQs tab split
-- (lib/pyqs/tabSplit.ts). READ-ONLY. Run by hand (Supabase SQL editor or MCP
-- execute_sql). `live_at` is the pyqs-tab-2 push time; `days` is 14, the
-- decision (owner, 2026-12-10; was a first look at 14 and a decision at 28).
-- THE RULE since 2026-12-10: the new tab for everyone unless section 3 (the
-- tappers) shows the new half 15%+ LOWER; the new pages cost fewer database
-- reads, so the new tab no longer has to win, only not lose.
--
-- THE SWITCH (migration 0341, 2026-12-10): paywall_settings.pyqs_tab_mode is
-- split during the trial. Once it is flipped to new or old, the halves no
-- longer get different tabs: end the window at the flip. Taps from that push
-- on carry metadata `mode` (split | new | old) beside `arm`.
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
-- 3. Students who tapped the tab (the sharp read, and the deciding one): the
--    same numbers, for the students who used the tab at least once in the
--    window. Only ~1 in 4 active students taps it, so a gain among tappers is
--    diluted ~4x overall; section 2 is a "not lower" check, not the decider.
-- 2x/3x. The same without MH HSC 12 students (target_exams), whose new pages
--    also carry the Important questions card (lib/questions/importantCard): if
--    the result holds only with them in, say so.
-- 4. Answers by page (question_practiced metadata `page`, from 2026-12-07):
--    browse / pyqs / other, and `unknown` for a tab opened before it shipped.
--    Tells whether the new half's answers really move to the PYQs pages.
-- 5. Page views by half (site_events page_view, signed in): /browse vs the
--    PYQs pages, per student.

with params as (
  select timestamptz '2026-12-08 16:00+05:30' as live_at, 14 as days
),
win as (
  select live_at as from_at, least(now(), live_at + make_interval(days => days)) as to_at,
         live_at - make_interval(days => days) as before_at
  from params
),
staff as (select user_id from org_members union select user_id from platform_admins),
hsc as (select user_id from student_profiles where 'mh-hsc-12' = any(target_exams)),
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
),
by_page as (
  select ua.user_id, coalesce(ua.metadata->>'page', 'unknown') as page, count(*) as answers
  from user_activity ua, win
  where ua.kind = 'question_practiced' and coalesce(ua.metadata->>'surface', 'bank') = 'bank'
    and ua.created_at >= win.from_at and ua.created_at < win.to_at
    and ua.user_id not in (select user_id from staff)
  group by 1, 2
),
views as (
  select se.user_id,
         case when se.path = '/browse' or se.path like '/browse/%' then 'browse'
              when se.path = '/questions' or se.path like '/questions/%' then 'pyqs' end as page,
         count(*) as n
  from site_events se, win
  where se.event = 'page_view' and se.user_id is not null
    and se.created_at >= win.from_at and se.created_at < win.to_at
    and se.user_id not in (select user_id from staff)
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
-- 2x. Everyone, during, without MH HSC 12 students
select '2x all during, no HSC 12', a.arm, null, count(*), count(*),
       round(avg(least(p.answers, 50)), 2), round(100.0 * avg((p.answers > 0)::int), 1),
       round(100.0 * avg((p.answers >= 10)::int), 1), round(avg(p.days), 2)
from per_student p join arm_of a using (user_id)
where p.period = 'during' and p.user_id not in (select user_id from hsc)
group by a.arm
union all
-- 3. Students who tapped the tab, during
select '3 tappers', a.arm, null, count(*), count(*),
       round(avg(least(p.answers, 50)), 2), round(100.0 * avg((p.answers > 0)::int), 1),
       round(100.0 * avg((p.answers >= 10)::int), 1), round(avg(p.days), 2)
from per_student p join arm_of a using (user_id)
where p.period = 'during' and p.user_id in (select user_id from taps)
group by a.arm
union all
-- 3x. Tappers without MH HSC 12 students
select '3x tappers, no HSC 12', a.arm, null, count(*), count(*),
       round(avg(least(p.answers, 50)), 2), round(100.0 * avg((p.answers > 0)::int), 1),
       round(100.0 * avg((p.answers >= 10)::int), 1), round(avg(p.days), 2)
from per_student p join arm_of a using (user_id)
where p.period = 'during' and p.user_id in (select user_id from taps)
  and p.user_id not in (select user_id from hsc)
group by a.arm
union all
-- 4. Bank answers by page: total answers (n), students, answers per student
select '4 answers by page', a.arm, b.page, sum(b.answers), count(distinct b.user_id),
       round(sum(b.answers)::numeric / count(distinct b.user_id), 2), null, null, null
from by_page b join arm_of a using (user_id)
group by a.arm, b.page
union all
-- 5. Signed-in page views by half: views (n), students, views per student
select '5 views by page', a.arm, v.page, sum(v.n), count(distinct v.user_id),
       round(sum(v.n)::numeric / count(distinct v.user_id), 2), null, null, null
from views v join arm_of a using (user_id)
where v.page is not null
group by a.arm, v.page
order by 1, 2, 3;
