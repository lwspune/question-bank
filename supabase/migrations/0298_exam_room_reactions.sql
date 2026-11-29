-- 0298_exam_room_reactions.sql
--
-- Reactions on circle messages (owner, 2026-11-28: "just like telegram/whatsapp").
-- A student presses and holds a message (or taps its smiley) and picks one of
-- six; the counts show under the bubble. Why: in the first three days 3
-- students posted at all, and 60 of 67 messages were the team's, which had no
-- way to answer back short of writing. A tap is a smaller step than a message.
--
-- Owner's choices (2026-11-28):
--   * six reactions, stored as WORDS (like love laugh wow thanks fire) and drawn
--     as emoji in code (lib/rooms/reactions): no emoji bytes pass through SQL,
--     and a fixed set means no rude ones;
--   * ONE per student per message (WhatsApp): the primary key, so a second
--     replaces the first;
--   * students see counts only; who reacted is for staff (/dashboard/rooms/<exam>).
--
-- Same model as 0289: RLS on, no policies, every read and write through
-- /api/rooms/*. What must hold whatever the route does lives in the guard:
--   * the message exists, is not a grey line (0291) and is not hidden;
--   * its circle is open, the student is a member and not muted;
--   * at most 300 messages reacted to per student per IST day.
-- A reaction is not a message: it never counts as unread and notifies no one.
-- Counts are read through exam_room_reaction_counts, which aggregates in
-- Postgres, so a busy circle never meets PostgREST's 1,000-row cap.

CREATE TABLE public.exam_room_reactions (
  message_id bigint NOT NULL REFERENCES public.exam_room_messages(id) ON DELETE CASCADE,
  user_id    uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reaction   text NOT NULL CHECK (reaction IN ('like', 'love', 'laugh', 'wow', 'thanks', 'fire')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (message_id, user_id)
);

CREATE INDEX exam_room_reactions_user_idx ON public.exam_room_reactions (user_id, created_at DESC);

COMMENT ON TABLE public.exam_room_reactions IS
  'One reaction per student per circle message (like/love/laugh/wow/thanks/fire, drawn as emoji in lib/rooms/reactions). Service-role only; guarded by private.exam_room_reaction_guard; migration 0298.';

ALTER TABLE public.exam_room_reactions ENABLE ROW LEVEL SECURITY;

CREATE FUNCTION private.exam_room_reaction_guard() RETURNS trigger
LANGUAGE plpgsql SET search_path = '' AS $$
-- The IST day's start is written inline, as in 0289: the service role cannot
-- call functions in schema private.
DECLARE
  v_msg    public.exam_room_messages%ROWTYPE;
  v_member public.exam_room_members%ROWTYPE;
  v_open   boolean;
BEGIN
  IF TG_OP = 'UPDATE' AND (NEW.message_id <> OLD.message_id OR NEW.user_id <> OLD.user_id) THEN
    RAISE EXCEPTION 'exam_room:react_target';
  END IF;
  SELECT * INTO v_msg FROM public.exam_room_messages WHERE id = NEW.message_id;
  IF NOT FOUND OR v_msg.author_kind = 'system' OR v_msg.hidden_at IS NOT NULL THEN
    RAISE EXCEPTION 'exam_room:react_target';
  END IF;
  SELECT open INTO v_open FROM public.exam_rooms WHERE exam_slug = v_msg.exam_slug;
  IF v_open IS NOT TRUE THEN
    RAISE EXCEPTION 'exam_room:closed';
  END IF;
  SELECT * INTO v_member FROM public.exam_room_members WHERE exam_slug = v_msg.exam_slug AND user_id = NEW.user_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'exam_room:not_member';
  END IF;
  IF v_member.muted_until IS NOT NULL AND v_member.muted_until > now() THEN
    RAISE EXCEPTION 'exam_room:muted';
  END IF;
  IF TG_OP = 'INSERT' AND (
    SELECT count(*) FROM public.exam_room_reactions
     WHERE user_id = NEW.user_id
       AND created_at >= (date_trunc('day', now() AT TIME ZONE 'Asia/Kolkata')) AT TIME ZONE 'Asia/Kolkata'
  ) >= 300 THEN
    RAISE EXCEPTION 'exam_room:react_limit';
  END IF;
  NEW.created_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER exam_room_reaction_guard
  BEFORE INSERT OR UPDATE ON public.exam_room_reactions
  FOR EACH ROW EXECUTE FUNCTION private.exam_room_reaction_guard();

-- Per message and reaction: how many, and whether one is the viewer's. Only
-- messages of the circle named, never a hidden one. At most 6 rows a message,
-- and the route asks for at most 60 messages.
CREATE FUNCTION public.exam_room_reaction_counts(p_exam_slug text, p_message_ids bigint[], p_user_id uuid)
RETURNS TABLE (message_id bigint, reaction text, n integer, mine boolean)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  SELECT r.message_id, r.reaction, count(*)::int, bool_or(r.user_id = p_user_id)
    FROM public.exam_room_reactions r
    JOIN public.exam_room_messages m ON m.id = r.message_id
   WHERE r.message_id = ANY (p_message_ids)
     AND m.exam_slug = p_exam_slug
     AND m.hidden_at IS NULL
   GROUP BY r.message_id, r.reaction
$$;

REVOKE ALL ON FUNCTION public.exam_room_reaction_counts(text, bigint[], uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.exam_room_reaction_counts(text, bigint[], uuid) TO service_role;
