-- 0306: two reads for the question page's remaining parts (QUESTION_PAGES_SPEC.md
-- section 6, owner 2026-12-01: "build all").
--
-- 1. question_page_pool gains p_chapter_id. The chapter page lists the
--    chapter's questions that have a page but are not among the 50 it shows
--    ("More questions with full solutions"): SSC CGL chapter pages show their
--    first 50 by subtopic and then date added, mostly 2023 rows, so the 2025
--    pilot questions were linked from no chapter page (Grammar: 0 of 50). Read
--    by subject alone it would pull a whole subject (~3,500 JEE Maths rows) per
--    chapter page. Dropped and re-created with the new argument last and
--    DEFAULT NULL, so every call 0305's callers make still means the same. No
--    deployed code calls it yet (0305 went to production the same day, ahead
--    of its branch).
--
-- 2. question_wrong_picks(question ids): how many wrong picks each wrong option
--    got, for "Most students who miss this pick B" (lib/questionPages/extras
--    topWrongPick: 5+ wrong picks, one option clearly ahead). Two sources,
--    each pick counted once (section 8.8's query):
--      - mocks: attempt_answers.selected_label on an option that is not the key;
--      - the bank, /board, drill, V, the daily question: user_activity
--        'answer_wrong' rows with metadata.chose. A mock's answer_wrong row has
--        no `chose` (22,225 of them, 2026-12-01), so mocks are not counted
--        twice; and every bank pick also writes a 'question_practiced' row
--        (3,242 of 3,273 wrong ones in the last 7 days had both), which is NOT
--        read here for the same reason.
--    The label must be a wrong option of the question (joined to options), so
--    a stale pick of a since-corrected key never counts as "wrong".
--    Aggregated here (never from a payload: the 1,000-row cap). Service role
--    only, like question_answer_tally (0304): counts only, read by the page's
--    server code. Spec: tests/question-wrong-picks.integration.test.ts.

DROP FUNCTION public.question_page_pool(uuid, integer, integer, uuid, uuid, text, uuid[]);

CREATE FUNCTION public.question_page_pool(
  p_exam_id uuid,
  p_year integer,
  p_min_solution integer,
  p_subject_id uuid DEFAULT NULL,
  p_subtopic_id uuid DEFAULT NULL,
  p_pyq_note text DEFAULT NULL,
  p_ids uuid[] DEFAULT NULL,
  p_chapter_id uuid DEFAULT NULL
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
     AND (p_chapter_id IS NULL OR q.chapter_id = p_chapter_id)
     AND char_length(coalesce(q.solution, '')) >= p_min_solution
   ORDER BY q.id;
$$;

REVOKE ALL ON FUNCTION public.question_page_pool(uuid, integer, integer, uuid, uuid, text, uuid[], uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.question_page_pool(uuid, integer, integer, uuid, uuid, text, uuid[], uuid) TO anon, authenticated, service_role;

CREATE FUNCTION public.question_wrong_picks(p_question_ids uuid[])
RETURNS TABLE (question_id uuid, label text, picks integer)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  WITH ids AS (SELECT DISTINCT unnest(p_question_ids) AS id),
  picks AS (
    SELECT aa.question_id AS id, aa.selected_label AS label
      FROM public.attempt_answers aa
      JOIN ids ON ids.id = aa.question_id
     WHERE aa.selected_label IS NOT NULL
    UNION ALL
    -- ref_id is text: compare as text so user_activity_kind_ref_idx serves it.
    SELECT ids.id, ua.metadata->>'chose'
      FROM public.user_activity ua
      JOIN ids ON ua.ref_id = ids.id::text
     WHERE ua.kind = 'answer_wrong' AND ua.metadata ? 'chose'
  )
  SELECT p.id, p.label, count(*)::int
    FROM picks p
    JOIN public.options o ON o.question_id = p.id AND o.label::text = p.label AND NOT o.is_correct
   GROUP BY p.id, p.label;
$$;

REVOKE ALL ON FUNCTION public.question_wrong_picks(uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.question_wrong_picks(uuid[]) TO service_role;
