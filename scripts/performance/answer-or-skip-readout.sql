-- Growth experiment `answer-or-skip` (lib/growth/registry.ts): the Answer or
-- skip card on /performance and "Marks you gave back" on a mock result
-- (lib/performance/answerOrSkip.ts). READ-ONLY. Run by hand (Supabase SQL
-- editor or MCP execute_sql). Set `live_at` to the push time.
--
-- Shown = a surface_viewed row with surface answer_or_skip (where progress or
-- result). Taps = drill_started with from answer_or_skip.
--
-- The question it answers: do students who saw it give back fewer marks to
-- wrong answers without leaving more marks on the table? On their submitted
-- papers BEFORE their first view and AFTER it: wrong answers per answered
-- question, blank share, and score as a share of max. Students who sat papers
-- in both periods but never saw it are the comparison (everyone improves with
-- practice, so the difference between the two groups is the read).

with params as (select timestamptz '2026-12-03 18:00+05:30' as live_at),
staff as (select user_id from org_members union select user_id from platform_admins),
shown as (
  select user_id, min(created_at) as first_seen,
         bool_or(metadata->>'where' = 'progress') as on_progress,
         bool_or(metadata->>'where' = 'result') as on_result
  from user_activity, params
  where kind = 'surface_viewed' and metadata->>'surface' = 'answer_or_skip'
    and created_at >= params.live_at and user_id not in (select user_id from staff)
  group by user_id
),
taps as (
  select count(*) as n, count(distinct user_id) as students
  from user_activity, params
  where kind = 'drill_started' and metadata->>'from' = 'answer_or_skip' and created_at >= params.live_at
),
papers as (
  select a.user_id, a.submitted_at, a.correct_count, a.wrong_count, a.skipped_count, a.score, a.max_score,
         coalesce(s.first_seen, (select live_at from params)) as cut,
         s.user_id is not null as saw
  from mock_attempts a
  left join shown s on s.user_id = a.user_id
  where a.status in ('submitted', 'expired') and a.max_score > 0
    and a.submitted_at >= (select live_at from params) - interval '60 days'
    and a.user_id not in (select user_id from staff)
    and a.correct_count + a.wrong_count >= 0.2 * (a.correct_count + a.wrong_count + a.skipped_count)
),
split as (
  select saw, submitted_at >= cut as after,
         sum(wrong_count)::numeric / nullif(sum(correct_count + wrong_count), 0) as wrong_per_answer,
         sum(skipped_count)::numeric / nullif(sum(correct_count + wrong_count + skipped_count), 0) as blank_share,
         avg(score / max_score) as score_share,
         count(*) as papers, count(distinct user_id) as students
  from papers
  where user_id in (select user_id from papers group by user_id having bool_or(submitted_at < cut) and bool_or(submitted_at >= cut))
  group by 1, 2
)
select 'shown' as row, (select count(*) from shown)::text as a, (select count(*) filter (where on_progress) from shown)::text as b,
       (select count(*) filter (where on_result) from shown)::text as c, null as d, null as e, null as f
union all select 'taps', n::text, students::text, null, null, null, null from taps
union all
select case when saw then 'saw' else 'never saw' end || case when after then ' / after' else ' / before' end,
       round(100 * wrong_per_answer, 1)::text, round(100 * blank_share, 1)::text, round(100 * score_share, 1)::text,
       papers::text, students::text, null
from split;
