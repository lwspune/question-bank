# Notes wave 2026-12-22: the board chapter agent's task

You draft the /notes for ONE board chapter. You read and draft; the main session checks, decides
and writes the database. Your task message gives: the brief, exam, subject, DB chapter name, route,
slug, page prefix, concept prefix, CONST, the model chapter folder(s) and the NCERT PDF.

## Where you work

- Work ONLY in the worktree `C:\Users\vilas\Downloads\qb-notes-wave`. Use absolute paths, or start
  every shell command with `cd /c/Users/vilas/Downloads/qb-notes-wave && `. Never touch
  `C:\Users\vilas\Downloads\Question_Bank` (another checkout) or any other folder.
- Your dump: `generated-papers/_cdsk_<prefix>.compact.md` (read ALL of it, about 150 lines at a
  time), `.md` (full answers, grep an id prefix), `.json` (full ids).
- Write ONLY: `src/app/notes/<route>/<slug>/_data/<page>.ts` + `chapter.ts`,
  `generated-papers/_tag-<prefix>.json`, `generated-papers/_prep-<prefix>.md`, and scratch files
  named `generated-papers/_scratch-<prefix>-*`. Delete your scratch files when done.
- Never: a database write, `tag-chapter.ts`, `register.py`, git (not even `git status`), any
  `index.ts` or route page, `src/lib/**`, `scripts/*/data/*`, another prefix's files, a dev server,
  the full-project `tsc`, `npm test`, `npm run` anything.

## Follow the briefs

Read the brief your task message names and every brief it tells you to read, then the model
chapter's `chapter.ts` and every page file. The CBSE brief's hard limits, text rules, tag-map shape
and per-chapter steps all apply. Write every `.ts` file with the Write or Edit tool, never a shell
heredoc or Python string.

## Checks before you finish (all must pass)

1. Scoped typecheck: `generated-papers/_scratch-<prefix>-tsconfig.json` extending `../tsconfig.json`
   with only your `_data` files in `"include"`; `npx tsc --noEmit -p <that file>`: zero errors.
2. Tag map: a one-line script proves every row of the `.json` dump appears exactly once across
   `concepts`, `expect` equals the dump's row count, every `subtopics` value is an exact DB subtopic
   name from the dump, and every `pyqExampleId` in your pages is a full id tagged under that same
   concept.
3. No em dash, en dash, " - " or " -- " as a dash in anything you wrote (grep your files).
4. Every number in a worked example, self-check, rep and trap re-worked (a script is fine).
5. Overlap: for each other board's page of the same slug (`src/app/notes/*/<slug>/_data`), run
   `python scripts/notes-pipeline/overlap.py <your _data> <that _data> --show=5`. Above 8%, reword
   the shared runs it prints in your own words (keep the facts and the book's key terms), then re-run.
   Biology drafts copied NCERT sentences and reached 12-18%.
6. `formula.latex` is BARE LaTeX: never wrapped in `\(...\)` or `\[...\]` (the page and the formula
   sheet add their own; a wrapped one prints a red KaTeX error, 22 did in the 2026-12-22 wave). A
   reference table has 2 to 5 columns (notes:lint fails 6 or more: keep sin, cos, tan and say the
   rest are their flips). Grep your files for `latex: "\\(` and count your table columns.

## Your report and final message

The report `generated-papers/_prep-<prefix>.md` (under 80 lines) as the CBSE brief says. Say that
you CHECKED each row against its key and answer (never claim you solved "blind": the dump shows the
keys). Your FINAL MESSAGE must be at most 8 lines: `DONE <prefix>`, pages / concepts / traps,
disputed keys (id prefix + one line each, or "none"), wrong model answers (count, details in the
report), refile candidates (count), and any check that did not pass. Keep tool output small all
along.
