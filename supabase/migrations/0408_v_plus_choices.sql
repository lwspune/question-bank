-- V+ Stage 6 (0408, 2027-01-01): what the student puts in the plan and takes
-- out of it (V_PLUS_SPEC.md section 4, src/lib/plus/choice.ts). The rest of the
-- plan is still worked out each time from their answers.
--
-- One row an idea: 'in' = V+ takes it up before anything else, until a lesson
-- on it has ended since; 'out' = V+ leaves it alone until they put it back
-- (the row is deleted). Only the idea and the moment are kept, never what they
-- wrote.
--
-- WHY no delete when a lesson ends: it is worked out from the lessons, so a
-- lesson dropped halfway leaves the idea in the plan.
--
-- A new table, and the code reads a missing one as "nothing chosen", so this is
-- safe in either order with the deploy.

create table public.v_plus_choices (
  user_id uuid not null references auth.users (id) on delete cascade,
  -- "<notes topic slug>/<concept slug>", as in v_plus_lessons.
  idea text not null check (length(idea) between 3 and 300),
  choice text not null check (choice in ('in', 'out')),
  created_at timestamptz not null default now(),
  primary key (user_id, idea)
);

alter table public.v_plus_choices enable row level security;
revoke all on public.v_plus_choices from anon, authenticated;

comment on table public.v_plus_choices is 'Ideas a V+ student put in their plan or took out of it (0408). Service role only.';
