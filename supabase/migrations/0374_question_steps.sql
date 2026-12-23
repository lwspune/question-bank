-- 0374_question_steps.sql
--
-- Step by step on the question card (owner 2026-12-23). A question's stored
-- solution written as 3 to 12 numbered steps; one to four of them wait behind a
-- quick check (three options and Skip) whose answer is what that step works
-- out. It is a third solution view beside Animated and Still, the one that
-- opens first where it exists, for signed-out students too. First for
-- Maharashtra HSC Class 12 and CBSE Class 12 Physics, Chemistry and
-- Mathematics: their worked solutions are long (about 12,600 questions), and
-- they are the two biggest audiences on the bank (about 700 students a month
-- on HSC 12 Physics alone).
--
-- The point is the data: every pick is kept with its step, concept and check
-- kind, so we can see which step of which chapter students get stuck on, per
-- student and, later, per class.
--
-- public.question_steps: one row per question, written by script only
--   (scripts/steps/apply.ts, service role) from agent drafts that passed
--   lib/steps/core buildStepSet. steps = {"steps": [{"text": "...", "check":
--   null | {"kind", "concept", "question", "options": [{"text", "why"} x3],
--   "right"}}]}. solution_hash = sha256 of the solution the steps were written
--   from: a set whose hash no longer matches the question's solution is not
--   served (an edited solution hides its stale steps). Readable for PUBLIC
--   questions by anyone, like the question itself.
--
-- public.step_check_answers: every pick, written only by POST /api/steps/answer
--   (service role; RLS on, no policies). One kept answer per person, question
--   and step a day (who = 'u:<user id>' signed in, 'd:<visitor id>' signed out:
--   the visitor counter's random browser id, qb_vid, 0318; nothing personal). correct is computed by
--   the route from the stored set, never taken from the browser; null on Skip.
--   A wrong pick by a signed-in student also writes a v_not_understood row
--   (surface step_check), so the question reaches the Review list, once per
--   question per day.
--
-- public.chat_settings.step_by_step: the switch, at /dashboard/chat, like
--   ask_how_card (0371). Off by default: switched on by the owner after the
--   push.
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- step_by_step, and a failed read falls back to the defaults, which switch V's
-- AI off for everyone. Additive: the deployed app never reads these tables.

alter table public.chat_settings
  add column if not exists step_by_step boolean not null default false;

comment on column public.chat_settings.step_by_step is
  'Step by step on the question card (0374, lib/steps): stored steps with quick checks, the first solution view where a question has them. Off by default.';

create table if not exists public.question_steps (
  question_id   uuid primary key references public.questions (id) on delete cascade,
  steps         jsonb not null,
  solution_hash text not null,
  checks        smallint not null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint question_steps_shape check (
    jsonb_typeof(steps) = 'object'
    and jsonb_typeof(steps -> 'steps') = 'array'
    and jsonb_array_length(steps -> 'steps') between 3 and 12
    and octet_length(steps::text) <= 20000
    and checks between 1 and 4
    and solution_hash ~ '^[0-9a-f]{64}$'
  )
);

comment on table public.question_steps is
  'Step by step on the question card (0374): a solution as numbered steps with quick checks. Written by scripts/steps/apply.ts only; served while solution_hash matches the solution.';

alter table public.question_steps enable row level security;

drop policy if exists question_steps_read_public on public.question_steps;
create policy question_steps_read_public on public.question_steps
  for select to anon, authenticated
  using (exists (select 1 from public.questions q where q.id = question_id and q.visibility = 'PUBLIC'));

create table if not exists public.step_check_answers (
  id            uuid primary key default gen_random_uuid(),
  question_id   uuid not null references public.questions (id) on delete cascade,
  step          smallint not null,
  solution_hash text not null,
  kind          text not null,
  concept       text,
  pick          smallint not null,
  correct       boolean,
  seconds       integer,
  surface       text not null,
  who           text not null,
  user_id       uuid references auth.users (id) on delete cascade,
  day           date not null,
  created_at    timestamptz not null default now(),
  constraint step_check_answers_shape check (
    step between 0 and 11
    and kind in ('formula', 'property', 'definition', 'fact', 'calculation')
    and (concept is null or length(concept) <= 200)
    and pick between -1 and 2
    and (pick = -1) = (correct is null)
    and (seconds is null or seconds between 0 and 3600)
    and surface in ('bank', 'board', 'daily', 'drill', 'mock', 'guide', 'notes')
    and who ~ '^(u:[0-9a-f-]{36}|d:[A-Za-z0-9_-]{16,40})$'
    and (user_id is null) = (who like 'd:%')
  )
);

comment on table public.step_check_answers is
  'Every pick on a step check (0374): which step of which chapter students get stuck on. Written by POST /api/steps/answer only (service role); one kept answer per who, question, step and day.';

create unique index if not exists step_check_answers_once_a_day
  on public.step_check_answers (question_id, step, who, day);

create index if not exists step_check_answers_question
  on public.step_check_answers (question_id, created_at);

create index if not exists step_check_answers_user
  on public.step_check_answers (user_id, created_at) where user_id is not null;

alter table public.step_check_answers enable row level security;
