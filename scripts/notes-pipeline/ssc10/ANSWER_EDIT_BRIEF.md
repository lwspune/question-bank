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
- Delete scratch files by exact name; never with a wildcard, and never touch the session scratchpad.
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

## Main session: applying a group (not for the agent)

1. Dry run `apply-solution-edits.ts <edits> --roots=scripts/mh-ssc-10/data,scripts/mh-ssc-10-text/data`.
   A row it refuses with "neither the answer nor the passage ... is in any source file" or "not unique
   in the sources" is usually one whose live answer had ALREADY left its source before this work
   (`--scan "Maharashtra State Board Class 10" "<Subject>"` lists them: 24 textbook rows in Science II
   on 2026-12-16). Confirm each refused id is in that scan, then pass it in `--allow-no-source=<id8,...>`
   (the live row is edited; the source stays as stale as it already was). A refused id NOT in the scan
   is a real problem: lengthen the `find` instead.
2. Marathi. Board rows of 2024-2026 carry a Marathi translation (`question_translations`, lang `mr`;
   source `scripts/mh-ssc-10/data/<subject>-<year>.mr-sol.json`). The tool edits English only. For every
   row whose FACT changed (not a dash or a lead-in), rewrite the Marathi solution to match and update
   the live row and its `.mr-sol.json` copy together. Write it through psql from a file that starts
   `SET client_encoding TO 'UTF8';` and checks each UPDATE's row count with `\gset` + `\if`, quitting
   before COMMIT on a miss (a DO block reported 0 rows for an UPDATE that matched, 2026-12-16).
