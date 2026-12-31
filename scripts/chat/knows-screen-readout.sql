-- V knows the question on the student's screen (2026-12-31, migration 0400, experiment v-knows-screen).
-- Run read-only against production at the end of the window: set from_ts to
-- the moment chat_settings.knows_screen was switched on.
--
-- The rule: keep the guess if at most 20% of the times V names a question the
-- student says it is not that one, and the button if 10%+ of the students who
-- see it tap it. The last row is the point of it all: wrong answers asked
-- about in V within an hour (1.3% in the 28 days to 2026-12-31).
--
-- Events are kept once a day per question and action. Staff are left out. No
-- names, emails or messages returned.

begin read only;
with params as (
  select timestamptz '2027-01-01 00:00+05:30' as from_ts, now() as to_ts
),
staff as (select user_id from public.org_members),
ev as (
  select a.user_id, a.metadata ->> 'action' as action
  from public.user_activity a, params p
  where a.kind = 'surface_viewed' and a.metadata ->> 'surface' = 'v_screen'
    and a.created_at >= p.from_ts and a.created_at < p.to_ts
    and a.user_id not in (select user_id from staff)
),
wrong as (
  select a.user_id, a.question_id, a.created_at
  from public.user_activity a, params p
  where a.kind = 'answer_wrong' and a.question_id is not null
    and a.created_at >= p.from_ts and a.created_at < p.to_ts - interval '1 hour'
    and a.user_id not in (select user_id from staff)
),
asked as (
  select w.user_id, exists (
    select 1 from public.chat_interactions i
    where i.user_id = w.user_id and i.asked_question_id = w.question_id
      and i.created_at between w.created_at and w.created_at + interval '1 hour'
  ) as hit
  from wrong w
)
select 'steps' as part, action as what, count(*) as n, count(distinct user_id) as students, null::numeric as pct
  from ev group by 2
union all
select 'rule', 'V named the wrong question, of all it named',
       count(*) filter (where action in ('not_this', 'different')), count(*) filter (where action in ('typed', 'ask')),
       round(100.0 * count(*) filter (where action in ('not_this', 'different')) / nullif(count(*) filter (where action in ('typed', 'ask')), 0), 1)
  from ev
union all
select 'rule', 'students who tapped the button, of those shown it',
       count(distinct user_id) filter (where action = 'tap'), count(distinct user_id) filter (where action = 'shown'),
       round(100.0 * count(distinct user_id) filter (where action = 'tap') / nullif(count(distinct user_id) filter (where action = 'shown'), 0), 1)
  from ev
union all
select 'result', 'wrong answers asked about within an hour', count(*) filter (where hit), count(distinct user_id),
       round(100.0 * count(*) filter (where hit) / nullif(count(*), 0), 2)
  from asked
order by 1, 2;
commit;
