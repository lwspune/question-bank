# JEE Advanced lane (`jee-advanced`)

Both papers of each year, from the organising IIT's English question papers, keyed from its FINAL key.
Exam row "JEE Advanced" (Maths, Physics, Chemistry), chapter names from JEE Mains (`CATALOG` in
`config.ts`), formats kept as printed: single correct and matching lists (MCQ), one or more correct
(MSQ, partial marks), numerical answers (NAT; a range key goes in `numeric_answer_max`).

## Sources

`C:\Vilas\PYQVault\PYQs\JEE_Advanced\papers\{year}_{1,2}_English.pdf`. 2025 and 2026 are the answer-key
booklets (the answer printed under each question); 2022-2024 are the plain papers, keyed from
`keys\` (2022_final_keys.pdf, 2023_P{1,2}_final_key.pdf, 2024_P{1,2}_with_final_keys.pdf).
The 2026 organiser (IIT Roorkee) is not printed on the paper.

## The loop, per paper (`<year>-p<n>`)

1. **Layout.** Add the paper to `JEE_ADV_LAYOUTS` (src/lib/mocks/blueprints.ts) from its
   instructions page: sections, counts and marking per subject; and the year to `ORGANISER`.
   `tests/jee-adv-lib.test.ts` checks every layout is 180 marks in 3 hours.
2. **Transcribe** into `data/<paper>.questions.json` (`{year, questions}`), `n` paper-wide:
   the first subject's Q1 is 1. A shared stem is written into each question's text. Every
   question gets a worked solution that ends `**Answer: ...**`, derived from the question.
3. **Key.** `npx tsx scripts/jee-adv/buildkey.ts <paper> <cells.json>`: the answer cells in
   printed order, each read by `parseAnswerCell` as its section's type. "OR" and two-range cells
   become a notice and grace; "MARKS TO ALL" a cancelled (keyless) row.
   **Trap:** cells read from the PDF's text stream can come out of page order (2025 P2 Chemistry
   Q13/Q14 were swapped). The commit refuses any solution whose answer disagrees with the key
   (`solutionKeyIssue`), so a swap is caught there; check it against the page image.
4. **Figures.** `data/<paper>.figures.json`: `{"n": {"boxes": [[page, top, bottom, left, right]]}}`
   in page fractions; `"grid": "ABCD"` for one box per picture option; `"keepFrame": true` when
   the figure's own edge is a full-width line the frame stripper would remove. Cut with
   `python -P -E scripts/jee-adv/figures.py <paper>` and LOOK at `figures/<paper>/sheet.png`.
5. **Commit** from the main checkout: `npx tsx --env-file=.env.local ../<worktree>/scripts/jee-adv/commit.ts <paper>`
   (dry run), then `--apply`. A notice row is added to `src/lib/mocks/flawed.json`.
6. **Publish** the paper's rows, add it to `JEE_ADV_MOCK_PAPERS` (scripts/mocks/jeeAdvSittings.ts),
   and build: `npx tsx scripts/mocks/build.ts --paper=jee-advanced --apply --publish`.

## Status (2026-12-09)

| Paper | Questions | Grace |
|---|---|---|
| 2026 P1 (IIT Roorkee) | 48 | Q20 (A or B) |
| 2026 P2 | 54 | Q26 (B and D, or D) |
| 2025 P1 (IIT Kanpur) | 48 | Q27, Q28, Q43 (two answers) |
| 2025 P2 | 48 | Q20 (marks to all: every option is wrong) |
| 2024 P1 (IIT Madras) | 51 | Q42 (8000, 8120 or 8300) |
| 2024 P2 | 51 | Q38 (A or B), Q45 (dropped, stored 143 with a notice), Q46, Q47, Q48, Q51 (two answers) |
| 2023 P1 (IIT Guwahati) | 51 | Q26 (80, 150 or 220) |
| 2023 P2 | 51 | Q33, Q34 (dropped, stored with a notice) |
| 2022 P1 (IIT Bombay) | 54 | Q33 (cancelled), Q45 (two answers) |
| 2022 P2 | 54 | Q32, Q35 (cancelled), Q40, Q47, Q49 (more than one answer) |

2022-2024 were read from page images (their text layer garbles the maths): each question
transcribed with its solution in `@@ n | format | chapter | subtopic | E/M/H [| fig]` blocks, then
`conv.py` -> `data/<paper>.questions.json`, the key cells -> `buildkey.ts`, figure boxes cut by
`figures.py`. A NAT question the key drops cannot be stored keyless: give it a derived value and a
`defect` note in questions.json, which the commit turns into a notice and grace.
