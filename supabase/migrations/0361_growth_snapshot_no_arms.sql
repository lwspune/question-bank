-- 0361_growth_snapshot_no_arms.sql
--
-- The practice-first onboarding split ended on 2026-11-12 (428044fd3: every
-- student gets the mock-first welcome step). Its readout lived on in
-- get_growth_snapshot as the `arms` CTEs (onboarded, first_acts, arm_rows,
-- arms) and two inputs only they used (p_onboarding_since, p_mock_exams),
-- recomputed on every /dashboard/growth load. The owner asked for them to go
-- (2026-12-21).
--
-- STEP 1 OF 2. This adds a FIVE-argument get_growth_snapshot beside the
-- seven-argument one from 0340, which stays untouched: the code deployed
-- before this change still calls the seven-argument version by its named
-- inputs, and PostgREST picks an overload by those names, so neither side
-- breaks while the push is on its way. The body is 0340's with the four
-- CTEs and the 'arms' key removed; every other CTE and key is unchanged.
-- STEP 2 (0362, after the push deploys): DROP the seven-argument version.

CREATE FUNCTION public.get_growth_snapshot(
  p_weeks integer,
  p_kinds text[],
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

REVOKE ALL ON FUNCTION public.get_growth_snapshot(integer, text[], timestamptz, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_growth_snapshot(integer, text[], timestamptz, text, text) TO service_role;
