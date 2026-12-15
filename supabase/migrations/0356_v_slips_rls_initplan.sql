-- 0356_v_slips_rls_initplan.sql
--
-- 0355 created v_slips' two access rules with a bare auth.uid(), which Postgres
-- evaluates once per row checked and which keeps the user_id key from being
-- used (TECH_DEBT_SPEC.md 3.2, migration 0218). This rewrites both to the
-- once-per-query form, (select auth.uid()). Same meaning: a student still reads
-- and deletes only their own slips.
--
-- Why a new migration and not an edit of 0355: 0355 was already applied on
-- prod, and migrations are append-only. tests/rls-auth-uid-initplan.test.ts
-- accepts an earlier bare rule only when a LATER migration rewrites it clean.

alter policy v_slips_select_own on public.v_slips
  using (user_id = (select auth.uid()));

alter policy v_slips_delete_own on public.v_slips
  using (user_id = (select auth.uid()));
