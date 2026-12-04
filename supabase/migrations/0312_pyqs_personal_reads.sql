-- 0312_pyqs_personal_reads.sql -- the PYQs pages, personal (2026-12-04, owner:
-- "thats the most viewed tab. it needs personalisation. we have 50+ exams.
-- students will be lost"). Read-only functions; no table, no write.
--
-- 1. get_chapter_topic_page / get_chapter_topic_more (0311) gain a YEAR RANGE,
--    p_year_from and p_year_to (both inclusive, NULL = open). The chapter page
--    offers All years · Last 5 · Last 3 · the latest year: on 2026-12-04, 86
--    of the 237 signed-in students on /browse used its year filter, the most
--    used filter there, nearly all for the latest papers. With a range set, a
--    row with no year (practice) is left out, and a topic with nothing in the
--    range is not returned. topic_count counts inside the range.
--    DROPPED AND RECREATED, not overloaded: two functions of one name with
--    defaults make PostgREST's choice ambiguous. Nothing deployed calls them
--    yet (0311's callers are on the unpushed PYQs branch), and the new
--    parameters default to NULL, so a call without them reads as before.
--
-- 2. get_my_pyq_progress(p_kind, p_exam_id): 0311's get_my_chapter_progress
--    plus WHEN (last_at, the student's latest answer in the chapter) and the
--    exam, for one exam or, with p_exam_id NULL, every exam: the PYQs home
--    shows each of the student's exams with where they left off, and the exam
--    page's "Continue" comes from the latest answer on ANY device (owner,
--    2026-12-04). get_my_chapter_progress stays until its callers move.
--
-- 3. get_my_chapter_answers(p_chapter_id, p_kind): per question of one
--    chapter the student answered, their LATEST GRADED answer (is_right, and
--    the option chosen), NULL for both when they only ever revealed it; and
--    the time of their latest answer of any kind. Marks the cards ✓ / ✗,
--    counts each topic, finds the first unfinished topic, and lets "Show
--    more" skip what they have done.
--
--    Both personal reads: auth.uid(), no user parameter; SECURITY INVOKER
--    keeps user_activity's own-row RLS on too; PUBLIC rows of the kind asked
--    for only; granted to authenticated only. Same one-pass shape as 0311
--    (ordered, filtered array_agg), which measured 76-99 ms for the heaviest
--    student (~4,000 activity rows).
--
-- 4. get_exam_pick_counts(): how many students chose each exam
--    (student_profiles.target_exams), by stage (NULL = no stage). The exam
--    picker's "Class 12 students mostly pick" order, for the 1,279 of 3,451
--    active students with no exam on their profile. Totals over EVERY
--    profile, so it is granted to service_role only: the page reads it on the
--    server and caches the order for a day. Staff are left out.

drop function if exists public.get_chapter_topic_page(uuid, public.question_kind, integer);
drop function if exists public.get_chapter_topic_more(uuid, public.question_kind, uuid, integer, integer);

create function public.get_chapter_topic_page(
  p_chapter_id uuid,
  p_kind public.question_kind,
  p_per_topic integer,
  p_year_from integer default null,
  p_year_to integer default null
)
returns table (
  subtopic_id uuid,
  subtopic_name text,
  subtopic_order integer,
  topic_count integer,
  question_id uuid,
  rn integer
)
language sql
stable
security invoker
set search_path = public
as $$
  with ranked as (
    select
      q.subtopic_id as sid,
      q.id as qid,
      row_number() over (
        partition by q.subtopic_id
        order by
          q.pyq_year desc nulls last,
          array_position(
            array['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'],
            lower(left(btrim(q.pyq_month), 3))
          ) desc nulls last,
          q.created_at desc,
          q.source_row asc nulls last,
          q.id
      ) as n_rank,
      count(*) over (partition by q.subtopic_id) as n_topic
    from public.questions q
    where q.chapter_id = p_chapter_id
      and q.visibility = 'PUBLIC'
      and q.question_kind = p_kind
      and (p_year_from is null or q.pyq_year >= p_year_from)
      and (p_year_to is null or q.pyq_year <= p_year_to)
  )
  select
    r.sid,
    s.name,
    s.order_index,
    r.n_topic::integer,
    r.qid,
    r.n_rank::integer
  from ranked r
  left join public.subtopics s on s.id = r.sid
  where r.n_rank <= least(greatest(coalesce(p_per_topic, 1), 1), 14)
  order by r.sid nulls last, r.n_rank;
$$;

grant execute on function public.get_chapter_topic_page(uuid, public.question_kind, integer, integer, integer) to anon, authenticated;

create function public.get_chapter_topic_more(
  p_chapter_id uuid,
  p_kind public.question_kind,
  p_subtopic_id uuid,
  p_offset integer,
  p_limit integer,
  p_year_from integer default null,
  p_year_to integer default null
)
returns table (
  question_id uuid,
  rn integer
)
language sql
stable
security invoker
set search_path = public
as $$
  with ranked as (
    select
      q.id as qid,
      row_number() over (
        order by
          q.pyq_year desc nulls last,
          array_position(
            array['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'],
            lower(left(btrim(q.pyq_month), 3))
          ) desc nulls last,
          q.created_at desc,
          q.source_row asc nulls last,
          q.id
      ) as n_rank
    from public.questions q
    where q.chapter_id = p_chapter_id
      and q.visibility = 'PUBLIC'
      and q.question_kind = p_kind
      and q.subtopic_id is not distinct from p_subtopic_id
      and (p_year_from is null or q.pyq_year >= p_year_from)
      and (p_year_to is null or q.pyq_year <= p_year_to)
  ),
  bounds as (
    select
      greatest(coalesce(p_offset, 0), 0) as lo,
      least(greatest(coalesce(p_limit, 1), 1), 20) as size
  )
  select r.qid, r.n_rank::integer
  from ranked r, bounds b
  where r.n_rank > b.lo
    and r.n_rank <= b.lo + b.size
  order by r.n_rank;
$$;

grant execute on function public.get_chapter_topic_more(uuid, public.question_kind, uuid, integer, integer, integer, integer) to anon, authenticated;

create function public.get_my_pyq_progress(
  p_kind public.question_kind,
  p_exam_id uuid default null
)
returns table (
  exam_id uuid,
  chapter_id uuid,
  answered integer,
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

create function public.get_my_chapter_answers(
  p_chapter_id uuid,
  p_kind public.question_kind
)
returns table (
  question_id uuid,
  subtopic_id uuid,
  is_right boolean,
  chose text,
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
      (array_agg(a.metadata ->> 'chose' order by a.created_at desc, a.id desc)
        filter (where a.metadata ? 'correct'))[1] as chose,
      max(a.created_at) as last_at
    from public.user_activity a
    where a.user_id = auth.uid()
      and a.kind = 'question_practiced'
      and a.ref_kind = 'question'
      and a.ref_id ~ '^[0-9a-fA-F-]{36}$'
    group by a.ref_id
  )
  select q.id, q.subtopic_id, p.is_right, p.chose, p.last_at
  from per_q p
  join public.questions q on q.id = p.ref_id::uuid
  where q.chapter_id = p_chapter_id
    and q.visibility = 'PUBLIC'
    and q.question_kind = p_kind;
$$;

revoke execute on function public.get_my_chapter_answers(uuid, public.question_kind) from public, anon;
grant execute on function public.get_my_chapter_answers(uuid, public.question_kind) to authenticated;

create function public.get_exam_pick_counts()
returns table (
  exam_slug text,
  stage text,
  students integer
)
language sql
stable
security invoker
set search_path = public
as $$
  select e.slug, sp.stage, count(*)::integer
  from public.student_profiles sp
  cross join lateral unnest(sp.target_exams) as e(slug)
  where not exists (select 1 from public.org_members m where m.user_id = sp.user_id)
    and not exists (select 1 from public.platform_admins pa where pa.user_id = sp.user_id)
  group by e.slug, sp.stage;
$$;

revoke execute on function public.get_exam_pick_counts() from public, anon, authenticated;
grant execute on function public.get_exam_pick_counts() to service_role;
