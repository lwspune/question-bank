-- 0304: three circle questions a day, and each question's answer tally.
--
-- WHY (owner, 2026-11-30). In the CBSE 12 circle a student wrote "better 3
-- question per day" and another, six seconds after answering, "Next ques".
-- Two of that day's five answerers then scrolled back and answered the
-- previous days' questions (one answered three in 42 seconds). The circle had
-- one question a day; it now gets one at 07:00, 13:00 and 19:00 IST.
--
-- 1. post_exam_room_daily_if_missing gains a fourth argument, p_since: the
--    start of the current slot (lib/rooms/slots computes it). It posts only
--    when the room has no team question since then, under the same advisory
--    lock as 0291, so a re-run of a slot, a join racing the cron, or a late
--    cron run never posts twice in a slot. The newest question is pinned (the
--    one-pin index of 0289 stays); the earlier ones stay in the chat and can
--    still be answered. Counting team QUESTION posts rather than pins means a
--    staff swap inside the slot also counts as that slot's question.
--
--    The three-argument form (one a day) is KEPT, not replaced: code deployed
--    before this migration calls it until the push lands. Drop it in a later
--    migration once nothing calls it.
--
-- 2. question_answer_tally(question ids): every answer to each question,
--    wherever it was given, and how many were right (owner, 2026-11-30: "for
--    all attempts across mocks, bank, V etc"). The circle card shows the share
--    as "n% students got this right" (lib/rooms/pctLine), naming no option and
--    no count: the owner's point is that a student reads it as how hard the
--    question is. Four sources, each counted once:
--      - circles: exam_room_answers, across every circle message that posted
--        the question; `correct` is the database's verdict (0289's guard);
--      - mocks: attempt_answers with a chosen option, every attempt, right when
--        the option is the keyed one (MCQ: circle questions are MCQs only);
--      - the bank, /board, drill, V, the daily quiz: user_activity
--        question_practiced rows that carry a verdict (`metadata.correct`; a
--        /guide view carries none and counts for nothing). Mocks and circles
--        write no such row, so nothing is counted twice;
--      - classroom tests: question_item_stats rows from the tracker, measured on
--        the question as it stands now and not marked against another key (the
--        crowd figure's rule). The vault_mock rows are left out: they are first
--        attempts already inside attempt_answers.
--    Aggregated here, never from a payload (the 1,000-row cap); callers chunk
--    the ids. attempt_answers had no index leading on question_id (its key is
--    attempt_id, question_id), so the mock half would scan all ~89k rows: the
--    partial index below makes it a lookup.
--
-- Both are service-role only, like every other rooms function.

CREATE FUNCTION public.post_exam_room_daily_if_missing(
  p_exam_slug   text,
  p_question_id uuid,
  p_body        text,
  p_since       timestamptz
) RETURNS bigint
LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('exam_room_daily:' || p_exam_slug));
  IF EXISTS (
    SELECT 1 FROM public.exam_room_messages
     WHERE exam_slug = p_exam_slug
       AND author_kind = 'team'
       AND question_id IS NOT NULL
       AND created_at >= p_since
  ) THEN
    RETURN NULL;
  END IF;
  RETURN public.post_exam_room_daily(p_exam_slug, p_question_id, p_body, NULL);
END;
$$;

CREATE INDEX attempt_answers_question_idx ON public.attempt_answers (question_id) WHERE selected_label IS NOT NULL;

CREATE FUNCTION public.question_answer_tally(p_question_ids uuid[])
RETURNS TABLE (question_id uuid, answered integer, correct integer)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  WITH ids AS (SELECT DISTINCT unnest(p_question_ids) AS id),
  src AS (
    SELECT m.question_id AS id, count(*) AS answered, count(*) FILTER (WHERE a.correct) AS correct
      FROM public.exam_room_answers a
      JOIN public.exam_room_messages m ON m.id = a.message_id
      JOIN ids ON ids.id = m.question_id
     GROUP BY m.question_id
    UNION ALL
    SELECT aa.question_id, count(*), count(*) FILTER (WHERE o.is_correct)
      FROM public.attempt_answers aa
      JOIN ids ON ids.id = aa.question_id
      LEFT JOIN public.options o ON o.question_id = aa.question_id AND o.label::text = aa.selected_label
     WHERE aa.selected_label IS NOT NULL
     GROUP BY aa.question_id
    UNION ALL
    -- ref_id is text: compare as text so user_activity_kind_ref_idx serves it.
    SELECT ids.id, count(*), count(*) FILTER (WHERE (ua.metadata->>'correct')::boolean)
      FROM public.user_activity ua
      JOIN ids ON ua.ref_id = ids.id::text
     WHERE ua.kind = 'question_practiced' AND ua.metadata ? 'correct'
     GROUP BY ids.id
    UNION ALL
    SELECT s.question_id, sum(s.attempted), sum(s.correct)
      FROM public.question_item_stats s
      JOIN ids ON ids.id = s.question_id
      JOIN public.questions q ON q.id = s.question_id
     WHERE s.source = 'tracker'
       AND s.measured_content_hash = q.content_hash
       AND coalesce(s.verdict_mismatch, 0) = 0
     GROUP BY s.question_id
  )
  SELECT id, sum(answered)::int, sum(correct)::int FROM src GROUP BY id;
$$;

REVOKE ALL ON FUNCTION public.post_exam_room_daily_if_missing(text, uuid, text, timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.post_exam_room_daily_if_missing(text, uuid, text, timestamptz) TO service_role;
REVOKE ALL ON FUNCTION public.question_answer_tally(uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.question_answer_tally(uuid[]) TO service_role;
