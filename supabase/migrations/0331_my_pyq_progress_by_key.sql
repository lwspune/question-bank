-- 0331: get_my_pyq_progress (0312, 0313) looks up only the questions the
-- student practised, by key, instead of walking the bank.
--
-- Why (db:health + /tech-debt queries, 2026-12-07): 843 MB a call, flagged
-- critical. Its join to questions filtered by `(p_exam_id is null or
-- q.exam_id = p_exam_id)`, which a plan made without the argument cannot use
-- an index for, and the student's practised set is estimated at one row, so
-- the plan walked every question (159k) and hash-joined: 130,454 buffers for
-- the heaviest student (3,677 questions practised), about the same for a
-- student with five. Production, force_generic_plan.
--
-- Now the practised set is materialised first and each question is read by
-- its primary key: 18,106 buffers for that student, and cost grows with what
-- a student practised, not with the bank. The result is the same: the same
-- rows, the same grouping and counts as 0313.
--
-- Same signature, return type and grants (authenticated only): CREATE OR
-- REPLACE keeps the grants.

create or replace function public.get_my_pyq_progress(
  p_kind public.question_kind,
  p_exam_id uuid default null
)
returns table (
  exam_id uuid,
  chapter_id uuid,
  answered integer,
  graded integer,
  "right" integer,
  last_at timestamptz
)
language sql
stable
security invoker
set search_path = public
as $$
  with per_q as materialized (
    select
      a.ref_id::uuid as question_id,
      (array_agg((a.metadata -> 'correct') = 'true'::jsonb order by a.created_at desc, a.id desc)
        filter (where a.metadata ? 'correct'))[1] as is_right,
      max(a.created_at) as last_at
    from public.user_activity a
    where a.user_id = auth.uid()
      and a.kind = 'question_practiced'
      and a.ref_kind = 'question'
      and a.ref_id ~ '^[0-9a-fA-F-]{36}$'
    group by a.ref_id
  )
  select
    q.exam_id,
    q.chapter_id,
    count(*)::integer,
    (count(*) filter (where p.is_right is not null))::integer,
    (count(*) filter (where p.is_right))::integer,
    max(p.last_at)
  from per_q p
  cross join lateral (
    select q.exam_id, q.chapter_id
      from public.questions q
     where q.id = p.question_id
       and (p_exam_id is null or q.exam_id = p_exam_id) -- residual: one row, already found by primary key
       and q.visibility = 'PUBLIC'
       and q.question_kind = p_kind
  ) q
  group by q.exam_id, q.chapter_id;
$$;
