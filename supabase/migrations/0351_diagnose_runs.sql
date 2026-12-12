-- 0351: diagnose_runs, one "Find what's missing" run after a wrong answer (knowledge-graph
-- pilot, phase 2, 2026-12-12).
--
-- Why: after a wrong NDA Trigonometric Identities answer (mock review or /drill) a student may
-- tap "Find what's missing" and answer up to 3 short Learn questions; the engine
-- (src/lib/diagnose/) walks down the prerequisite graph (0349) and names the most basic skill
-- they are missing, or says their basics look fine, or that it is not sure. A run spans
-- several requests, so its state lives here: the skills of the missed question, the earlier
-- answers it read (a snapshot, so a run is reproducible and later answers cannot shift it
-- halfway), the probes answered, the question being asked now, and the verdict.
--
-- Why not user_activity: a run is a small state machine updated in place (the question
-- pending, then the next), not an append-only event; and the readout needs its verdict and
-- whether the lesson was opened, per run.
--
-- Why probe answers do NOT go to learn_attempts (owner, 2026-12-12, "keep separate"): a probe
-- is a diagnosis, not practice the student chose; counting it towards Learn mastery would move
-- their lesson progress behind their back. The probe is graded by learn_check_answer, which
-- writes nothing.
--
-- Rules the DB enforces (tests/diagnose-runs.integration.test.ts):
--  - source is 'mock' or 'drill'; the missed question needs 1-8 skills;
--  - at most 3 probes answered (the engine's budget), stored as a JSON array;
--  - a verdict exactly when finished; an open run has a question pending, a finished one none;
--  - one OPEN run per student and question (a partial unique index): a double tap or two tabs
--    resume the same run instead of starting two. A finished run may be followed by another.
--
-- pending_item ON DELETE SET NULL: a Learn re-import that removes the item being asked must
-- not fail on an old run's pointer; the open-run check then refuses the delete only while
-- that run is open, which the route closes on its next request anyway. In practice items are
-- upserted by code and never removed.
--
-- Access: a student reads their own runs (the verdict card can be shown again); every write
-- is the server's (service role), so a browser cannot write itself a verdict.

create table public.diagnose_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id uuid not null references public.questions (id) on delete cascade,
  source text not null constraint diagnose_runs_source_check check (source in ('mock', 'drill')),
  direct_skills text[] not null
    constraint diagnose_runs_direct_skills_check check (cardinality(direct_skills) between 1 and 8),
  history jsonb not null default '[]'::jsonb
    constraint diagnose_runs_history_array check (jsonb_typeof(history) = 'array'),
  probes jsonb not null default '[]'::jsonb
    constraint diagnose_runs_probes_check check (jsonb_typeof(probes) = 'array' and jsonb_array_length(probes) <= 3),
  pending_item uuid references public.learn_items (id) on delete set null,
  pending_skill text,
  verdict jsonb,
  created_at timestamptz not null default now(),
  finished_at timestamptz,
  lesson_opened_at timestamptz,
  constraint diagnose_runs_verdict_when_finished check ((verdict is null) = (finished_at is null)),
  constraint diagnose_runs_pending_when_open check (
    case when finished_at is null
      then pending_item is not null and pending_skill is not null
      else pending_item is null and pending_skill is null
    end
  )
);

create unique index diagnose_runs_one_open_idx on public.diagnose_runs (user_id, question_id) where finished_at is null;
create index diagnose_runs_user_idx on public.diagnose_runs (user_id, created_at desc);
create index diagnose_runs_question_idx on public.diagnose_runs (question_id);
create index diagnose_runs_pending_item_idx on public.diagnose_runs (pending_item) where pending_item is not null;

alter table public.diagnose_runs enable row level security;
revoke all on public.diagnose_runs from anon, authenticated;
grant select on public.diagnose_runs to authenticated;
create policy diagnose_runs_own on public.diagnose_runs for select to authenticated
  using (user_id = (select auth.uid()));
