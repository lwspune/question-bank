# Telangana Board Class 12 (`telangana-12`)

TGBIE Intermediate Second Year ("Senior Inter") board papers, English version,
on /question-papers. Every question is written (Sections A, B, C); there are no
MCQs, so no mocks and no key. Every model answer is ours.

## Papers

| Id | Paper | Marks | Sections |
|---|---|---|---|
| 2025-0219 | Physics Paper II | 60 | A 10 x 2 (all) · B any 6 of 8 x 4 · C any 2 of 3 x 8 |
| 2025-0223 | Chemistry Paper II | 60 | as Physics |
| 2025-0266 | Mathematics Paper IIA | 75 | A 10 x 2 (all) · B any 5 of 7 x 4 · C any 5 of 7 x 7 |
| 2025-0293 | Mathematics Paper IIB | 75 | as IIA |
| 2025-0227 | Botany Paper II | 60 | as Physics |
| 2025-0231 | Zoology Paper II | 60 | as Physics |
| 2024-0219 · 2023-0219 | Physics Paper II | 60 | as 2025 |
| 2024-0223 | Chemistry Paper II | 60 | as 2025 |
| 2024-0266 · 2023-0266 | Mathematics Paper IIA | 75 | as 2025 |
| 2023-0293 | Mathematics Paper IIB | 75 | as 2025 |
| 2024-0227 · 2023-0227 | Botany Paper II | 60 | as 2025 |
| 2023-0231 | Zoology Paper II | 60 | as 2025 |
| 2026-0219 · 0223 · 0266 · 0293 · 0227 · 0231 | all six papers | 60 / 75 | as 2025 |

Source: scans of the board's print hosted by Sakshi Education ("Previous
Papers-2025"); see config.ts. No 2026 board-print scan was found there on
2026-12-06.

2026 (added 2026-12-07) is the six board-print scans on AglaSem Docs
(docs.aglasem.com, "Telangana Class 12 Question Paper 2026 <Subject>"; the page
images sit at `cdn.aglasem.com/aglasem-doc/<id>/<n>.jpg`, image 1 is AglaSem's
cover), saved to `SOURCE_ROOT` as `<year>_<Subject>.pdf`. They carry a reader's
pen ticks, ignored. 2026 carries 45 repeats (87 new rows of 132). Two printed
characters sit under the scan's watermark: Maths IIA Q19's x coefficient (-18,
the only value that gives roots in A.P., the textbook's own problem) and Q8's
second term (\(\frac{x^2}{2}\)). AglaSem's 2024 Maths IIB is a cropped phone
photo missing Q8-Q10 and Q24, so that gap stays.

2024 and 2023 (added 2026-12-07) are Sakshi's "Previous Papers-2024/2023" scans,
saved to `SOURCE_ROOT` as `<year>_<Subject>.pdf`. 2024 Chemistry is a phone
photo of a candidate's copy (pen ticks on the question numbers, ignored). Not
found as a board-print scan: 2024 Zoology, 2024 Maths IIB, 2023 Chemistry
(Sakshi's 2024 list and its PDF folder stop at four papers, its 2023 list at
five).

Telangana repeats questions year to year. A repeat printed word for word (or
differing only in capitals or an article) copies the earlier paper's row, so
it hashes the same and `commit.ts` absorbs it under the new paper instead of
adding a duplicate (2026 also copied three that differ only by a spelling,
"aluminium", a plural or "of the following"): 2024 and 2023 carry 42 such rows (156 new rows of 198 transcribed). Every Maths answer was
checked numerically by a script (integrals, derivatives of the answers, the
counting and probability results) as the second derivation.

## Adding a paper

1. Transcribe it SOLVED into `data/<year>-<code>.questions.json`: `kind` (config
   `KINDS`), refs `Q<n>` in printed order, `section` A/B/C, the section's mark,
   chapter and subtopic from `npx tsx scripts/ts-12/catalog.ts <Subject>`, and a
   model answer. Add the id to config `PAPERS`.
2. `npx tsx scripts/ts-12/validate.ts --all` (read-only; exits 1 on any error).
3. From the MAIN checkout: `npx tsx ../<worktree>/scripts/ts-12/commit.ts <id>`
   (dry run), then `--apply`. Rows are written PRIVATE.
4. After review: `flip-public.ts <id> --apply`, then
   `scripts/question-papers/build.ts --exam=telangana-12 --apply --publish`.

## Traps

- Two papers share a DB subject (Maths IIA + IIB, Botany + Zoology): `kind`
  names the paper and goes into its title.
- The catalog is CBSE 11 + 12 plus `TS_EXTRA` (chapters the rationalised NCERT
  books dropped and Telangana still teaches).
- Never convert a literal `\n` to a line break in a draft: it eats LaTeX `\neg`
  and `\notin`. `paperIssues` refuses a line starting with such a tail.
