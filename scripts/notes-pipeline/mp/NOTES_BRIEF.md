# Board /notes (MP Board Class 12): what differs from Bihar and UP

Written 2026-12-22 (owner: MP Board Class 12 notes, Chemistry, Physics and Maths, up to 10 agents,
no push). **Read `scripts/notes-pipeline/cbse/NOTES_BRIEF.md`, `scripts/notes-pipeline/up/NOTES_BRIEF.md`
and `scripts/notes-pipeline/bihar/NOTES_BRIEF.md` first and follow all three.** This file lists only
where MP differs; where they disagree THIS file wins.

## Exam, names, prefixes

- DB exam `MP Board Class 12`; route `mp-12-<subject>` (`mp-12-chemistry`, `mp-12-physics`,
  `mp-12-maths`); `title` is "<chapter name>: MP Board Class 12 <Subject>" (Maths: "MP Board
  Class 12 Maths"); the tag map's `"exam"` is `"MP Board Class 12"`.
- Page prefix `mpc-<code>` / `mpp-<code>` / `mpm-<code>`, concept prefix `mpc<code>` / `mpp<code>` /
  `mpm<code>`, CONST `MP_CH_<CODE>` / `MP_PH_<CODE>` / `MP_MA_<CODE>` (codes are register.py's
  CHAPTERS table, the same two letters as CBSE).
- Your dump is already in `generated-papers/` of the worktree you work in (`_cdsk_<prefix>.*`).
- A long chapter name (over ~30 characters) can lose the subject from its <title>: the main session
  adds `titleSubject` at registration. Do not worry about it.

## The model and the source

This is the FOURTH set of board notes on one NCERT chapter (CBSE, UP and Bihar came first). The
Bihar Board Class 12 notes of the same chapter (`src/app/notes/bihar-12-<subject>/<slug>/`) are the
nearest model (same depth, a board with a big objective part); UP and CBSE are the second and third.
Read the Bihar `chapter.ts` and every Bihar page file first. **Write every definition, intuition,
worked example, self-check, rep and trap fresh, with new numbers, new compounds and new functions.**
Never reuse a CBSE, UP or Bihar slug or concept slug. A standard fact or formula stays the same; the
prose around it must be your own.

## Every row is a board row

The dump has only `BOARD <year>` rows: MPBSE Higher Secondary papers of 2023 (March), 2024
(February), 2025 (March) and 2026 (February), ONE paper per subject per year. Each chapter has only
6 to 29 rows, so the pages are short: one or two concepts a page is normal. There are no textbook
rows.

## The paper (`scripts/mpbse-12/README.md`)

70 marks (Maths 80), 3 hours, every question compulsory. Printed in Hindi then English; we store the
English.
- **Q1 to Q5 are objective, 1 mark a part:** six MCQs (seven on the 2023 Physics and Chemistry
  papers), then fill in the blank, true or false, match the column, and one-word / one-sentence
  answers. Each part is its own row (Q# like `1(iii)`). About a third of the marks. Teach the quick
  fact, the exact word a blank wants, and name in traps the option or word a hurried student picks.
  A true/false row: teach the fact so the student can say WHY it is false.
- **Q6 onward are whole questions of 2, 3 or 4 marks, each with an internal OR.** The OR is its own
  row (Q# like `6 (OR)`). A 2-mark answer is a definition with its formula, a short reason, or a
  two-step numerical; 3 and 4 marks are a derivation, a mechanism or several reactions, a labelled
  diagram with its working, or a longer numerical. There are no 5-mark questions and no
  assertion-reason or case-study items: do not teach either.

## Answers

MPBSE publishes no key and no marking scheme. Every answer in the bank is ours, with a reader's pen
ticks as a second reading on some papers. Solve EVERY row yourself first (every MCQ before the star,
every blank, every true/false, every numerical before its answer). List each difference with your
working and confidence (HIGH / MED / LOW). A solution that opens with **Note:** about a defective
question is deliberate. A key or answer change is never yours to make: report it.

## Old-syllabus rows

If a row asks a topic the rationalised NCERT book dropped, teach it briefly, say which year asked it
and that the present book drops it. Do not drop the row.

## Counts and the intro

The intro's first sentence states the bank fact: the total questions, all from MP Board Class 12
papers of 2023 to 2026. Count everything from the dump with a script (objective parts vs written
questions, which years). `whyItMatters` gives the page's question count and what the MP paper
asked, with years.

## Featured questions

Prefer a 2025 or 2026 row when one fits as well, a written row over a one-word row when both fit,
and never a row you dispute. An OR row may be featured.

## Workspace

Up to ten agents write in the same `generated-papers/` folder, each on its own prefix: never open,
edit or delete another prefix's files. Keep tool output small: never `cat` a whole dump, read the
compact dump in chunks of about 150 lines.
