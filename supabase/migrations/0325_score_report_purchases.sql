-- 0325: the score calculator's full report (RIMC December 2026, Phase 3; 2026-12-06).
--
-- A one-time purchase: the student's own PDF report for one sitting (scores,
-- every question they lost marks on with its worked solution, weak topics, how
-- others scored, what to prepare for the viva). Sold like one answer-sheet check
-- (0317), not a pass: no scope, no length, nothing else unlocked.
--
-- score_report_purchases: one row per payment (payment_id UNIQUE, so the verify
-- call, the webhook and the payment check racing on one payment grant once).
-- One ACTIVE report per student per sitting (partial unique index): the buy box
-- never offers a second, and a refunded one (status revoked, kept so a replayed
-- order.paid answers "already granted") does not block buying again.
-- `answers`: the inputs of the last report made (GK code and answers, the Maths
-- and English self-checks), so /account ("Download again") can make it again. The
-- student's own data, readable by them only.
--
-- Price: paywall_settings.score_report_price_paise, edited at /dashboard/pricing
-- like the answer check's, and returned by free_limits() so a cached page can
-- show it. Default Rs 99 (owner, 2026-12-06).

CREATE TABLE public.score_report_purchases (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  calculator      text NOT NULL CHECK (calculator IN ('rimc')),
  sitting         text NOT NULL CHECK (char_length(sitting) BETWEEN 1 AND 40),
  status          text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  payment_id      text NOT NULL UNIQUE CHECK (length(btrim(payment_id)) > 0),
  amount_paise    integer NOT NULL CHECK (amount_paise > 0),
  answers         jsonb CHECK (answers IS NULL OR jsonb_typeof(answers) = 'object'),
  report_made_at  timestamptz,
  report_emailed_at timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  revoked_at      timestamptz,
  CONSTRAINT score_report_purchases_revoked_ck CHECK ((status = 'revoked') = (revoked_at IS NOT NULL))
);
CREATE UNIQUE INDEX score_report_purchases_one_active
  ON public.score_report_purchases (user_id, calculator, sitting) WHERE status = 'active';
CREATE INDEX score_report_purchases_user ON public.score_report_purchases (user_id, created_at DESC);
COMMENT ON TABLE public.score_report_purchases IS
  'A score calculator full report bought for one sitting (migration 0325). Written by the service role only.';

ALTER TABLE public.score_report_purchases ENABLE ROW LEVEL SECURITY;
CREATE POLICY score_report_purchases_select_own ON public.score_report_purchases
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
GRANT SELECT ON public.score_report_purchases TO authenticated;

ALTER TABLE public.paywall_settings
  ADD COLUMN score_report_price_paise integer NOT NULL DEFAULT 9900
  CONSTRAINT paywall_settings_score_report_price_ck CHECK (score_report_price_paise BETWEEN 100 AND 1000000);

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
    'answerCheckPricePaise', s.answer_check_price_paise,
    'scoreReportPricePaise', s.score_report_price_paise
  )
  from public.paywall_settings s
  limit 1;
$$;
