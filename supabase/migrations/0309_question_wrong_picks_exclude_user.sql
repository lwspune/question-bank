-- 0309: question_wrong_picks can leave one student out (p_exclude_user).
--
-- WHY: the common trap line (lib/questions/commonTrap, 2026-12-03) tells a
-- student who just missed a question "Most students who miss this pick B too".
-- That claim is about OTHER students. Counted with the student in, their own
-- pick (and in drill, their own repeats of it, which 0307 already folds into
-- one) could make B the "trap" on a question where only they and four others
-- went wrong, so the asker is left out of every count.
--
-- WHAT: the 0307 function, with p_exclude_user uuid DEFAULT NULL. Callers that
-- pass only p_question_ids (the question pages) are unchanged. The old
-- one-argument function is DROPPED first: two overloads would make a
-- one-argument PostgREST call ambiguous.
-- Spec: tests/question-wrong-picks.integration.test.ts.

DROP FUNCTION IF EXISTS public.question_wrong_picks(uuid[]);

CREATE FUNCTION public.question_wrong_picks(p_question_ids uuid[], p_exclude_user uuid DEFAULT NULL)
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
   WHERE p_exclude_user IS NULL OR p.user_id IS DISTINCT FROM p_exclude_user
   GROUP BY p.id, p.label;
$$;

REVOKE ALL ON FUNCTION public.question_wrong_picks(uuid[], uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.question_wrong_picks(uuid[], uuid) TO service_role;
