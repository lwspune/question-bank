-- 0323: the RIMC December 2026 score calculator (/score-calculator/rimc, 2026-12-06).
--
-- Additive only: score_checks (0266) accepts one more calculator name. A RIMC
-- check stores the estimated written total out of 400 and three sections (gk,
-- maths, english: marks, max, how many rows the student checked), never the
-- answers; the booklet code goes into sheet_hash with them. GK is marked exactly
-- on the bank's key; Maths and English are the student's own self-check, so the
-- total is an estimate and the page says so. "How others scored" (0302) reads
-- the same rows.
--
-- Why not a second table: the RIMC rows have exactly score_checks' shape
-- (calculator, sitting, total, max, sections, hash, user), and the standing
-- function and every later readout already read it.

ALTER TABLE public.score_checks DROP CONSTRAINT score_checks_calculator_check;
ALTER TABLE public.score_checks ADD CONSTRAINT score_checks_calculator_check
  CHECK (calculator IN ('ssc-cgl', 'ssc-chsl', 'ssc-cpo', 'jee-main', 'homi-bhabha', 'rimc'));
