-- 0375: the daily results job (2026-12-23). The "Did you clear it?" card on
-- /me (0149) opened only when someone ran `npm run results:announce`, which
-- happened once (NDA 2 2026); seven sittings our students sat after it went
-- unasked. `npm run results:auto` (daily, .github/workflows/results-auto.yml)
-- now opens a card for each sitting in the exam calendar once its result is
-- out: on the sitting's recorded result date, else on the exam's usual wait
-- (src/lib/results/auto.ts, each wait with its source).
--
-- exam_sittings
--   result_on, result_source_url: the result date when known, written by
--   `npm run calendar` like the exam date. Optional: most results are not
--   dated in advance, and the usual wait covers them.
--
-- result_announcements
--   stage gains 'cleared' (a pass/fail exam asked by its own label: "Did you
--   clear UGC NET December 2026?") and 'score' (a ranked exam asked about a
--   line the owner set: "Did you score 90% or more in HSC boards 2027?").
--   score_line keeps that line ON the announcement, so the results wall says
--   what students were asked even if the line changes for a later sitting.
--   sitting widens 40 -> 80 because the auto card uses the calendar's label
--   (80, "Homi Bhabha 2026 (Class 9, practical round)" is 43).
--   sitting_key: the calendar key an auto card was opened for. One auto card
--   per (exam, key), whatever its label later says.
--   opened_by: staff | auto. The job only ever moves its own cards.
--
-- student_results
--   outcome gains 'not_out_yet': the card opened before the result came out.
--   Not an answer: the card comes back 7 days later (lib/results/check.ts
--   answeredIds). Counted on /dashboard/results, which shows how often a wait
--   is too short.
--
-- Additive for the deployed app: nothing it writes changes, and no row with a
-- new value exists until the new code's job runs.

ALTER TABLE public.exam_sittings
  ADD COLUMN result_on date,
  ADD COLUMN result_source_url text CHECK (result_source_url ~ '^https://\S+$'),
  ADD CONSTRAINT exam_sittings_result_after_exam CHECK (result_on IS NULL OR result_on >= date);

ALTER TABLE public.result_announcements
  DROP CONSTRAINT result_announcements_stage_check,
  ADD CONSTRAINT result_announcements_stage_check CHECK (stage IN ('written', 'ssb', 'final', 'cleared', 'score')),
  DROP CONSTRAINT result_announcements_sitting_check,
  ADD CONSTRAINT result_announcements_sitting_check CHECK (length(btrim(sitting)) BETWEEN 1 AND 80),
  ADD COLUMN score_line text CHECK (score_line IS NULL OR length(btrim(score_line)) BETWEEN 2 AND 40),
  ADD CONSTRAINT result_announcements_score_line_iff_score CHECK ((stage = 'score') = (score_line IS NOT NULL)),
  ADD COLUMN sitting_key text CHECK (sitting_key IS NULL OR char_length(sitting_key) <= 20),
  ADD COLUMN opened_by text NOT NULL DEFAULT 'staff' CHECK (opened_by IN ('staff', 'auto'));

CREATE UNIQUE INDEX result_announcements_exam_sitting_key_idx
  ON public.result_announcements (exam_id, sitting_key) WHERE sitting_key IS NOT NULL;

ALTER TABLE public.student_results
  DROP CONSTRAINT student_results_outcome_check,
  ADD CONSTRAINT student_results_outcome_check
    CHECK (outcome IN ('cleared', 'not_cleared', 'did_not_appear', 'dismissed', 'not_out_yet'));
