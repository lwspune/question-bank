-- 0372_translation_hints.sql
--
-- WHY: the card's Hint (0370) is stored on the English row only, so a reader
-- who picked Hindi or Marathi on an NDA, SSC CGL, MPSC or MH SSC Class 10
-- question saw an English hint under a translated question (SUGGESTIONS.md
-- ledger, 2026-12-23). The hint now has a copy in the question's second print
-- language, on the translation row, the same way the solution does.
--
-- Rejected: (a) hint_hi / hint_mr columns on questions (0118 rejected
-- per-language columns on the hot row for the same reason: one column per
-- language, and the /browse sort carries every column); (b) a hint table of
-- its own (one hint per question per language, read with the translation
-- the card already embeds: a column costs no join).
--
-- HOW: one nullable column with the same shape CHECK as questions.hint
-- (0370). NULL = the card falls back to the English hint. Whether a hint
-- gives the answer away needs the options and key, which a CHECK cannot read:
-- scripts/hints/lib.ts judgeTranslatedHint runs before every write
-- (scripts/hints/apply-translations.ts), against both prints.
--
-- put_question_translation (0118) upserts text, context and solution only, so
-- a translation re-ingest keeps its hint.
--
-- Safe for the deployed app: an added nullable column, read by no live code
-- until the branch that renders it ships.

ALTER TABLE public.question_translations ADD COLUMN hint text;

ALTER TABLE public.question_translations
  ADD CONSTRAINT question_translations_hint_shape CHECK (
    hint IS NULL OR (
      char_length(hint) BETWEEN 20 AND 400
      AND position(E'\n' IN hint) = 0
      AND hint !~ '\|\s*-{3}'
      AND hint !~* '\[(Answer worked out by PYQ Vault|One sample answer written by PYQ Vault|उत्तर PYQ Vault|Derived answer|Answer derived from the printed|Answer from the official)'
    )
  );

COMMENT ON COLUMN public.question_translations.hint IS
  'The card hint (0370) in this translation''s language (0372). Checked by scripts/hints/lib.ts judgeTranslatedHint before every write. NULL = the card shows the English hint.';
