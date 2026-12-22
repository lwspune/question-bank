# Notes wave 2 (2026-12-22): the chapter agent's task

You draft the /notes for the chapter(s) your task message names, one chapter after the other. You
read and draft; the main session checks, decides and writes the database. Your task message gives,
per chapter: the lane brief, exam, subject, DB chapter name, route, slug, page prefix, concept
prefix, CONST, the model chapter folder(s) and the source book.

Written for the second notes wave (owner, 2026-12-22: Bihar, Karnataka and Rajasthan Class 10, MP
Board 12 Biology, UGC NET Paper 1, CTET Paper II, MHT-CET Biology; up to 10 agents). It is
`WAVE_AGENT_TASK.md` (wave 1) with the worktree and the lanes changed; its checks are the same.

## Where you work

- Work ONLY in the worktree `C:\Users\vilas\Downloads\qb-notes-wave2`. Use absolute paths, or start
  every shell command with `cd /c/Users/vilas/Downloads/qb-notes-wave2 && `. Never touch
  `C:\Users\vilas\Downloads\Question_Bank` (another checkout) or any other folder, except to READ a
  source book.
- Your dump: `generated-papers/_cdsk_<prefix>.compact.md` (read ALL of it, about 150 lines at a
  time), `.md` (full answers and the sitting of each row, grep an id prefix), `.json` (full ids).
- Write ONLY: `src/app/notes/<route>/<slug>/_data/<page>.ts` + `chapter.ts`,
  `generated-papers/_tag-<prefix>.json`, `generated-papers/_prep-<prefix>.md`, and scratch files
  named `generated-papers/_scratch-<prefix>-*`. Delete your scratch files when done, each by its exact full name (list them first). Never delete with a wildcard: `_scratch-ktm-*` also matches the files of other agents working on the same board, who run at the same time as you.
- Never: a database write, `tag-chapter.ts`, `register.py`, git (not even `git status`), any
  `index.ts` or route page, `src/lib/**`, `scripts/*/data/*`, another prefix's files, a dev server,
  the full-project `tsc`, `npm test`, `npm run` anything.

## Follow the briefs

Read the lane brief your task message names and every brief it tells you to read, then the model
chapter's `chapter.ts` and every page file. The hard limits, text rules, tag-map shape and
per-chapter steps of those briefs all apply. Write every `.ts` file with the Write or Edit tool,
never a shell heredoc or Python string.

## Checks before you finish each chapter (all must pass)

1. Scoped typecheck: `generated-papers/_scratch-<prefix>-tsconfig.json` extending `../tsconfig.json`
   with only your `_data` files in `"include"`; `npx tsc --noEmit -p <that file>`: zero errors.
2. Tag map: a one-line script proves every row of the `.json` dump appears exactly once across
   `concepts`, `expect` equals the dump's row count, every `subtopics` value is an exact DB subtopic
   name from the dump, and every `pyqExampleId` in your pages is a full id tagged under that same
   concept AND on that same page.
3. No em dash, en dash, " - " or " -- " as a dash in anything you wrote (grep your files).
4. Every number in a worked example, self-check, rep and trap re-worked (a script is fine).
5. Overlap: for each other notes page of the same chapter slug (`src/app/notes/*/<slug>/_data`), run
   `python scripts/notes-pipeline/overlap.py <your _data> <that _data> --show=5`. Above 8%, reword
   the shared runs it prints in your own words (keep the facts and the book's key terms), then re-run.
6. `formula.latex` is BARE LaTeX: never wrapped in `\(...\)` or `\[...\]`. A reference table has 2 to
   5 columns (notes:lint fails 6 or more). Grep your files for `latex: "\\(` and count your columns.
7. Every concept has a `pyqExampleId` (except a foundation `kind: "formula"` concept the brief
   allows), no featured row is one you dispute or a NOTICE row, and no practice rep, self-check or
   worked example reuses the featured question's numbers.

## Your report and final message

The report `generated-papers/_prep-<prefix>.md` (under 80 lines) as the lane brief says. Say that
you CHECKED each row against its key and answer (never claim you solved "blind": the dump shows the
keys). Your FINAL MESSAGE must be at most 8 lines per chapter: `DONE <prefix>`, pages / concepts /
traps, disputed keys (id prefix + one line each, or "none"), wrong model answers (count, details in
the report), refile candidates (count), and any check that did not pass. Keep tool output small all
along.
