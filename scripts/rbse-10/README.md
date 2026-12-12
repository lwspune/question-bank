# Rajasthan Board Class 10 papers (`rajasthan-10`)

BSER's (Board of Secondary Education, Rajasthan, Ajmer) Secondary papers of
2023, 2024, 2025 and 2026: Mathematics (S-09), Science (S-07) and Social
Science (S-08, the whole paper). The second Class 10 state board (owner,
2026-12-07), a copy of `scripts/rbse-12` with Class 10's subjects.

## Sources

- BSER posts no past papers. The papers are the board's print (paper code on
  the cover, every question in Hindi then English) hosted by selfstudys.com
  (`/sitepdfs/<id>`), downloaded under the owner's standing OK for
  board-print scans and saved under our own names in
  `C:\Vilas\PYQVault\PYQs\RBSE_10\PYQPs\` (`<year>_<Subject>_S<n>.pdf`).
  2023, 2025 and 2026 are scans; 2024 is the board's own typeset pages (QR
  code, footers, no answers written in).
- What the files lack: the 2023 scans skip printed page 2 (instructions only,
  no question lost); the outline map page of the Social Science papers is
  absent or blank, so the map question (2026 Q20, 2025 Q20, 2024 Q22, 2023
  Q23) is answered in words: where each place lies.
- **English only** (owner): the English half is transcribed, no translation
  rows. The paper says the Hindi version is valid where the two differ; such a
  difference is a **Note:** in the solution.
- Every subject files onto CBSE 10's subjects and chapter names (BSER teaches
  the NCERT books), plus the dropped NCERT chapters shared with the Bihar lane
  (`EXTRA_CHAPTERS` in `config.ts`), so a chapter reads the same across boards.
- A paper id is `<year>-<code>`, e.g. `2026-S07`.

## Paper shape

80 marks, 3 hours 15 minutes, Sections A-D printed, every question
compulsory. Section A: Q1 MCQs, Q2 fill in the blanks, Q3 very short answers,
1 mark each; each part is its own row (ref `Q1i`, printed `1(i)`). Sections B,
C and D are 2, 3 and 4 mark answers; the later questions each print an OR
(`Q14OR`, printed `14 (OR)`, `alternativeTo: "Q14"`). `rbseManifest` counts
every non-OR row once and refuses a paper that misses 80.

| Year | Questions | MCQs (Q1) | OR from |
|---|---|---|---|
| 2025, 2026 | 20 | 18 | Q14 |
| 2024 | 22 | 15 | Q16 |
| 2023 | 23 | 12 | Q21 (Maths Q21) |

`expectMcqFor` in `config.ts` holds each paper's MCQ count.

## Answers

BSER publishes no key, so every answer is ours, written in the paper file
(`data/<id>.questions.json`). `derived/<id>.blind.json` keeps the blind MCQ
pass (`answers`) and a reader's pen ticks off the scan (`ticks`, a second
reading, never a key). A stored answer that differs from either needs an entry
in `data/<id>.settled.json`; `validate.ts` and `commit.ts` refuse otherwise.
Only the 2025 Maths scan carries ticks: 17, all agreeing. No grace.

## Figures

A row's `figure` is `{ page, region: [left, top, right, bottom], mask? }`,
page fractions of the source. `mask` paints white boxes over marks inside the
crop (a reader's pencil answer, a stray dot, a line of stem text). `crop.py`
cuts them into `figures/<id>/<ref>.png` and writes a contact sheet to the path
you give (`--sheet=`, outside the repo): look at it every time.

## Flow

```sh
npx tsx scripts/rbse-10/catalog.ts <subject>   # chapter and subtopic names
npx tsx scripts/rbse-10/validate.ts <id>       # solved gate + printed maximum + tick disputes
py scripts/rbse-10/crop.py <id> --sheet=<png>  # figures
```

Then, **from the main checkout** (its `.env.local`; a worktree never holds
production keys):

```sh
npx tsx <worktree>/scripts/rbse-10/seed-exam.ts --apply   # once: exam + subjects
npx tsx <worktree>/scripts/rbse-10/commit.ts <id> [--apply]
npx tsx <worktree>/scripts/rbse-10/flip-public.ts --all [--apply]
npx tsx <worktree>/scripts/question-papers/build.ts --exam=rajasthan-10 [--apply --publish]
```

`commit.ts` writes PRIVATE. Rollback: `delete from questions where source_file
= 'rbse-10-pyq-<id>'`.

## Results

12 papers, 693 rows (189 MCQ, 504 written), 18 figures. No mocks: at most
eighteen MCQs a paper leaves no chapter near a chapter test's floor of 10.
