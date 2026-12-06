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

Source: scans of the board's print hosted by Sakshi Education ("Previous
Papers-2025"); see config.ts. No 2026 board-print scan was openly available on
2026-12-06.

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
