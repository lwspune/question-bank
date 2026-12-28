# Class 10 Social Science (087, papers 32/s/n): addendum

What differs for Social Science. Read after `TRANSCRIPTION_BRIEF.md` (the general
contract: page parity, read the page never the text layer, JSON shape, `OR`
alternatives) and `CLASS10_ADDENDUM.md`. Where this file disagrees with them, this
file wins for Social Science. The finished example is
`data/2025-32-1-1.questions.json`: copy its shapes.

Written 2026-12-28 from the 2025 32/1/1 opener.

## 1. Three patterns, read off the printed General Instructions

| pattern | years | questions / marks | bands |
|---|---|---|---|
| `term2_sst10` | 2022 (Term 2) | 13 / 40, 2 h | A 1-5 ×2 · B 6-8 ×3 · C 9-10 ×5 · D 11-12 case study ×4 · E 13 map 3 (13(a) History 1 + 13(b) Geography 2). **No MCQs.** |
| `sst80` | 2023-2025 | 37 / 80, 3 h | A 1-20 MCQ ×1 · B 21-24 ×2 · C 25-29 ×3 · D 30-33 ×5 · E 34-36 case study ×4 (three parts) · F 37 map 5 (37(a) History 2 + 37(b) Geography 3) |
| `sst80_2026` | 2026 | 38 / 80, 3 h | Four 20-mark sections by DISCIPLINE. A History: 1-4 MCQ, 5 ×2, 6 ×3, 7 ×5, 8 case ×4, 9 map 2 · B Geography: 10-15 MCQ, 16 ×2, 17 ×5, 18 case ×4, 19 map 3 · C Political Science: 20-23 MCQ, 24-25 ×2, 26 ×3, 27 ×5, 28 case ×4 · D Economics: 29-34 MCQ, 35-37 ×3, 38 ×5 |

`sst80_2026` was measured on 32/1/1 only. **Check your paper's instructions and
per-question marks against it and report any difference.** `validate.ts` checks
every row's marks against the band.

## 2. Skip the Visually Impaired alternatives

Papers print *"Note : The following question is for the Visually Impaired
Candidates only, in lieu of Q. No. 17"* (and the same for the map parts). **Do
not transcribe those.** They are not `OR` alternatives: every sighted candidate
answers the printed question. Say in `_transcription` which ones you skipped.

## 3. The map question

- Row per printed PART, refs `Q37a` / `Q37b`, `questionNumber` `"37 (a)"` /
  `"37 (b)"` (2022: `Q13a`/`Q13b`; 2026: Q9 and Q19 are separate questions, refs
  `Q9`, `Q19`, unless printed in parts). Each part carries its own printed marks.
- **Identify-the-marked-place part** (History, places A and B on the map): stem as
  printed (drop "(on page 27)"), `_figure: "REQUIRED - places A and B exist only as
  marks on the printed political outline map of India. Page idx N."` where N is the
  map page.
- **Locate-and-label part** (Geography, "locate and label any three"): ONE row,
  items in the stem as `(i) … (ii) …` paragraphs. No `_figure` (nothing on the map
  is needed to read it). The solution names each place.
- **Chapter rule:** file the row on the chapter of its FIRST item, and that item's
  subtopic. Say so if items span chapters (they always do in Geography).

## 4. Case-study (source-based) questions

- Parts are printed `(34.1) (34.2) (34.3)` in recent papers, `(i) (ii) (iii)` in
  others. Refs are always `Q34i`, `Q34ii`, `Q34iii`; `questionNumber` is the label
  as printed (`"34.1"` or `"34 (i)"`).
- `setId` `<paperId>-CS1`, `-CS2`, `-CS3` in order. `context` = the source's title,
  a blank line, then the passage verbatim, paragraphs separated by blank lines. The
  SAME context string on every part.
- Each part carries its own printed marks (usually 1, 1, 2). A part may file on a
  different chapter from the passage (2025 Q34.3 asks about the Rowlatt Act under a
  Print Culture source): file each part on what IT asks.
- A part with an internal `OR` gets `Q34iiia` / `Q34iiib` with `_alternativeTo`.

## 5. Pictures, cartoons, tables

- A table is typed as a GFM pipe table (header row + `|---|` row) in the stem.
- Match-the-columns: a two-column pipe table in the stem, options as printed.
- A photograph, cartoon, poster, map extract or graph that the question depends on:
  `_figure: "REQUIRED - <what it shows, without giving the answer>. Page idx N."`
  Describe it; never answer through the description.

## 6. Answers

- **Section-A letters come from the marking scheme, verbatim.** Read them off the
  `ms/` page images (the scheme's text layer scrambles the table: a note printed
  under Q3 lands between Q3 and Q4). Do not derive them. Where you disagree, keep
  CBSE's letter and add `_flag`.
- **Award notes** follow `SCIENCE_ADDENDUM.md` §2(d), one rule: an unconditional
  award ("Due to lack of correct option, 1 mark should be awarded to all students who
  attempted this question") goes in `_cbseVoided`, verbatim, and the printed letter
  stays as `answer`. No letter at all: `_noCorrectOption: true`, no `answer`. Two
  letters accepted: `_cbseVoided` + ship one + `_flag`. Find these yourself; 2025
  32/1/1 Q3 has one.
- A note scoped to the Hindi version only does NOT void the English row. Report it.

## 7. Solutions: write `solution` on every row

The solution is the answer a good student would write, built from the scheme's value
points, **in our own words**.

- Subjective: a short lead sentence if needed, then numbered points `1.` `2.` …,
  as many as the question asks for ("any three" = three points). A 1-mark part is
  one or two sentences.
- MCQ: two to four sentences of reasoning, then a last paragraph exactly
  `This is option (X) <option text>.`
- Never mention the marking scheme, CBSE, "value points", "any other relevant point",
  how the answer was found, or marks. No disclaimers. A `_flag` is for us; the
  solution is for the student.
- **No em dashes and no spaced dashes** (" – ", " - ", " -- ") in solutions or
  anywhere you author. Use a full stop, colon, comma or brackets. Text you
  transcribe keeps its own punctuation.
- Facts must match the NCERT book. Where the scheme gives several alternatives
  (Bokaro / Jamshedpur), give them.

## 8. Followers (sets 2 and 3 of a series)

The opener of your series is in `data/<year>-32-<s>-1.questions.json`. Sets of a
series reshuffle many of the same questions. **Match by CONTENT, never position.**

- A question printed **word for word** the same as an opener row: copy the opener's
  row **verbatim** (stem, context, options in the printed order, answer, solution,
  chapter, subtopic, difficulty, flags), changing only `ref`, `questionNumber`,
  `section`, `marks`, `setId` and `_alternativeTo` to fit your paper. Byte-identical
  text is what lets the shared question reuse the opener's row.
- Any difference at all (a word, an option order, a different passage): transcribe
  it fresh and write a fresh solution.
- Section-A letters still come from YOUR set's scheme. If a copied MCQ's letter
  differs, the options are in a different order: transcribe fresh.
- Report how many rows you copied and how many you wrote fresh.

## 9. Difficulty

`EASY` direct recall (most MCQs, 1-mark parts, map items); `MODERATE` explain /
describe answers and MCQs needing two facts; `HARD` sparingly, for evaluate /
analyse answers that need several connected points.

## 10. Before finishing

Run `npx tsx --env-file=../Question_Bank/.env.local scripts/cbse-12-pyq/validate.ts <paperId>`
from the worktree root and report its last lines verbatim. It must say
`validation clean.` Also check: base numbers 1..N with no gap; marks without the
`OR` alternatives sum to the paper total.
