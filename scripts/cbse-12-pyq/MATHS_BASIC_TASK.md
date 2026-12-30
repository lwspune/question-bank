# Task: one series of CBSE Class 10 Mathematics (Basic), papers and solutions

You are given ONE series of a year, for example 2025 430/1: three sets, paper ids
`2025-430-1-1`, `2025-430-1-2`, `2025-430-1-3`. You write, for each set:

1. `data/<id>.questions.json`: every question of the ENGLISH paper, as printed;
2. `data/_sol_<id>.txt`: a worked solution for each question no earlier paper prints.

All paths are under `C:\Users\vilas\Downloads\qb-cbse10-gaps\scripts\cbse-12-pyq\`. Run every
command from `C:\Users\vilas\Downloads\qb-cbse10-gaps` (start each shell call with that `cd`;
if the `cd` fails, stop). You never write to the database and never use git.

Every `npx tsx <script>` below is run as `npx tsx --env-file=../Question_Bank/.env.local <script>`
(axis.ts and validate.ts only read). Never copy, print or open that file.

## Read first, in order

1. `TRANSCRIPTION_BRIEF.md` (sections 2 to 6 and 10 to 11 matter most; ignore its appendix of chapters)
2. `CLASS10_ADDENDUM.md` (it wins where the two differ)
3. `SOLUTION_BRIEF.md` (before you write solutions)
4. The finished example: the first 60 lines, and one case study, of `data/2025-30-1-1.questions.json`,
   and three or four solutions in `data/2025-30-1-1.topaper.json`. Do not read those files whole.

Chapter and subtopic names: `npx tsx scripts/cbse-12-pyq/axis.ts --subject=maths10`. Copy them
exactly. Basic files on the same chapters as Standard.

## Pages

- `out/<id>/contact.png`: every page of the booklet, small. Start here.
- `out/<id>/pNN.png`: the pages. `out/<id>/ms/pNN.png`: the marking scheme.
- If a page is hard to read, crop and enlarge it. Read maths from the picture, never a text layer.

## The order of work

1. **Set 1.** Transcribe it whole. Read the General Instructions first and check the marks
   pattern against CLASS10_ADDENDUM section 2. Answers of the MCQs come from the marking scheme.
   Work each MCQ yourself too: if you disagree, keep the scheme's letter and add a `_flag`.
2. `npx tsx scripts/cbse-12-pyq/validate.ts <id>` until it prints `validation clean.`
   ("all answered: false" is expected when the board voided an MCQ.)
3. **Sets 2 and 3.** The three sets share most questions in another order. Read every question
   on ITS OWN page and compare it with set 1. If it is the same question, reuse set 1's stem,
   context and options byte for byte (a small script that copies rows by ref is the right way),
   with this set's number, and its own `setId`. If anything differs, a number included, write
   it fresh. MCQ options in another order are a different row. Every set's file holds EVERY question.
4. `npx tsx scripts/cbse-12-pyq/draft-topaper.ts <id>` for each set, in order 1, 2, 3. It prints
   the refs that need a solution.
5. Write `data/_sol_<id>.txt` with one block per printed ref:

   ```
   ===Q1===
   the solution

   ===Q21a===
   ...
   ```

   Follow the scheme's method, check every number, and explain the steps so a student who got it
   wrong can follow. MCQ: a line or two, ending with the option in full, for example
   "So the value is 6, which is option (B) 6." Wrong scheme arithmetic: see SOLUTION_BRIEF section 3.
   Never mention marks.
6. `python -P scripts/cbse-12-pyq/check-sidecar.py <id>` until it prints `sidecar clean.`

## Rules that cost time before

- Write files with the Write tool, or with a Python script FILE. Never through a heredoc,
  `python -c` or `node -e`: they eat backslashes.
- Your scratch files go in `C:\Users\vilas\AppData\Local\Temp\claude\s\479302621844\scratchpad\<first paper id>\`,
  never in the repo. Delete them at the end.
- `_figure` begins `REQUIRED`, `ILLUSTRATIVE` or `DECORATIVE` and ends `Page idx N` (the page of
  THIS set). A drawing the question cannot be answered without is REQUIRED; every part of a
  case study that needs it carries it. Say in the note WHERE on the page the drawing is and what it
  shows. Do not crop figures yourself.
- The question for visually impaired candidates printed after some questions is not transcribed.
- No em dash and no spaced dash in anything you write yourself. Text copied from the paper keeps its own.
- Keep tool output small. Do not print whole data files.
- Do not edit any other file in this folder. Do not start other agents.

## Report (short)

Rows and solutions per set; how many rows of sets 2 and 3 are shared; every question the board
voided; every `_flag` where the key or the stem looks wrong, with your reason; every scheme error
you bracketed; which refs need a figure, with page idx; anything you could not do.
