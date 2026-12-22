# Board /notes (Rajasthan Board Class 12): what differs from MP Board Class 12

Written 2026-12-22 (owner: notes for Rajasthan Board Class 12 Physics, Chemistry, Maths and Biology,
up to 15 agents, no push). **Read `scripts/notes-pipeline/cbse/NOTES_BRIEF.md`,
`scripts/notes-pipeline/up/NOTES_BRIEF.md`, `scripts/notes-pipeline/bihar/NOTES_BRIEF.md` and
`scripts/notes-pipeline/mp/NOTES_BRIEF.md` first and follow all four.** This file lists only where
Rajasthan differs; where they disagree THIS file wins.

## Exam, names, prefixes

- DB exam `Rajasthan Board Class 12`; route `rajasthan-12-<subject>` (`rajasthan-12-physics`,
  `-chemistry`, `-maths`, `-biology`); `title` is "<chapter name>: Rajasthan Board Class 12
  <Subject>" (Maths: "Rajasthan Board Class 12 Maths"); the tag map's `"exam"` is
  `"Rajasthan Board Class 12"`.
- Page prefix `rjp-` / `rjc-` / `rjm-` / `rjb-<code>`, concept prefix `rjp<code>` etc., CONST
  `RJ_PH_<CODE>` / `RJ_CH_` / `RJ_MA_` / `RJ_BI_` (your task message gives them).
- Your dump is in `generated-papers/` of the worktree (`_cdsk_<prefix>.*`).
- The board is BSER (Board of Secondary Education, Rajasthan); "RBSE" is the common name. Either is fine.

## The model and the source

This is the FIFTH or SIXTH set of board notes on one NCERT chapter (CBSE, UP, Bihar, MP, and
Karnataka is being written at the same time by another agent). **The MP Board Class 12 notes of the
same chapter (`src/app/notes/mp-12-<subject>/<slug>/`) are the nearest model for depth and shape;
Bihar, UP and CBSE come next. Biology has no MP or Bihar notes: use UP Board 12 Biology
(`src/app/notes/up-board-12-biology/`) and CBSE 12 Biology (`src/app/notes/cbse-12-biology/`).
Surface Chemistry: use `src/app/notes/up-board-12-chemistry/surface-chemistry/`.** Read the
model's `chapter.ts` and every page file first. **Write every definition, intuition, worked example,
self-check, rep and trap fresh, with new numbers, new compounds, new functions and new organisms.**
Never reuse another board's slug or concept slug. The main session runs an overlap check against
every sibling.

## Every row is a board row

The dump has only `BOARD <year>` rows: BSER papers of 2020, 2023, 2025 and 2026 (no 2024, no 2022:
never say "2020 to 2026" as if every year were there). One paper per subject per year, English only.
Chapters are small (5 to 27 rows): one or two concepts a page is normal.

## The paper (`scripts/rbse-12/README.md` "Paper shape")

56 marks (Maths 80), 3 h 15 min, Sections A to D.
- **2025 and 2026:** Section A objective, every part compulsory: Q1 eighteen MCQs, Q2 fill in the
  blanks, Q3 very short answers. Section B short answers; Sections C and D long answers, each with
  an OR (its own row, `14 (OR)`). Science papers carry half marks (an MCQ is 1/2 mark).
- **2023:** Q1 nine MCQs (Maths twelve), fill-ins and very short answers of 1 mark; B 1 1/2 marks
  (Maths 2), C 3, D 4.
- **2020:** no MCQs; set on the OLD RBSE syllabus, which asked some topics the NCERT book never had
  or dropped. Teach such a row briefly, say it was the 2020 paper on the old syllabus, and give it
  less weight.

## Answers

BSER publishes no key and no marking scheme. Every answer is ours, with a reader's pen ticks as a
second reading on some papers. Solve EVERY row yourself first and list each difference with your
working and confidence (HIGH / MED / LOW). A solution that opens with **Note:** (a defect, or where
the Hindi and English differ: the Hindi is valid) is deliberate. A key or answer change is never
yours to make: report it.

## Counts and the intro

The intro's first sentence states the bank fact: the total questions, all from Rajasthan Board
Class 12 papers (name the years your dump has). `whyItMatters` gives the page's count and what the
paper asked, with years.

## Workspace

Up to fifteen agents write in the same `generated-papers/` folder, each on its own prefix: never
open, edit or delete another prefix's files. Keep tool output small: never `cat` a whole dump, read
the compact dump in chunks of about 150 lines. Typecheck only your own files (CBSE brief).
