# Bihar Board Class 10 papers (`bihar-10`)

BSEB's (Bihar School Examination Board) Matric annual papers, Mathematics
(110), Science (112) and Social Science (111), one set per paper, 2024-2026:
9 papers. The first of the Class 10 state boards (owner, 2026-12-07), in the
shape of `scripts/bseb-inter` (Bihar Class 12).

## Sources

- BSEB posts no past papers. The papers are scans of the board's print (subject
  code, set letter and booklet serial on the cover) hosted by selfstudys.com,
  saved under our own names in `C:\Vilas\PYQVault\PYQs\Bihar_Board_10\PYQPs\`
  (`<year>_<Subject>_<code>_Set<X>.pdf`). The 2024 scans each stop one page
  early; the missing page is the blank last page.
- **2023 is absent.** Every 2023 copy found was retyped (no booklet serial, no
  set letter); they sit in `PYQPs\rejected\` and were not used.
- Each question prints Hindi then English. **English only** (owner): no
  translation rows.

## Answers

No key is open (BSEB posts provisional keys at objmatric.biharboardonline.com
behind a roll-number login), so every MCQ is solved here. Some scans carry a
reader's pen ticks: they are read into `derived/<id>.ticks.json` as a second
reading, never a key, and every disagreement is settled by hand in
`data/<id>.settled.json`. Across the nine papers, 224 ticks and 69
disagreements: the derived answer stood every time. 2026 Science and 2024
Maths carry no ticks.

A question defective as printed (no right option, or two) keeps one key, opens
its solution with a **Note:** paragraph, and is grace (`grace` in the settled
file; `commit.ts` adds it to `src/lib/mocks/flawed.json`). A written question
with a misprint gets the note only.

## Scope decisions

- **Social Science is one subject**, as CBSE 10 files it: one paper, four
  books. History, Geography, Political Science and Economics chapters sit under
  CBSE 10's "Social Science" subject.
- **Refs carry the section** (Science `A1`..`A80`, `B1`..`B30`; Social Science
  `A1`..`A80`, `B1`..`B32`; Maths `A1`..`A100`, `B1`..`B38`), since numbering
  restarts in Section B.
- **Board-only chapters.** BSEB still examines what the rationalised NCERT
  books dropped (Constructions, Euclid's division lemma, the old Triangles
  sections, Periodic Classification, Sources of Energy, Management of Natural
  Resources, the old History and Politics chapters) and has its own Geography
  of Bihar. They are `EXTRA_CHAPTERS` in `config.ts`, under the old NCERT
  titles.
- **No mocks yet.** Section A is "answer any half" on an OMR sheet (40 of 80; Maths 50 of 100).

## Flow, per paper

```sh
py scripts/bseb-matric/render.py <id>             # page PNGs in out/<id>/
npx tsx scripts/bseb-matric/catalog.ts <subject>  # chapter and subtopic names
# write data/<id>.questions.json (transcribed) + derived/<id>.blind.json + ticks.json
npx tsx scripts/bseb-matric/validate.ts <id>
# derived/<id>.solutions.json + data/<id>.settled.json
npx tsx scripts/bseb-matric/solve-merge.ts <id> --apply
npx tsx scripts/bseb-matric/validate.ts <id> --stage=solved
```

Then, **from the main checkout** (its `.env.local`; a worktree never holds
production keys):

```sh
npx tsx <worktree>/scripts/bseb-matric/seed-exam.ts --apply   # once: exam + subjects
npx tsx <worktree>/scripts/bseb-matric/commit.ts <id> [--apply]
```

`commit.ts` writes PRIVATE. Rollback: `delete from questions where source_file
= 'bseb-matric-pyq-<id>'`.

## Publishing

`flip-public.ts --all --apply` (dry run without), then
`npm run papers:build -- --exam=bihar-10 --apply --publish`. Each subject's
"answer any N" blocks are `PAPER_RULES` in `config.ts`; a paper whose best
score misses the printed maximum (80, Maths 100) is refused.

## Results

9 papers, 1,080 rows. 10 grace questions: Social Science 2026 A12, A21;
Science 2025 A23, A48; Social Science 2025 A40, A46; Social Science 2024 A35,
A60, A77; Science 2024 A74. Maths 2025 B11 prints "PR" for QR; its solution
says so.
