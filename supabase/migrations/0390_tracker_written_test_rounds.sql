-- 0390_tracker_written_test_rounds.sql
--
-- Written tests from nda-tracker graded in parts (owner, 2026-12-28; contract
-- nda-tracker CROSS_APP_SYNC.md section 4; runbook scripts/tracker-grade/README.md).
--
-- A teacher now sends a test's answer sheets in ROUNDS: whatever is uploaded
-- goes to us, the rest follows later, and the results reach students only when
-- the teacher publishes (a late sheet can follow a publish and be published
-- again). Each round is pulled, graded and sent on its own; a later round is
-- graded against the scheme the first round drew, because the tracker refuses
-- a round whose questions, marks or choices differ.
--
-- Two columns on tracker_written_tests:
--   scheme  the approved grading:offline scheme, stored at each send. The local
--           folder goes once the teacher's feedback is in (it holds scan
--           copies), so a late round pulled after that needs the scheme from
--           here: tracker-grade:pull writes it back as scheme.json.
--   rounds  one entry per round: { round, sheets, regrade, pulledAt, sentAt,
--           graded, unreadable }. `round` now means the tracker's latest round
--           pulled (it was 1 + the send-backs), and `sheet_count` every sheet
--           laid out for the test so far.
--
-- Existing rows when written: none graded yet (the lane had not run for real).
-- RLS unchanged: enabled, no policies, service role only.

alter table tracker_written_tests add column scheme jsonb;
alter table tracker_written_tests add column rounds jsonb not null default '[]'::jsonb
  check (jsonb_typeof(rounds) = 'array');

comment on column tracker_written_tests.round is 'The tracker''s latest round pulled for this test (graded in parts, 0390).';
comment on column tracker_written_tests.scheme is 'The approved grading:offline scheme, stored at each send; restored for a late round (0390).';
comment on column tracker_written_tests.rounds is 'One entry per round: { round, sheets, regrade, pulledAt, sentAt, graded, unreadable } (0390).';
