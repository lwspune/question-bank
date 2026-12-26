-- 0386_learn_more_subjects.sql: Learn courses in six more subjects (2026-12-26).
--
-- WHAT: learn_courses.subject (0192, widened by 0293) also takes 'polity',
-- 'economics', 'history', 'geography', 'english' and 'computer-science'.
--
-- WHY: Concept Ladder now teaches NDA's General Ability chapters (Polity,
-- Economics, History, Geography, English: 24 chapters) and Maharashtra Std XII
-- Computer Science (9 chapters), each named as the question bank names its
-- chapter. The owner OK'd importing all six on 2026-12-26. Concept Ladder adds
-- the export targets once PYQ Vault takes the subjects: without this the
-- import's learn_seed_courses fails the CHECK (23514).
--
-- Same shape as 0293: a CHECK, not a lookup table, because a subject needs
-- code anyway (src/lib/learn/subjects.ts, BANK_SUBJECTS in bankLinksBuild.ts).
-- Widening a CHECK cannot invalidate an existing row, and the deployed code
-- never meets a row it cannot handle until the import, which runs after the
-- push that teaches it the new subjects.

alter table public.learn_courses drop constraint learn_courses_subject_check;

alter table public.learn_courses
  add constraint learn_courses_subject_check check (
    subject in ('maths', 'physics', 'chemistry', 'biology', 'polity', 'economics', 'history', 'geography', 'english', 'computer-science')
  );
