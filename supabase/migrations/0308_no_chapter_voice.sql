-- 0308_no_chapter_voice.sql: a solution answers; it does not talk about the textbook (2026-12-03)
--
-- WHY: owner, 2026-12-03. Reading MH State Board solutions for the exam twins
-- turned up 310 PUBLIC rows (SSC X, HSC XII, SB XI, SB IX, CBSE) whose solution
-- talked ABOUT the book instead of answering: page citations "(p13)", "on
-- printed p41", "[Note: the chapter does not mention X ...]", and whole answers
-- such as "This chapter does not describe the Chipko Movement ... a short note
-- cannot be written from this lesson". To a student that is a remark on how the
-- answer was sourced, the same class as 0280's method notes. Every row was
-- rewritten by hand (scripts/reviews/rewrite-chapter-voice.ts), and the 6 PRIVATE
-- rows too, so nothing in either table matches before this runs.
--
-- WHAT: five patterns, the same on both places a solution lives. They are
-- src/lib/questions/methodNotes.ts CHAPTER_VOICE_RES (chapterVoiceHits) written
-- as Postgres regexes; tests/method-notes.test.ts reads them back out of this
-- file and runs the JS rule's examples through both, so the two cannot drift.
--  1. a page citation in brackets: (p13), (pp. 42-43), (p39, p42), (printed p5).
--     Case-sensitive on purpose: (P680) is a photosystem, (P1) a labelled person.
--  2. "printed p41"   3. "on p20"
--  4. "the chapter / this lesson / the textbook / the book does not | doesn't |
--     never | nowhere mention | state | describe | ..." (any case)
--  5. "cannot be written from this lesson" (any case)
-- What stays allowed: a note on a misprint or on a textbook key that differs
-- ("[Textbook note: ...]", "[Textbook misprint: ...]"), which changes what a
-- student does with the question. How an answer was got goes in question_reviews.

ALTER TABLE public.questions
  ADD CONSTRAINT questions_solution_no_chapter_voice CHECK (
    solution IS NULL OR (
      solution !~ '\((printed )?pp?\.? ?[0-9]+([[:space:]]?[-–,][[:space:]]?p?[0-9]+)*\)'
      AND solution !~ '\mprinted pp?\.? ?[0-9]'
      AND solution !~ '\mon pp?\.? ?[0-9]+\M'
      AND solution !~* '\m(the|this) (chapter|lesson|textbook|book)(''s)? (does not|doesn''t|never|nowhere) (mention|state|name|describe|use|print|give|define|say|explain|cover|list|discuss)'
      AND solution !~* 'cannot be written from (this|the) (lesson|chapter|textbook|book)'
    )
  );

ALTER TABLE public.question_translations
  ADD CONSTRAINT question_translations_solution_no_chapter_voice CHECK (
    solution IS NULL OR (
      solution !~ '\((printed )?pp?\.? ?[0-9]+([[:space:]]?[-–,][[:space:]]?p?[0-9]+)*\)'
      AND solution !~ '\mprinted pp?\.? ?[0-9]'
      AND solution !~ '\mon pp?\.? ?[0-9]+\M'
      AND solution !~* '\m(the|this) (chapter|lesson|textbook|book)(''s)? (does not|doesn''t|never|nowhere) (mention|state|name|describe|use|print|give|define|say|explain|cover|list|discuss)'
      AND solution !~* 'cannot be written from (this|the) (lesson|chapter|textbook|book)'
    )
  );
