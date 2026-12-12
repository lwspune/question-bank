# Tamil Nadu Board Class 12 papers (`tamil-nadu-12`)

The Directorate of Government Examinations' Higher Secondary Second Year
("+2") papers of March 2023 to March 2026: Physics (9017 / 8317 / 7417 /
6617), Chemistry (9022 / 8322 / 7422 / 6622), Mathematics (9012 / 8312 / 7412 /
6612) and the combined Biology paper (9027 / 8327 / 7427 / 6627, plus 2022's
5927, which stood in for 2024's until a whole scan was found). The fifth of six state boards (owner, 2026-12-04), in the
shape of `scripts/rbse-12`, with the printed choice blocks added. 2023 and 2024
were added on 2026-12-07 (owner: two more years).

## Sources

- The DGE posts no past papers. The papers are scans of the board's print
  (paper code on every page, Tamil above English on every question) hosted by
  selfstudys.com (`/sitepdfs/<id>`), downloaded under the owner's standing OK
  for board-print scans (2026-12-06) and saved under our own names in
  `C:\Vilas\PYQVault\PYQs\TN_12\PYQPs\` (`<year>_<Subject>_<code><set>.pdf`).
- The selfstudys copy of 2025 Mathematics lacks printed page 9 (Q36-Q40); that
  page is read from another scan of the same print (padasalai.info), saved as
  `alt\2025_Mathematics_original_padasalai.pdf`.
- 2024 Biology (7427): the selfstudys copy skips printed page 7 (Bio-Zoology
  Q1-3), so 2022 Biology (5927, March 2022, selfstudys) stood in for it. Its
  print has two misspelt options (Dipterocarpaceae, Monascus), corrected in the
  text. A whole board-print scan of 7427 Set A is on AglaSem Docs
  (docs.aglasem.com, "TN 12th Question Paper 2024 Biology"; page images at
  `cdn.aglasem.com/aglasem-doc/<id>/<n>.jpg`, image 1 is AglaSem's cover),
  added 2026-12-07; 2022 stays, since its rows are already live.
- **English only** (owner): the English half is transcribed, no translation
  rows. Where the English print is defective the question is read from the
  Tamil, and the solution says so in a **Note:** (2026 Maths Q12).
- A paper id is `<year>-<code>`, e.g. `2026-9017`; one set per paper.

## Paper shape

70 marks (Maths 90), 3 hours. Physics, Chemistry and Maths print Parts I-IV:

- Part I: 15 MCQs (Maths 20), every one compulsory.
- Parts II and III: blocks of whole questions, "Answer any six. Question No.
  24 is compulsory" (Maths "any seven", Q30 and Q40). These are `blocks` in
  `PAPER_RULES`, with the compulsory question named (`upManifest`'s
  `compulsory`).
- Part IV: every question printed as (a) OR (b). Refs `Q34a` + `Q34b`, printed
  `34 (a)` / `34 (b)`, the (b) naming the (a) as `alternativeTo`.

Biology is Bio-Botany then Bio-Zoology, 35 marks each, numbered from 1 in each
half: refs `B1`... and `Z1`..., sections `B1`-`B4` and `Z1`-`Z4`, titled
"Bio-Botany Section 1" and so on (`sectionTitles`). Section 1 is 8 MCQs,
Section 2 "any four" of Q9-Q14, Section 3 "any three" of Q15-Q19 (Q19
compulsory), Section 4 two (a)/(b) pairs. `tnManifest` counts a block at
`attempt` x its mark and one side of each pair, and a paper whose sum misses
the printed maximum is refused.

## Answers

The DGE publishes no key, so every answer is ours, written in the paper file
itself (`data/<id>.questions.json` holds solved rows). `derived/<id>.blind.json`
keeps the blind MCQ pass (`answers`) and a reader's pen ticks off the scan
(`ticks`, a second reading, never a key). A stored answer that differs from
either needs an entry in `data/<id>.settled.json`; `validate.ts` and
`commit.ts` refuse otherwise. Seven ticks disagreed (5 on 2026 Maths, 1 on
2025 Maths, 1 on 2025 Chemistry); our answer stood each time. The 2026 Biology
scan carries a candidate's marks, about half of them wrong, so it is not read.
The 2023 Biology scan's ticks agree with all 16 MCQs (its Botany Q4 has two
ticks; the first is recorded).

A question defective as printed keeps its print and opens its solution with a
**Note:** paragraph (2025 Maths Q10 and 2023 Maths Q7 omit "= 0"). No MCQ
needed grace.

A question the board reprints word for word has the same content hash, so
`commit.ts` leaves the row committed first where it is ("absorbed") and the
other paper's page links it by hash. Seven did on 2026-12-07: 2022 Biology B9,
2023 Maths Q7 and Q45b, 2023 Physics Q34b, 2023 Biology Z20b, 2024 Maths Q1
and Q21, and 2024 Biology B21a (= 2026 Biology B20a).

## Figures

A row's `figure` is `{ page, region: [left, top, right, bottom] }`, page
fractions of the source scan. `crop.py` cuts them into `figures/<id>/<ref>.png`
and writes a contact sheet to the path you give (`--sheet=`, outside the repo):
look at it every time, since no stem, option or Tamil line may show beside the
figure. `commit.ts` refuses a figure row without its crop or with a printed
watermark, and uploads each figure once (`--replace-figures` re-uploads).

## Flow

```sh
npx tsx scripts/tn-12/catalog.ts <subject>   # chapter and subtopic names (NCERT + Bihar's extras + TN_EXTRA)
npx tsx scripts/tn-12/validate.ts --all      # solved gate + printed maximum + tick disputes
py scripts/tn-12/crop.py <id> --sheet=<png>  # figures
```

Then, **from the main checkout** (its `.env.local`; a worktree never holds
production keys):

```sh
npx tsx <worktree>/scripts/tn-12/seed-exam.ts --apply   # once: exam + subjects
npx tsx <worktree>/scripts/tn-12/commit.ts <id> [--apply]
npx tsx <worktree>/scripts/tn-12/flip-public.ts --all [--apply]
npx tsx <worktree>/scripts/question-papers/build.ts --exam=tamil-nadu-12 [--apply --publish]
```

`commit.ts` writes PRIVATE. Rollback: `delete from questions where source_file
= 'tn-12-pyq-<id>'`.

## Results

17 papers, 790 transcribed rows (280 MCQ, 510 written), 7 figures. 2023 and
2024 (2026-12-07) added 372 transcribed rows: 365 new in the bank, 7 absorbed;
2024 Biology (7427) then added 46: 45 new, 1 absorbed. Its Zoology Q19 prints
"RNA replication" for PCR (in both languages) and is answered for DNA with a
**Note:**; Zoology Q6 is keyed to the textbook's Henry Bastian, with a note.
No mocks: 15-20 MCQs a
paper over about 50 chapters leaves no chapter near a chapter test's floor of
10.
