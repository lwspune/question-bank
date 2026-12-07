-- 0327: the CLAT 2027 score calculator (/score-calculator/clat, 2026-12-07).
--
-- Additive only: score_checks (0266) accepts one more calculator name. A CLAT
-- check stores the total out of 120 (+1, minus 0.25) and five sections, never
-- the answers; the booklet's set (O, *, ^ or #) goes into sheet_hash with them,
-- since the same letters mean different answers in different sets. "How others
-- scored" (0302) reads the same rows.
--
-- Why not a second table: a CLAT check has exactly score_checks' shape, as the
-- Homi Bhabha (0301) and RIMC (0323) checks do.

ALTER TABLE public.score_checks DROP CONSTRAINT score_checks_calculator_check;
ALTER TABLE public.score_checks ADD CONSTRAINT score_checks_calculator_check
  CHECK (calculator IN ('ssc-cgl', 'ssc-chsl', 'ssc-cpo', 'jee-main', 'homi-bhabha', 'rimc', 'clat'));
