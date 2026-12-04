-- Growth experiment `common-trap` (lib/growth/registry.ts): the common trap
-- line after a wrong answer (lib/questions/commonTrap.ts). READ-ONLY. Run by
-- hand (Supabase SQL editor or MCP execute_sql). Set `live_at` to the push
-- time; read moments at least 14 days old (`to_at`) so each had its chance.
--
-- A moment = a surface_viewed row with surface common_trap, action shown,
-- from bank or drill (metadata.questionId), or from mock_review (one row per
-- attempt, metadata.count). FIXED = the same student answered that question
-- right (answer_correct, any surface) within 14 days.
--
-- BASELINE (before the line existed): bank wrong answers that picked the
-- trap option, 42 to 14 days before 2026-12-03, staff left out: 622 moments
-- by 263 students, 22.3% fixed within 14 days (other wrong picks: 16.4% of
-- 5,405). The trap set was computed with today's counts, so it is a close,
-- not exact, before-picture.

with params as (
  select timestamptz '2026-12-03 18:00+05:30' as live_at,
         now() - interval '14 days' as to_at
),
staff as (select user_id from org_members union select user_id from platform_admins),
shown as (
  select ua.user_id, ua.created_at, ua.metadata->>'from' as src,
         ua.metadata->>'questionId' as q, coalesce((ua.metadata->>'count')::int, 1) as n
  from user_activity ua, params
  where ua.kind = 'surface_viewed' and ua.metadata->>'surface' = 'common_trap'
    and ua.created_at >= params.live_at and ua.user_id not in (select user_id from staff)
)
select src,
       sum(n) as lines_shown,
       count(distinct user_id) as students,
       count(*) filter (where q is not null and created_at <= (select to_at from params)) as old_enough,
       round(100.0 * avg(case when exists (
         select 1 from user_activity c
         where c.user_id = shown.user_id and c.ref_id = shown.q and c.kind = 'answer_correct'
           and c.created_at > shown.created_at and c.created_at <= shown.created_at + interval '14 days'
       ) then 1 else 0 end) filter (where q is not null and created_at <= (select to_at from params)), 1) as fixed_14d_pct
from shown
group by src
order by src;
