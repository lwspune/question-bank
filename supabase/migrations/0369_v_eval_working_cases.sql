-- 0369_v_eval_working_cases.sql -- V's test cases can replay a student's working (2026-12-23).
--
-- Why: since 2026-12-15 the Ask V window asks "How did you get it?" after a wrong
-- pick, and V answers the working with a hidden "Slip: you ..." line that the
-- remember-slip experiment keeps (0355, lib/chat/rememberSlip.ts). Reading the
-- 19 working messages students typed by 2026-12-22 found 10 of the 14 kept
-- slips had no working behind them: the message was a request ("In Marathi
-- explain", "Short trick for average"), and V named a slip it could not have seen.
--
-- V's rule changes to answer such a message with "Slip: none", and the change
-- needs test cases that replay the message AS working, with slips on. The runner
-- (scripts/chat/eval/run.ts) already took these three fields from a local file;
-- here they become columns, so the cases live with the others in this table,
-- readable by the service role only, never in the public repository:
--
--   asked_working  the message is the student's working (replayed as the
--                  window sends it: tapTurnNote's working note)
--   ask_slip       V is asked for the hidden Slip line on it
--   asked_slip     Yes, same on a slip reminder: the slip the server would read
--
-- Defaults false / null, so every existing case replays exactly as before.

alter table public.v_eval_cases
  add column asked_working boolean not null default false,
  add column ask_slip boolean not null default false,
  add column asked_slip text check (asked_slip is null or char_length(asked_slip) between 1 and 160);

-- A Slip line is only asked for on working, and a reminder's slip has no working.
alter table public.v_eval_cases
  add constraint v_eval_cases_slip_needs_working check (not ask_slip or asked_working),
  add constraint v_eval_cases_one_slip_mode check (not (asked_working and asked_slip is not null));
