-- 0358_no_italic_method_notes.sql: the italic method note is refused too (2026-12-16)
--
-- WHY: 0280 refuses a method note written in square brackets ("[Answer worked
-- out by PYQ Vault: ...]"). The UP Board lane wrote the same kind of note as an
-- italic closing line instead, "*Solution by PYQ Vault: UP Board does not publish
-- an answer key.*" (Hindi: "*हल PYQ Vault द्वारा: ...*"), and 0280 could not see it:
-- 5,137 PUBLIC questions and 5,133 Hindi translations carried it. It tells a
-- student how the answer was got and nothing they can act on, which the owner
-- rule of 2026-11-22 keeps off every student surface. The owner OK'd the cut on
-- 2026-12-16; scripts/up-board/cut-no-key-note.ts recorded the fact in
-- question_reviews and cut the line from the rows and the lane's source files
-- before this ran.
--
-- WHAT: the same CHECK on both places a solution lives. The openings are
-- src/lib/questions/methodNotes.ts (ITALIC_NOTE_OPENINGS); tests/method-notes.test.ts
-- holds the two together. Case-sensitive (!~), like the splitter: an italic
-- line is these exact words after a "*".
--
-- ORDER: apply only after the cut, or the ALTER fails on the rows still
-- carrying the line (which is the point: it cannot go on over a dirty table).

ALTER TABLE public.questions
  ADD CONSTRAINT questions_solution_no_italic_method_note CHECK (
    solution IS NULL OR solution !~ '\*(Solution by PYQ Vault|हल PYQ Vault द्वारा)'
  );

ALTER TABLE public.question_translations
  ADD CONSTRAINT question_translations_solution_no_italic_method_note CHECK (
    solution IS NULL OR solution !~ '\*(Solution by PYQ Vault|हल PYQ Vault द्वारा)'
  );
