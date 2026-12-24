-- Readout for the "learn-for-you" experiment (src/lib/growth/registry.ts;
-- 2026-12-24): the For you block at the top of /learn. Run read-only (SQL
-- editor or MCP execute_sql) on the check date, 28 days after it went live.
-- Set the window below to the live day. Staff (org members) and platform
-- admins are left out. No names or emails.
--
-- Keep rule: 15%+ of page views led by "Fix your mistakes" get a fix link
-- tapped, and 30%+ of the signed-in students who tap one answer a Learn
-- question within 24 hours.
-- Note: learn-header (same window) counts lessons started from the page; from
-- this block's start, some of those were sent here by it.

-- 1. Shown and tapped, by what the block led with. The shown event fires once
-- per page view; a tap names its own link (kind) and the block's lead.
WITH params AS (
  SELECT timestamptz '2026-12-24 00:00+05:30' AS live_from,   -- set to the push time
         timestamptz '2027-01-21 00:00+05:30' AS live_to
),
staff AS (SELECT user_id FROM org_members UNION SELECT user_id FROM platform_admins),
ev AS (
  SELECT e.event, e.props ->> 'lead' AS lead, e.props ->> 'kind' AS kind,
         coalesce(e.user_id::text, e.visitor_id) AS who
  FROM site_events e, params p
  WHERE e.event IN ('learn_for_you_shown', 'learn_for_you_click')
    AND e.created_at >= p.live_from AND e.created_at < p.live_to
    AND (e.user_id IS NULL OR e.user_id NOT IN (SELECT user_id FROM staff))
)
SELECT lead,
       count(*) FILTER (WHERE event = 'learn_for_you_shown') AS shown,
       count(DISTINCT who) FILTER (WHERE event = 'learn_for_you_shown') AS people,
       count(*) FILTER (WHERE event = 'learn_for_you_click' AND kind IN ('fix', 'fix_more')) AS fix_taps,
       round(100.0 * count(*) FILTER (WHERE event = 'learn_for_you_click' AND kind IN ('fix', 'fix_more'))
             / nullif(count(*) FILTER (WHERE event = 'learn_for_you_shown'), 0), 1) AS fix_tap_pct,
       count(*) FILTER (WHERE event = 'learn_for_you_click' AND kind = 'continue') AS continue_taps,
       count(*) FILTER (WHERE event = 'learn_for_you_click' AND kind = 'start') AS start_taps,
       count(*) FILTER (WHERE event = 'learn_for_you_click' AND kind = 'review') AS review_taps,
       count(*) FILTER (WHERE event = 'learn_for_you_click' AND kind = 'course') AS course_taps,
       count(*) FILTER (WHERE event = 'learn_for_you_click' AND kind = 'signin') AS signin_taps
FROM ev
GROUP BY lead
ORDER BY shown DESC;

-- 2. The rule's second half: signed-in students who tapped a fix link, and how
-- many answered a Learn question within 24 hours of their first such tap.
WITH params AS (
  SELECT timestamptz '2026-12-24 00:00+05:30' AS live_from,
         timestamptz '2027-01-21 00:00+05:30' AS live_to
),
staff AS (SELECT user_id FROM org_members UNION SELECT user_id FROM platform_admins),
tappers AS (
  SELECT e.user_id, min(e.created_at) AS first_tap
  FROM site_events e, params p
  WHERE e.event = 'learn_for_you_click' AND e.props ->> 'kind' IN ('fix', 'fix_more')
    AND e.user_id IS NOT NULL AND e.user_id NOT IN (SELECT user_id FROM staff)
    AND e.created_at >= p.live_from AND e.created_at < p.live_to
  GROUP BY e.user_id
)
SELECT count(*) AS students_tapping_fix,
       count(*) FILTER (WHERE EXISTS (
         SELECT 1 FROM learn_attempts a
         WHERE a.user_id = t.user_id AND a.created_at >= t.first_tap AND a.created_at < t.first_tap + interval '24 hours'
       )) AS answered_within_24h,
       round(100.0 * count(*) FILTER (WHERE EXISTS (
         SELECT 1 FROM learn_attempts a
         WHERE a.user_id = t.user_id AND a.created_at >= t.first_tap AND a.created_at < t.first_tap + interval '24 hours'
       )) / nullif(count(*), 0), 1) AS answered_pct
FROM tappers t;
