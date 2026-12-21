-- 0362_drop_growth_snapshot_7.sql
--
-- STEP 2 OF 2 of 0361. The practice-first readout left /dashboard/growth in
-- 0361, which added a FIVE-argument get_growth_snapshot beside 0340's
-- SEVEN-argument one so the deploy could land without breaking either side.
-- The push that switched the code to five arguments went live on 2026-12-21
-- (main b020a9d94, AWS run 50751852320), so nothing calls the seven-argument
-- version any more: drop it.
--
-- Guard: refuse to drop unless the five-argument version is in place, so a
-- replay on a database missing 0361 fails loudly instead of leaving the page
-- with no function at all.

SET lock_timeout = '5s';

DO $$
BEGIN
  IF to_regprocedure('public.get_growth_snapshot(integer, text[], timestamptz, text, text)') IS NULL THEN
    RAISE EXCEPTION '0362: the five-argument get_growth_snapshot (0361) is missing; not dropping the seven-argument one';
  END IF;
END
$$;

DROP FUNCTION IF EXISTS public.get_growth_snapshot(integer, text[], timestamptz, text[], timestamptz, text, text);
