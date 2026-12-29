# KCET lane (`kcet`)

KEA's UGCET (Karnataka): Physics, Chemistry and Mathematics, each its own paper of 60
single-correct MCQs, 80 minutes, +1 and no penalty. Exam row "KCET". Chapters use the JEE Mains
names (`CATALOG` in `config.ts`) plus six NCERT ones KCET asks and JEE does not (Sets, Linear
Inequalities, Mathematical Induction, Linear Programming, States of Matter, Redox Reactions).

## Sources

- **Questions:** ExamGOAL's typed copy of each year, `C:\Vilas\PYQVault\PYQs\KCET\examgoal\KCET_<year>.pdf`
  (owner, 2026-12-08). KEA posts keys, never papers, for 2022 onwards. In each PDF, Chemistry is
  Q1-60, Mathematics Q61-120 and Physics Q121-180 (paper n = ExamGOAL Q minus the offset). The text
  layer drops most maths, so papers are read from page images.
- **Keys:** KEA's final keys, `C:\Vilas\PYQVault\PYQs\KCET\official\` (`SOURCES.tsv` has each URL).
  2022: `cet2022_<chemistry|maths|physics>_key.pdf`; 2023: `cet2023_answer<sub>keyGRACE_web_2023english.pdf`;
  2024: `ugcet2024_answer<sub>keyGRACE_web_2024english.pdf`; 2025: the `ugcet2025_*` key files (the revised key where KEA issued one).
- **Not used:** the LWS `typed_docx\` files (a transcribed source).
- **No Kannada.** ExamGOAL's copies are English only and KEA posts no 2022-2026 paper, so there
  is nothing printed to translate from. KEA's own 2015-2021 papers (`phy2015.pdf` …) are the
  place a Kannada print could come from; not yet ingested.

## Versions

KEA prints 16 versions of each booklet (A1-D4): the same questions, a different order. The
ExamGOAL copy follows one of them, found by matching a blind solve against every key column
(`VERSION` in `config.ts`). 2026 follows none (re-sorted by chapter, and KEA's 2026 versions
shuffle options too), so 2026 is keyed from our blind solve checked against ExamGOAL's printed key.

## The loop, per paper (`<year>-<subject>`)

1. **Transcribe** into `data/<paper>.questions.json` (`{year, questions}`). Each question: `n`,
   `type` "MCQ", `text`, `options` A-D, `figure`, `subject`, `chapter`, `subtopic`, `difficulty`,
   and a worked `solution` ending `**Answer: (X)**`, derived from the question before the key is
   read. A picture option is written as text where it can be (a formula, a truth table as a list);
   otherwise the options are "A".."D" and the figure carries them. A known defect gets a
   `defect` string: it becomes the question's notice and makes it grace.
2. **Key cells.** Read the version's column of KEA's key into a 60-cell JSON list (one string a
   question, in paper order). `keaCell` in `lib.ts` reads each: a digit 1-4; two digits ("34")
   = both accepted (first kept, the second rides as `also`, automatic notice); G, GRACE or 1234 =
   marks to all; 7 or EX = left out of the marks. Where KEA's single answer is plainly wrong,
   override the cell and write a `defect` naming KEA's answer (2022 Physics Q50).
3. **Key.** `npx tsx scripts/kcet/buildkey.ts <paper> <cells.json>` writes `data/<paper>.key.json`
   and names every cell that is not a single KEA answer.
4. **Figures.** `python -P -E scripts/kcet/figures.py <paper>` cuts every embedded picture to
   `C:\Vilas\PYQVault\PYQs\KCET\figures\<paper>\`. Delete the crops of unflagged questions, and LOOK at
   `sheet.png`: the ExamGOAL logo can ride into the last crop of a section.
5. **Commit** from the main checkout:
   `npx tsx --env-file=.env.local ../<worktree>/scripts/kcet/commit.ts <paper>` (dry run), then
   `--apply`. It refuses a solution whose answer disagrees with the key, uploads figures and
   writes every grace row to `src/lib/mocks/flawed.json`.
6. **Publish** the paper's rows (`source_file` = `KCET <year> <Subject> (version <V>)`), add the
   paper to `KCET_MOCK_PAPERS` (`scripts/mocks/kcetSittings.ts`) and build:
   `npx tsx scripts/mocks/build.ts --paper=kcet --apply --publish`.

## Status (2026-12-09)

All 15 papers 2022-2026 PUBLIC (900 q), one mock each (`kcet-<year>-<subject>`, MOCKS.md).

| Year | Chemistry | Mathematics | Physics | Grace (C / M / P) |
|---|---|---|---|---|
| 2026 | none | none | none | 0 / 0 / 0 |
| 2025 | D4 | A1 | D4 | 2 / 0 / 1 |
| 2024 | A2 | A1 | C4 | 16 / 16 / 11 (KEA left most out of the marks) |
| 2023 | B2 | D2 | C2 | 3 / 5 / 3 |
| 2022 | C2 | A3 | D2 | 4 / 6 / 4 |

Disputes and misprints, each with a notice: 2023 Chemistry Q21, Q43, Q55; 2023 Mathematics Q13;
2023 Physics Q36; 2022 Mathematics Q51 (no starting value), Q52 (√3 not an option); 2022 Physics
Q46 (0 not an option), Q50 (KEA's key wrong), Q51 and Q53 (printed numbers fit no option).
Keyed to our answer against KEA's cell, without a notice: 2023 Chemistry Q3, 2023 Mathematics
Q19, 2025 Chemistry Q29 and Q46, 2025 Physics Q6.

**Next:** KEA's own papers 2015-2021 (`official\{phy,che|chem,maths,bio}<year>.pdf`, keys
`ans_<year>.pdf`), PCM then Biology.

## Notes (`/notes/kcet-maths`, `/notes/kcet-physics`, `/notes/kcet-chemistry`)

23 of the 28 Maths chapters since 2026-12-29, 50 pages, 288 questions, in NCERT order (`src/lib/notes/bookOrder.ts`).
Chapters of under 5 questions have none: Binomial Theorem and Conic Sections (4 each), Mathematical Reasoning (2),
Trigonometric Equations and Quadratic Equations (1 each). Each page is one subtopic, so a chapter's subtopics are
regrouped first: write a plan (`pages: { "<subtopic>": "<8-hex ids>" }`), then `npx tsx scripts/kcet/retax.ts <plan.json>`
(dry run; `--write` patches the source JSON and leaves the SQL and its undo in `generated-papers/`; back up, then run it
with `psql -1`). Emptied subtopics stay in the table: /browse and the chapter pages hide a subtopic with no questions.
Page slugs start with `kcm-` (Maths), `kcp-` (Physics) and `kcc-` (Chemistry).

24 of the 27 Physics chapters since 2026-12-29, 50 pages, 290 questions, same method and order. No notes for Thermal
Properties of Matter and Waves (3 questions each) and Kinetic Theory (4).

24 of the 29 Chemistry chapters since 2026-12-29, 51 pages, 284 questions, same method. The chapters NCERT dropped in 2023 (Solid
State, Surface Chemistry, The p-Block Elements, Polymers, Everyday Life) come last. No notes for States of Matter, Hydrogen
and Isolation of Elements (4 questions each), The s-Block Elements and Environmental Chemistry (2 each).
