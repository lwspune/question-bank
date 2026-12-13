-- 0352: "Find what's missing" runs may start from the question bank and the /board reader.
--
-- 0351 allowed a run to start only from mock review ('mock') or /drill ('drill'). The owner
-- (2026-12-13) put the button under a wrong answer in all four places a student answers a bank
-- question, for every subject: mock review, /drill, the question bank (/browse, /questions)
-- and the /board reader. `source` records which one, for the readout (did the button help where
-- it was tapped?), so the CHECK widens to 'bank' and 'board'.
--
-- Widening only: every existing row ('mock' or 'drill') still passes, so the new constraint is
-- added VALIDATED in the same statement, no backfill. The column stays NOT NULL.
--
-- Rejected: dropping the CHECK and trusting the route's zod enum (lib/diagnose/run.ts
-- DIAGNOSE_SOURCES). The table is written by the server only, but a script or a psql repair
-- writes it too, and data rules live in the database here (CLAUDE.md "Backend Integrity").

alter table public.diagnose_runs
  drop constraint diagnose_runs_source_check,
  add constraint diagnose_runs_source_check check (source in ('mock', 'drill', 'bank', 'board'));
