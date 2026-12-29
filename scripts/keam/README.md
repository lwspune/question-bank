# KEAM lane

KEAM is CEE Kerala's computer-based entrance test. One paper is one shift:

| Stream | Questions | Time | Marking | Printed order |
|---|---|---|---|---|
| Engineering (`<year>-e<shift>`) | 150, five options A-E | 180 min | +4 / -1 | 2024: Physics 1-45, Chemistry 46-75, Mathematics 76-150. From 2025: Mathematics 1-75, Physics 76-120, Chemistry 121-150 |
| B.Pharm (`<year>-p<shift>`) | 75, five options A-E | 90 min | +4 / -1 | 2024: Physics 1-45, Chemistry 46-75. From 2025: Chemistry 1-45, Physics 46-75 |

Exams `KEAM Engineering` (`keam-engineering`) and `KEAM Pharmacy` (`keam-pharmacy`), one picker
family "KEAM". English only. Chapters come from the JEE catalog (`config.ts` CATALOG); the commit
refuses any other name.

## Source (`C:\Vilas\PYQVault\PYQs\KEAM`)

CEE Kerala publishes each paper only as its FINAL ANSWER KEY PDF (`<year>/Final_*.pdf`, map in
`keam.py` PAPERS): every question printed with "Correct Answer : Option X" under it, or
"-Question Cancelled". 2024 has 5 Engineering shifts and 1 B.Pharm; 2025 and 2026 have 6 and 3.
2022 is keys only (no questions), so it is skipped. Most maths is pictures in the PDF, so every
question is read from the page image.

## The loop, per paper

1. `python -P -E scripts/keam/keam.py render <paper>`: `work/<paper>/pNN.png` + `pNN.txt` with the
   answer lines REDACTED (text and picture), so a solver never sees the key.
2. Blind transcription and solve, in batches (agents may draft, one slice each; they never see
   the key or touch the database). A batch is a JSON list of questions: `n`, `text`, five
   `options`, `subject`, `chapter`, `subtopic`, `difficulty` (Easy / Moderate / Hard), `solution`
   ending `**Answer: (X)**`, optional `figure` + `crop` (`{"page": p, "box": [l, t, r, b]}` read off
   `keam.py zoom`'s grid) and `defect` (a student notice for a question flawed as printed).
   Drawn options: options `"[figure]"` and one crop over them. A data table: a GFM pipe table.
3. `keam.py merge <paper> <batch.json>` per batch, then `keam.py key <paper>` and
   `keam.py compare <paper>`.
4. Settle every difference against CEE's key, then re-run compare:
   - a question that reads two ways: keep CEE's key, rewrite the solution to it, and add a
     `defect` that names the other reading and ends "CEE Kerala's key is (X).";
   - a plainly wrong key: `keyOverride` (our letter) plus a `defect` ending
     "CEE Kerala's key marks (X).";
   - a harmless typo flagged by a solver: drop its `defect` (it would make the question grace).
5. `keam.py figures <paper>`, then LOOK at `figures/<paper>/sheet.png`. Check each crop's edges by
   counting dark pixels in its first and last rows and columns. Settle every crop BEFORE the
   commit: figure bytes are part of `content_hash`.
6. From the main checkout: `npx tsx --env-file=.env.local <worktree>/scripts/keam/seed.ts <paper> --apply`
   (the first paper of a stream only), then `commit.ts <paper>` (dry run), then `--apply`
   (`--resync` for a paper already live).
7. Flip the paper PUBLIC (psql, by `source_file`), add it to `KEAM_MOCK_PAPERS`
   (`scripts/mocks/keamSittings.ts`), then
   `npx tsx --env-file=.env.local <worktree>/scripts/mocks/build.ts --paper=keam --apply --publish`.

## Grace

A cancelled question is stored with no key and a notice. Every question with a `defect` or a
cancellation is written to `src/lib/mocks/flawed.json` by the commit, and `buildKeam` marks those
rows grace BEFORE validation (a keyless row would otherwise refuse the mock).

## Traps

1. The watermark gate (`scripts/lib/figures/watermark.ts`) scores the light-blue colour fringe
   on anti-aliased text in these prints at 0.5-3.5%. Look at the figure; if it is clean, set
   `"watermark": "none"` on the question.
2. No spaced dash anywhere in text, options, solution or notice: write a hyphen.
3. A solution must end with the key's answer line even when no option is right: say so in the
   solution and name CEE's key in the notice.
4. Agreement after review was 100% of counted questions on every paper; most first-pass
   differences were two-reading questions, and a handful were plainly wrong keys.

## Notes (`/notes/keam-engineering-maths`, `-physics`, `-chemistry`)

All 26 Maths chapters since 2026-12-28, 103 pages, in NCERT order (`src/lib/notes/bookOrder.ts`). Only Locus and
Transformation of Axes (1 question) has no notes. Each page is one subtopic, so the chapter's subtopics are regrouped first:
write a plan (`pages: { "<subtopic>": "<8-hex ids>" }`), then `npx tsx scripts/keam/retax.ts <plan.json>` (dry run;
`--write` patches the source JSON and leaves the SQL and its undo in `generated-papers/`; back up, then run it with
`psql -1`). Emptied subtopics stay in the table: /browse and the chapter pages hide a subtopic with no questions.
All 27 Physics chapters since 2026-12-29, 87 pages, 765 questions, same method (page slugs `kep-`).
All 19 Chemistry chapters since 2026-12-29, same method (page slugs `kec-`). Five chapters of 1 to 3 questions have none:
p-Block, States of Matter, s-Block, Hydrogen, Solid State.
**Pharmacy has the same 46 Physics and Chemistry chapters since 2026-12-29** (`alsoExams` in `chapters.ts`): its 524
questions sit under the same subtopic names and carry the same concept tags, so one page serves both papers and its counts
are the two exams together. The retax also reads Pharmacy sources. After a Pharmacy ingest, plan and tag the new rows the
same way, then update the counts (`tests/notes-intro-counts.test.ts`). Only Polymers (1 question) has no notes.
