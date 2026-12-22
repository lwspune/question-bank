-- feat/v-practice-pass (2026-12-22): apply migration 0368 to production and add
-- the Practice Pass's V perk. Safe BEFORE the push: 0368 only adds two keys to
-- free_limits(), and the live code hides a perk naming a placeholder it does not
-- know, so the new perk appears by itself once the deploy is live.
--
-- Run once from the main checkout (SUPABASE_DB_URL):
--   psql "$SUPABASE_DB_URL" -X -v apply=1 -f scripts/billing/v-practice-perk.sql
-- Without -v apply=1 it shows the result and rolls back. Re-running changes nothing.
-- Then, AFTER PUSH: scripts/billing/v-practice-premium-perk.sql.

\set ON_ERROR_STOP on
begin;
\i supabase/migrations/0368_v_limits_in_free_limits.sql
insert into supabase_migrations.schema_migrations (version, name) values ('20261222230000', '0368_v_limits_in_free_limits') on conflict do nothing;
-- The Practice Pass's V perk (both rows: India Rs 199, Gulf Rs 399), added once.
update public.plans
   set perks = perks || array['Ask V up to {vPassPerHour} questions an hour (free: {vFreePerHour} an hour)'], updated_at = now()
 where id in ('practice-pass-6m', 'practice-pass-gulf')
   and not ('Ask V up to {vPassPerHour} questions an hour (free: {vFreePerHour} an hour)' = any(perks));
select id, array_length(perks, 1) n_perks, perks[array_length(perks, 1)] last_perk from public.plans where id in ('practice-pass-6m', 'practice-pass-gulf', 'mock-pass-6m', 'mock-pass-gulf') order by id;
select public.free_limits() ->> 'vFreePerHour' v_free, public.free_limits() ->> 'vPassPerHour' v_pass, public.free_limits() ->> 'reveals' reveals;
\if :{?apply}
commit;
\else
rollback;
\endif
