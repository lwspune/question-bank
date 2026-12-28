-- 0391_mock_section_timing.sql
--
-- A timer per subject on a mock attempt (2026-12-28).
--
-- WHY. SSC's 2026 notices (CGL and CHSL, section 13.8) give each Tier I
-- subject its own 15 minutes inside the hour, and CGL Tier II Paper 1
-- 30 / 30 / 40 / 20. A subject opens when the one before it closes. Our mocks
-- ran one clock for the whole paper, so they rehearsed the wrong exam.
--
-- WHAT. `section_secs`: the seconds of each section, in the paper's order, as
-- they stood when the attempt began. NULL = one clock for the whole paper,
-- which is every attempt before this and every other exam. It is on the
-- ATTEMPT, not the mock, because an older paper offers both ways to sit it and
-- an attempt already open must finish on the clock it started with.
--
-- Which section is open is never stored: no time is carried over, so it
-- follows from expires_at (src/lib/mocks/sectionClock.ts). The check below
-- keeps that true: the times must add up to the attempt's own length.
--
-- SAFE. A nullable column with no default: no table rewrite, every existing
-- row passes the check. Apply BEFORE the code that reads it is deployed.

-- A CHECK cannot hold a subquery, so the sum lives in an immutable function.
CREATE OR REPLACE FUNCTION private.section_secs_total(secs integer[])
RETURNS bigint
LANGUAGE sql IMMUTABLE STRICT
SET search_path = ''
AS $$ SELECT sum(s) FROM unnest(secs) AS s $$;

-- The check runs as the student who inserts the row.
GRANT EXECUTE ON FUNCTION private.section_secs_total(integer[]) TO authenticated, service_role;

ALTER TABLE public.mock_attempts
  ADD COLUMN IF NOT EXISTS section_secs integer[];

ALTER TABLE public.mock_attempts
  DROP CONSTRAINT IF EXISTS mock_attempts_section_secs_check;

ALTER TABLE public.mock_attempts
  ADD CONSTRAINT mock_attempts_section_secs_check CHECK (
    section_secs IS NULL
    OR (
      array_ndims(section_secs) = 1
      AND cardinality(section_secs) BETWEEN 2 AND 10
      AND array_position(section_secs, NULL) IS NULL
      AND 0 < ALL (section_secs)
      AND abs(extract(epoch FROM (expires_at - started_at)) - private.section_secs_total(section_secs)) < 1
    )
  );

COMMENT ON COLUMN public.mock_attempts.section_secs IS
  'Seconds per section, in order, when each subject has its own timer (SSC 2026). NULL = one clock.';
