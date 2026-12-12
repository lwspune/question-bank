# Kerala Plus Two papers (`kerala-12`)

The Directorate of Higher Secondary Education's Second Year Higher Secondary
Examination ("Plus Two") papers of March 2024, 2025 and 2026: Physics (SY-524 /
424 / 224), Chemistry (525 / 425 / 225), Mathematics (Science) (527 / 427 /
227) and Biology (526 / 426 / 226; Part A Botany and Part B Zoology, one paper
of 30 + 30 scores). Added 2026-12-07 (owner). The Say/Improvement sittings are
left out.

## Sources

- The DHSE site was unreachable (2026-12-07). The papers are scans of the
  board's print (the "SY-<code>" box on the cover and every footer) hosted by
  selfstudys.com (2024) and hssreporter.com (2025, 2026), saved under our own
  names in `C:\Vilas\PYQVault\PYQs\Kerala_12\PYQPs\` (`<year>_<Subject>_SY<code>.pdf`;
  2026 Biology is two files, Botany and Zoology).
- hssreporter stamps its logo on each page, outside the question text. A crop
  must never carry it: where it sits inside a figure's box the figure gives a
  `blank` box that `crop.py` paints white first (2026 Biology B17, Z10).
- The DHSE's own answer keys ("Answer Key / Value Points", "Finalized scheme of
  valuation"), from hssreporter, are in `keys\`. 2026 Chemistry's is
  handwritten and was read from page images.

## Language

Bilingual like MPSC (owner, 2026-12-07): each English page is followed by its
Malayalam page. English is the canonical row; the Malayalam is READ from the
print and stored as its translation (lang `ml`, migration 0328, through the
translation RPC), never machine-translated. Solutions are English only. A row
the scan lost the Malayalam for says why in `mlMissing`.

The 2026 Chemistry, Mathematics and Biology scans carry only the English
pages, so those three papers ship English-only (`mlPrinted: false`, owner).

## Paper shape

60 scores, 2 hours. Every part is printed as "Answer any N questions from a to
b", which are the paper's `blocks` (`{ key, first, last, attempt }`); each
question carries its printed score. A multi-part question is one written row,
its parts and their printed scores ("(2)") kept in the stem. An MCQ that sits
inside a written question (Maths "Which of the following...") stays in that
row, its options in the stem and its answer in the solution.

Biology numbers Botany and Zoology from 1 each: refs `B1`... and `Z1`...,
blocks `B1`-`B3` and `Z1`-`Z3` with `part: "B" | "Z"`. `klManifest` counts a
block at `attempt` x its score, and a paper whose sum misses 60 is refused.

## Answers

Each MCQ is solved BLIND first (`derived/<id>.blind.json`), then the DHSE key
is read into `derived/<id>.key.json` and compared; a stored answer that
differs from either needs a hand-settled entry in `data/<id>.settled.json`
(none was needed). Written answers are our own, checked against the key's
value points. Where the key accepts two options the canonical answer is kept
with `grace` and a solution **Note:** (2025 Chemistry Q1, 2026 Physics Q3).
A misprint is kept as printed ("Humen", "valance") and, where it changes the
answer, opens a **Note:**.

## Figures

A row's `figure` is `{ page, region: [left, top, right, bottom], file?, blank? }`,
page fractions of the ENGLISH page of the scan (`file` picks the scan for 2026
Biology). `crop.py` cuts them into `figures/<id>/<ref>.png` and writes a
contact sheet (`--sheet=`, outside the repo): look at it every time. No
question text, no clipped label, no part of the hssreporter logo.

## Flow

```sh
npx tsx scripts/dhse-12/catalog.ts <subject>     # chapter and subtopic names
cd scripts/dhse-12 && npx tsx validate.ts --all  # solved gate + 60 scores + key disputes
py scripts/dhse-12/crop.py <id> --sheet=<png>    # figures
```

Then, **from the main checkout** (its `.env.local`; a worktree never holds
production keys):

```sh
npx tsx <worktree>/scripts/dhse-12/seed-exam.ts --apply   # once: exam + subjects
npx tsx <worktree>/scripts/dhse-12/commit.ts <id> [--apply]
npx tsx <worktree>/scripts/dhse-12/flip-public.ts --all [--apply]
npx tsx <worktree>/scripts/question-papers/build.ts --exam=kerala-12 [--apply --publish]
```

`commit.ts` writes PRIVATE. Rollback: `delete from questions where source_file
= '<lib.sourceFileFor>'`.

## Results

12 papers, 359 transcribed rows (26 MCQ, 333 written), 262 with their
Malayalam print, 43 figures. Every MCQ's blind answer agreed with the DHSE
key. No mocks: at most 5 MCQs a paper.
