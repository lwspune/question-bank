-- Growth experiment "card-step-by-step" (2026-12-23): Step by step on the
-- question card (0374) for HSC 12 and CBSE 12 Physics, Chemistry and
-- Mathematics. Run read-only against production on the check date (28 days
-- after the owner switches chat_settings.step_by_step on). Set the dates below.
-- Staff are left out. No names or emails.
--
-- Keep rule (lib/growth/registry.ts): 30%+ of the Step by step solutions
-- opened get a check answered, and under 33% are switched to Still.

-- 1. The rule. Opened = step_by_step_shown (once a session per question);
-- answered = questions with a pick (not Skip) by the same person that day.
-- The event carries no question id, so the two meet per person and day.
with params as (
  select date '2026-12-24' as day_from,   -- set to the switch-on day
         date '2027-01-21' as day_to
),
staff as (select user_id from public.org_members union select user_id from public.platform_admins),
opened as (
  select coalesce('u:' || e.user_id::text, 'd:' || e.visitor_id) as who, e.day,
         count(*) filter (where e.event = 'step_by_step_shown') as shown,
         count(*) filter (where e.event = 'step_by_step_switch_click' and e.props ->> 'to' = 'still') as to_still,
         count(*) filter (where e.event = 'step_by_step_switch_click' and e.props ->> 'to' = 'animated') as to_animated
  from public.site_events e, params p
  where e.event in ('step_by_step_shown', 'step_by_step_switch_click')
    and e.day >= p.day_from and e.day < p.day_to
    and (e.user_id is null or e.user_id not in (select user_id from staff))
  group by 1, 2
),
answered as (
  select a.who, a.day, count(distinct a.question_id) as questions
  from public.step_check_answers a, params p
  where a.pick >= 0 and a.day >= p.day_from and a.day < p.day_to
    and (a.user_id is null or a.user_id not in (select user_id from staff))
  group by 1, 2
)
select sum(o.shown) as opened,
       sum(least(coalesce(a.questions, 0), o.shown)) as answered,
       round(100.0 * sum(least(coalesce(a.questions, 0), o.shown)) / nullif(sum(o.shown), 0), 1) as answered_pct,
       sum(o.to_still) as to_still,
       round(100.0 * sum(o.to_still) / nullif(sum(o.shown), 0), 1) as to_still_pct,
       sum(o.to_animated) as to_animated,
       count(distinct o.who) as people
from opened o left join answered a on a.who = o.who and a.day = o.day;

-- 2. The learning map: where students miss, by chapter, kind and concept.
-- First pick per person a day only (the table keeps one per step a day).
with params as (
  select date '2026-12-24' as day_from, date '2027-01-21' as day_to
),
staff as (select user_id from public.org_members union select user_id from public.platform_admins)
select ex.name as exam, s.name as subject, c.name as chapter, a.kind, a.concept,
       count(*) filter (where a.pick >= 0) as answered,
       count(*) filter (where a.correct is false) as wrong,
       round(100.0 * count(*) filter (where a.correct is false) / nullif(count(*) filter (where a.pick >= 0), 0), 0) as wrong_pct,
       count(*) filter (where a.pick = -1) as skipped
from public.step_check_answers a
join public.questions q on q.id = a.question_id
join public.exams ex on ex.id = q.exam_id
join public.subjects s on s.id = q.subject_id
join public.chapters c on c.id = q.chapter_id,
params p
where a.day >= p.day_from and a.day < p.day_to
  and (a.user_id is null or a.user_id not in (select user_id from staff))
group by 1, 2, 3, 4, 5
having count(*) >= 10
order by wrong_pct desc nulls last, answered desc
limit 60;

-- 3. Where students stop: for each check position, how many answered it, as a
-- share of those who answered the first check of the same question that day.
with params as (
  select date '2026-12-24' as day_from, date '2027-01-21' as day_to
),
ranked as (
  select a.who, a.day, a.question_id, a.step,
         dense_rank() over (partition by a.question_id order by a.step) as nth
  from public.step_check_answers a, params p
  where a.day >= p.day_from and a.day < p.day_to
)
select nth as check_number, count(*) as answers
from ranked
group by 1
order by 1;

-- 4. Signed in against signed out: answers and the right share.
with params as (
  select date '2026-12-24' as day_from, date '2027-01-21' as day_to
)
select case when a.user_id is null then 'signed out' else 'signed in' end as who,
       count(*) as answers, count(distinct a.who) as people,
       round(100.0 * count(*) filter (where a.correct) / nullif(count(*) filter (where a.pick >= 0), 0), 0) as right_pct
from public.step_check_answers a, params p
where a.day >= p.day_from and a.day < p.day_to
group by 1;

-- 5. Shared checks (step_checks): each one's wrong rate across the questions
-- that ask it, its first meeting apart from later ones. A person's first
-- answer to a shared check is "first"; any later answer, in another question
-- or on another day, is "repeat". A check still often wrong on repeat is an
-- idea students do not keep; one wrong on first and right on repeat is one
-- the step teaches.
with params as (
  select date '2026-12-24' as day_from, date '2027-01-21' as day_to
),
staff as (select user_id from public.org_members union select user_id from public.platform_admins),
picks as (
  select a.check_id, a.who, a.question_id, a.correct,
         row_number() over (partition by a.check_id, a.who order by a.created_at) as nth
  from public.step_check_answers a, params p
  where a.check_id is not null and a.pick >= 0
    and a.day >= p.day_from and a.day < p.day_to
    and (a.user_id is null or a.user_id not in (select user_id from staff))
)
select c.name as chapter, k.kind, k.concept_name, left(k.question, 90) as question,
       count(distinct p.question_id) as questions,
       count(*) filter (where p.nth = 1) as first_answers,
       round(100.0 * count(*) filter (where p.nth = 1 and p.correct is false) / nullif(count(*) filter (where p.nth = 1), 0), 0) as first_wrong_pct,
       count(*) filter (where p.nth > 1) as repeat_answers,
       round(100.0 * count(*) filter (where p.nth > 1 and p.correct is false) / nullif(count(*) filter (where p.nth > 1), 0), 0) as repeat_wrong_pct
from picks p
join public.step_checks k on k.id = p.check_id
join public.chapters c on c.id = k.chapter_id
group by 1, 2, 3, 4
having count(*) >= 10
order by repeat_wrong_pct desc nulls last, first_wrong_pct desc nulls last
limit 60;
