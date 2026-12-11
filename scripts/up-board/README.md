# UP Board (UPMSP) Class 10 + 12 board PYQs

Uttar Pradesh Madhyamik Shiksha Parishad, the largest school board in India
(~54 lakh candidates a year). Scope (owner, 2026-11-17): **2025 + 2026**,
Class 10 Mathematics (822) + Science (824), Class 12 Mathematics (324),
Physics (346), Chemistry (347), Biology (348). Widened 2026-12-11 (owner):
Class 12 Mathematics, Physics and Chemistry **2023 + 2024** too, and Class 12
Biology 2023-2026. Exams `UP Board Class 10` /
`UP Board Class 12`. Why each choice was made: the header of `config.ts`.

## Sources

UPMSP publishes no past papers (only next year's model papers) and **no
answer key or marking scheme**. The papers are scans of the board's print from
upboardonline.com, saved under `C:\Vilas\PYQVault\UP_Board\PYQPs\` with the
site's file names. 135 papers: about seven SERIES per subject a year, and the
series are different papers on one pattern.

Every scan carries the hoster's address (in the footer and sometimes inside a
question), rubber-stamped serial numbers, and on some pages a student's ticks
and pen corrections. None of that is the board's: transcription ignores it and
`validate.ts` refuses the address. A figure crossed by a stamp is cropped from
the other language's copy where that one is clean (`figure.note` says so).

**Left out** (owner: a paper with no English is not translated by us):

| paper | why |
|---|---|
| 2025-822-BV | scan skips pages 5-7, the English MCQs |
| 2026 Biology EK, EM | 4 of 7 pages |
| 2025-324-IC | pages 7-8 are the hoster's "MISSING PAGE" placeholders |

**Rows left out**: 2023-348-CH Q1(d), its English options cut off in the scan,
so CH ships 69 of its 70 marks and has no /question-papers page.

**Rows that ship English-only** (`hiMissing`: the scan lost that row's Hindi;
we never translate the board's paper): 2025 Science CL B6 (i), 2026 Science
GP B3 (i).

## Status (2026-11-17)

Class 10 PRIVATE in the bank, nothing published: **Mathematics 13 papers, 485
rows** (blind passes 260/260); **Science 14 papers, 667 rows** (280 MCQs: the
passes split on 2, both settled by hand, and agreed on a third, GM Q6, that the
NCERT text overrules). Defective or print-difference MCQs carry a notice in both
languages and grace (`src/lib/mocks/flawed.json`): 2 in Maths, 6 in Science.
Class 12 PRIVATE: **Mathematics 13 papers, 445 rows** (2025-324-IC left out);
**Physics 13 papers, 454 rows** (all the series upboardonline has: 2026 DS-DY
has no DV; the blind passes agreed on all 78 MCQs; three carry a notice and
grace: 2026 DX Q1(f) sign convention, DY Q1(e) the Hindi print, 2025 JS Q1(a)
plane of polarisation); **Chemistry 14 papers, 708 rows** (the passes agreed on
83 of 84 MCQs, split on EE Q1(b), which has two right options; five carry a notice and grace: 2026 EE Q1(b) and 2025 KE Q1(b) two
right options, 2026 EF Q1(a) and 2025 KF Q1(a) NaCl vs CaCl2 at 1% by mass,
2025 KF Q1(e) 4 vs 5 amines). Six Chemistry rows test a topic the current NCERT
book dropped (Schmidt, Frankland, Tischenko, chlorine, propyne): filed on the
closest subtopic, `_flag` starts `NO CHAPTER:`.

**2026-12-11: Class 12 2023 + 2024 and Biology 2023-2026**, 64 papers, 2,415
rows (37 were already in the bank as another series' copy, so 2,378 new):
Mathematics 12 papers, Physics 13, Chemistry 14 (2023 + 2024), Biology 25
(2023-2026; 2026 EK, EM left out above). Both passes in the main session; every
MCQ agreed after six were settled as grace (`data/*.settled.json`, a notice in
both languages): Chemistry 2023 CB Q1(e), 2024 GB Q1(d); Biology 2023 CL
Q1(c), 2025 KL Q1(a), 2026 EH Q1(ii), EI Q1(iv). Misprints both prints share
are answered with a `**Note:**` in the solution. The papers examine chapters
the rationalised NCERT book dropped (the plane, the solid state, surface
chemistry, metallurgy, the p-block): `config.ts` `EXTRA_CHAPTERS`, old NCERT
names, so the 2023-2024 rows file under a real chapter. Class 12 now: **Maths
25 papers, 846 rows; Physics 26, 904; Chemistry 28, 1,385; Biology 25, 850**.

**PUBLIC since 2026-11-17** (all 2,759 rows; the 2,378 of 2026-12-11 PUBLIC
the same day). Registry `up-board-10` /
`up-board-12` open in Hindi (`defaultLang`). /question-papers: 67 papers
written UNPUBLISHED (`npm run papers:build -- --exam=up-board-1x`), their
printed "attempt any N" rules in `data/attempt-rules.json` (Maths Q7-Q9 "any one
part", Biology "any two of the following"). Chapter tests: 35 built as DRAFTS
(`scripts/mocks/build-sectional.ts --exam=up-board-1x`). 2026-12-11: 63 more
Class 12 papers written UNPUBLISHED (103 in all) and 15 more chapter tests as
DRAFTS (Biology joined the chapter-test paper, 4 tests).

**Trap: `--apply` without `--publish` UNPUBLISHES what is live.** Both builders
write `published`/`status` from the flag on every row they touch, so
`papers:build -- --exam=up-board-12 --apply` took the 40 live 2025-2026
Class 12 papers off /question-papers on 2026-12-11 (republished within 15
minutes). On an exam with live papers or tests, publish the new ones with
`--publish` on push day, and write a chapter test with `--only=<slug>`, never
the whole file.
**Push day:** publish in the same step as the push. Papers: `papers:build --
--exam=up-board-12 --apply --publish` (all 103, the live 40 stay live).
Chapter tests: `build-sectional.ts --exam=up-board-12 --only=<slug> --apply
--publish` for each of the 15 slugs after the first 10 in
`scripts/mocks/data/up-board-12-sectional.json` (the first 10 are already
live).

## Language

Every question is printed in Hindi and English. English is the canonical row
(content_hash is English); Hindi is a translation (migration 0118), with a
Hindi solution on every row (owner: solutions in both languages). Layouts: 12
pages (a section in Hindi, then in English, or each question Hindi then
English) and 8 pages (each question Hindi then English).

## Pipeline

```sh
py scripts/up-board/render.py <id>                      # 1. pages + contact sheet -> out/<id>/
# 2. TRANSCRIBE (agents, <=3 at once): data/<id>.questions.json   TRANSCRIPTION_BRIEF.md
npx tsx scripts/up-board/validate.ts <id>               #    gate: structure, catalog, Hindi, maths
py scripts/up-board/crop.py <id>                        # 3. figures -> figures/<id>/<ref>.png; LOOK at out/<id>/_figures.png
# 4. SOLVE TWICE (different agents, blind to each other): derived/<id>.a.json, .b.json   SOLUTION_BRIEF.md
npx tsx scripts/up-board/solve-merge.ts <id>            # 5. agreement + disputes; settle in data/<id>.settled.json
npx tsx scripts/up-board/solve-merge.ts <id> --apply    #    writes answers + both solutions into the paper
npx tsx scripts/up-board/seed-exam.ts --apply           # once: exams + subjects, paste the ids into config.ts
npx tsx scripts/up-board/commit.ts <id> [--apply]       # 6. PRIVATE rows + Hindi + figures
```

Paper id: `<year>-<code>-<SERIES>`, e.g. `2025-822-BW`. Refs: Section A
`Q1`..`Q20`; written parts `B1a`; an OR pair `B3a` + `B3b` (`alternativeTo`).
Pure core `lib.ts`, tested in `tests/up-board-lib.test.ts`.

Chapters and subtopics are the NCERT ones under CBSE's names
(`ncertSubtopics.ts`), plus chapters UP still examines that NCERT dropped
(`config.ts` `EXTRA_CHAPTERS`, no "[Outdated]" marker: they are current for a
UP student). `npx tsx scripts/up-board/catalog.ts <subject>` prints them.
