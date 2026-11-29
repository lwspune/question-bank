-- 0302_score_check_standing.sql
--
-- "How others scored" under a calculator score (owner, 2026-11-29): a bar
-- chart of score bands and "You scored more than X% of the N signed-in
-- students who checked here".
--
-- WHO COUNTS. Signed-in students only, each once, at their LATEST check. A
-- signed-out check cannot be told apart from the same student checking again
-- (a student who edits one answer makes a new row), so anonymous rows would
-- count one student several times (owner: "we would need signed up students
-- to get genuine non-duplicate results"). Signed-out students still get their
-- score; the page asks them to sign in to compare.
--
-- LATEST. score_checks keeps one row per distinct answer set, and a re-check of
-- answers already stored writes nothing (the route upserts with
-- ignoreDuplicates), so created_at cannot say which set is the student's
-- latest. last_checked_at is stamped by the route on every signed-in check.
--
-- MINIMUM 50 (owner, every calculator): below it the function returns the
-- count only, so no student's score can be guessed from a tiny group. p_min
-- exists for the integration test; only the service role can call this
-- function, and the route never passes it.
--
-- REPLACES score_check_spread (0266): it counted every sheet, signed in or
-- not, from 200, and no page ever read it.

ALTER TABLE public.score_checks ADD COLUMN last_checked_at timestamptz NOT NULL DEFAULT now();
UPDATE public.score_checks SET last_checked_at = created_at;

CREATE INDEX score_checks_standing_idx
  ON public.score_checks (calculator, sitting, user_id, last_checked_at DESC)
  WHERE user_id IS NOT NULL;

CREATE FUNCTION public.score_check_standing(
  p_calculator text,
  p_sitting text,
  p_total numeric,
  p_min int DEFAULT 50
)
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH latest AS (
    SELECT DISTINCT ON (user_id) total, max_marks
    FROM public.score_checks
    WHERE calculator = p_calculator AND sitting = p_sitting AND user_id IS NOT NULL
    ORDER BY user_id, last_checked_at DESC
  ),
  s AS (SELECT count(*)::int AS students FROM latest)
  SELECT CASE
    WHEN s.students < p_min THEN jsonb_build_object('students', s.students, 'shown', false)
    ELSE jsonb_build_object(
      'students', s.students,
      'shown', true,
      'below', (SELECT count(*)::int FROM latest WHERE total < p_total),
      'bands', (
        SELECT jsonb_agg(coalesce(x.n, 0) ORDER BY b.band)
        FROM generate_series(0, 9) AS b(band)
        LEFT JOIN (
          SELECT LEAST(9, GREATEST(0, floor(total / max_marks * 10)))::int AS band, count(*)::int AS n
          FROM latest GROUP BY 1
        ) x ON x.band = b.band
      )
    )
  END
  FROM s;
$$;

REVOKE ALL ON FUNCTION public.score_check_standing(text, text, numeric, int) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.score_check_standing(text, text, numeric, int) TO service_role;

DROP FUNCTION public.score_check_spread(text, text);
