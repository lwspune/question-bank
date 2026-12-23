-- Readout for the "learn-header" experiment (src/lib/growth/registry.ts;
-- 2026-12-22): Learn took the header button the Visuals gallery had.
-- Run read-only (SQL editor or MCP execute_sql). Two fixed windows: "after" is
-- the 28 days from the live date (to 2027-01-21), "before" the 28 days to the
-- merge, read the same way, so the two rows compare directly. The button went
-- live with the push, not the merge: 2026-12-24 00:28 IST, so "after" starts
-- that day; "before" stays the measured 2026-11-24..12-22 window below.
-- Before (read 2026-12-22): 138 visitors (95 signed out), 53 page lessons with
-- 24 reaching the questions (45.3%), 522 Learn answers by 51 students, 173
-- gallery openers.
-- Staff (org members) and platform admins are left out of the signed-in reads.

WITH win AS (
  SELECT 'after'  AS arm, date '2026-12-24' AS since, date '2027-01-21' AS until
  UNION ALL
  SELECT 'before', date '2026-11-24', date '2026-12-22'
),
staff AS (SELECT user_id FROM org_members UNION SELECT user_id FROM platform_admins),
-- 1. Reach: distinct visitors to any /learn page, signed in or out (our own counter).
reach AS (
  SELECT w.arm,
         count(DISTINCT e.visitor_id)                                  AS learn_visitors,
         count(DISTINCT e.visitor_id) FILTER (WHERE e.user_id IS NULL) AS learn_visitors_signed_out,
         count(*)                                                      AS learn_page_views
  FROM win w JOIN site_events e
    ON e.event = 'page_view' AND e.path LIKE '/learn%' AND e.day >= w.since AND e.day < w.until
  GROUP BY w.arm
),
-- 2. Lessons started from the page (not from V), and the share reaching the questions.
lessons AS (
  SELECT w.arm,
         count(*)                                                        AS page_lessons,
         count(*) FILTER (WHERE (ua.metadata->>'questions')::boolean)    AS page_lessons_reaching_questions,
         count(DISTINCT ua.user_id)                                      AS page_lesson_students
  FROM win w JOIN user_activity ua
    ON ua.kind = 'learn_visit' AND ua.metadata->>'place' = 'page'
   AND ua.created_at >= w.since AND ua.created_at < w.until
  WHERE ua.user_id NOT IN (SELECT user_id FROM staff)
  GROUP BY w.arm
),
-- 3. Learn answers, any place (page or V).
answers AS (
  SELECT w.arm, count(*) AS learn_answers, count(DISTINCT a.user_id) AS answering_students
  FROM win w JOIN learn_attempts a ON a.created_at >= w.since AND a.created_at < w.until
  WHERE a.user_id NOT IN (SELECT user_id FROM staff)
  GROUP BY w.arm
),
-- 4. What the gallery kept after the move (menu + footer only).
gallery AS (
  SELECT w.arm, count(DISTINCT ua.user_id) AS gallery_openers
  FROM win w JOIN user_activity ua
    ON ua.kind = 'surface_viewed' AND ua.metadata->>'surface' = 'visuals' AND ua.metadata->>'action' = 'open'
   AND ua.created_at >= w.since AND ua.created_at < w.until
  WHERE ua.user_id NOT IN (SELECT user_id FROM staff)
  GROUP BY w.arm
)
SELECT w.arm, r.learn_visitors, r.learn_visitors_signed_out, r.learn_page_views,
       l.page_lessons, l.page_lessons_reaching_questions,
       round(100.0 * l.page_lessons_reaching_questions / NULLIF(l.page_lessons, 0), 1) AS reaching_questions_pct,
       a.learn_answers, a.answering_students, g.gallery_openers
FROM win w
LEFT JOIN reach r USING (arm) LEFT JOIN lessons l USING (arm)
LEFT JOIN answers a USING (arm) LEFT JOIN gallery g USING (arm)
ORDER BY w.arm DESC;
