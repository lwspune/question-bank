# Karnataka II PUC board papers (`karnataka-12`)

KSEAB's (Karnataka School Examination and Assessment Board) Class 12 papers,
Physics (33), Chemistry (34), Mathematics (35) and Biology (36), with KSEAB's
own scheme of evaluation as the key. The first of six state boards (owner,
2026-12-04); the other five follow this lane's shape.

## Sources

- Papers and schemes from KSEAB's II PUC student corner
  (`QueEnkStdCorner2027.aspx`, see `config.ts`), saved under their own names in
  `C:\Vilas\LWS_Pune\Karnataka_PUC\PYQPs\`: `<code>_QP_EX<n>_2027.pdf` (paper),
  `<code>_MP_EX<n>_2027.pdf` (scheme). The `2027` is the cycle the page now
  serves; the papers were sat in 2026 (Exam 1 March, Exam 2 April).
- The site keeps only the latest cycle. 2025 is gone and was never archived.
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
