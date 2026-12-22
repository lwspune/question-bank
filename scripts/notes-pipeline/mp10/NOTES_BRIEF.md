# Board /notes (MP Board Class 10): what differs from UP Board Class 10

Written 2026-12-22 (owner: notes for MP Board Class 10 Science, Maths and Social Science, up to 15
agents, no push). **Read `scripts/notes-pipeline/cbse/NOTES_BRIEF.md` and
`scripts/notes-pipeline/up/NOTES_BRIEF.md` (including its "UP Board Class 10" section) first and
follow both, and `scripts/notes-pipeline/mp/NOTES_BRIEF.md` for MPBSE's question formats.** This
file lists only where MP Class 10 differs; where they disagree THIS file wins.

## Exam, names, prefixes

- DB exam `MP Board Class 10`; routes `mp-10-science`, `mp-10-maths`, `mp-10-social-science`;
  `title` is "<chapter name>: MP Board Class 10 <Subject>" (Maths: "MP Board Class 10 Maths");
  the tag map's `"exam"` is `"MP Board Class 10"`.
- Page prefix `mts-` / `mtm-` / `mtx-<code>`, concept prefix `mts<code>` etc., CONST `MT_SC_<CODE>`
  / `MT_MA_` / `MT_SS_` (your task message gives them).
- Your dump is in `generated-papers/` of the worktree (`_cdsk_<prefix>.*`).
- Write for a Class 10 student: shorter sentences and simpler words than the Class 12 notes.

## The model and the source

- **Science and Maths:** UP Board Class 10 (`src/app/notes/up-board-10-science/<slug>/`,
  `up-board-10-maths/<slug>/`) is the nearest model and CBSE Class 10 (`cbse-10-science`,
  `cbse-10-maths`) the second. Read the UP `chapter.ts` and every page file first. **Write every
  definition, example, self-check, rep and trap fresh, with new numbers.** Never reuse a slug.
- **Social Science has NO notes anywhere on the site yet: you write the first.** Shape and depth
  model: UP Board Class 10 Science (a reference-heavy Class 10 board chapter), with
  `kind: "reference"` tables for dates, events, leaders, places, crops, industries, features and
  "distinguish between" answers, and `kind: "formula"` only where a concept is a method (reading a
  map question in words, a cause-and-effect answer laid out in points). Every fact comes from the
  NCERT Class X book: `C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\NCERT\Books\10th\<History |
  Geography | Polity | Economics>\NN. <Chapter>.pdf`. Read it (`pdftotext ... | grep -i`, small
  outputs) and state only what the book states. Dates, names and figures are the commonest wrong
  facts on a history page: check every one.
- The map question (Q23) is answered in words in the bank (where each place lies): teach location
  in words, never as if a map were drawn on the page.

## Every row is a board row

The dump has only `BOARD <year>` rows: MPBSE High School papers of 2023 to 2026, one set a year,
English only. Chapters are small (5 to 25 rows): one or two concepts a page is normal.

## The paper (`scripts/mpbse-10/README.md` "Paper shape")

75 marks, 3 hours, every question compulsory. Q1 to Q5 are objective, each part its own row: MCQs,
fill in the blank, true/false, one word or one sentence, and a match question (ONE row worth all its
parts, both columns as a pipe table). Then 2, 3 and 4 mark answers, each with an OR (its own row,
`6 (OR)`). No assertion-reason, no case study: do not teach either.

## Answers

MPBSE publishes no key. Every answer is ours, with a reader's pen ticks as a second reading. Solve
EVERY row first and list each difference with your working and confidence (HIGH / MED / LOW). A
solution that opens with **Note:** (a defect, or where Hindi and English differ: the Hindi is final)
is deliberate. A key or answer change is never yours to make: report it.

## Counts and the intro

The intro's first sentence states the bank fact: the total questions, all from MP Board Class 10
papers of 2023 to 2026 (check the years in your dump). `whyItMatters` gives the page's count and
what the paper asked, with years.

## Workspace

Up to fifteen agents write in the same `generated-papers/` folder, each on its own prefix: never
open, edit or delete another prefix's files. Keep tool output small. Typecheck only your own files.
