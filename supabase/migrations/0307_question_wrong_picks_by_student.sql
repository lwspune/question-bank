-- 0307: question_wrong_picks counts STUDENTS, not pick rows.
--
-- WHY: 0306 counted every recorded wrong pick. The line it feeds says "Most
-- STUDENTS who miss this pick B" (lib/questionPages/extras topWrongPick), and
-- a drill re-asks a missed question until it is fixed, so one student's
-- repeats outweigh everyone else. Found on its first real page, 2026-12-01:
-- JEE Mains question 284d03e8 had 8 wrong picks, all from ONE student (6 x B,
-- 2 x C, re-answered in drill 20-26 Nov), and 0306 would have printed "Most
-- students who miss this pick B" off that one person.
--
-- WHAT: the same two sources as 0306 (mock answers; bank/board/drill/V
-- answer_wrong rows with metadata.chose), but each student is counted once
-- per option they ever picked: a mock answer's student is its attempt's
-- user_id. The signature and result columns are unchanged (picks = students).
-- Spec: tests/question-wrong-picks.integration.test.ts.

CREATE OR REPLACE FUNCTION public.question_wrong_picks(p_question_ids uuid[])
RETURNS TABLE (question_id uuid, label text, picks integer)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  WITH ids AS (SELECT DISTINCT unnest(p_question_ids) AS id),
  picks AS (
    SELECT aa.question_id AS id, aa.selected_label AS label, ma.user_id
      FROM public.attempt_answers aa
      JOIN ids ON ids.id = aa.question_id
      JOIN public.mock_attempts ma ON ma.id = aa.attempt_id
     WHERE aa.selected_label IS NOT NULL
    UNION
    -- ref_id is text: compare as text so user_activity_kind_ref_idx serves it.
    SELECT ids.id, ua.metadata->>'chose', ua.user_id
      FROM public.user_activity ua
      JOIN ids ON ua.ref_id = ids.id::text
     WHERE ua.kind = 'answer_wrong' AND ua.metadata ? 'chose'
  )
  SELECT p.id, p.label, count(DISTINCT p.user_id)::int
    FROM picks p
    JOIN public.options o ON o.question_id = p.id AND o.label::text = p.label AND NOT o.is_correct
   GROUP BY p.id, p.label;
$$;

REVOKE ALL ON FUNCTION public.question_wrong_picks(uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.question_wrong_picks(uuid[]) TO service_role;
