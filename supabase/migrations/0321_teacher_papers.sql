-- 0321_teacher_papers.sql -- the teacher site's saved papers, name and logo.
--
-- WHY (owner, 2026-12-05; TEACHER_SITE_SPEC.md Phase 2): a teacher builds a
-- paper from real PYQs on createquestionpaper.pyqvault.com, saves it under
-- "My papers", and on the Teacher Plan downloads it headed by their own
-- institute name and logo. The chat bar (Phase 3) edits the same saved paper,
-- which is why a paper lives in the database and not only in the browser.
--
-- WHY NOT public.papers (0039): that table is an institute's, keyed on org_id
-- and written by org staff; a self-signed-up teacher has no org. The teacher
-- site keeps its data apart so it can be moved out whole (0320's note).
--
-- NAME + LOGO on teacher_accounts (0320). Written ONLY by the server route
-- /api/teacher/settings with the service role, after it checks the session,
-- the file's real type (PNG/JPEG by its first bytes) and size, so no update
-- policy is added. The logo lives in the PRIVATE bucket `teacher-logos` at
-- <user_id>/logo, with no storage policies at all: only the service role
-- reads or writes it (the export route reads it to print the header), the
-- answer-sheets pattern (0153). The bucket repeats the size and type limits.
--
-- PAPERS are read and written with the teacher's own JWT (RLS below). Rules
-- held by the database, not the app:
--   * only a teacher account (a 0320 row) may save a paper;
--   * a paper holds at most 200 questions (the export route's own cap) and
--     carries a title of 1-120 characters;
--   * at most 500 papers a teacher (trigger), so a script cannot fill a table.

ALTER TABLE public.teacher_accounts
  ADD COLUMN display_name text CHECK (display_name IS NULL OR char_length(display_name) BETWEEN 1 AND 80),
  ADD COLUMN logo_path    text CHECK (logo_path IS NULL OR logo_path = user_id::text || '/logo'),
  ADD COLUMN updated_at   timestamptz;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('teacher-logos', 'teacher-logos', false, 512000, ARRAY['image/png', 'image/jpeg'])
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE TABLE public.teacher_papers (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title        text NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 120),
  question_ids uuid[] NOT NULL DEFAULT '{}' CHECK (cardinality(question_ids) <= 200),
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX teacher_papers_user_updated_idx ON public.teacher_papers (user_id, updated_at DESC);

COMMENT ON TABLE public.teacher_papers IS
  'Saved papers on the teacher site (migration 0321): an ordered list of question ids per paper. Own rows only; only teacher accounts may save.';

-- updated_at follows every edit; the paper count is capped per teacher.
CREATE OR REPLACE FUNCTION private.teacher_papers_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF (SELECT count(*) FROM public.teacher_papers WHERE user_id = NEW.user_id) >= 500 THEN
      RAISE EXCEPTION 'A teacher can keep at most 500 papers' USING ERRCODE = 'P0001';
    END IF;
  ELSE
    NEW.user_id := OLD.user_id;
    NEW.created_at := OLD.created_at;
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END $$;

CREATE TRIGGER teacher_papers_guard
  BEFORE INSERT OR UPDATE ON public.teacher_papers
  FOR EACH ROW EXECUTE FUNCTION private.teacher_papers_guard();

ALTER TABLE public.teacher_papers ENABLE ROW LEVEL SECURITY;

CREATE POLICY teacher_papers_select_own ON public.teacher_papers
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE POLICY teacher_papers_insert_own ON public.teacher_papers
  FOR INSERT TO authenticated WITH CHECK (
    user_id = (select auth.uid())
    AND EXISTS (SELECT 1 FROM public.teacher_accounts t WHERE t.user_id = (select auth.uid()))
  );

CREATE POLICY teacher_papers_update_own ON public.teacher_papers
  FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY teacher_papers_delete_own ON public.teacher_papers
  FOR DELETE TO authenticated USING (user_id = (select auth.uid()));
