-- 0322_teacher_chat.sql -- the teacher site's chat bar: one row per message,
-- and the daily limits.
--
-- WHY (owner, 2026-12-05; TEACHER_SITE_SPEC.md Phase 3): on
-- createquestionpaper.pyqvault.com a teacher types "20 NDA Maths questions on
-- Trigonometry, 5 hard" and the chat puts real past questions into their
-- paper. Signed in only: 5 messages an India day free, 100 a day on the
-- Teacher Plan. The chat only PICKS questions from the bank (the server picks
-- them from the database; the model never sees or writes an id it could
-- invent), so this table holds the conversation, not questions.
--
-- WHY A TABLE AND NOT A COUNTER: the follow-ups ("make 3 of them harder")
-- read the conversation back from here, never from the browser, and each row
-- keeps its tokens so the real cost per message can be read after launch.
--
-- LIMITS HELD BY THE DATABASE, not the app: the route writes a row BEFORE it
-- calls the model, and a trigger refuses the row past the day's limit
-- (SQLSTATE QB429). A per-teacher lock makes two taps at once count as two.
-- A message whose model call failed is marked 'failed' and gives its turn
-- back. The limit: 100 with an active `teacher` (or `all`) entitlement, for
-- institute staff (org_members) and for platform staff (platform_admins);
-- otherwise 5. The day is the India day, set here, never by the caller.
--
-- WRITTEN BY THE SERVICE ROLE ONLY (the /api/teacher/chat route, after it
-- checks the session): no insert or update policy. A teacher reads their own
-- rows. The teacher site keeps its data apart (0320's note), so this is its
-- own table, not V's chat tables.

CREATE TABLE public.teacher_chat_messages (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id                uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  conversation_id        uuid NOT NULL,
  ist_day                date NOT NULL,
  message                text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 1 AND 1000),
  reply                  text CHECK (reply IS NULL OR char_length(reply) <= 4000),
  status                 text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'ok', 'failed')),
  added                  integer NOT NULL DEFAULT 0 CHECK (added >= 0),
  removed                integer NOT NULL DEFAULT 0 CHECK (removed >= 0),
  tokens_in              integer NOT NULL DEFAULT 0 CHECK (tokens_in >= 0),
  tokens_out             integer NOT NULL DEFAULT 0 CHECK (tokens_out >= 0),
  cache_read_tokens      integer NOT NULL DEFAULT 0 CHECK (cache_read_tokens >= 0),
  cache_write_tokens     integer NOT NULL DEFAULT 0 CHECK (cache_write_tokens >= 0),
  cache_write_1h_tokens  integer NOT NULL DEFAULT 0 CHECK (cache_write_1h_tokens >= 0),
  tool_calls             jsonb,
  created_at             timestamptz NOT NULL DEFAULT now(),
  updated_at             timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX teacher_chat_messages_user_day_idx ON public.teacher_chat_messages (user_id, ist_day);
CREATE INDEX teacher_chat_messages_conversation_idx ON public.teacher_chat_messages (user_id, conversation_id, created_at);

COMMENT ON TABLE public.teacher_chat_messages IS
  'The teacher site''s chat bar (migration 0322): one row per message, written by the server before the model is called; a trigger holds the daily limit (5 free, 100 on the Teacher Plan or as staff).';

-- The day's limit for one teacher.
CREATE OR REPLACE FUNCTION private.teacher_chat_daily_limit(p_user uuid) RETURNS integer
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT CASE WHEN
    EXISTS (
      SELECT 1 FROM public.entitlements e
       WHERE e.user_id = p_user
         AND e.status = 'active'
         AND e.scope IN ('teacher', 'all')
         AND (e.expires_at IS NULL OR e.expires_at > now())
    )
    OR EXISTS (SELECT 1 FROM public.org_members m WHERE m.user_id = p_user)
    OR EXISTS (SELECT 1 FROM public.platform_admins p WHERE p.user_id = p_user)
  THEN 100 ELSE 5 END
$$;

CREATE OR REPLACE FUNCTION private.teacher_chat_ist_day() RETURNS date
LANGUAGE sql STABLE SET search_path = '' AS $$
  SELECT (now() AT TIME ZONE 'Asia/Kolkata')::date
$$;

CREATE OR REPLACE FUNCTION private.teacher_chat_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_limit integer;
  v_used integer;
BEGIN
  IF TG_OP = 'INSERT' THEN
    -- Two taps at once must count as two.
    PERFORM pg_advisory_xact_lock(hashtextextended('teacher_chat:' || NEW.user_id::text, 0));
    NEW.ist_day := private.teacher_chat_ist_day();
    NEW.status := 'pending';
    v_limit := private.teacher_chat_daily_limit(NEW.user_id);
    SELECT count(*) INTO v_used FROM public.teacher_chat_messages
     WHERE user_id = NEW.user_id AND ist_day = NEW.ist_day AND status <> 'failed';
    IF v_used >= v_limit THEN
      RAISE EXCEPTION 'teacher chat daily limit %', v_limit USING ERRCODE = 'QB429';
    END IF;
  ELSE
    NEW.user_id := OLD.user_id;
    NEW.conversation_id := OLD.conversation_id;
    NEW.ist_day := OLD.ist_day;
    NEW.message := OLD.message;
    NEW.created_at := OLD.created_at;
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END $$;

CREATE TRIGGER teacher_chat_guard
  BEFORE INSERT OR UPDATE ON public.teacher_chat_messages
  FOR EACH ROW EXECUTE FUNCTION private.teacher_chat_guard();

-- Used and limit today, for "3 of 5 left today". Service role only.
CREATE OR REPLACE FUNCTION public.teacher_chat_allowance(p_user uuid)
RETURNS TABLE (used integer, day_limit integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT
    (SELECT count(*)::integer FROM public.teacher_chat_messages
      WHERE user_id = p_user AND ist_day = private.teacher_chat_ist_day() AND status <> 'failed'),
    private.teacher_chat_daily_limit(p_user)
$$;

REVOKE ALL ON FUNCTION public.teacher_chat_allowance(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.teacher_chat_allowance(uuid) TO service_role;

ALTER TABLE public.teacher_chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY teacher_chat_messages_select_own ON public.teacher_chat_messages
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
