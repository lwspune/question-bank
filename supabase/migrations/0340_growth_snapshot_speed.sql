-- 0340_growth_snapshot_speed.sql
--
-- /dashboard/growth took 7-8 s to open (2026-12-09). Every other read on the
-- page finishes under 0.7 s; get_growth_snapshot alone spent 7.04 s inside
-- Postgres (EXPLAIN ANALYZE), so it was the page.
--
-- Why: act_days (every IST day each student studied, all time, ~10k rows) is
-- a CTE referenced several times, so Postgres materialises it once, with NO
-- index. Three CTEs then searched it with a correlated subquery PER STUDENT:
--   signup_rows: two EXISTS per signup in the window (6,004 signups)
--   arm_rows:    an EXISTS and a count(*) per onboarded student (3,896)
--   share:       an EXISTS per chapter-share signup
-- Each subquery is a full scan of the materialised CTE, so ~100M row checks a
-- call, growing with signups x study days.
--
-- Fix: each of the three now joins act_days ONCE (a hash join on user_id) and
-- groups per student; share joins a distinct list of active students. Every
-- other CTE is 0205's body unchanged; same signature, grants restated.
--
-- Measured on production data before shipping, both functions side by side in
-- one rolled-back transaction: output IDENTICAL (jsonb equality on the whole
-- snapshot), 6,840 ms -> 590 ms.
--
-- Not done: bounding act_days to the 12-week window. The funnel's "signalled"
-- means "studied EVER", so a date bound would change numbers, not just speed.

CREATE OR REPLACE FUNCTION public.get_growth_snapshot(
  p_weeks integer,
  p_kinds text[],
  p_onboarding_since timestamptz,
  p_mock_exams text[],
  p_share_since timestamptz,
  p_share_campaign text,
  p_chapter_exam text
)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  WITH params AS (
    SELECT
      (now() AT TIME ZONE 'Asia/Kolkata')::date AS today,
      date_trunc('week', now() AT TIME ZONE 'Asia/Kolkata')::date AS this_week
  ),
  students AS (
    SELECT u.id, u.created_at
    FROM auth.users u
    WHERE NOT EXISTS (SELECT 1 FROM public.org_members m WHERE m.user_id = u.id)
  ),
  acts AS (
    SELECT a.user_id, a.kind, a.created_at
    FROM public.user_activity a
    JOIN students s ON s.id = a.user_id
    WHERE a.kind = ANY (p_kinds)
    UNION ALL
    SELECT ma.user_id, 'mock_started', ma.started_at
    FROM public.mock_attempts ma
    JOIN students s ON s.id = ma.user_id
  ),
  act_days AS (
    SELECT DISTINCT user_id, (created_at AT TIME ZONE 'Asia/Kolkata')::date AS d
    FROM acts
  ),
  week_series AS (
    SELECT (p.this_week - 7 * g)::date AS week_start
    FROM params p, generate_series(0, p_weeks - 1) AS g
  ),

  -- North Star: students with study on 1+ and 2+ days in each IST week.
  week_users AS (
    SELECT w.week_start, ad.user_id, count(*) AS days
    FROM week_series w
    JOIN act_days ad ON ad.d >= w.week_start AND ad.d < w.week_start + 7
    GROUP BY w.week_start, ad.user_id
  ),
  north AS (
    SELECT w.week_start,
           count(wu.user_id) AS learners,
           count(wu.user_id) FILTER (WHERE wu.days >= 2) AS learners_two_plus
    FROM week_series w
    LEFT JOIN week_users wu ON wu.week_start = w.week_start
    GROUP BY w.week_start
  ),

  -- Funnel by signup week.
  signups AS (
    SELECT s.id, (s.created_at AT TIME ZONE 'Asia/Kolkata')::date AS d
    FROM students s
  ),
  -- One hash join + GROUP BY instead of two correlated EXISTS per signup
  -- over the materialised act_days CTE (which has no index): 6k signups x
  -- 10k act_days was ~100M row checks and most of the 7 s (2026-12-09).
  signup_rows AS (
    SELECT su.id, su.d,
           bool_or(ad.user_id IS NOT NULL) AS signalled,
           su.d + 8 <= p.today AS matured,
           coalesce(bool_or(ad.d BETWEEN su.d + 1 AND su.d + 7), false) AS returned7
    FROM signups su
    CROSS JOIN params p
    LEFT JOIN act_days ad ON ad.user_id = su.id
    WHERE su.d >= (SELECT min(week_start) FROM week_series)
    GROUP BY su.id, su.d, p.today
  ),
  paid AS (
    SELECT (e.granted_at AT TIME ZONE 'Asia/Kolkata')::date AS d
    FROM public.entitlements e
    JOIN students s ON s.id = e.user_id
    WHERE e.source = 'razorpay'
  ),
  funnel AS (
    SELECT w.week_start,
           (SELECT count(*) FROM signup_rows r WHERE r.d >= w.week_start AND r.d < w.week_start + 7) AS signups,
           (SELECT count(*) FROM signup_rows r WHERE r.d >= w.week_start AND r.d < w.week_start + 7 AND r.signalled) AS signalled,
           (SELECT count(*) FROM signup_rows r WHERE r.d >= w.week_start AND r.d < w.week_start + 7 AND r.matured) AS matured,
           (SELECT count(*) FROM signup_rows r WHERE r.d >= w.week_start AND r.d < w.week_start + 7 AND r.matured AND r.returned7) AS returned7,
           (SELECT count(*) FROM paid pd WHERE pd.d >= w.week_start AND pd.d < w.week_start + 7) AS paid
    FROM week_series w
  ),

  -- Practice-first onboarding, by arm.
  onboarded AS (
    SELECT sp.user_id,
           sp.onboarded_at,
           (sp.onboarded_at AT TIME ZONE 'Asia/Kolkata')::date AS d,
           CASE WHEN ('x' || left(sp.user_id::text, 1))::bit(4)::int % 2 = 1
                THEN 'practice-first' ELSE 'mock-first' END AS arm
    FROM public.student_profiles sp
    JOIN students s ON s.id = sp.user_id
    WHERE sp.onboarded_at >= p_onboarding_since
      AND sp.target_exams[1] = ANY (p_mock_exams)
  ),
  -- Each onboarded student's first study action after onboarding, in ONE
  -- sorted pass (see the header). Ties on created_at break arbitrarily,
  -- exactly as the ORDER BY ... LIMIT 1 this replaces did.
  first_acts AS (
    SELECT DISTINCT ON (o.user_id) o.user_id, a.kind
    FROM onboarded o
    JOIN acts a ON a.user_id = o.user_id AND a.created_at >= o.onboarded_at
    ORDER BY o.user_id, a.created_at
  ),
  -- Same rewrite as signup_rows: one join to act_days, grouped per student.
  arm_rows AS (
    SELECT o.arm,
           o.d + 8 <= p.today AS matured,
           coalesce(bool_or(ad.d BETWEEN o.d + 1 AND o.d + 7), false) AS returned7,
           count(ad.user_id) FILTER (WHERE ad.d BETWEEN o.d AND o.d + 6) AS first_week_days,
           fa.kind AS first_kind
    FROM onboarded o
    CROSS JOIN params p
    LEFT JOIN first_acts fa ON fa.user_id = o.user_id
    LEFT JOIN act_days ad ON ad.user_id = o.user_id
    GROUP BY o.user_id, o.arm, o.d, p.today, fa.kind
  ),
  arms AS (
    SELECT arm,
           count(*) AS onboarded,
           count(*) FILTER (WHERE matured) AS matured,
           count(*) FILTER (WHERE matured AND returned7) AS returned7,
           count(*) FILTER (WHERE matured AND first_week_days >= 2) AS two_plus,
           count(*) FILTER (WHERE first_kind = 'question_practiced') AS first_practice,
           count(*) FILTER (WHERE first_kind IN ('mock_started', 'mock_submitted')) AS first_mock
    FROM arm_rows
    GROUP BY arm
  ),

  -- Chapter share: signups that arrived through a chapter share link.
  active_users AS (
    SELECT DISTINCT user_id FROM act_days
  ),
  share AS (
    SELECT count(*) AS signups,
           count(au.user_id) AS signalled
    FROM public.student_profiles sp
    JOIN students s ON s.id = sp.user_id
    LEFT JOIN active_users au ON au.user_id = sp.user_id
    WHERE sp.acq_campaign = p_share_campaign
      AND sp.created_at >= p_share_since
  ),

  -- Chapter tests vs full papers for one exam (p_chapter_exam), per IST week.
  -- "answered" counts a choice or a numeric answer; a row can exist for a
  -- question that was only flagged.
  ct_attempts AS (
    SELECT ma.id, ma.user_id, mt.scope, mt.total_questions,
           (ma.started_at AT TIME ZONE 'Asia/Kolkata')::date AS d,
           (SELECT count(*) FROM public.attempt_answers aa
             WHERE aa.attempt_id = ma.id
               AND (aa.selected_label IS NOT NULL OR aa.numeric_response IS NOT NULL)) AS answered
    FROM public.mock_attempts ma
    JOIN public.mock_tests mt ON mt.id = ma.mock_id
    JOIN public.exams e ON e.id = mt.exam_id
    JOIN students s ON s.id = ma.user_id
    WHERE e.name = p_chapter_exam
      AND (ma.started_at AT TIME ZONE 'Asia/Kolkata')::date >= (SELECT min(week_start) FROM week_series)
  ),
  chapter_tests AS (
    SELECT w.week_start,
           count(a.id) FILTER (WHERE a.scope = 'full') AS full_sittings,
           count(DISTINCT a.user_id) FILTER (WHERE a.scope = 'full') AS full_students,
           coalesce(sum(a.answered) FILTER (WHERE a.scope = 'full'), 0) AS full_answered,
           coalesce(sum(a.total_questions) FILTER (WHERE a.scope = 'full'), 0) AS full_questions,
           count(a.id) FILTER (WHERE a.scope = 'sectional') AS chapter_sittings,
           count(DISTINCT a.user_id) FILTER (WHERE a.scope = 'sectional') AS chapter_students,
           coalesce(sum(a.answered) FILTER (WHERE a.scope = 'sectional'), 0) AS chapter_answered,
           coalesce(sum(a.total_questions) FILTER (WHERE a.scope = 'sectional'), 0) AS chapter_questions,
           count(DISTINCT a.user_id) FILTER (WHERE a.scope IN ('full', 'sectional')) AS any_students
    FROM week_series w
    LEFT JOIN ct_attempts a ON a.d >= w.week_start AND a.d < w.week_start + 7
    GROUP BY w.week_start
  ),

  -- Email: sends and failures per IST day, last 14 days, all kinds.
  email_days AS (
    SELECT (p.today - g)::date AS day
    FROM params p, generate_series(0, 13) AS g
  ),
  email AS (
    SELECT ed.day,
           count(e.id) FILTER (WHERE e.status = 'sent') AS sent,
           count(e.id) FILTER (WHERE e.status = 'failed') AS failed
    FROM email_days ed
    LEFT JOIN public.email_sends e
      ON (e.created_at AT TIME ZONE 'Asia/Kolkata')::date = ed.day
    GROUP BY ed.day
  )

  SELECT jsonb_build_object(
    'weeks', (
      SELECT coalesce(jsonb_agg(jsonb_build_object(
        'weekStart', to_char(week_start, 'YYYY-MM-DD'),
        'learners', learners,
        'learnersTwoPlus', learners_two_plus
      ) ORDER BY week_start), '[]'::jsonb) FROM north
    ),
    'signupWeeks', (
      SELECT coalesce(jsonb_agg(jsonb_build_object(
        'weekStart', to_char(week_start, 'YYYY-MM-DD'),
        'signups', signups,
        'signalled', signalled,
        'matured', matured,
        'returned7', returned7,
        'paid', paid
      ) ORDER BY week_start), '[]'::jsonb) FROM funnel
    ),
    'arms', (
      SELECT coalesce(jsonb_agg(jsonb_build_object(
        'arm', arm,
        'onboarded', onboarded,
        'matured', matured,
        'returned7', returned7,
        'twoPlus', two_plus,
        'firstPractice', first_practice,
        'firstMock', first_mock
      ) ORDER BY arm), '[]'::jsonb) FROM arms
    ),
    'chapterShare', (
      SELECT jsonb_build_object('signups', signups, 'signalled', signalled) FROM share
    ),
    'chapterTests', (
      SELECT coalesce(jsonb_agg(jsonb_build_object(
        'weekStart', to_char(week_start, 'YYYY-MM-DD'),
        'fullSittings', full_sittings,
        'fullStudents', full_students,
        'fullAnswered', full_answered,
        'fullQuestions', full_questions,
        'chapterSittings', chapter_sittings,
        'chapterStudents', chapter_students,
        'chapterAnswered', chapter_answered,
        'chapterQuestions', chapter_questions,
        'anyStudents', any_students
      ) ORDER BY week_start), '[]'::jsonb) FROM chapter_tests
    ),
    'emailDays', (
      SELECT coalesce(jsonb_agg(jsonb_build_object(
        'day', to_char(day, 'YYYY-MM-DD'),
        'sent', sent,
        'failed', failed
      ) ORDER BY day), '[]'::jsonb) FROM email
    )
  );
$$;
REVOKE ALL ON FUNCTION public.get_growth_snapshot(integer, text[], timestamptz, text[], timestamptz, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_growth_snapshot(integer, text[], timestamptz, text[], timestamptz, text, text) TO service_role;
