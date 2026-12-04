-- Paid answer-sheet checking (owner, 2026-12-04).
--
-- Checking a written board paper (migration 0153) was free, one sheet a day,
-- "while we launch". It now costs money: a student's FIRST sheet is free and
-- every sheet after it is paid for, one Razorpay payment per sheet. The price
-- is data (paywall_settings.answer_check_price_paise, edited at
-- /dashboard/pricing), and the order carries the price it was sold at, like
-- every other order here (lib/billing/plans.ts, "the ORDER is the contract").
--
-- A CHECK is the unit: one row here pays for one sheet.
--   * kind 'free': the first sheet. At most one per student, ever (unique
--     index), so no number of retries or races makes a second free one.
--   * kind 'paid': one per Razorpay payment (payment_id unique), so the
--     browser's verify, the webhook, the return check and the payment check
--     can all grant the same payment and only one check exists.
--   * submission_id: the sheet the check is paying for. NULL = ready to use.
--     Unique, so one check never pays for two sheets.
--
-- WHY A ROW, NOT A COUNT: the money and the sheet stay joined. A payment that
-- went through while the upload failed (a phone on a bad network) leaves a
-- check with no sheet, and the next upload uses it. A sheet we cannot read
-- (answer_submission_reject) gives its check back, so the student uploads
-- again free (owner: "free re-upload", not a refund). An unfinished upload
-- that is started again is deleted (lib/answerSheets/service.ts), and ON
-- DELETE SET NULL gives its check back the same way.
--
-- WHAT THE DATABASE ENFORCES, whatever writes it:
--   * a sheet cannot join the grading queue (uploading -> submitted) without
--     an active check paying for it (trigger, SQLSTATE QB402);
--   * the free check is one per student; a payment is one check;
--   * a rejected sheet's check comes back.
-- A row inserted directly as 'submitted' (a service-role repair or a test
-- fixture) is not checked: the only path students take is the UPDATE, and an
-- INSERT cannot name a check, which needs the sheet to exist first.
--
-- The one-sheet-a-day rule goes: it rationed a free service. The free check
-- is now one ever, and a paid sheet is paid for.
--
-- Existing students (3 sheets ever by 2026-12-04): each gets their free check
-- recorded as already used on their first sheet, so nobody who has had a free
-- sheet gets a second one.

CREATE TABLE public.answer_check_credits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('free', 'paid')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  -- The Razorpay payment that bought it, and what was charged.
  payment_id text UNIQUE,
  amount_paise integer,
  -- The sheet this check pays for; NULL = not used yet.
  submission_id uuid UNIQUE REFERENCES public.answer_submissions(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  CONSTRAINT answer_check_credits_kind_ck CHECK (
    (kind = 'free' AND payment_id IS NULL AND amount_paise IS NULL)
    OR (kind = 'paid' AND payment_id IS NOT NULL AND length(btrim(payment_id)) > 0 AND amount_paise > 0)
  ),
  CONSTRAINT answer_check_credits_revoked_ck CHECK ((status = 'revoked') = (revoked_at IS NOT NULL))
);

CREATE UNIQUE INDEX answer_check_credits_one_free ON public.answer_check_credits (user_id) WHERE kind = 'free';
CREATE INDEX answer_check_credits_user ON public.answer_check_credits (user_id, created_at);

COMMENT ON TABLE public.answer_check_credits IS
  'One row pays for checking one answer sheet (migration 0317): the student''s one free check, or one per Razorpay payment. submission_id NULL = ready to use. Written by the service role only.';

ALTER TABLE public.answer_check_credits ENABLE ROW LEVEL SECURITY;

CREATE POLICY answer_check_credits_select_own ON public.answer_check_credits
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

-- Put a check on an unfinished upload: the free one if the student never had
-- it, else the oldest ready one (a check given back by a rejected sheet is
-- used before a newer paid one). Returns 'free', 'paid' or 'none'. Called by
-- lib/answerSheets/service.ts startSubmission; service role only.
CREATE OR REPLACE FUNCTION public.answer_check_claim(p_user uuid, p_submission uuid)
RETURNS text
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  v_id uuid;
  v_kind text;
BEGIN
  -- One claim at a time per student: two taps must not take two checks.
  PERFORM pg_advisory_xact_lock(hashtextextended('answer_check:' || p_user::text, 0));

  IF NOT EXISTS (
    SELECT 1 FROM public.answer_submissions
     WHERE id = p_submission AND user_id = p_user AND status = 'uploading'
  ) THEN
    RAISE EXCEPTION 'answer sheet % is not this student''s unfinished upload', p_submission;
  END IF;

  SELECT kind INTO v_kind FROM public.answer_check_credits WHERE submission_id = p_submission AND status = 'active';
  IF FOUND THEN
    RETURN v_kind;
  END IF;
  -- A check refunded while this upload held it pays for nothing: let go of it.
  UPDATE public.answer_check_credits SET submission_id = NULL WHERE submission_id = p_submission AND status = 'revoked';

  IF NOT EXISTS (SELECT 1 FROM public.answer_check_credits WHERE user_id = p_user AND kind = 'free') THEN
    INSERT INTO public.answer_check_credits (user_id, kind, submission_id) VALUES (p_user, 'free', p_submission);
    RETURN 'free';
  END IF;

  SELECT id, kind INTO v_id, v_kind
    FROM public.answer_check_credits
   WHERE user_id = p_user AND status = 'active' AND submission_id IS NULL
   ORDER BY created_at, id
   LIMIT 1
   FOR UPDATE;
  IF NOT FOUND THEN
    RETURN 'none';
  END IF;
  UPDATE public.answer_check_credits SET submission_id = p_submission WHERE id = v_id;
  RETURN v_kind;
END;
$$;

REVOKE ALL ON FUNCTION public.answer_check_claim(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.answer_check_claim(uuid, uuid) TO service_role;

-- No sheet joins the grading queue without a check paying for it.
CREATE OR REPLACE FUNCTION private.answer_submission_needs_check()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.answer_check_credits WHERE submission_id = NEW.id AND status = 'active'
  ) THEN
    RAISE EXCEPTION 'answer sheet % has no check paying for it', NEW.id USING ERRCODE = 'QB402';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER answer_submission_needs_check
  BEFORE UPDATE OF status ON public.answer_submissions
  FOR EACH ROW
  WHEN (OLD.status = 'uploading' AND NEW.status = 'submitted')
  EXECUTE FUNCTION private.answer_submission_needs_check();

-- A sheet we could not check gives its check back: the student uploads again free.
CREATE OR REPLACE FUNCTION private.answer_submission_return_check()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  UPDATE public.answer_check_credits SET submission_id = NULL WHERE submission_id = NEW.id;
  RETURN NEW;
END;
$$;

CREATE TRIGGER answer_submission_return_check
  AFTER UPDATE OF status ON public.answer_submissions
  FOR EACH ROW
  WHEN (NEW.status = 'rejected' AND OLD.status <> 'rejected')
  EXECUTE FUNCTION private.answer_submission_return_check();

-- One free sheet a day is gone (see the header).
DROP INDEX public.answer_submissions_one_a_day;

-- The price of checking one sheet, edited at /dashboard/pricing.
ALTER TABLE public.paywall_settings
  ADD COLUMN answer_check_price_paise integer NOT NULL DEFAULT 9900
  CONSTRAINT paywall_settings_answer_check_price_ck CHECK (answer_check_price_paise BETWEEN 100 AND 1000000);

-- Students who already had a sheet checked have used their free one.
INSERT INTO public.answer_check_credits (user_id, kind, submission_id, created_at)
SELECT DISTINCT ON (s.user_id)
       s.user_id,
       'free',
       CASE WHEN s.status IN ('submitted', 'graded') THEN s.id END,
       s.created_at
  FROM public.answer_submissions s
 WHERE s.status IN ('submitted', 'graded', 'rejected')
 ORDER BY s.user_id, (s.status IN ('submitted', 'graded')) DESC, s.created_at;

-- V quotes the price when a student asks (lib/chat/context.ts reads this
-- with the free limits, one call). 0274's definition plus the price.
create or replace function public.free_limits()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'reveals', s.free_reveals_per_day,
    'intlReveals', s.intl_free_reveals_per_day,
    'drill', s.free_drill_per_day,
    'saves', s.free_save_limit,
    'mocks', s.free_mock_limit,
    'chapterTests', s.free_chapter_test_limit,
    'projectionDays', s.projection_trial_days,
    'papersPerDay', s.mock_papers_per_day,
    'practiceTestsPerDay', s.free_practice_tests_per_day,
    'answerCheckPricePaise', s.answer_check_price_paise
  )
  from public.paywall_settings s
  limit 1;
$$;
