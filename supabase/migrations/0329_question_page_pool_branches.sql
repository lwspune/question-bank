-- 0329: question_page_pool (0305, 0306) reads only the rows its filter names.
--
-- Why (db:health + /tech-debt queries, 2026-12-07): it was 41% of everything
-- the database read, 6.6 TB in 5.5 days, 55 MB a call over 122,808 calls. Its
-- one statement carried every filter as `(p_x IS NULL OR col = p_x)`. A SQL
-- function with SET search_path is never inlined, so that statement ran on a
-- cached plan made without knowing which filter was set, and the only index
-- it could use was the exam's: the plan walked all 10,502 JEE rows to return
-- the 14 of one subtopic (10,628 buffers, EXPLAIN on production with
-- plan_cache_mode = force_generic_plan). The same filter planned with its value
-- reads 20 buffers (subtopic), 86 (chapter), 3,383 (a sitting, by subject).
--
-- Now: plpgsql, one statement per driving filter, most selective first (ids,
-- subtopic, chapter, sitting, year, the whole exam). Each statement's WHERE is
-- the old WHERE, so a row comes back exactly when it did before; the driving
-- equality just stands alone where its index can be used, and the other
-- optional filters still apply, as residual filters on the few rows left.
-- Callers pass one narrow filter at a time (lib/questionPages/query readPool):
-- the sitemap none, the chapter page p_chapter_id, the question page p_ids,
-- p_subtopic_id and p_subject_id + p_pyq_note.
--
-- Plus an index for the sitting read (a question page's previous / next
-- question): (exam_id, pyq_note) over PUBLIC past-year rows. pyq_note is at
-- most 417 bytes (2026-12-07), far under the btree limit.
--
-- Same signature, return type, grants and SECURITY INVOKER: CREATE OR REPLACE.
-- Proof of equivalence: the 0305/0306 integration test
-- (tests/question-page-pool.integration.test.ts) and a rehearsal on production
-- comparing old and new over real inputs (commit message).

create index if not exists questions_public_pyq_exam_note_idx
  on public.questions (exam_id, pyq_note)
  where visibility = 'PUBLIC' and question_kind = 'pyq';

create or replace function public.question_page_pool(
  p_exam_id uuid,
  p_year integer,
  p_min_solution integer,
  p_subject_id uuid default null,
  p_subtopic_id uuid default null,
  p_pyq_note text default null,
  p_ids uuid[] default null,
  p_chapter_id uuid default null
)
returns table (
  id uuid,
  chapter_id uuid,
  subtopic_id uuid,
  pyq_year integer,
  question_number text,
  stem text
)
language plpgsql stable security invoker set search_path = public as $$
#variable_conflict use_column
begin
  if p_ids is not null then
    return query
      select q.id, q.chapter_id, q.subtopic_id, q.pyq_year, q.question_number, left(q.text, 400)
        from public.questions q
       where q.id = any (p_ids)
         and q.exam_id = p_exam_id and q.visibility = 'PUBLIC' and q.question_kind = 'pyq' and q.cancelled_note is null
         and char_length(coalesce(q.solution, '')) >= p_min_solution
         and (p_year is null or q.pyq_year = p_year) and (p_subject_id is null or q.subject_id = p_subject_id) -- residual: rows already narrowed by id
         and (p_subtopic_id is null or q.subtopic_id = p_subtopic_id) and (p_pyq_note is null or q.pyq_note = p_pyq_note) -- residual: rows already narrowed by id
         and (p_chapter_id is null or q.chapter_id = p_chapter_id) -- residual: rows already narrowed by id
       order by q.id;
  elsif p_subtopic_id is not null then
    return query
      select q.id, q.chapter_id, q.subtopic_id, q.pyq_year, q.question_number, left(q.text, 400)
        from public.questions q
       where q.subtopic_id = p_subtopic_id
         and q.exam_id = p_exam_id and q.visibility = 'PUBLIC' and q.question_kind = 'pyq' and q.cancelled_note is null
         and char_length(coalesce(q.solution, '')) >= p_min_solution
         and (p_year is null or q.pyq_year = p_year) and (p_subject_id is null or q.subject_id = p_subject_id) -- residual: rows already narrowed by subtopic
         and (p_pyq_note is null or q.pyq_note = p_pyq_note) and (p_chapter_id is null or q.chapter_id = p_chapter_id) -- residual: rows already narrowed by subtopic
       order by q.id;
  elsif p_chapter_id is not null then
    return query
      select q.id, q.chapter_id, q.subtopic_id, q.pyq_year, q.question_number, left(q.text, 400)
        from public.questions q
       where q.chapter_id = p_chapter_id
         and q.exam_id = p_exam_id and q.visibility = 'PUBLIC' and q.question_kind = 'pyq' and q.cancelled_note is null
         and char_length(coalesce(q.solution, '')) >= p_min_solution
         and (p_year is null or q.pyq_year = p_year) and (p_subject_id is null or q.subject_id = p_subject_id) -- residual: rows already narrowed by chapter
         and (p_pyq_note is null or q.pyq_note = p_pyq_note) -- residual: rows already narrowed by chapter
       order by q.id;
  elsif p_pyq_note is not null then
    return query
      select q.id, q.chapter_id, q.subtopic_id, q.pyq_year, q.question_number, left(q.text, 400)
        from public.questions q
       where q.pyq_note = p_pyq_note
         and q.exam_id = p_exam_id and q.visibility = 'PUBLIC' and q.question_kind = 'pyq' and q.cancelled_note is null
         and char_length(coalesce(q.solution, '')) >= p_min_solution
         and (p_year is null or q.pyq_year = p_year) and (p_subject_id is null or q.subject_id = p_subject_id) -- residual: rows already narrowed by sitting
       order by q.id;
  elsif p_year is not null then
    return query
      select q.id, q.chapter_id, q.subtopic_id, q.pyq_year, q.question_number, left(q.text, 400)
        from public.questions q
       where q.pyq_year = p_year
         and q.exam_id = p_exam_id and q.visibility = 'PUBLIC' and q.question_kind = 'pyq' and q.cancelled_note is null
         and char_length(coalesce(q.solution, '')) >= p_min_solution
         and (p_subject_id is null or q.subject_id = p_subject_id) -- residual: rows already narrowed by exam and year
       order by q.id;
  else
    return query
      select q.id, q.chapter_id, q.subtopic_id, q.pyq_year, q.question_number, left(q.text, 400)
        from public.questions q
       where q.exam_id = p_exam_id and q.visibility = 'PUBLIC' and q.question_kind = 'pyq' and q.cancelled_note is null
         and char_length(coalesce(q.solution, '')) >= p_min_solution
         and (p_subject_id is null or q.subject_id = p_subject_id) -- residual: the whole exam is the answer here (sitemap)
       order by q.id;
  end if;
end;
$$;
