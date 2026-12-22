# Board /notes (Karnataka II PUC): what differs from MP Board Class 12

Written 2026-12-22 (owner: notes for Karnataka II PUC Physics, Chemistry, Maths and Biology, up to
15 agents, no push). **Read `scripts/notes-pipeline/cbse/NOTES_BRIEF.md`,
`scripts/notes-pipeline/up/NOTES_BRIEF.md`, `scripts/notes-pipeline/bihar/NOTES_BRIEF.md` and
`scripts/notes-pipeline/mp/NOTES_BRIEF.md` first and follow all four.** This file lists only where
Karnataka differs; where they disagree THIS file wins.

## Exam, names, prefixes

- DB exam `Karnataka II PUC`; route `karnataka-12-<subject>` (`karnataka-12-physics`, `-chemistry`,
  `-maths`, `-biology`); `title` is "<chapter name>: Karnataka II PUC <Subject>" (Maths: "Karnataka
  II PUC Maths"); the tag map's `"exam"` is `"Karnataka II PUC"`.
- Page prefix `kap-` / `kac-` / `kam-` / `kab-<code>`, concept prefix `kap<code>` etc., CONST
  `KA_PH_<CODE>` / `KA_CH_` / `KA_MA_` / `KA_BI_` (your task message gives them).
- Your dump is in `generated-papers/` of the worktree (`_cdsk_<prefix>.*`).
- "II PUC" is Karnataka's name for Class 12 (Pre-University Course, second year). Say "II PUC" or
  "Class 12" in prose; both are right.

## The model and the source

This is the FIFTH or SIXTH set of board notes on one NCERT chapter (CBSE, UP, Bihar, MP, and
Rajasthan is being written at the same time by another agent). **The MP Board Class 12 notes of the
same chapter (`src/app/notes/mp-12-<subject>/<slug>/`) are the nearest model for depth and shape;
Bihar, UP and CBSE come next. Biology has no MP or Bihar notes: use UP Board 12 Biology
(`src/app/notes/up-board-12-biology/`) and CBSE 12 Biology (`src/app/notes/cbse-12-biology/`).**
Read the model's `chapter.ts` and every page file first. **Write every definition, intuition, worked
example, self-check, rep and trap fresh, with new numbers, new compounds, new functions and new
organisms.** Never reuse another board's slug or concept slug. A standard fact or formula stays the
same; the prose around it must be your own. The main session runs an overlap check against every
sibling.

## Every row is a board row

The dump has only `BOARD <year>` rows: KSEAB II PUC papers of 2024 (Exam 1), 2025 (Exam 1) and
2026 (Exam 1 in March and Exam 2 in April), English only. Chapters are small (4 to 28 rows): one or
two concepts a page is normal.

## The paper (`scripts/kseab-puc/README.md`, `config.ts` PAPER_RULES)

70 marks (Maths 80), 3 hours (2024: 3 h 15 min). Printed in Kannada then English; we store English.
- **Part A, 1 mark a question:** fifteen MCQs, then five fill in the blanks (choose from the words
  given). Teach the quick fact and name in traps the option a hurried student picks.
- **Then parts with a printed choice ("answer any N"):** 2-mark and 3-mark short answers, 5-mark
  long answers, and (Physics, Chemistry) a part of numerical problems. Maths Part E (Q46, Q47, LPP
  and continuity, each with an OR) is compulsory. An OR is its own row (`46 (OR)`).
- Physics and Biology print a Part E for visually-challenged students only: it is not in the bank.
- Count the formats and years from YOUR dump with a script.

## Answers

KSEAB published a scheme of evaluation for 2026 (both exams): those MCQ keys are the board's own and
usually right. 2024 and 2025 have no scheme: those keys were solved twice blind by us. Solve EVERY
row yourself first anyway and list each difference with your working and confidence (HIGH / MED /
LOW); say which year it is, since a 2026 disagreement means re-reading the scheme. A solution that
tells the student the scheme also accepted another answer is deliberate. A key or answer change is
never yours to make: report it.

## Counts and the intro

The intro's first sentence states the bank fact: the total questions, all from Karnataka II PUC
board papers of 2024 to 2026. `whyItMatters` gives the page's count and what the paper asked, with
years.

## Workspace

Up to fifteen agents write in the same `generated-papers/` folder, each on its own prefix: never
open, edit or delete another prefix's files. Keep tool output small: never `cat` a whole dump, read
the compact dump in chunks of about 150 lines. Typecheck only your own files (CBSE brief).
