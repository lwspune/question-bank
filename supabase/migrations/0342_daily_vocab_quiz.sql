-- 0342: the daily Instagram quiz becomes an easy vocab quiz (owner, 2026-12-10).
--
-- The daily quiz (the @lws.pune bio link /go/quiz, the Story, the story-reply DM
-- and the Telegram post: lib/quiz/today.ts) rotated through EVERY public quiz,
-- which meant 45 NDA Maths formula quizzes. The owner asked for easy vocab
-- quizzes instead: 5 questions each, built from NDA's own easy Synonym and
-- Antonym past questions.
--
-- Two changes:
--
-- 1. quiz_atoms can hold a PAST QUESTION (source_kind 'pyq', theme 'vocab').
--    Until now every atom came from a /notes concept (formula, reference,
--    practice set, self-check, trap). A pyq atom is a snapshot of one bank
--    question; its atom_key is 'pyq:<question id>', so the UNIQUE atom_key
--    already stops one question going into two quizzes. Its subject_route /
--    chapter_slug / subtopic_slug / concept_slug are the /notes target of the
--    quiz's "learn this" link, as for every other atom (the word's entry in the
--    CDS Vocabulary notes when the word is there, else '' subtopic = the
--    Vocabulary chapter page; lib/quiz/submit.ts notesHrefFor).
--
-- 2. quizzes.daily_rotation says which public quizzes the daily picker uses.
--    Rejected: picking by theme in code. A flag lets the owner put Maths back
--    (or mix) by flipping rows, with no deploy. Default false, so the 45 Maths
--    quizzes leave the rotation but keep their public pages (old Stories and
--    search results still open them). Only a PUBLIC quiz can be in the rotation:
--    an unpublished one would send the bio link to a 404.

ALTER TABLE public.quiz_atoms DROP CONSTRAINT quiz_atoms_source_kind_check;
ALTER TABLE public.quiz_atoms ADD CONSTRAINT quiz_atoms_source_kind_check
  CHECK (source_kind = ANY (ARRAY['formula', 'reference', 'practiceSet', 'selfCheck', 'trap', 'pyq']));

ALTER TABLE public.quiz_atoms DROP CONSTRAINT quiz_atoms_theme_check;
ALTER TABLE public.quiz_atoms ADD CONSTRAINT quiz_atoms_theme_check
  CHECK (theme = ANY (ARRAY['formula', 'property', 'computation', 'fact', 'trap', 'vocab']));

-- A pyq atom is keyed by the question it copies.
ALTER TABLE public.quiz_atoms ADD CONSTRAINT quiz_atoms_pyq_key_check
  CHECK (source_kind <> 'pyq' OR atom_key ~ '^pyq:[0-9a-f-]{36}$');

ALTER TABLE public.quizzes ADD COLUMN daily_rotation boolean NOT NULL DEFAULT false;

ALTER TABLE public.quizzes ADD CONSTRAINT quizzes_daily_rotation_public_check
  CHECK (NOT daily_rotation OR public_slug IS NOT NULL);
