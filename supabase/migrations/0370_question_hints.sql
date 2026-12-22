-- 0370_question_hints.sql
--
-- WHY: a Hint button on the question card (/browse, the chapter pages and
-- notes practice), with the hint as a short block above the open solution on
-- a question's own page (owner, 2026-12-23). A hint is a nudge that comes
-- BEFORE an answer, so it has to show at once, free and signed out. That
-- rules out writing it live with V on every tap: it is written once per
-- question, checked once that it does not give the answer away, and stored
-- here.
--
-- Rejected: (a) a live V call per tap (a wait, a cost on every signed-out
-- tap, and nothing checks it before a student reads it); (b) the solution's
-- first line as the hint (read on 8 rows on 2026-12-23: it often IS the
-- answer, or a sentence fragment such as "Let A ="); (c) a table of its own
-- (one hint per question, read with the question on every card: a column
-- saves a join on the busiest read path).
--
-- HOW: one nullable column. NULL = no hint, and the card shows no button.
-- It is NOT part of content_hash (the hash is the caller's stem + options +
-- answer, so a hint added later never makes the question look new), and it
-- is not watched by questions_data_log_update, so writing hints adds no
-- data-log rows.
--
-- The CHECK holds the shape only: one paragraph, 20-400 characters, no
-- table, no method note (the 0280 rule for solutions). Whether a hint gives
-- the answer away depends on the question's options and key, which a CHECK
-- cannot read: that is lib/questions/hintCheck.ts, which every write path
-- runs before it saves (scripts/hints/apply.ts).
--
-- Safe for the deployed app: an added nullable column, read by no live code
-- until the branch that renders it ships.

ALTER TABLE public.questions ADD COLUMN hint text;

ALTER TABLE public.questions
  ADD CONSTRAINT questions_hint_shape CHECK (
    hint IS NULL OR (
      char_length(hint) BETWEEN 20 AND 400
      AND position(E'\n' IN hint) = 0
      AND hint !~ '\|\s*-{3}'
      AND hint !~* '\[(Answer worked out by PYQ Vault|One sample answer written by PYQ Vault|उत्तर PYQ Vault|Derived answer|Answer derived from the printed|Answer from the official)'
    )
  );

COMMENT ON COLUMN public.questions.hint IS
  'A nudge shown before an answer (the card''s Hint button, 0370). Never names the answer: checked by lib/questions/hintCheck.ts before every write. NULL = no hint, no button.';
