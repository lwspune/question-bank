-- 0349: prerequisite links ACROSS Learn chapters (knowledge-graph pilot, 2026-12-12).
--
-- Why: the pilot diagnoses a wrong NDA answer by walking DOWN a prerequisite graph of Learn
-- concepts (e.g. Double angles -> The fundamental identities -> Class 10 "The three
-- identities" -> Class 9 "Relations among the ratios"). Concept Ladder's graph
-- (learn_concept_prereqs, 0192) stops at the chapter edge by design: its trigger refuses a
-- prerequisite in another chapter. The steps between classes are exactly the ones a student
-- falls through, so this table holds them.
--
-- Why a separate table and not a relaxed 0192 trigger: learn_seed_chapter REPLACES a
-- chapter's in-chapter edge set on every re-import (delete + insert), so a cross edge stored
-- there would be wiped by the next `learn:import`. Cross edges are ours, not Concept Ladder's.
--
-- Rules the DB enforces (tests/learn-cross-prereqs.integration.test.ts):
--  - a cross link joins two DIFFERENT chapters;
--  - no cycle across BOTH tables. The check runs on a cross insert AND (redefined below) on an
--    in-chapter insert, because a re-import's in-chapter edge can close a loop that runs out
--    of the chapter and back through two cross links;
--  - ON DELETE RESTRICT: a re-import that drops a concept a cross link names FAILS, rather
--    than cascading the link away unseen. Concept ids are stable across re-imports (the seed
--    upserts on chapter + code), so only a real removal trips it; then fix the link first.
--
-- Rejected: keying links by (chapter slug, code) text instead of ids. It survives a removal
-- silently, which is the failure we want loud. The pilot data file keeps the titles too, and
-- `npm run diagnose:smoke` compares them with the DB, which catches a code re-numbered to a
-- different concept (something no FK can see).
--
-- Access: server-only like every Learn content table: RLS on, no policies, no API grants.

create table public.learn_concept_cross_prereqs (
  concept_id uuid not null references public.learn_concepts (id) on delete restrict,
  prereq_id uuid not null references public.learn_concepts (id) on delete restrict,
  created_at timestamptz not null default now(),
  primary key (concept_id, prereq_id),
  constraint learn_concept_cross_prereqs_no_self_loop check (concept_id <> prereq_id)
);

create index learn_concept_cross_prereqs_prereq_idx on public.learn_concept_cross_prereqs (prereq_id);

-- Every concept reachable from p_concept through either table.
create function public.learn_concept_ancestors_all(p_concept uuid)
returns table (id uuid)
language sql stable
set search_path = ''
as $$
  with recursive edges as (
    select cp.concept_id, cp.prereq_id from public.learn_concept_prereqs cp
    union all
    select xp.concept_id, xp.prereq_id from public.learn_concept_cross_prereqs xp
  ), up as (
    select e.prereq_id as id from edges e where e.concept_id = p_concept
    union
    select e.prereq_id from edges e join up on e.concept_id = up.id
  )
  select id from up;
$$;

create function public.learn_concept_cross_prereqs_check() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (select chapter_id from public.learn_concepts where id = new.concept_id)
     = (select chapter_id from public.learn_concepts where id = new.prereq_id) then
    raise exception 'a prerequisite in the same chapter belongs in learn_concept_prereqs (Concept Ladder)';
  end if;
  if new.concept_id in (select a.id from public.learn_concept_ancestors_all(new.prereq_id) a) then
    raise exception 'prerequisite cycle: % would depend on itself', new.concept_id;
  end if;
  return new;
end;
$$;

create trigger learn_concept_cross_prereqs_check
  before insert or update on public.learn_concept_cross_prereqs
  for each row execute function public.learn_concept_cross_prereqs_check();

-- The in-chapter check (0192), now looking for cycles across both tables. The same-chapter
-- rule and both messages are unchanged, so the importer and its tests behave as before
-- whenever no cross link is involved.
create or replace function public.learn_concept_prereqs_check() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (select chapter_id from public.learn_concepts where id = new.concept_id)
     is distinct from (select chapter_id from public.learn_concepts where id = new.prereq_id) then
    raise exception 'prerequisite must be in the same chapter';
  end if;
  -- Adding concept <- prereq closes a cycle if concept is already an ancestor of prereq.
  if new.concept_id in (select a.id from public.learn_concept_ancestors_all(new.prereq_id) a) then
    raise exception 'prerequisite cycle: % would depend on itself', new.concept_id;
  end if;
  return new;
end;
$$;

alter table public.learn_concept_cross_prereqs enable row level security;
revoke all on public.learn_concept_cross_prereqs from anon, authenticated;
revoke all on function public.learn_concept_ancestors_all(uuid) from public, anon, authenticated;
revoke all on function public.learn_concept_cross_prereqs_check() from public, anon, authenticated;
grant execute on function public.learn_concept_ancestors_all(uuid) to service_role;
