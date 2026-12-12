# Karnataka SSLC papers (`karnataka-10`)

KSEAB's (Karnataka School Examination and Assessment Board) SSLC Exam 1
papers of 2023-2026 (March/April): Mathematics (81-E), Science (83-E) and
Social Science (85-E, the whole paper), Set A of each, English medium. The
fourth Class 10 state board (owner, 2026-12-07), after Bihar, Rajasthan and
MP, in the shape of `scripts/mpbse-10` with KSEAB's paper.

## Sources

- KSEAB keeps no past papers online. The papers are scans of the board's
  print (subject code, set and date on the cover): 2023, 2024 and 2026 from
  selfstudys.com (`/sitepdfs/<id>`), 2025 from karnatakaboard.com, downloaded
  under the owner's standing OK for board-print scans and saved under our own
  names in `C:\Vilas\PYQVault\PYQs\Karnataka_SSLC\PYQPs\`
  (`<year>_<Subject>_<code>_SetA.pdf`). 2023 is the board's digital PDF (a
  text layer; "UNREVISED FULL SYLLABUS"), 2024 photocopy scans, 2025 and 2026
  flat scans.
- **English only** (owner): the English-medium paper prints its section
  headings in Kannada too; they are not stored.
- **Maths and Science** file onto CBSE 10's chapter names (KTBS prints the
  NCERT books in Karnataka's order), plus the dropped NCERT chapters shared
  with the Bihar lane (`EXTRA_CHAPTERS`). **Social Science is Karnataka's own
  book** (KTBS Social Science Parts 1 and 2, revised 2022: History, Political
  Science, Sociology, Geography, Economics, Business Studies, 33 chapters), so
  it files onto `SOCIAL_CHAPTERS` alone, never CBSE's. On /board the registry
  marks it `stateBoard.ownBooks: ["Social Science"]`: that subject borrows no
  NCERT chapters (lib/board/stateBoard.ts `borrowsSubject`).
- A paper id is `<year>-<code>-<set>` (`2026-83E-A`); the page slug lowercases
  it (`2026-83e-a`).

## Paper shape

80 marks, 3 hours 15 minutes (the 15 minutes of reading included), 38
questions numbered straight through under printed Roman sections that group
them by marks. Q1-Q8 are MCQs in Maths and Social Science; Science prints
three parts (A Physics, B Chemistry, C Biology), each restarting its sections,
so a Science row's `section` is its part and its MCQs are Q1-2, Q13-15 and
Q26-28. Every question is compulsory; some offer an internal choice, its own
row (`Q25OR`, printed `25 (OR)`, `alternativeTo: "Q25"`). `kaManifest` counts
every non-OR row once and refuses a paper that misses 80.

| Papers | Rows | MCQs | ORs |
|---|---|---|---|
| 2023-2025, each | 45 | 8 | 7 |
| 2026 Maths, Science | 47 | 8 | 9 |
| 2026 Social Science | 46 | 8 | 8 |

`MCQ_COUNT` in `config.ts` holds each paper's MCQ count.

## Answers

No KSEAB key could be found for these sets, so every answer is ours, written
in the paper file (`data/<id>.questions.json`). `derived/<id>.blind.json`
keeps the blind MCQ pass (`answers`) and a reader's pen ticks off the scan
(`ticks`, a second reading, never a key). A stored answer that differs from
either needs an entry in `data/<id>.settled.json`; `validate.ts` and
`commit.ts` refuse otherwise.

- **KSEAB's own model answers exist for 2023 Science (83-E, 10.04.2023)**, for
  the other versions of the paper (same questions, different order). All 8 of
  our MCQs agree with them; Q24 (the periodic table) and Q36(OR) follow them.
- 2026 Social Science carries pen ticks on all 8 MCQs; 5 disagree with ours
  (Q3, Q4, Q5, Q7, Q8: SAARC in Kathmandu, Devaraj Urs, NavIC, corporate tax,
  a savings account), each settled for our answer. 2026 Science's 8 ticks
  agree.
- No grace.

Notes a reader will see (each a **Note:** in the solution):

- **2024 Maths Q25(OR) is defective**: the printed p(x), quotient and
  remainder do not fit any g(x). The Note says so and solves it as far as
  the numbers allow (the owner's policy for a question defective as printed:
  PUBLIC with a notice).
- 2023 Science Q36(OR): follows the board's model answer (situation 1); the
  Note says strictly both situations show natural selection.
- 2025 Social Q13 and 2026 Social Q16 print "section" for Article 17.

## Figures

A row's `figure` is `{ page, region: [left, top, right, bottom], mask? }`,
page fractions of the source. `py -P crop.py <id> --sheet=<png>` cuts them
into `figures/<id>/<ref>.png` and writes a contact sheet; look at it every
time. `mask` boxes are painted white (a printed answer blank, a label that is
the answer). KSEAB stamps each 2026 copy's serial number in large digits
across the page: `--stamp=<page>:<l>,<t>,<r>,<b>` names one copy of it and
crop.py whitens every match; a figure's `clear` boxes take any other stray
mark. Two 2026 Maths figures had the stamp across the drawing itself, so they
are drawn anew (`redraw: true`, `redraw.py`: the same shape, labels and
numbers, nothing added).

`commit.ts` refuses a figure over 1 MiB (the question-images bucket's limit):
2025 Maths Q14, a scanned graph sheet at 1.37 MB, failed mid-upload until it
was quantised to 32 colours (428 KB).

## Running it

From the worktree (read-only):

```sh
npx tsx scripts/kseab-sslc/validate.ts --all
npx tsx scripts/kseab-sslc/catalog.ts social        # chapters a subject may file onto
```

From the MAIN checkout (production writes; the worktree has no `.env.local`):

```sh
npx tsx <worktree>/scripts/kseab-sslc/seed-exam.ts --apply   # once: exam + 3 subjects
npx tsx <worktree>/scripts/kseab-sslc/commit.ts <id> --apply  # PRIVATE
npx tsx <worktree>/scripts/kseab-sslc/flip-public.ts --all --apply
npx tsx <worktree>/scripts/question-papers/build.ts --exam=karnataka-10 --apply --publish
```

Two questions repeat across years (2024 Maths Q28 is 2023's Q29, 2026 Maths
Q26 is 2025's Q26); `commitStaged` keeps the first row, and the paper build finds
it by content hash, so both papers carry it.

## Status (2026-12-08)

12 papers, 543 rows PUBLIC (96 MCQ, 447 written), 48 figures, all 12 papers
on /question-papers. Not done: other sets, the supplementary Exam 2 and 3
papers, years before 2023.
