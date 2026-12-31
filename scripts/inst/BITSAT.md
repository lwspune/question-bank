# BITSAT papers (2022-2026)

BITSAT is taken on computers in many shifts and BITS Pilani publishes no paper and no key. The
sources are third-party papers put together from the exam: one 130-question set a year. They are
filed as `pyq` (owner, 2026-12-31: "label as pyqs only, that's what students search for").
**Where a paper came from stays in this file and in `question_reviews`.** It is never written on a
student page, in a solution, a mock title or `pyq_note`.

## What is where

| Thing | Place |
|---|---|
| Source PDFs (outside the repo) | `<PYQs>/BITSAT/examgoal/BITSAT_<year>.pdf`; shift PDFs in `recalled_shift_pdfs/` with `SOURCES.tsv` |
| Transcription + our solution | `data/bitsat/<year>.blocks.txt` |
| Second pass (the printed third-party key) | `data/bitsat/<year>.pass2.json`, read by `bitsat_key.py` |
| Rulings on every disagreement | `data/bitsat/<year>.adjudication.json` |
| Figure boxes | `data/bitsat/<year>.figures.json`, cut by `figures.py bitsat/<year>` |

Each paper: Chemistry 1-30, English Proficiency 31-40, Logical Reasoning 41-60, Mathematics
61-100, Physics 101-130. The exam: 130 questions, 3 hours, +3 / -1, 390 marks. The 12 bonus
questions an early finisher may open are not in the papers or the mocks.

## How the answers were checked

Every question was solved from the page image without the key, then compared with the key:

| Year | Same as the key | Ruled by hand |
|---|---|---|
| 2026 | 127 / 130 | 53 (key right); grace 57, 67, 102 |
| 2025 | 125 / 130 | 26, 36, 90 (key right); grace 8, 63, 93 |
| 2024 | 125 / 130 | 87 (key right); grace 42, 58, 64, 109 |
| 2023 | 126 / 130 | 14 (ours stands); grace 74, 86, 102 |
| 2022 | 127 / 130 | grace 52, 63, 74, 114 |

A grace question is defective as printed (two right options, no right option, a wrong number). It
keeps the key's letter, carries a notice above the solution and gives full marks in the mock.

## What is in the bank

644 rows, PUBLIC since 2026-12-31 (650 printed questions, 6 of them in two years): five subjects,
17 grace questions, 5 mocks (`bitsat-<year>`, MOCKS.md). Notes for every chapter of 5 or more
questions: `/notes/bitsat-maths` (21), `-physics` (14), `-chemistry` (16), `-english` (3),
`-reasoning` (8). No daily homework plans yet.

## Traps

- **Six questions of 2024 are 2025's**: 23, 24, 28, 29, 30 (same numbers) and 104 (2025's 116).
  Both blocks carry the same text, so the bank holds one row. Commit 2025 before 2024, then list
  the row ids in `BITSAT_REPEATS` (`scripts/mocks/bitsatSittings.ts`) so both mocks stay whole.
- Figure boxes are fractions of the page inside `BITSAT_MARGINS`, not of the whole page. The source
  prints pale branding behind the drawings: `ink_only()` removes it.
- 2026 Q112 prints an arrow the wrong way round; `"mirror"` in the figures file turns it.

## Run

```
npx tsx scripts/inst/check.ts bitsat/2026
python -P -E scripts/inst/figures.py bitsat/2026
npx tsx --env-file=.env.local scripts/inst/seed.ts bitsat/2026 --apply      # once
npx tsx --env-file=.env.local scripts/inst/commit.ts bitsat/2026 --apply    # PRIVATE, newest year first
npx tsx --env-file=.env.local scripts/mocks/build.ts --paper=bitsat --apply
```

## Sources left out: the "memory-based" shift PDFs

31 PDFs that call themselves BITSAT 2025 and 2026 shift papers (14 sets, 180 questions, 6 to 22 a
set) were read on 2026-12-31 and **none was used**. 24 of the 180 repeat, nearly word for word,
questions of the 2022-2025 papers above under a 2026 shift's name, and most of the others are
one-line textbook questions ("the angle between two lines in 3D can be found using: dot product")
that read like nothing in the five papers. Nothing in them shows they were asked in BITSAT, so
calling them past-year questions would be false. Do not ingest them later without better evidence.
