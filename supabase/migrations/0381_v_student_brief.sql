-- 0381_v_student_brief.sql
--
-- V knows the student (owner 2026-12-26; V_SPEC.md section 0, step 1). A
-- signed-in student's brief (lib/chat/studentBrief.ts) goes to V with every
-- message: their main exam and days left, their last 7 days against the 7
-- before, their last day, today, study time, weak and strong chapters (the
-- mastery map's bands), their latest mock, mistakes waiting in Fix, slips V
-- noted and their week plan. Built by code from the reads /me and V's "Your
-- day" card already make, through the student's own login; no new table, no
-- copy of anyone's activity.
--
-- Why: in the 28 days to 2026-12-26 about 1,240 signed-in students sent V
-- about 4,400 messages and V read a student's progress 14 times. V started
-- every chat knowing nothing about who it was talking to.
--
-- public.chat_settings.student_brief: 'off' | 'split' | 'on', edited at
--   /dashboard/chat. 'split' gives the brief to half of accounts (the
--   fourth-to-last character of the user id is odd), for experiment
--   v-student-brief; the readout recomputes the half in SQL. Off by default.
--
-- public.v_eval_cases.student_brief: a case's fixed brief, so npm run v:eval
--   can replay a student's situation (strong, weak in Maths, stopped
--   practising, nothing recorded...) through V's live code. Null = no brief.
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- student_brief, and a failed read falls back to the defaults, which switch
-- V's AI off for everyone. Additive: the deployed app never reads these
-- columns.

alter table public.chat_settings
  add column if not exists student_brief text not null default 'off';

alter table public.chat_settings
  drop constraint if exists chat_settings_student_brief_check;
alter table public.chat_settings
  add constraint chat_settings_student_brief_check check (student_brief in ('off', 'split', 'on'));

comment on column public.chat_settings.student_brief is
  'V knows the student (0381, lib/chat/studentBrief.ts): off, split (half of accounts by the user id''s fourth-to-last character, experiment v-student-brief) or on. Off by default.';

alter table public.v_eval_cases
  add column if not exists student_brief text;

alter table public.v_eval_cases
  drop constraint if exists v_eval_cases_student_brief_check;
alter table public.v_eval_cases
  add constraint v_eval_cases_student_brief_check check (student_brief is null or char_length(student_brief) between 1 and 4000);

comment on column public.v_eval_cases.student_brief is
  'The student brief this case gives V (0381), as lib/chat/studentBrief.ts writes it; null = none.';
