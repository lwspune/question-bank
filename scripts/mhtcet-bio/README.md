# MHT-CET Biology (PCB group)

The PCB group's Biology paper, 2025 and 2026: 14 shifts in `C:\Vilas\PYQVault\PYQs\MHT-CET\PCB_examgoal\`
(`MHT_CET_PCB_<year>_<Mon>_<DD>_<S1|S2>.pdf`, one ExamGOAL typeset PDF per shift; Biology is
questions 1-100 of the Biology section). Shift ids and chapters are in `config.ts`; the pure core
is `lib.ts` (tests: `tests/mhtcet-bio-lib.test.ts`). Rows hang off the MHT-CET exam under its own
subject "Biology" (created on the first `--apply`), chapters 11.x (Std XI) and 12.x (Std XII).

No agents (owner, 2026-12-08): every shift was read and solved in the main session.

## The loop, per shift

1. `python -P scripts/mhtcet-bio/extract.py <id>` writes `data/<id>.draft.json` (stem, options,
   figure and maths flags) and, apart, `data/<id>.pdfkey.json`, ExamGOAL's key. **Solve from the
   draft before opening the pdfkey**: it is a third party's key and a cross-check only.
2. `python -P scripts/mhtcet-bio/crops.py <id> <out dir> <n...>` renders each flagged question to a
   PNG; read the crop, not the text layer, for every figure or maths question.
3. Figures: `figures.py <id> <n...>` pulls the picture out of the PDF into `data/figures/<id>/`
   and strips the pale tiled watermark. Where a colour fill keeps the watermark, `redraw.py` draws
   the figure fresh. One file is the stem's figure, four are options A-D, five are stem then A-D.
4. Author `data/<id>.txt`, one block per question:
   - `=== n | chapter | subtopic | E/M/H | A-D` then the solution, or `=== n | hold | reason`.
   - `>text: ...` replaces the stem (`¶` is a newline, so a table is `¶¶| a | b |¶|---|---|¶...`),
     `>A: ...` to `>D: ...` replace an option, `>sub: old => new` patches the draft stem.
   - `>checked` marks a flagged question read from its crop and found whole with no fix.
   - A picture option still needs option text: write `Graph (A)`, `Sequence (A)` and so on.
   - Book backing: Balbharati Std XI/XII Biology. Solutions say why, never how the answer was got.
5. `npx tsx scripts/mhtcet-bio/commit.ts <id>` dry-runs: the plan, any issue, and every question
   where our answer differs from the PDF key. Re-read each one; ours stands only when the book
   backs it. Then, from the MAIN checkout:
   `npx tsx --env-file=.env.local ../<worktree>/scripts/mhtcet-bio/commit.ts <id> --apply` (rows land PRIVATE).
6. Publish by flipping that source_file's PRIVATE rows to PUBLIC in one transaction that asserts
   the expected count (psql). A row identical to one already in the bank dedupes on
   `content_hash` and stays under the earlier shift: expect one fewer, and the later shift cannot
   carry a mock.
7. A key found wrong after commit: fix `data/<id>.txt` first, then `fix-key.ts <id> <n> --apply`
   updates the live row in place (same id, so mocks and attempts are untouched).

## Mocks

`MHT_CET_BIOLOGY_PAPER` (100 q, +1, no penalty, 90 min) via `scripts/mocks/build.ts
--paper=mht-cet-biology` (also part of `--paper=mht-cet`). A shift short of 100 PUBLIC rows is
held in `MHT_CET_BIO_HOLDS` there, with the reason; the hold fails the build once the shift
reconstructs whole, so delete it then.

## State (2026-12-09)

1,394 rows PUBLIC across 14 shifts; 9 mocks published. Held questions (figure not yet redrawn,
or no correct option): 2025-apr-09-s1 Q93, 2026-apr-23-s2 Q29, 2026-apr-24-s2 Q2,
2026-apr-25-s2 Q28, 2026-apr-26-s1 Q48 (its Q10 dedupes into an earlier shift). Redrawing a
figure and committing the question closes that shift's hold.
