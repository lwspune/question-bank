-- 0314: feedback where students already are (2026-12-04).
--
-- WHY: in the 30 days to 2026-12-04, 3,462 students were active and sent 10
-- suggestions and 10 NPS scores, through a form at the bottom of /me and in
-- the avatar menu. The one channel that worked was the post-mock rating (155
-- all time): one tap, at the moment. Reporting a question had 2 reporters in
-- all time, both staff, because the route only accepted org members.
--
-- WHAT, three parts:
--
-- 1. study_feedback: "How was this?" (Useful / Okay / Not useful + an optional
--    line) at the end of a drill, a notes checkpoint, a Learn lesson and a
--    download. One row per (student, moment, ref), so a re-tap updates it, the
--    mock_feedback shape. Own-row RLS; the team reads with the service role.
--    The once-a-day rule is the CLIENT's (lib/feedback/studyMoments): it
--    limits what is SHOWN, and a shown prompt writes nothing until tapped.
--
-- 2. question_reports: at most 30 reports per student in 24 hours (owner,
--    2026-12-04), now that students may report. A trigger, so the cap holds
--    whatever writes the row. Staff (org members, platform admins) and V's
--    reports (reported_by null) are not capped: staff file audit batches.
--
-- 3. user_feedback: `source` ('form' | 'v') and kind 'problem' beside
--    'feature'. V passes on a request or a complaint it hears (send_feedback)
--    with the service role; a student's own insert must stay source 'form'.
--    feedback_replies may now answer a problem as well as a feature request.
--
-- Spec: tests/study-feedback-rls.test.ts, tests/reports-student.test.ts,
-- tests/user-feedback-v-source.test.ts.

-- 1 ------------------------------------------------------------------------

CREATE TABLE public.study_feedback (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  moment      text NOT NULL CHECK (moment IN ('drill', 'notes_checkpoint', 'learn_lesson', 'download')),
  -- What was rated: a drill's sorted question ids, a notes subtopic path, a
  -- Learn lesson path, a downloaded paper's name. Mirrors REF_MAX.
  ref         text NOT NULL CHECK (char_length(ref) BETWEEN 1 AND 500),
  rating      text NOT NULL CHECK (rating IN ('useful', 'okay', 'not_useful')),
  comment     text CHECK (comment IS NULL OR char_length(comment) BETWEEN 1 AND 500),
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT study_feedback_one_per_ref UNIQUE (user_id, moment, ref)
);

-- The dashboard reads newest first.
CREATE INDEX study_feedback_created_idx ON public.study_feedback (created_at DESC);

ALTER TABLE public.study_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY study_feedback_select_own ON public.study_feedback
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

CREATE POLICY study_feedback_insert_own ON public.study_feedback
  FOR INSERT TO authenticated WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY study_feedback_update_own ON public.study_feedback
  FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE FUNCTION private.study_feedback_touch() RETURNS trigger
LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END $$;

CREATE TRIGGER study_feedback_touch BEFORE UPDATE ON public.study_feedback
  FOR EACH ROW EXECUTE FUNCTION private.study_feedback_touch();

-- 2 ------------------------------------------------------------------------

CREATE INDEX question_reports_reporter_recent ON public.question_reports (reported_by, created_at DESC)
  WHERE reported_by IS NOT NULL;

-- SECURITY DEFINER: the count must see every report by this user, and a
-- student's RLS read is own-row anyway; this keeps it independent of policy.
CREATE FUNCTION private.question_reports_daily_cap() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF NEW.reported_by IS NULL THEN
    RETURN NEW;
  END IF;
  IF EXISTS (SELECT 1 FROM public.org_members m WHERE m.user_id = NEW.reported_by)
     OR EXISTS (SELECT 1 FROM public.platform_admins p WHERE p.user_id = NEW.reported_by) THEN
    RETURN NEW;
  END IF;
  IF (SELECT count(*) FROM public.question_reports r
       WHERE r.reported_by = NEW.reported_by
         AND r.created_at > now() - interval '24 hours') >= 30 THEN
    RAISE EXCEPTION 'report_daily_limit' USING ERRCODE = 'P0001';
  END IF;
  RETURN NEW;
END $$;

REVOKE ALL ON FUNCTION private.question_reports_daily_cap() FROM PUBLIC;

CREATE TRIGGER question_reports_daily_cap BEFORE INSERT ON public.question_reports
  FOR EACH ROW EXECUTE FUNCTION private.question_reports_daily_cap();

-- 3 ------------------------------------------------------------------------

ALTER TABLE public.user_feedback
  ADD COLUMN source text NOT NULL DEFAULT 'form' CHECK (source IN ('form', 'v'));

ALTER TABLE public.user_feedback DROP CONSTRAINT user_feedback_kind_check;
ALTER TABLE public.user_feedback
  ADD CONSTRAINT user_feedback_kind_check CHECK (kind IN ('nps', 'feature', 'problem'));

ALTER TABLE public.user_feedback DROP CONSTRAINT user_feedback_shape_chk;
ALTER TABLE public.user_feedback ADD CONSTRAINT user_feedback_shape_chk CHECK (
  (kind = 'nps' AND score IS NOT NULL) OR
  (kind IN ('feature', 'problem') AND message IS NOT NULL)
);

-- A student's own insert is the form; only the server writes source 'v'.
DROP POLICY "user_feedback_insert_own" ON public.user_feedback;
CREATE POLICY "user_feedback_insert_own" ON public.user_feedback
  FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()) AND source = 'form');

ALTER TABLE public.feedback_replies DROP CONSTRAINT feedback_replies_kind_ck;
ALTER TABLE public.feedback_replies
  ADD CONSTRAINT feedback_replies_kind_ck CHECK (kind IN ('feature', 'problem'));
