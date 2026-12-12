# MP Board Class 12 papers (`mp-12`)

MPBSE's (Madhya Pradesh Board of Secondary Education) Higher Secondary annual
papers of 2023 (March), 2024 (February), 2025 (March) and 2026 (February),
Physics, Chemistry, Mathematics ("Higher Mathematics" in 2023-2025) and
Biology, one set of each (the set the scan carries). The third of six state
boards (owner, 2026-12-04), in the shape of `scripts/bseb-inter`; 2023 and 2024
added 2026-12-07.

## Sources

- MPBSE posts no past papers. The papers are scans of the board's print (paper
  code and set on the cover, every question in Hindi then English) hosted by
  selfstudys.com (`/sitepdfs/<id>`), downloaded under the owner's standing OK
  for board-print scans (2026-12-06) and saved under our own names in
  `C:\Vilas\PYQVault\PYQs\MP_Board_12\PYQPs\` (`<year>_<Subject>_<code>_Set<X>.pdf`).
  The 2024 scans are photos of the printed booklet (Physics and Maths carry a reader's
  pen ticks); 2023 are flat scans.
- **English only** (owner): the English half is transcribed, no translation rows.
- MPBSE prints a new paper code every year (2026 Physics 265307, 2025 Physics
  202535, 2024 I-0768, 2023 U-618), so a paper id is `<year>-<code>-<set>`
  (`2024-I0768-A`). The page slug lowercases the whole id (`2023-u618-b`): the
  papers table refuses an uppercase slug.

## Paper shape

70 marks (Maths 80), 3 hours, no sections printed. Q1-Q5 are objective and
every part is compulsory: six MCQs (Q1; seven on the 2023 Physics, Chemistry
and Biology papers, set by `mcq` in `PAPERS`), then fill in the blank, true/false,
match the column and one-word answers. Each part is its own row: ref `Q1i`,
`Q3c`, printed number `1(i)`. Q6 onward are whole questions (2, 3 or 4 marks)
each with an OR: the alternative is `Q6OR`, printed `6 (OR)`, with
`alternativeTo: "Q6"`. `mpManifest` counts every non-OR row once, and a paper
whose sum misses the printed maximum is refused.

## Answers

MPBSE publishes no key, so every answer is ours, written in the paper file
itself (`data/<id>.questions.json` holds solved rows). `derived/<id>.blind.json`
keeps the blind MCQ pass (`answers`) and a reader's pen ticks off the scan
(`ticks`, a second reading, never a key). A stored answer that differs from
either needs an entry in `data/<id>.settled.json`; `validate.ts` and
`commit.ts` refuse otherwise. Six ticks disagreed (2026 Maths Q1(ii), 2025
Biology Q1(i) and Q1(v), 2024 Maths Q1(vi), 2023 Physics Q1(d), 2023 Chemistry
Q1(vii)); our answer stood each time.

A question defective as printed keeps its print, opens its solution with a
**Note:** paragraph and, for an MCQ with no right option, is grace
(`noCorrectOption` + `grace`; `commit.ts` adds it to
`src/lib/mocks/flawed.json`): 2025 Maths Q1(vi).

## Flow

```sh
npx tsx scripts/mpbse-12/catalog.ts <subject>   # chapter and subtopic names (NCERT + EXTRA_CHAPTERS shared with Bihar)
npx tsx scripts/mpbse-12/validate.ts --all      # solved gate + printed maximum + tick disputes
```

Then, **from the main checkout** (its `.env.local`; a worktree never holds
production keys):

```sh
npx tsx <worktree>/scripts/mpbse-12/seed-exam.ts --apply   # once: exam + subjects
npx tsx <worktree>/scripts/mpbse-12/commit.ts <id> [--apply]
npx tsx <worktree>/scripts/mpbse-12/flip-public.ts --all [--apply]
npx tsx <worktree>/scripts/question-papers/build.ts --exam=mp-12 [--apply --publish]
```

`commit.ts` writes PRIVATE. Rollback: `delete from questions where source_file
= 'mpbse-12-pyq-<id>'`.

## Results

16 papers, 890 rows (99 MCQ, 791 written), no figures (every diagram is one
the student draws; 2026 Biology Q11's diagram is described in its stem). Four
2023-2024 questions repeat an earlier MP paper word for word, so they are one
row on both papers (`commit.ts` reports them). No mocks: six or seven MCQs a
paper is too few for a paper mock or a chapter test.
