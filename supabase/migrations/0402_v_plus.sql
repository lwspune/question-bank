-- V+ (0402, 2027-01-01): a personal tutor that knows one student idea by idea
-- and leads the lesson. src/lib/plus holds the rules; this holds who has it,
-- what each lesson picked, and every tap in it.
--
-- WHY its own tables and its own switch (v_plus_members.active), not a column
-- on chat_settings: V reads every column of that row, so a column missing in
-- production turns V off for everyone. With this migration not applied, /plus
-- is simply not found.
--
-- WHY every tap is kept (v_plus_events) and not only the first answer: the
-- student this was built on often taps through the options until one is right
-- (five picks in 60 seconds). The order and speed of the tries say whether a
-- right answer was known or guessed, and nothing else on the site keeps them.
--
-- WHY an idea's state is NOT stored: it is worked out from the answers each
-- time (lib/plus/ideas.ts), so it can never disagree with them.
--
-- Service role only: RLS is on with no policy, and the pages check the member
-- row for the signed-in user before any read. New objects only, so it is safe
-- for the deployed app.

create table public.v_plus_members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  exam_id uuid not null references public.exams (id),
  -- The subjects of the paper they sit (PCM or PCB).
  subjects text[] not null check (cardinality(subjects) between 1 and 6),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.v_plus_lessons (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  chapter_id uuid not null references public.chapters (id) on delete cascade,
  idea text not null check (length(idea) between 3 and 200),
  -- [{ questionId, idea }]: ideas from earlier days, asked first.
  recall jsonb not null default '[]' check (jsonb_typeof(recall) = 'array' and jsonb_array_length(recall) <= 2),
  -- [{ checkId, questionId, step, idea }]
  checks jsonb not null default '[]' check (jsonb_typeof(checks) = 'array' and jsonb_array_length(checks) <= 3),
  planned_at timestamptz,
  gap text check (gap is null or length(gap) between 3 and 200),
  questions uuid[] not null default '{}' check (cardinality(questions) <= 3),
  taught_at timestamptz,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  dropped_at timestamptz,
  constraint v_plus_lessons_order check (
    (planned_at is not null or (gap is null and cardinality(questions) = 0 and finished_at is null))
    and (taught_at is null or gap is not null)
    and not (finished_at is not null and dropped_at is not null)
  )
);
create unique index v_plus_lessons_one_open on public.v_plus_lessons (user_id) where finished_at is null and dropped_at is null;
create index v_plus_lessons_user on public.v_plus_lessons (user_id, started_at desc);

create table public.v_plus_events (
  id bigint generated always as identity primary key,
  lesson_id uuid not null references public.v_plus_lessons (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  -- pick: an option of a question. how: what they said after the second wrong
  -- one. check: a quick question (correct null = skipped).
  kind text not null check (kind in ('pick', 'how', 'check')),
  -- The question, or the step_checks row.
  ref uuid not null,
  label text check (label is null or label ~ '^[A-F]$'),
  correct boolean,
  reason text check (reason is null or reason in ('start', 'formula', 'slip', 'misread', 'guessed')),
  note text check (note is null or length(note) between 1 and 500),
  seconds integer check (seconds is null or seconds between 0 and 3600),
  created_at timestamptz not null default now(),
  constraint v_plus_events_shape check (
    case kind
      when 'pick' then label is not null and correct is not null and reason is null and note is null
      when 'how' then reason is not null and label is null and correct is null
      else label is null and reason is null and note is null
    end
  )
);
-- A double tap is one tap.
create unique index v_plus_events_pick on public.v_plus_events (lesson_id, ref, label) where kind = 'pick';
create unique index v_plus_events_once on public.v_plus_events (lesson_id, kind, ref) where kind <> 'pick';
create index v_plus_events_user on public.v_plus_events (user_id, created_at desc);

alter table public.v_plus_members enable row level security;
alter table public.v_plus_lessons enable row level security;
alter table public.v_plus_events enable row level security;
revoke all on public.v_plus_members, public.v_plus_lessons, public.v_plus_events from anon, authenticated;

comment on table public.v_plus_members is 'Who has V+ (0402, src/lib/plus). Service role only.';
comment on table public.v_plus_lessons is 'V+ lessons: what was picked, not what was answered (0402). Service role only.';
comment on table public.v_plus_events is 'Every tap in a V+ lesson, in order (0402). Service role only.';

-- One jsonb value each: an exam has more ideas, and a student more answers,
-- than the 1,000 rows a plain read returns.

create function public.get_v_plus_catalog(p_exam uuid)
returns jsonb
language sql stable security invoker set search_path = ''
as $$
  with qs as (
    select q.id, q.chapter_id, q.pyq_year, q.pyq_note,
           q.question_kind::text = 'pyq' as pyq,
           coalesce(q.question_format::text, 'mcq') = 'mcq' and q.cancelled_note is null as usable
      from public.questions q
     where q.exam_id = p_exam and q.visibility = 'PUBLIC'
  ), names as (
    select k.concept, min(k.concept_name) as name
      from public.step_checks k
     where k.concept_name is not null and k.retired_at is null
     group by k.concept
  ), ideas as (
    select t.subtopic_slug || '/' || t.concept_slug as idea, qs.chapter_id,
           count(*) filter (where qs.pyq) as pyq, count(*) filter (where qs.usable) as usable
      from qs join public.question_concept_tags t on t.question_id = qs.id
     group by 1, 2
  )
  select jsonb_build_object(
    'papers', (
      select coalesce(jsonb_object_agg(p.name, p.n), '{}'::jsonb) from (
        select s.name, count(distinct (qs.pyq_year, qs.pyq_note)) as n
          from qs join public.chapters c on c.id = qs.chapter_id join public.subjects s on s.id = c.subject_id
         where qs.pyq group by s.name) p),
    'ideas', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'idea', i.idea, 'name', n.name, 'chapterId', i.chapter_id, 'chapter', c.name, 'subject', s.name,
               'pyq', i.pyq, 'usable', i.usable) order by s.name, c.name, i.idea), '[]'::jsonb)
        from ideas i
        join public.chapters c on c.id = i.chapter_id
        join public.subjects s on s.id = c.subject_id
        left join names n on n.concept = i.idea)
  )
$$;

create function public.get_v_plus_history(p_user uuid, p_exam uuid)
returns jsonb
language sql stable security invoker set search_path = ''
as $$
  with raw as (
    -- Mock answers are read from the attempts below, where right ones are kept too.
    -- (ref_id is text: a question's is its uuid.)
    select a.ref_id::uuid as question_id, a.created_at as at,
           case a.kind when 'answer_wrong' then false when 'answer_correct' then true
                       when 'question_practiced' then (a.metadata ->> 'correct')::boolean end as correct
      from public.user_activity a
     where a.user_id = p_user and a.ref_kind = 'question' and a.ref_id ~ '^[0-9a-f-]{36}$'
       and not (coalesce(a.metadata, '{}'::jsonb) ? 'mockId')
    union all
    select x.question_id, coalesce(m.submitted_at, m.expires_at),
           case when x.selected_label is null then null
                else exists (select 1 from public.options o where o.question_id = x.question_id and o.is_correct and o.label::text = x.selected_label) end
      from public.mock_attempts m join public.attempt_answers x on x.attempt_id = m.id
     where m.user_id = p_user and m.status <> 'in_progress'
  )
  select jsonb_build_object(
    'answers', (
      select coalesce(jsonb_agg(jsonb_build_object(
               'idea', t.subtopic_slug || '/' || t.concept_slug, 'questionId', r.question_id, 'at', r.at, 'correct', r.correct) order by r.at), '[]'::jsonb)
        from raw r
        join public.questions q on q.id = r.question_id and q.exam_id = p_exam and q.cancelled_note is null
        join public.question_concept_tags t on t.question_id = q.id),
    'checks', (
      select coalesce(jsonb_agg(jsonb_build_object('idea', c.idea, 'at', c.at, 'correct', c.correct) order by c.at), '[]'::jsonb) from (
        select s.concept as idea, s.created_at as at, s.correct
          from public.step_check_answers s where s.user_id = p_user and s.concept is not null
        union all
        select k.concept, e.created_at, e.correct
          from public.v_plus_events e join public.step_checks k on k.id = e.ref
         where e.user_id = p_user and e.kind = 'check' and k.concept is not null) c)
  )
$$;

-- Questions on these ideas the student has never met, past papers first.
create function public.get_v_plus_fresh(p_user uuid, p_exam uuid, p_ideas text[])
returns table (question_id uuid, idea text, difficulty text)
language sql stable security invoker set search_path = ''
as $$
  with seen as materialized (
    select a.ref_id as id from public.user_activity a where a.user_id = p_user and a.ref_kind = 'question' and a.ref_id is not null
    union
    select x.question_id::text from public.mock_attempts m join public.attempt_answers x on x.attempt_id = m.id where m.user_id = p_user
  )
  select f.id, f.idea, f.difficulty from (
    select q.id, t.subtopic_slug || '/' || t.concept_slug as idea, q.difficulty::text as difficulty,
           row_number() over (partition by t.subtopic_slug, t.concept_slug
                              order by (q.question_kind::text = 'pyq') desc, q.pyq_year desc nulls last, q.id) as at
      from public.question_concept_tags t
      join public.questions q on q.id = t.question_id
     where t.subtopic_slug = any (select split_part(i, '/', 1) from unnest(p_ideas) i)
       and t.subtopic_slug || '/' || t.concept_slug = any (p_ideas)
       and q.exam_id = p_exam and q.visibility = 'PUBLIC' and q.cancelled_note is null
       and coalesce(q.question_format::text, 'mcq') = 'mcq'
       and exists (select 1 from public.options o where o.question_id = q.id and o.is_correct)
       and not exists (select 1 from seen where seen.id = q.id::text)
  ) f where f.at <= 40
$$;

-- Questions on one idea whose steps ask shared quick questions: the ones the
-- student got wrong first, since what those rest on is where the gap is.
create function public.get_v_plus_hosts(p_user uuid, p_exam uuid, p_idea text)
returns table (question_id uuid)
language sql stable security invoker set search_path = ''
as $$
  select q.id
    from public.question_concept_tags t
    join public.questions q on q.id = t.question_id
    join public.question_steps s on s.question_id = q.id
    left join lateral (
      select max(a.created_at) as at from public.user_activity a
       where a.user_id = p_user and a.ref_id = q.id::text and a.kind = 'answer_wrong') w on true
   where t.subtopic_slug = split_part(p_idea, '/', 1) and t.concept_slug = split_part(p_idea, '/', 2)
     and q.exam_id = p_exam and q.visibility = 'PUBLIC'
     and jsonb_path_exists(s.steps, '$.steps[*].check.use')
   order by w.at desc nulls last,
            jsonb_array_length(jsonb_path_query_array(s.steps, '$.steps[*].check.use')) desc, q.id
   limit 8
$$;

revoke all on function public.get_v_plus_catalog(uuid), public.get_v_plus_history(uuid, uuid),
  public.get_v_plus_fresh(uuid, uuid, text[]), public.get_v_plus_hosts(uuid, uuid, text) from public, anon, authenticated;
grant execute on function public.get_v_plus_catalog(uuid), public.get_v_plus_history(uuid, uuid),
  public.get_v_plus_fresh(uuid, uuid, text[]), public.get_v_plus_hosts(uuid, uuid, text) to service_role;
