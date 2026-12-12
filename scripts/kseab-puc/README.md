# Karnataka II PUC board papers (`karnataka-12`)

KSEAB's (Karnataka School Examination and Assessment Board) Class 12 papers,
Physics (33), Chemistry (34), Mathematics (35) and Biology (36), with KSEAB's
own scheme of evaluation as the key where KSEAB published one (2026). The
first of six state boards (owner, 2026-12-04); the other five follow this lane's
shape.

## Sources

- Papers and schemes from KSEAB's II PUC student corner
  (`QueEnkStdCorner2027.aspx`, see `config.ts`), saved under their own names in
  `C:\Vilas\PYQVault\PYQs\Karnataka_PUC\PYQPs\`: `<code>_QP_EX<n>_2027.pdf` (paper),
  `<code>_MP_EX<n>_2027.pdf` (scheme). The `2027` is the cycle the page now
  serves; the papers were sat in 2026 (Exam 1 March, Exam 2 April).
- The site keeps only the latest cycle. 2025 is gone and was never archived.
- **2024 and 2025 (Exam 1 only, added 2026-12-07)** are scans of the board's
  print hosted on selfstudys.com (year pages under
  `/books/karnataka/state-books/class-12th/<year>/`, the PDF behind each
  viewer), saved as `<code>_QP_EX1_2025.pdf` (sat March 2024) and
  `<code>_QP_EX1_2026.pdf` (sat March 2025): the file name is again the cycle
  plus one. 2024 has all four subjects. 2025 Biology is not on selfstudys; it
  is AglaSem Docs' board-print scan (docs.aglasem.com, "Karnataka 2nd PUC
  Question Paper 2025 Biology"; page images at
  `cdn.aglasem.com/aglasem-doc/<id>/<n>.jpg`, image 1 is AglaSem's cover),
  joined into `36_QP_EX1_2026.pdf`. No board-print scan of 2023 exists. The 2025 Maths copy has lost some minus
  signs (Q3, Q4, Q6, Q11): restored where the options or the arithmetic fix
  them. The 2024 Biology copy carries a reader's pen ticks on the MCQs.
- Each paper prints Kannada, then English. **English only** (owner): no
  translation rows. The Kannada text layer extracts as garbage; read the
  English pages.

## Scope decisions

- **Part E.** Physics and Biology print Part E for visually-challenged students
  only (it replaces diagram questions): left out, and `validate.ts` refuses it.
  Chemistry's Part E (numerical problems) and Mathematics' Part E (LPP and
  continuity, each with an OR) are regular parts every candidate answers: kept.
- **OR alternatives** are their own row (`Q46OR`, `alternativeTo: "Q46"`), the
  UP convention `papers:build` reads.
- **Picture options** (Biology pedigree symbols, PCR primer drawings): the four
  drawings are one cropped figure and the options read "Figure (a)" to
  "Figure (d)".
- **Repeats.** A question printed word for word in both sittings (Chemistry
  Exam 1 Q5 = Exam 2 Q11) has one content hash, so it stays one row, owned by
  the paper committed first. The second commit says so and leaves it alone.
- **No mocks.** Part A prints 15 MCQs a paper; no chapter holds more than 4
  across both sittings, below the 10 a chapter test needs.

## Papers with no scheme (2024, 2025)

KSEAB posted no scheme for these, so `NO_SCHEME` in `config.ts` lists them and
`solve-merge.ts` compares the blind pass with `derived/<id>.second.json`, a
second blind pass solved again from the transcription, instead of a key.
`commit.ts` records no key reviews for them. Their printed choice differs from
2026 in 2024 (48 to 52 questions, 3 h 15 min): `YEAR_RULES`, read through
`rulesFor(year, subject)` by `papers:build`. 2025 printed the 2026 pattern.

## Flow, per paper

```sh
py scripts/kseab-puc/render.py <id>            # page PNGs in out/<id>/
py scripts/kseab-puc/render.py <id> --text     # the text layer, for transcribing
npx tsx scripts/kseab-puc/catalog.ts <subject> # chapter and subtopic names to copy
# write data/<id>.questions.json (stage: transcribed)
npx tsx scripts/kseab-puc/validate.ts <id>
py scripts/kseab-puc/crop.py <id>              # then LOOK at out/<id>/_figures.png
# write derived/<id>.blind.json BEFORE opening the scheme
py scripts/kseab-puc/render.py <id> --scheme [--text]
# write derived/<id>.key.json (the scheme's letters; alsoAccepted for a second printed answer)
# write derived/<id>.solutions.json ({ref: text}, our own words, no method notes)
npx tsx scripts/kseab-puc/solve-merge.ts <id> --apply   # refuses an unsettled dispute
npx tsx scripts/kseab-puc/validate.ts <id> --stage=solved
```

Then, **from the main checkout** (its `.env.local`; a worktree never holds
production keys):

```sh
npx tsx <worktree>/scripts/kseab-puc/seed-exam.ts --apply   # once: exam + subjects
npx tsx <worktree>/scripts/kseab-puc/commit.ts <id> [--apply]
```

`commit.ts` writes PRIVATE, uploads figures (watermark-checked first) and
records one `question_reviews` row per MCQ (`source_key_crosscheck`, run label
`kseab-puc:<id>-scheme`). Rollback: `delete from questions where source_file =
'kseab-puc-2-pyq-<id>'`.

## Publishing

After the owner's OK: `flip-public.ts --all --apply` (dry run without), then
`npm run papers:build -- --exam=karnataka-12 --apply --publish`. Each subject's
"Answer any N" blocks are `PAPER_RULES` in `config.ts`; a paper whose best score
misses the printed maximum (70, Maths 80) is refused.

## 2026 results

8 papers, 368 transcribed rows, 367 in the bank. Blind pass against KSEAB's
scheme: 120/120 MCQs, 40/40 fill-in-the-blanks. Biology Exam 1 Q5: the scheme
prints (b) OR (c); (c) matches the textbook and is the key, and the solution
tells the student the scheme also gave (b) the mark.

## 2024 and 2025 results (Exam 1)

8 papers (2024 Physics, Chemistry, Maths, Biology; 2025 Physics, Chemistry,
Maths, Biology), 382 transcribed rows, 379 new in the bank: three repeat an
earlier Karnataka paper word for word and share its row (2024 Physics Q29, 2025
Chemistry Q32, 2025 Maths Q40). Two blind passes agreed on all 120 MCQs; the
2024 Biology pen ticks agree on the 14 they mark. No grace. 2025 Biology Q26
(meristem culture) and Q42 (plant breeding) examine the chapter the
rationalised NCERT book dropped, filed under `EXTRA_CHAPTERS`. In all: 16
papers, 746 PUBLIC rows.
