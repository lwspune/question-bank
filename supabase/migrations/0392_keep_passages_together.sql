-- 0392_keep_passages_together.sql
--
-- A passage's questions stay together on /browse (2026-12-29).
--
-- WHY. A student saw 2 of the 7 blanks of a CDS cloze passage. With a chapter
-- picked, the list sorts by the topic's teaching order (0029), and the
-- questions of one passage belong to different topics, so 708 passages in 117
-- chapters were scattered down the list under repeated "Set · 2 questions".
--
-- WHAT. `questions.list_anchor_id`: the question whose place in the list the
-- whole passage takes. NULL = the question takes its own place (every question
-- without a passage). A passage is 2+ PUBLIC questions of one chapter and kind
-- with the same set_id and a shared text of 300+ characters; shorter shared
-- texts are directions, whose questions stand alone. The anchor is the member
-- that came first in the old order.
--
-- `list_key(questions)` is a PostgREST computed relationship: the sort keys of
-- the anchor, or of the row itself. The planner inlines it like the subtopic
-- embed it replaces.
--
-- WHY NOT a foreign key on list_anchor_id: PostgREST would gain a second path
-- and call existing embeds ambiguous. A lost anchor only sends the members back
-- to their own places until the trigger next runs.
-- WHY NOT a stored sort number on every row: it would rewrite 199k rows and go
-- stale each time a chapter's topics are re-ordered.
--
-- SAFE. Nullable column, no default, no table rewrite. The live code ignores
-- it. The backfill writes about 9,000 rows and no logged column.

ALTER TABLE public.questions ADD COLUMN IF NOT EXISTS list_anchor_id uuid;

COMMENT ON COLUMN public.questions.list_anchor_id IS
  'The question whose place in the list this passage takes (0392). NULL = its own place. Kept by trigger; never write it by hand.';

CREATE INDEX IF NOT EXISTS questions_list_anchor_idx
  ON public.questions (list_anchor_id) WHERE list_anchor_id IS NOT NULL;

-- The row shape of list_key(). Always empty: PostgREST needs a relation to embed.
CREATE OR REPLACE VIEW public.question_list_keys WITH (security_invoker = true) AS
  SELECT NULL::integer AS topic_order, NULL::timestamptz AS created_at,
         NULL::integer AS source_row, NULL::uuid AS anchor_id
  WHERE false;

CREATE OR REPLACE FUNCTION public.list_key(q public.questions)
RETURNS SETOF public.question_list_keys
LANGUAGE sql STABLE ROWS 1
AS $$
  SELECT t.order_index, coalesce(a.created_at, q.created_at),
         CASE WHEN a.id IS NULL THEN q.source_row ELSE a.source_row END,
         coalesce(a.id, q.id)
  FROM (SELECT 1) one
  LEFT JOIN public.questions a ON a.id = q.list_anchor_id
  LEFT JOIN public.subtopics t ON t.id = CASE WHEN a.id IS NULL THEN q.subtopic_id ELSE a.subtopic_id END
$$;

GRANT SELECT ON public.question_list_keys TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.list_key(public.questions) TO anon, authenticated, service_role;

-- Every member of one set, in one chapter, gets its anchor (or none).
CREATE OR REPLACE FUNCTION private.refresh_passage_anchor(p_set_id text, p_chapter_id uuid)
RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = ''
AS $$
  WITH m AS (
    SELECT q.id, q.list_anchor_id, q.question_kind, q.visibility, q.created_at, q.source_row,
           length(q.context) AS len, t.order_index
    FROM public.questions q
    LEFT JOIN public.subtopics t ON t.id = q.subtopic_id
    WHERE q.set_id = p_set_id AND q.chapter_id = p_chapter_id
  ), a AS (
    SELECT question_kind,
           (array_agg(id ORDER BY order_index ASC NULLS LAST, created_at DESC, source_row ASC NULLS LAST, id))[1] AS anchor
    FROM m WHERE visibility = 'PUBLIC'
    GROUP BY question_kind
    HAVING count(*) > 1 AND max(len) >= 300
  ), want AS (
    SELECT m.id, CASE WHEN m.visibility = 'PUBLIC' THEN a.anchor END AS anchor
    FROM m LEFT JOIN a USING (question_kind)
  )
  UPDATE public.questions q SET list_anchor_id = want.anchor
  FROM want
  WHERE q.id = want.id AND q.list_anchor_id IS DISTINCT FROM want.anchor
$$;

CREATE OR REPLACE FUNCTION private.keep_passage_anchor()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  IF tg_op <> 'INSERT' AND old.set_id IS NOT NULL THEN
    PERFORM private.refresh_passage_anchor(old.set_id::text, old.chapter_id);
  END IF;
  IF tg_op = 'DELETE' THEN
    RETURN NULL;
  END IF;
  IF new.set_id IS NULL THEN
    UPDATE public.questions SET list_anchor_id = NULL WHERE id = new.id AND list_anchor_id IS NOT NULL;
  ELSIF tg_op = 'INSERT' OR (new.set_id, new.chapter_id) IS DISTINCT FROM (old.set_id, old.chapter_id) THEN
    PERFORM private.refresh_passage_anchor(new.set_id::text, new.chapter_id);
  END IF;
  RETURN NULL;
END
$$;

REVOKE ALL ON FUNCTION private.refresh_passage_anchor(text, uuid) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION private.keep_passage_anchor() FROM public, anon, authenticated;

-- list_anchor_id is not in the column list, so the refresh never fires itself.
DROP TRIGGER IF EXISTS questions_passage_anchor_write ON public.questions;
CREATE TRIGGER questions_passage_anchor_write
  AFTER INSERT OR UPDATE OF set_id, context, chapter_id, subtopic_id, visibility, question_kind ON public.questions
  FOR EACH ROW EXECUTE FUNCTION private.keep_passage_anchor();

DROP TRIGGER IF EXISTS questions_passage_anchor_delete ON public.questions;
CREATE TRIGGER questions_passage_anchor_delete
  AFTER DELETE ON public.questions
  FOR EACH ROW WHEN (old.set_id IS NOT NULL) EXECUTE FUNCTION private.keep_passage_anchor();

-- Backfill: the same rule over every passage at once.
WITH m AS (
  SELECT q.id, q.set_id, q.chapter_id, q.question_kind, q.created_at, q.source_row,
         length(q.context) AS len, t.order_index
  FROM public.questions q
  LEFT JOIN public.subtopics t ON t.id = q.subtopic_id
  WHERE q.set_id IS NOT NULL AND q.visibility = 'PUBLIC'
), a AS (
  SELECT set_id, chapter_id, question_kind,
         (array_agg(id ORDER BY order_index ASC NULLS LAST, created_at DESC, source_row ASC NULLS LAST, id))[1] AS anchor
  FROM m GROUP BY 1, 2, 3
  HAVING count(*) > 1 AND max(len) >= 300
)
UPDATE public.questions q SET list_anchor_id = a.anchor
FROM m JOIN a USING (set_id, chapter_id, question_kind)
WHERE q.id = m.id AND q.list_anchor_id IS DISTINCT FROM a.anchor;

NOTIFY pgrst, 'reload schema';
