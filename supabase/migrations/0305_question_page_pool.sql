-- 0305: the questions a question page may exist for (QUESTION_PAGES_SPEC.md,
-- the pilot of one page per question, owner 2026-12-01).
--
-- WHY: a question gets its own page only with a worked solution (a page that
-- is a stem and a letter is the thin page the November core update punished).
-- The rule is "solution of at least N characters", and PostgREST cannot filter
-- on a length. Without this function the sitemap would pull every pilot
-- question's whole solution (~15 MB for ~15k questions) to measure it, and the
-- page's previous / next / "more from this subtopic" links would pull a
-- paper's or a subtopic's solutions to decide which of them have a page.
--
-- WHAT: one row per question that qualifies, with only what a list needs (id,
-- chapter, subtopic, year, printed number, the first 400 characters of the
-- stem for the URL's words). The exam and the rule's numbers come from the
-- caller (lib/questionPages/pilot: QUESTION_PAGE_PILOT, MIN_SOLUTION_CHARS),
-- so the pilot list lives in one place; the optional filters serve the page's
-- own small lists.
--
-- Same rule as isPilotQuestion: PUBLIC, question_kind 'pyq', not cancelled,
-- the year when one is given, char length of the solution >= p_min_solution.
-- tests/question-page-pool.integration.test.ts checks it against a plain read.
--
-- security invoker + an explicit visibility filter, so it says the same thing
-- whoever calls it. A set-returning function: callers page it with .range()
-- (ORDER BY id makes the pages stable), never trusting one call past 1000 rows.

CREATE FUNCTION public.question_page_pool(
  p_exam_id uuid,
  p_year integer,
  p_min_solution integer,
  p_subject_id uuid DEFAULT NULL,
  p_subtopic_id uuid DEFAULT NULL,
  p_pyq_note text DEFAULT NULL,
  p_ids uuid[] DEFAULT NULL
)
RETURNS TABLE (
  id uuid,
  chapter_id uuid,
  subtopic_id uuid,
  pyq_year integer,
  question_number text,
  stem text
)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  SELECT q.id, q.chapter_id, q.subtopic_id, q.pyq_year, q.question_number, left(q.text, 400)
    FROM public.questions q
   WHERE q.exam_id = p_exam_id
     AND q.visibility = 'PUBLIC'
     AND q.question_kind = 'pyq'
     AND q.cancelled_note IS NULL
     AND (p_year IS NULL OR q.pyq_year = p_year)
     AND (p_subject_id IS NULL OR q.subject_id = p_subject_id)
     AND (p_subtopic_id IS NULL OR q.subtopic_id = p_subtopic_id)
     AND (p_pyq_note IS NULL OR q.pyq_note = p_pyq_note)
     AND (p_ids IS NULL OR q.id = ANY (p_ids))
     AND char_length(coalesce(q.solution, '')) >= p_min_solution
   ORDER BY q.id;
$$;

REVOKE ALL ON FUNCTION public.question_page_pool(uuid, integer, integer, uuid, uuid, text, uuid[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.question_page_pool(uuid, integer, integer, uuid, uuid, text, uuid[]) TO anon, authenticated, service_role;
