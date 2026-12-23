-- Growth experiment "card-hint" (2026-12-23): a Hint button on the question
-- card (/browse, the chapter pages and notes practice), showing a stored first
-- step (questions.hint, 0370): JEE Mains and Maharashtra HSC Class 12 first,
-- then (wave 2) MHT-CET, CBSE Class 12, MH SSC Class 10 and parts of NDA,
-- SSC CGL and MPSC Group B & C. Every query reads any question with a hint.
-- Run read-only against production on the check date (28 days after the push).
-- Set the dates below. Staff are left out. No names or emails.
--
-- Keep rule (lib/growth/registry.ts): 60%+ of hint opens are followed by an
-- answer (not Show solution), and 50%+ of those answers are right.

with params as (
  select timestamptz '2026-12-24 00:00+05:30' as live_from,   -- set to the push time
         timestamptz '2027-01-21 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members)

-- 1. Everyone (signed in and out): opens and what came after, from the funnel log.
select e.event, e.props ->> 'from' as place, e.props ->> 'result' as result,
       count(*) as events
from public.site_events e, params p
where e.event in ('hint_open', 'hint_after')
  and e.created_at >= p.live_from and e.created_at < p.live_to
  and (e.user_id is null or e.user_id not in (select user_id from staff))
group by 1, 2, 3
order by 1, 2, 3;

-- 2. Signed-in students: per question opened, what came next (open / right /
-- wrong / solution, once a day each), and how many students.
with params as (
  select timestamptz '2026-12-24 00:00+05:30' as live_from,
         timestamptz '2027-01-21 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members),
steps as (
  select a.user_id, a.metadata ->> 'questionId' as question_id,
         a.metadata ->> 'action' as action,
         (a.created_at at time zone 'Asia/Kolkata')::date as day
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata ->> 'surface' = 'card_hint'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
),
per_open as (
  select user_id, question_id, day,
         bool_or(action = 'right') as right_after,
         bool_or(action = 'wrong') as wrong_after,
         bool_or(action = 'solution') as solution_after
  from steps
  group by user_id, question_id, day
  having bool_or(action = 'open')
)
select count(*) as opens,
       count(distinct user_id) as students,
       count(*) filter (where right_after or wrong_after) as answered,
       count(*) filter (where right_after) as answered_right,
       count(*) filter (where solution_after) as went_to_solution,
       round(100.0 * count(*) filter (where right_after or wrong_after) / nullif(count(*), 0)) as answered_pct,
       round(100.0 * count(*) filter (where right_after)
             / nullif(count(*) filter (where right_after or wrong_after), 0)) as right_pct
from per_open;

-- 3. For comparison: the right-answer rate on the same two exams' bank
-- questions answered WITHOUT a hint in the same window (question_practiced,
-- first answer a day). Read beside section 2; it is not part of the rule.
with params as (
  select timestamptz '2026-12-24 00:00+05:30' as live_from,
         timestamptz '2027-01-21 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members),
hinted as (
  select distinct a.user_id, a.metadata ->> 'questionId' as question_id,
         (a.created_at at time zone 'Asia/Kolkata')::date as day
  from public.user_activity a, params p
  where a.kind = 'surface_viewed' and a.metadata ->> 'surface' = 'card_hint'
    and a.metadata ->> 'action' = 'open'
    and a.created_at >= p.live_from and a.created_at < p.live_to
)
select count(*) as answers,
       round(100.0 * count(*) filter (where q.metadata ->> 'correct' = 'true') / nullif(count(*), 0)) as right_pct
from public.user_activity q
join public.questions qq on qq.id::text = q.ref_id, params p
where q.kind = 'question_practiced'
  and qq.hint is not null
  and q.created_at >= p.live_from and q.created_at < p.live_to
  and q.user_id not in (select user_id from staff)
  and not exists (
    select 1 from hinted h
    where h.user_id = q.user_id and h.question_id = q.ref_id
      and h.day = (q.created_at at time zone 'Asia/Kolkata')::date
  );
