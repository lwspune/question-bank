-- 0319_teacher_accounts.sql -- who is a teacher on createquestionpaper.pyqvault.com.
--
-- WHY (owner, 2026-12-05; TEACHER_SITE_SPEC.md): the teacher site is a
-- question-paper maker on its own host, sold as a ₹1,999 Teacher Plan (the
-- `teacher` entitlement scope). "Anyone who signs up as a teacher" is a teacher:
-- the account is NOT verified (a teacher cannot be), it is recorded when the
-- person signs in on the teacher host (its /welcome handler).
--
-- WHY A TABLE OF ITS OWN, not a column on student_profiles or an org: the
-- teacher site may become a separate product (an answer-sheet scanner and more),
-- so its data lives apart from the student app's and can be moved out whole.
-- An institute's staff (org_members) are a different thing and keep their own
-- tools; a self-signed-up teacher has no org.
--
-- WHAT READS IT: the student emails and pushes leave these accounts out
-- (lib/email/service readStudents), since every one of them is written for
-- students. Later phases add the teacher's name and logo, papers and chat use.
--
-- WRITES: a user may insert their OWN row (the welcome handler runs with the
-- user's JWT); nobody updates or deletes through the API. The service role
-- bypasses RLS for scripts and the cleanup of a deleted user (FK cascade).

CREATE TABLE public.teacher_accounts (
  user_id    uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.teacher_accounts IS
  'Accounts that signed in on the teacher site, createquestionpaper.pyqvault.com (migration 0319). Unverified by design. Left out of student emails and pushes.';

ALTER TABLE public.teacher_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY teacher_accounts_select_own ON public.teacher_accounts
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE POLICY teacher_accounts_insert_own ON public.teacher_accounts
  FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
