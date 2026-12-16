# Model-answer edits (MH SSC Class 10): the agent's brief

One agent drafts minimal edits to a group of live model answers. **It drafts; the main session
reviews and applies** with `scripts/notes-pipeline/hsc/apply-solution-edits.ts
--roots=scripts/mh-ssc-10/data,scripts/mh-ssc-10-text/data`, which writes the live row and every
source copy. Written 2026-12-16 (owner: fix answers as the notes are written). Adapted from
`scripts/notes-pipeline/hsc/ANSWER_EDIT_BRIEF.md`.

Your input is `generated-papers/_ans-<group>.json` (and the readable `.md`): one object per row,
`{ id, chapter, kind, year, number, flagged, stem, solution }`. `kind: "pyq"` is a Maharashtra SSC
board past-paper answer, `"practice"` a Balbharati textbook exercise. `chapter` is the notes prefix
(e.g. `ss2-l2`).

Your output is `generated-papers/_edits-<group>.json`, an array of
`{ "id": "<full uuid>", "why": "<one line>", "find": "<exact passage>", "replace": "<new passage>" }`,
and a short report `generated-papers/_edits-<group>.md` (under 60 lines).

**Keep tool output small.** Read in chunks of about 150 lines; never print a whole file.

## Hard limits

- Write ONLY those two files and scratch files named `generated-papers/_scratch-<group>-*`.
- Never: a DB write, git, `apply-solution-edits.ts`, any file under `src/` or `scripts/*/data`.
- Write the JSON with a script (Python `json.dump(..., ensure_ascii=False)` or Node), never by
  hand-typing escapes: the solutions are full of LaTeX backslashes.

## The edits

1. **Dashes.** Every em dash (—) and en dash (–) in every solution goes, except a minus sign
   inside maths (those are − or -, not dashes; leave maths alone). Replace each with what the
   sentence needs: a full stop, a colon, a comma, or brackets. A range "2–4 mm" becomes "2 to 4 mm".
   Do not reword anything else in the sentence unless the punctuation alone reads badly.
2. **Method notes.** A line or lead-in about how the answer was got or where a fact comes from goes:
   "The chapter states it directly:", "The chapter says", "Straight from the chapter's definition:",
   "derived", "verified", "Note: the answer key printed in the source ...". Keep the fact itself,
   reworded as a plain statement when the lead-in carried the grammar. Keep a line that changes what
   the student does with this question (a misprint, a question that cannot be answered as printed).
   A `[Textbook ...]` bracket at the start of an answer is deliberate: keep it unless the ruling says
   otherwise. Keep plain "Check:" lines that verify the student's own arithmetic.
3. **Flagged rows** (`flagged: true`): the main session's ruling in
   `generated-papers/_rulings-<chapter>.md` says what to change, or "leave". Do exactly that. Check
   the fact against the Balbharati PDF named in your task message (PyMuPDF `page.get_text()`, run
   `python` WITHOUT `-I`, `PYTHONIOENCODING=utf-8`, small grep-sized outputs) and write it in the
   book's terms. A problem that needs a FIGURE, or a change to the STEM or options, cannot be fixed
   here: list it in the report, do not edit.
4. Nothing else. No style rewrites of answers that are fine.

## Rules for `find`

- `find` must occur EXACTLY ONCE in the current solution. Include enough context (about 15 to 30
  characters either side) to make it unique.
- Several edits on one row are applied in order, each to the result of the one before, so a later
  `find` must match the text AFTER earlier edits on that row.
- Keep `\(...\)` delimiters balanced in every `replace`; never split a maths zone.

## Before you finish

Run a check script over your edits against `_ans-<group>.json`: apply them in order per row and
confirm that every `find` matched exactly once, that no — or – is left in any edited row's text
outside maths, that no method-note lead-in is left, that `\(` and `\)` counts are equal in every
result, and that every row with a dash has at least one edit. Report the counts.

Final message (short): rows edited, dashes removed, flagged rows fixed (one line each), flagged
rows left (and why), anything you are unsure of.
