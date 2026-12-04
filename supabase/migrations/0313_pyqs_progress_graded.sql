-- 0313_pyqs_progress_graded.sql -- get_my_pyq_progress (0312) gains `graded`:
-- how many of the chapter's answered questions the student answered by
-- PICKING an option, so "% right" is right / graded (2026-12-04).
--
-- Why: answered counts every question_practiced row, and in the 30 days to
-- 2026-12-04 a third of them carried no verdict at all: 16,042 written
-- (subjective) reveals, 1,733 numeric, and 21% of MCQ answers revealed without
-- a pick. right / answered would show a board student 0% on chapters they
-- worked through, and call a chapter weak because it was read, not missed.
-- A self-mark ("Understood" / "Review later" on a written answer) is not a
-- grade and is not counted: "Understood" is not "right".
--
-- DROPPED AND RECREATED (the return type changes, which create or replace
-- cannot do). Nothing deployed calls it: its only callers are on the
-- unpushed PYQs branch. Same grants as 0312: authenticated only.

drop function if exists public.get_my_pyq_progress(public.question_kind, uuid);

create function public.get_my_pyq_progress(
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
  with per_q as (
    select
      a.ref_id,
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
  join public.questions q on q.id = p.ref_id::uuid
  where (p_exam_id is null or q.exam_id = p_exam_id)
    and q.visibility = 'PUBLIC'
    and q.question_kind = p_kind
  group by q.exam_id, q.chapter_id;
$$;

revoke execute on function public.get_my_pyq_progress(public.question_kind, uuid) from public, anon;
grant execute on function public.get_my_pyq_progress(public.question_kind, uuid) to authenticated;
