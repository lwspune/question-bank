-- 0297: email_sends kind 'answer_key'.
--
-- A one-off email carrying a sitting's answer key as a PDF to the students
-- preparing for that exam (scripts/email/send-answer-key.ts, pure core
-- src/lib/email/answerKey.ts). First use: the Homi Bhabha 2026-27 Std IX paper,
-- sent on the day of the exam (2026-11-28), before MSTA published its own key.
--
-- Why a kind of its own and not a reuse of 'welcome' or 'next_mock': the kind is
-- how every report, readout and cap reads email_sends, and the dedupe key
-- (answer_key:<paper>:<user>) means one email per student per paper ever, a rule
-- none of the existing kinds has.
--
-- Same shape as 0244: drop the CHECK and re-add it with the new value appended.

alter table public.email_sends drop constraint email_sends_kind_ck;
alter table public.email_sends add constraint email_sends_kind_ck
  check (kind in ('next_mock', 'first_mock', 'mock_report', 'due_nudge', 'welcome', 'answer_report', 'feedback_reply', 'parent_paid', 'answer_key'));
