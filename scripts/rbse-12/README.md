# Rajasthan Board Class 12 papers (`rajasthan-12`)

BSER's (Board of Secondary Education, Rajasthan, Ajmer) Senior Secondary papers
of 2025 (March) and 2026 (February): Physics (SS-40), Chemistry (SS-41),
Mathematics (SS-15) and Biology (SS-42). The fourth of six state boards (owner,
2026-12-04), in the shape of `scripts/mpbse-12`, with sections, half marks and
figures added.

## Sources

- BSER posts no past papers. The papers are scans of the board's print (paper
  code on the cover, every question in Hindi then English) hosted by
  selfstudys.com (`/sitepdfs/<id>`), downloaded under the owner's standing OK
  for board-print scans (2026-12-06) and saved under our own names in
  `C:\Vilas\LWS_Pune\RBSE_12\PYQPs\` (`<year>_<Subject>_SS<n>.pdf`).
- **English only** (owner): the English half is transcribed, no translation rows.
  The paper says the Hindi version is valid where the two differ; such a
  difference is a **Note:** in the solution (2025 Biology Q1(xviii)).
- BSER prints one paper per subject (no sets) and keeps its code across years,
  so a paper id is `<year>-<code>`, e.g. `2026-SS40`.

## Paper shape

56 marks (Maths 80), 3 hours 15 minutes, Sections A-D printed. Section A is
objective and every part is compulsory: Q1 eighteen MCQs, Q2 fill in the
blanks, Q3 very short answers. Each part is its own row: ref `Q1i`, printed
number `1(i)`. Section B (Q4-Q13) are short answers; Sections C and D are long
answers, each with an OR: the alternative is `Q14OR`, printed `14 (OR)`, with
`alternativeTo: "Q14"`. Science papers carry half marks (1/2 an MCQ, 1 1/2 a
Section B question). `rbseManifest` counts every non-OR row once, and a paper
whose sum misses the printed maximum is refused.

## Answers

BSER publishes no key, so every answer is ours, written in the paper file
itself (`data/<id>.questions.json` holds solved rows). `derived/<id>.blind.json`
keeps the blind MCQ pass (`answers`) and a reader's pen ticks off the scan
(`ticks`, a second reading, never a key). A stored answer that differs from
either needs an entry in `data/<id>.settled.json`; `validate.ts` and
`commit.ts` refuse otherwise. Twelve ticks disagreed (8 on 2025 Physics, 3 on
2026 Physics, 1 on 2026 Maths); our answer stood each time.

A question defective as printed keeps its print and opens its solution with a
**Note:** paragraph. An MCQ with two right options keeps the answer the board
most likely keyed and carries `grace`; one with none carries `noCorrectOption`
+ `grace`. `commit.ts` adds either to `src/lib/mocks/flawed.json`: 2026 Biology
Q1(xi).

## Figures

A row's `figure` is `{ page, region: [left, top, right, bottom] }`, page
fractions of the source scan. `crop.py` cuts them into `figures/<id>/<ref>.png`
and writes a contact sheet to the path you give (`--sheet=`, outside the repo):
look at it every time, since no stem, option or Hindi line may show beside the
figure. `commit.ts` refuses a figure row without its crop or with a printed
watermark, and uploads each figure once (`--replace-figures` re-uploads).

## Flow

```sh
npx tsx scripts/rbse-12/catalog.ts <subject>   # chapter and subtopic names (NCERT + EXTRA_CHAPTERS shared with Bihar)
npx tsx scripts/rbse-12/validate.ts --all      # solved gate + printed maximum + tick disputes
py scripts/rbse-12/crop.py <id> --sheet=<png>  # figures
```

Then, **from the main checkout** (its `.env.local`; a worktree never holds
production keys):

```sh
npx tsx <worktree>/scripts/rbse-12/seed-exam.ts --apply   # once: exam + subjects
npx tsx <worktree>/scripts/rbse-12/commit.ts <id> [--apply]
npx tsx <worktree>/scripts/rbse-12/flip-public.ts --all [--apply]
npx tsx <worktree>/scripts/question-papers/build.ts --exam=rajasthan-12 [--apply --publish]
```

`commit.ts` writes PRIVATE. Rollback: `delete from questions where source_file
= 'rbse-12-pyq-<id>'`.

## Results

8 papers, 467 rows (144 MCQ, 323 written), 9 figures. 2025 Maths Q11 repeats
2026 Q18 (OR) word for word, so the two papers share one row. No mocks:
eighteen MCQs a paper over 49 chapters leaves no chapter near a chapter test's
floor of 10.
