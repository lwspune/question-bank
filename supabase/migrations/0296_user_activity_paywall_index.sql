-- 0296: an index over paywall events only, for /dashboard/sales (2026-11-28).
--
-- Why: one Sales page load runs 11 reads of public.user_activity's paywall
-- events (3 x sales_by_period, 8 x sales_funnel_students, migrations 0197-0200).
-- There are ~3,100 such events among ~217,000 rows, but no index starts with
-- `kind`, so each read walked the whole (user_id, kind, created_at) index and
-- then ~2,260 table pages: ~4,400 pages (~35 MB) per read, ~30-35 MB measured
-- per call in pg_stat_statements. Run 11 at once on the 2-core database, each
-- averaged ~455 ms. Over 2026-11-20..28 the page was ~4.6% of all database time.
--
-- What: a PARTIAL index (paywall events only), ordered by time, carrying every
-- column the two functions and the page's other paywall reads use (user_id,
-- ref_id, metadata), so a read is an index-only scan of a few pages and never
-- touches the table. Paywall metadata is small (~60-150 bytes), so the index
-- is ~0.5 MB.
--
-- Cost: one more index write per paywall event (a few hundred a day). Built
-- without CONCURRENTLY because migrations run in a transaction; the build
-- reads the 109 MB table once (about a second), briefly holding back inserts
-- into user_activity, whose writer is best-effort.
--
-- Rejected: an expression index on (metadata->>'step') -- Postgres cannot do
-- an index-only scan through an expression, so it would still read the table;
-- caching the page for 5 minutes -- the request log showed ~1 load in 10
-- within 5 minutes of the one before, so it would save almost nothing.
--
-- Additive: nothing changes what any query returns.
-- Rollback: DROP INDEX public.user_activity_paywall_time_idx;

CREATE INDEX IF NOT EXISTS user_activity_paywall_time_idx
  ON public.user_activity (created_at)
  INCLUDE (user_id, ref_id, metadata)
  WHERE kind = 'paywall_event';
