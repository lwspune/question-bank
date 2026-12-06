# Bihar Board Class 12 papers (`bihar-12`)

BSEB's (Bihar School Examination Board) Intermediate (Science) annual papers
of 2025 and 2026, Physics (117), Chemistry (118), Mathematics (121) and Biology
(119), one set per paper. The second of six state boards (owner, 2026-12-04),
in the shape of `scripts/kseab-puc`.

## Sources

- BSEB posts no past papers. The papers are scans of the board's print (subject
  code, set letter and booklet serial on the cover) hosted by selfstudys.com;
  each download was OK'd by the owner and saved under our own names in
  `C:\Vilas\LWS_Pune\Bihar_Board_12\PYQPs\` (`<year>_<Subject>_<code>_Set<X>.pdf`).
- Rejected: 2026 Biology Set A (pages 3-22 retyped, a transcription) and 2025
  Maths Set A (the scan stops at Q100). Their other sets were used instead.
- Each question prints Hindi then English. **English only** (owner): no
  translation rows. Maths stems often print once, in English.

## Answers

No key is open (BSEB's 2026 key sat behind a roll-number portal), so every MCQ
is solved here. The scans carry a reader's pen ticks: they are read into
`derived/<id>.ticks.json` as a second reading, never a key, and every
disagreement is settled by hand in `data/<id>.settled.json`. Across the eight
papers, 326 ticks and 166 disagreements: the derived answer stood every time.

A question defective as printed (no right option, or two) keeps one key, opens
its solution with a **Note:** paragraph, and is grace (`grace` in the settled
file; `commit.ts` adds it to `src/lib/mocks/flawed.json`). A written question
with a misprint gets the note only.

## Scope decisions

- **Refs carry the section** (`A1`..`A70`, `B1`..`B26`; Maths `A1`..`A100`,
  `B1`..`B38`), since numbering restarts in Section B.
- **Old and Class 11 chapters.** BSEB still examines what the rationalised
  NCERT books dropped (communication systems, the solid state, environmental
  issues, reproduction in organisms, and more), and 2025 Biology reaches into
  Class 11. They are `EXTRA_CHAPTERS` in `config.ts`, under the old NCERT
  titles.
- **No mocks yet.** Section A is "answer any 35 of 70" on an OMR sheet; chapter
  tests are a follow-up.

## Flow, per paper

```sh
py scripts/bseb-inter/render.py <id>            # page PNGs in out/<id>/
npx tsx scripts/bseb-inter/catalog.ts <subject> # chapter and subtopic names
# write data/<id>.questions.json (transcribed) + derived/<id>.blind.json + ticks.json
npx tsx scripts/bseb-inter/validate.ts <id>
# derived/<id>.solutions.json + data/<id>.settled.json
npx tsx scripts/bseb-inter/solve-merge.ts <id> --apply
npx tsx scripts/bseb-inter/validate.ts <id> --stage=solved
```

Then, **from the main checkout** (its `.env.local`; a worktree never holds
production keys):

```sh
npx tsx <worktree>/scripts/bseb-inter/seed-exam.ts --apply   # once: exam + subjects
npx tsx <worktree>/scripts/bseb-inter/commit.ts <id> [--apply]
```

`commit.ts` writes PRIVATE. Rollback: `delete from questions where source_file
= 'bseb-inter-pyq-<id>'`.

## Publishing

`flip-public.ts --all --apply` (dry run without), then
`npm run papers:build -- --exam=bihar-12 --apply --publish`. Each subject's
"answer any N" blocks are `PAPER_RULES` in `config.ts`; `biManifest` builds the
paper and a paper whose best score misses the printed maximum (70, Maths 100)
is refused.

## Results

8 papers, 851 rows (Maths 2025 A53 is the same question as 2026 Set A's, so it
is one row). 8 grace questions: Physics 2026 A5, Chemistry 2026 A21, Physics
2025 A27, Maths 2025 A15, Biology 2025 A5, A39, A56, A68.
