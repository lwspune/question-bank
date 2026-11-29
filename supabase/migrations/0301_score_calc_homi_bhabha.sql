-- 0301_score_calc_homi_bhabha.sql
--
-- The Homi Bhabha score calculator (2026-11-29): /score-calculator/homi-bhabha
-- marks the 100 answers a student taps from their question booklet against the
-- published hb-9-2026 mock's key, and keeps the marks the way the JEE Main
-- calculator does (score_checks, migration 0266): totals and section marks
-- only, never the answers, one row per distinct answer set (sheet_hash).
--
-- WHAT CHANGES: score_checks.calculator accepts 'homi-bhabha'. Nothing else.
--
-- WHAT DOES NOT: score_keys and score_alerts stay JEE-only. The key is the
-- bank's own (the mock), not a loaded document, and there is no "tell me when
-- MSTA's key is out" alert (owner, 2026-11-29): the page switches to MSTA's key
-- when it comes, and the student's answers stay on their phone for a re-check.
--
-- Additive: widening an IN list cannot fail an existing row.

ALTER TABLE public.score_checks DROP CONSTRAINT score_checks_calculator_check;
ALTER TABLE public.score_checks ADD CONSTRAINT score_checks_calculator_check
  CHECK (calculator IN ('ssc-cgl', 'ssc-chsl', 'ssc-cpo', 'jee-main', 'homi-bhabha'));
