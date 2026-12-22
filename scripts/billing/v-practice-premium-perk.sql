-- AFTER PUSH of feat/v-practice-pass (2026-12-22): take V's line off the Premium Pass.
--
-- From that deploy the Practice Pass lifts V's hourly limit and its own card
-- quotes it ({vPassPerHour}, migration 0368), so Premium's typed line ("Ask V up
-- to 50 questions an hour (free accounts: 5 an hour)") repeats what "Everything
-- in the Practice Pass" already covers. Before the deploy it was still true and
-- the only V line on sale, so it stayed until now.
--
-- Run once, after the deploy is live (main checkout, SUPABASE_DB_URL):
--   psql "$SUPABASE_DB_URL" -X -v apply=1 -f scripts/billing/v-practice-premium-perk.sql
-- Without -v apply=1 it shows the result and rolls back. Re-running changes nothing.
-- A psql write does not clear the remembered price list: save any plan at
-- /dashboard/pricing afterwards (or wait a day) for /browse to show it.

\set ON_ERROR_STOP on
begin;
update public.plans
   set perks = array_remove(perks, 'Ask V up to 50 questions an hour (free accounts: 5 an hour)'), updated_at = now()
 where id in ('mock-pass-6m', 'mock-pass-gulf')
   and 'Ask V up to 50 questions an hour (free accounts: 5 an hour)' = any(perks);
select id, perks from public.plans where id in ('mock-pass-6m', 'mock-pass-gulf', 'practice-pass-6m', 'practice-pass-gulf') order by id;
\if :{?apply}
commit;
\else
rollback;
\endif
