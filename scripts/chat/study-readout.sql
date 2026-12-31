-- Study with V (2026-12-31, migration 0401, experiment study-with-v).
-- Run read-only against production at the end of the window: set from_ts to
-- the moment chat_settings.study_lesson was switched on.
--
-- The rule: keep it if 40%+ of the lessons started are finished within a day
-- and 60%+ of the later day's questions are answered right. Staff are left
-- out. No names or emails returned.

begin read only;
with params as (
  select timestamptz '2027-01-01 00:00+05:30' as from_ts, now() as to_ts
),
staff as (select user_id from public.org_members),
lesson as (
  select l.*
  from public.v_lessons l, params p
  where l.started_at >= p.from_ts and l.started_at < p.to_ts - interval '1 day'
    and l.user_id not in (select user_id from staff)
),
seen as (
  select a.metadata ->> 'action' as action, a.user_id
  from public.user_activity a, params p
  where a.kind = 'surface_viewed' and a.metadata ->> 'surface' = 'study'
    and a.created_at >= p.from_ts and a.created_at < p.to_ts
    and a.user_id not in (select user_id from staff)
),
recall as (
  select l.user_id, l.id, (
    select a.kind <> 'answer_wrong' from public.user_activity a
    where a.user_id = l.user_id and a.ref_id = l.recall_id
      and a.kind in ('answer_wrong', 'answer_correct', 'question_practiced')
      and a.metadata ->> 'surface' = 'drill' and a.created_at > l.finished_at
    order by a.created_at limit 1
  ) as was_right
  from lesson l where l.finished_at is not null and l.recall_id is not null
)
select 'seen' as part, action as what, count(*) as n, count(distinct user_id) as students, null::numeric as pct from seen group by 2
union all
select 'rule', 'lessons finished within a day, of those started',
       count(*) filter (where finished_at <= started_at + interval '1 day'), count(distinct user_id),
       round(100.0 * count(*) filter (where finished_at <= started_at + interval '1 day') / nullif(count(*), 0), 1)
  from lesson
union all
select 'rule', 'later question answered right, of those answered',
       count(*) filter (where was_right), count(distinct user_id) filter (where was_right is not null),
       round(100.0 * count(*) filter (where was_right) / nullif(count(*) filter (where was_right is not null), 0), 1)
  from recall
union all
select 'started', minutes || ' minutes', count(*), count(distinct user_id), null from lesson group by 2
union all
select 'left at', case when ideas is null then 'check' when learnt_at is null and cardinality(ideas) > 0 then 'learn' else 'practise or fix' end,
       count(*), count(distinct user_id), null
  from lesson where finished_at is null group by 2
order by 1, 2;
commit;
