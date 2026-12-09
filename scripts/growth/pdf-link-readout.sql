-- Readout for the growth experiment "pdf-online-link" (owner, 2026-12-09).
-- Read-only. Run in the Supabase SQL editor (or psql) on production.
--
-- Half of accounts get a link in their downloaded PDF to the page where the
-- same questions can be done online (lib/export/onlineLink). The half is the
-- SECOND-TO-LAST character of the account id: odd = link, even = none
-- (pdfLinkArm). Set :since to the push date (the experiment's liveSince).
--
-- 1. The decision: free downloaders in each half, and the share who answered a
--    question online within 7 days of their free download. Read only once
--    every download in the window is 7 days old.

with params as (select timestamptz '2026-12-09 00:00+05:30' as since),
dl as (
  select f.user_id, f.created_at,
         split_part(coalesce(f.set_key, 'none'), ':', 1) as mode,
         case when ('x' || lpad(substr(f.user_id::text, 35, 1), 8, '0'))::bit(32)::int % 2 = 1
              then 'link' else 'none' end as arm
  from free_downloads f, params p
  where f.created_at >= p.since
    and f.created_at < now() - interval '7 days'
),
studied as (
  select distinct d.user_id
  from dl d
  join user_activity a
    on a.user_id = d.user_id
   and a.created_at > d.created_at
   and a.created_at < d.created_at + interval '7 days'
   and a.kind in ('question_practiced', 'answer_wrong', 'answer_correct', 'mock_started', 'drill_started')
)
select arm,
       count(*) as downloaders,
       count(*) filter (where user_id in (select user_id from studied)) as answered_7d,
       round(100.0 * count(*) filter (where user_id in (select user_id from studied)) / nullif(count(*), 0), 1) as answered_7d_pct
from dl
group by arm
order by arm;

-- 2. The same, by kind of download (a past paper, a board paper, filters...).
--    Re-run part 1's CTEs with this select in place of its last one:
-- select arm, mode, count(*) as downloaders,
--        count(*) filter (where user_id in (select user_id from studied)) as answered_7d
-- from dl group by arm, mode order by mode, arm;

-- 3. Taps on the link: visits that arrived from a PDF, by kind of download.
--    Ad blockers send nothing, so this is a floor.
select campaign, count(*) as visits, count(distinct visitor_id) as visitors,
       count(distinct user_id) as signed_in
from site_events
where source = 'pdf'
  and created_at >= timestamptz '2026-12-09 00:00+05:30'
group by campaign
order by visits desc;
