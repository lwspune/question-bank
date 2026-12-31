-- 0401_v_lessons.sql
--
-- Study with V (owner, 2026-12-31, src/lib/study): a guided lesson of 10 or 20
-- minutes on one chapter the student is weak in. Check (3 quick questions),
-- Learn (only the ideas missed), Practise (questions on them), Fix (one old
-- mistake again), and one question on a later day.
--
-- 1. public.v_lessons: what the server picked for each lesson, never what the
--    student answered. Answers stay where they always go (step_check_answers,
--    user_activity), and the place in the lesson is worked out from them, so
--    stopping, coming back and changing phones need nothing saved. One open
--    lesson per student (a unique index), so two taps cannot start two.
--    RLS on with no policies: the server reads it for the signed-in student.
--
-- 2. chat_settings.study_lesson: the switch, at /dashboard/chat. Off until the
--    owner turns it on. Needs step_by_step, whose route keeps the quick checks.
--
-- 3. step_check_answers accepts surface 'study'.
--
-- 4. public.get_lesson_questions(chapter, concepts, topics): questions to
--    practise on, those using a check on the idea first, then its notes topic,
--    then the rest of the chapter. PostgREST cannot look inside the steps JSON.
--    Service role only.
--
-- APPLY BEFORE THE DEPLOY that reads it: readChatSettings selects study_lesson,
-- and a failed read falls back to the defaults, which switch V's AI off for
-- everyone. Additive: the deployed app reads none of it.

set local lock_timeout = '3s';

alter table public.chat_settings
  add column if not exists study_lesson boolean not null default false;

comment on column public.chat_settings.study_lesson is
  'Study with V: a guided lesson on a weak chapter, on Home and in V (0401, src/lib/study). Needs step_by_step. No AI call. Off by default.';

create table if not exists public.v_lessons (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  chapter_id  uuid not null references public.chapters (id) on delete cascade,
  minutes     smallint not null,
  -- [{ checkId, questionId, step, concept }]
  checks      jsonb not null,
  -- The concepts missed in the check; null until it is done.
  ideas       text[],
  -- [{ id, idea }]
  practice    jsonb not null default '[]'::jsonb,
  fix_id      uuid references public.questions (id) on delete set null,
  recall_id   uuid references public.questions (id) on delete set null,
  started_at  timestamptz not null default now(),
  learnt_at   timestamptz,
  finished_at timestamptz,
  -- Left for another lesson.
  dropped_at  timestamptz,
  constraint v_lessons_shape check (
    minutes in (10, 20)
    and jsonb_typeof(checks) = 'array' and jsonb_array_length(checks) between 1 and 5
    and jsonb_typeof(practice) = 'array' and jsonb_array_length(practice) <= 10
    and (ideas is null or cardinality(ideas) <= 5)
    and not (finished_at is not null and dropped_at is not null)
  )
);

create unique index if not exists v_lessons_one_open on public.v_lessons (user_id) where finished_at is null and dropped_at is null;
create index if not exists v_lessons_user_started on public.v_lessons (user_id, started_at desc);

alter table public.v_lessons enable row level security;
revoke all on public.v_lessons from anon, authenticated;

comment on table public.v_lessons is
  'Study with V lessons: what was picked, not what was answered (0401, src/lib/study). Service role only.';

alter table public.step_check_answers drop constraint step_check_answers_shape;
alter table public.step_check_answers add constraint step_check_answers_shape check (
  step between 0 and 11
  and kind in ('formula', 'property', 'definition', 'fact', 'calculation')
  and (concept is null or length(concept) <= 200)
  and pick between -1 and 2
  and (pick = -1) = (correct is null)
  and (seconds is null or seconds between 0 and 3600)
  and surface in ('bank', 'board', 'daily', 'drill', 'mock', 'guide', 'notes', 'basics', 'v_basics', 'v_check', 'back_basics', 'study')
  and who ~ '^(u:[0-9a-f-]{36}|d:[A-Za-z0-9_-]{16,40})$'
  and (user_id is null) = (who like 'd:%')
);

create or replace function public.get_lesson_questions(p_chapter uuid, p_concepts text[], p_topics text[])
returns table (question_id uuid, rank smallint, idea text, written boolean, difficulty text)
language sql
stable
security invoker
set search_path = ''
as $$
  with used as (
    select q.id,
           min(array_position(p_concepts, c.concept)) as at,
           bool_or(split_part(c.concept, '/', 1) = any (p_topics)) as on_topic
      from public.questions q
      join public.question_steps qs on qs.question_id = q.id
      cross join lateral jsonb_array_elements(qs.steps -> 'steps') as s
      join public.step_checks c on c.id::text = s.value -> 'check' ->> 'use' and c.chapter_id = p_chapter
     where q.chapter_id = p_chapter
       and q.visibility = 'PUBLIC'
       and jsonb_typeof(s.value -> 'check') = 'object'
       and (s.value -> 'check') ? 'use'
     group by q.id
  ), ranked as (
    select q.id,
           (case when u.at is not null then 0 when u.on_topic then 1 else 2 end)::smallint as rank,
           p_concepts[u.at] as idea,
           coalesce(q.question_format::text, 'mcq') = 'subjective' as written,
           q.difficulty::text as difficulty,
           q.question_kind::text = 'pyq' as pyq
      from public.questions q
      left join used u on u.id = q.id
     where q.chapter_id = p_chapter
       and q.visibility = 'PUBLIC'
       and coalesce(q.question_format::text, 'mcq') in ('mcq', 'subjective')
       and q.cancelled_note is null
  )
  select r.id, r.rank, r.idea, r.written, r.difficulty
    from ranked r
   order by r.rank, r.pyq desc, r.id
   limit 600
$$;

comment on function public.get_lesson_questions(uuid, text[], text[]) is
  'A chapter''s PUBLIC questions for Study with V: on the idea (0), its topic (1), the rest (2) (0401, src/lib/study). Service role only.';

revoke all on function public.get_lesson_questions(uuid, text[], text[]) from public, anon, authenticated;
grant execute on function public.get_lesson_questions(uuid, text[], text[]) to service_role;
