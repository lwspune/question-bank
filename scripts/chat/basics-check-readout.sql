-- V checks the basics (2026-12-30, migration 0398, experiment v-basics-check).
-- Run read-only against production at the end of the window: set from_ts to
-- the moment chat_settings.basics_check was switched on.
--
-- The rule: keep the offer if 40%+ of the students offered say Yes, 60%+ of the
-- checks started are finished, and explanations after a check are marked
-- understood at least as often as those after Not now.
--
-- Staff are left out. No names, emails or messages returned.

begin read only;
with params as (
  select timestamptz '2027-01-01 00:00+05:30' as from_ts, now() as to_ts
),
staff as (select user_id from public.org_members),
ev as (
  select a.user_id, a.metadata ->> 'surface' as surface, a.metadata ->> 'action' as action,
         a.metadata ->> 'questionId' as question_id, a.created_at
  from public.user_activity a, params p
  where a.kind = 'surface_viewed' and a.metadata ->> 'surface' in ('v_basics', 'back_basics')
    and a.created_at >= p.from_ts and a.created_at < p.to_ts
    and a.user_id not in (select user_id from staff)
),
picks as (
  select s.user_id, s.surface, s.correct
  from public.step_check_answers s, params p
  where s.surface in ('v_basics', 'back_basics', 'v_check') and s.user_id is not null
    and s.created_at >= p.from_ts and s.created_at < p.to_ts
    and s.user_id not in (select user_id from staff)
),
answered as (
  select e.action, c.understood
  from ev e
  join lateral (
    select i.understood from public.chat_interactions i
    where i.user_id = e.user_id and i.reply_source = 'ai' and i.asked_question_id::text = e.question_id
      and i.created_at between e.created_at - interval '10 minutes' and e.created_at + interval '10 minutes'
    order by abs(extract(epoch from i.created_at - e.created_at)) limit 1
  ) c on true
  where e.surface = 'v_basics' and e.action in ('done', 'stop', 'no')
)
select 'steps' as part, surface || ' ' || action as what, count(*) as n, count(distinct user_id) as students, null::numeric as pct
  from ev group by 1, 2
union all
select 'rule', 'students who said yes, of those offered', count(distinct user_id) filter (where action = 'yes'), count(distinct user_id) filter (where action = 'shown'),
       round(100.0 * count(distinct user_id) filter (where action = 'yes') / nullif(count(distinct user_id) filter (where action = 'shown'), 0), 1)
  from ev where surface = 'v_basics'
union all
select 'rule', 'checks finished, of those started', count(*) filter (where action = 'done'), null,
       round(100.0 * count(*) filter (where action = 'done') / nullif(count(*) filter (where action = 'yes'), 0), 1)
  from ev where surface = 'v_basics'
union all
select 'picks right', surface, count(*), count(distinct user_id), round(100.0 * count(*) filter (where correct) / nullif(count(correct), 0), 1)
  from picks group by 2
union all
select 'understood yes', 'after ' || action, count(understood), null, round(100.0 * count(*) filter (where understood) / nullif(count(understood), 0), 1)
  from answered group by 2
order by 1, 2;
commit;
