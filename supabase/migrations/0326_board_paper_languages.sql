-- 0326: which board papers are fully translated, so each can have a second URL
-- in its other language (lib/questionPapers/paperLanguages, owner 2026-12-06).
--
-- WHY: a paper page shows its second language behind an in-page switch, so
-- Google indexes one language per URL (UP Board's English, MH SSC's
-- Marathi-only reading were invisible to search). A fully translated paper
-- keeps its URL and gains `<paper>/<lang>`, with hreflang between the two.
--
-- WHY A FUNCTION: the rule spans every item of every set of a paper group and
-- three columns of each translation. The sitemap needs it for ~150 papers at
-- once; reading every item, question and translation to decide it in the app
-- would pull every solution in both languages (several MB) on each build.
-- One aggregate here, and the page reads the same answer, so the page and the
-- sitemap cannot disagree.
--
-- THE RULE: a published paper group (exam, subject, group_slug; all its sets)
-- qualifies for language L when EVERY item's question is PUBLIC and has an L
-- translation with non-blank text, plus a non-blank context where the English
-- has a context and a non-blank solution where the English has a solution.
-- Options are not required: the untranslated ones are numbers and formulas,
-- which read the same in either print (bilingual.ts optionVersions).
-- tests/board-paper-languages.integration.test.ts.
--
-- security invoker: anon sees only published papers (0146 policies) and
-- PUBLIC questions, and a question it cannot see fails the rule (LEFT JOIN +
-- IS NULL), so a private question can never make a paper qualify.

CREATE FUNCTION public.board_paper_languages()
RETURNS TABLE (exam_id uuid, subject_id uuid, group_slug text, lang text)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  WITH items AS (
    SELECT p.exam_id, p.subject_id, p.group_slug, i.question_id
      FROM public.board_papers p
      JOIN public.board_paper_items i ON i.paper_id = p.id
     WHERE p.published
  ),
  candidates AS (
    SELECT DISTINCT it.exam_id, it.subject_id, it.group_slug, t.lang
      FROM items it
      JOIN public.question_translations t ON t.question_id = it.question_id
  )
  SELECT c.exam_id, c.subject_id, c.group_slug, c.lang
    FROM candidates c
   WHERE NOT EXISTS (
     SELECT 1
       FROM items it
       LEFT JOIN public.questions q ON q.id = it.question_id AND q.visibility = 'PUBLIC'
       LEFT JOIN public.question_translations t ON t.question_id = it.question_id AND t.lang = c.lang
      WHERE it.exam_id = c.exam_id
        AND it.subject_id = c.subject_id
        AND it.group_slug = c.group_slug
        AND (
          q.id IS NULL
          OR t.question_id IS NULL
          OR btrim(coalesce(t.text, '')) = ''
          OR (btrim(coalesce(q.context, '')) <> '' AND btrim(coalesce(t.context, '')) = '')
          OR (btrim(coalesce(q.solution, '')) <> '' AND btrim(coalesce(t.solution, '')) = '')
        )
   )
   ORDER BY 1, 2, 3, 4;
$$;

REVOKE ALL ON FUNCTION public.board_paper_languages() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.board_paper_languages() TO anon, authenticated, service_role;
