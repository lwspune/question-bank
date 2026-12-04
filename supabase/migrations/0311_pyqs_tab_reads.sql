-- 0311_pyqs_tab_reads.sql -- the PYQs tab, board style (2026-12-04, owner).
-- The PYQs tab stops opening the filter tool (/browse) and opens the chapter
-- the student was last on: /questions/<exam>/<subject>/<chapter>, now a
-- reader with the chapter's questions in fold-out TOPICS (subtopics), like
-- the /board reader. Three read-only functions; no table, no write.
--
-- 1. get_chapter_topic_page(p_chapter_id, p_kind, p_per_topic): the first
--    p_per_topic questions of EVERY topic of a chapter, with the topic's name,
--    teaching order (subtopics.order_index, NULL outside chapters with notes)
--    and size. One call fills a whole chapter page; the app then fetches the
--    shown rows wide by id (two-phase fetch: the window sort here carries ids
--    only, never long text). Questions with no topic come back as one group
--    with subtopic_id NULL.
--    p_per_topic is held to 1..14: the largest chapter has 68 topics, and
--    14 x 68 = 952 stays under PostgREST's silent 1,000-row cap.
--
-- 2. get_chapter_topic_more(p_chapter_id, p_kind, p_subtopic_id, p_offset,
--    p_limit): the next questions of ONE topic ("Show 10 more"), in the same
--    order. p_subtopic_id NULL = the questions with no topic. Past the end it
--    returns nothing, never an error: scrapers ask for pages past the end of
--    /browse today. p_offset below 0 reads as 0; p_limit is held to 1..20.
--
--    ORDER inside a topic (both functions): newest paper first. Year, then
--    month (pyq_month is TEXT as printed, "September" and "Sep" alike, so it
--    is read by its first three letters), then newest upload, then the row's
--    place in its source file, which keeps a passage's questions together.
--    Practice rows have no year and fall to upload order, as /browse shows them.
--
--    PUBLIC rows of the one question_kind asked for, stated in the WHERE and
--    not left to RLS: an org member's JWT would otherwise also see their own
--    PRIVATE rows, and these lists are cached and shown to everyone.
--    SECURITY INVOKER, granted to anon: nothing here is not already readable
--    signed out.
--
-- 3. get_my_chapter_progress(p_exam_id, p_kind): per chapter of an exam, how
--    many questions the signed-in student has answered in PRACTICE
--    (question_practiced, any surface: bank, board, drill, V, guide) and how
--    many of those are right, where right = their LATEST graded answer was
--    right (a question first missed, then got right, counts). A reveal with
--    no pick is answered, not right. Mock answers are not counted: a mock
--    records only its wrong answers (answer_wrong) and a right one only after
--    an earlier miss, so it cannot say "right". Counts PUBLIC rows of the kind
--    asked for, the same rows the page's denominator counts.
--    auth.uid(), no user parameter, so there is no other student to ask for;
--    SECURITY INVOKER keeps user_activity's own-row RLS on as well.
--    Granted to authenticated only. Reads on user_activity_user_kind_time_idx;
--    the heaviest student holds ~4,000 activity rows.

create or replace function public.get_chapter_topic_page(
  p_chapter_id uuid,
  p_kind public.question_kind,
  p_per_topic integer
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

grant execute on function public.get_chapter_topic_page(uuid, public.question_kind, integer) to anon, authenticated;

create or replace function public.get_chapter_topic_more(
  p_chapter_id uuid,
  p_kind public.question_kind,
  p_subtopic_id uuid,
  p_offset integer,
  p_limit integer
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

grant execute on function public.get_chapter_topic_more(uuid, public.question_kind, uuid, integer, integer) to anon, authenticated;

create or replace function public.get_my_chapter_progress(
  p_exam_id uuid,
  p_kind public.question_kind
)
returns table (
  chapter_id uuid,
  answered integer,
  "right" integer
)
language sql
stable
security invoker
set search_path = public
as $$
  -- ONE pass per question: the latest graded answer is the first element of
  -- an ordered, filtered array_agg. A first draft joined a "graded" CTE back
  -- to an "answered" one; the planner guessed 11 rows for a CTE of 4,168 and
  -- ran a nested loop of 5.9 million comparisons (2.8 s for the heaviest
  -- student). This shape is one hash aggregate and one pkey lookup a question.
  with per_q as (
    select
      a.ref_id,
      (array_agg((a.metadata -> 'correct') = 'true'::jsonb order by a.created_at desc, a.id desc)
        filter (where a.metadata ? 'correct'))[1] as is_right
    from public.user_activity a
    where a.user_id = auth.uid()
      and a.kind = 'question_practiced'
      and a.ref_kind = 'question'
      and a.ref_id ~ '^[0-9a-fA-F-]{36}$'
    group by a.ref_id
  )
  select
    q.chapter_id,
    count(*)::integer,
    (count(*) filter (where p.is_right))::integer
  from per_q p
  join public.questions q on q.id = p.ref_id::uuid
  where q.exam_id = p_exam_id
    and q.visibility = 'PUBLIC'
    and q.question_kind = p_kind
  group by q.chapter_id;
$$;

revoke execute on function public.get_my_chapter_progress(uuid, public.question_kind) from public, anon;
grant execute on function public.get_my_chapter_progress(uuid, public.question_kind) to authenticated;
