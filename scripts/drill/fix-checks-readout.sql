-- Growth experiment `fix-checks` (lib/growth/registry.ts): a fixed mistake
-- comes back once, 14+ days later, as a check-back (lib/drill/recheck.ts).
-- READ-ONLY. Run by hand (Supabase SQL editor or MCP execute_sql).
--
-- Set `from_day` to the live date. BASELINE for drill completion, this query's
-- `completion` part over the 30 days to 2026-12-03 (staff left out): 936 of
-- 1,632 drills started reached drill_completed within 2 hours (57%).
--
-- A check-back's answer carries metadata.check = 'held' | 'slipped' (written
-- by recordDrillAnswer in lib/drill/service.ts). A slipped one is back on the
-- list; `refixed_14d` = answered right again on any surface within 14 days.

with params as (
  select timestamptz '2026-12-03 00:00+05:30' as from_at
),
staff as (select user_id from org_members union select user_id from platform_admins),
checks as (
  select a.user_id, a.ref_id, a.created_at, a.metadata->>'check' as result
  from user_activity a, params
  where a.kind in ('answer_correct', 'answer_wrong')
    and a.metadata->>'check' in ('held', 'slipped')
    and a.created_at >= params.from_at
    and a.user_id not in (select user_id from staff)
),
refixed as (
  select c.user_id, c.ref_id
  from checks c
  where c.result = 'slipped'
    and exists (
      select 1 from user_activity r
      where r.user_id = c.user_id and r.ref_id = c.ref_id and r.kind = 'answer_correct'
        and r.created_at > c.created_at and r.created_at <= c.created_at + interval '14 days'
    )
),
started as (
  select s.user_id, s.created_at, coalesce((s.metadata->>'checks')::int, 0) as checks_served
  from user_activity s, params
  where s.kind = 'drill_started' and s.created_at >= params.from_at
    and s.user_id not in (select user_id from staff)
),
completion as (
  select count(*) as started,
         count(*) filter (where checks_served > 0) as started_with_checks,
         count(*) filter (where exists (
           select 1 from user_activity d
           where d.user_id = started.user_id and d.kind = 'drill_completed'
             and d.created_at between started.created_at and started.created_at + interval '2 hours'
         )) as completed
  from started
)
select
  (select count(*) from checks) as checks_answered,
  (select count(distinct user_id) from checks) as students,
  (select count(*) from checks where result = 'held') as held,
  (select count(*) from checks where result = 'slipped') as slipped,
  (select count(*) from refixed) as refixed_14d,
  c.started, c.started_with_checks, c.completed,
  round(100.0 * c.completed / nullif(c.started, 0), 1) as completion_pct
from completion c;
