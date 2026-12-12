# WBJEE lane

WBJEEB's own booklets, two a sitting, each printed in English and then Bengali:

| Booklet | Questions | Category 1 | Category 2 | Category 3 |
|---|---|---|---|---|
| Mathematics (`<year>-maths`) | 75 | Q1-50, +1, -1/4 | Q51-65, +2, -1/2 | Q66-75, +2, multiple-select |
| Physics + Chemistry (`<year>-pc`) | 80 | Physics Q1-30, Chemistry Q41-70 | Physics Q31-35, Chemistry Q71-75 | Physics Q36-40, Chemistry Q76-80 |

Category 3 has one or more correct options: all of them and no wrong one earns 2; some of them
and no wrong one earns 2 x ticked / correct; any wrong tick earns 0, with no negative marking
(mock scheme `proportional`). Each booklet is 100 marks in 2 hours.

Every question is an **English row with its Bengali print stored as a translation** (migration
0343, lang `bn`). Solutions are English.

## Sources (`C:\Vilas\PYQVault\PYQs\WBJEE`)

- `papers/<year>_Maths.pdf`, `papers/<year>_PhysChem.pdf`: 2019, 2020, 2022-2025, from
  wbjeeb.nic.in (SOURCES.tsv). Scans; 2023 has a text layer, but its Bengali is a legacy
  (non-Unicode) font and its symbols are broken, so every paper is read from page pictures.
- `keys/<year>_final_key.pdf`: WBJEEB's FINAL keys 2022-2026 (2026 has no booklet). Each row
  gives the question's number in each of four booklet sets and the answer. "W" = withdrawn (every
  candidate gets the marks); 2022 prints a Category-3 answer by position ("-B-D" = B and D).
  **2019 and 2020 have no key**: their answers are ours (`answer` on each question).
- Our booklets are Set A: 2022 prints "A"; 2019, 2020, 2023 and 2024 print the square, which is
  Set A in the key's legend. 2025 prints no set mark: `compare.py` reports the agreement with
  each set, and the booklet's own set agrees with nearly every question.
- **The 2019 Mathematics scan has faded bands** (traces of ink, nothing readable even after
  contrast stretching). Q49's English stem and Q52's English options (C)-(D) were taken from the
  Bengali, which prints the same symbols; Q10 and Q56 have no readable Bengali (`bnMissing`).
  Q56 lost the lower half of its stem in both languages; it was completed as
  lim (x/p)[q/x], the wording the question circulates under, and carries a notice on option (A).

## The loop, per booklet

1. `python -P -E scripts/wbjee/keyparse.py <year>` (once a year): `data/key-<year>.json`, every
   set's column. Do not read it before the blind solve.
2. `python -P -E scripts/wbjee/pages.py render <paper>`: `work/<paper>/p<NN>.png`. Read each
   page; transcribe and solve blind in batches (`<scratchpad>/wb/<paper>/bNN.json`, a JSON list):
   `n`, `type` (`MCQ` in categories 1-2, `MSQ` in 3), `text`, `options` A-D, `figure`, `crop`
   (`{"page": p, "box": [l, t, r, b]}`, page fractions: read every box off `pages.py zoom`'s grid,
   never estimate it from the plain page image, which put 13 of 2025-pc's crops on the wrong lines),
   `subject`, `chapter` (config.ts CATALOG), `subtopic`, `difficulty` (Easy / Moderate / Hard),
   `solution` closing `**Answer: (B)**` or `**Answer: (A), (C)**`, and `bn`
   (`{"text": ..., "options": [null | text x4]}`, null where an option is printed once) or
   `bnMissing`. 2019 and 2020: also `answer` ("B" or ["A", "C"]).
3. `python -P -E scripts/wbjee/merge.py <paper> <batch.json>` per batch.
4. `python -P -E scripts/wbjee/figures.py <paper>`, then LOOK at `figures/<paper>/sheet.png`.
5. `python -P -E scripts/wbjee/compare.py <paper>`: every difference is solved again. A plainly
   wrong key gets `keyOverride` (a letter, or a set in category 3) and a `defect` ending
   "WBJEEB's key marks (X)."; a question that reads two ways keeps WBJEEB's key with a `defect`.
   Both ride as grace in mocks.
6. `npx tsx scripts/wbjee/buildkey.ts <paper>` (again after any override).
7. From the main checkout: `npx tsx --env-file=.env.local <worktree>/scripts/wbjee/seed.ts <paper> --apply`
   (first paper only), then `commit.ts <paper>` (dry run), then `--apply`.
8. Flip the paper PUBLIC (psql), add its id to `scripts/mocks/wbjeeSittings.ts`, then
   `npx tsx --env-file=.env.local <worktree>/scripts/mocks/build.ts --paper=wbjee --apply --publish`.

## 2019 and 2020: no key

WBJEEB published no key for either year, so each answer is ours. Each booklet was solved twice,
independently and blind: a second solver never saw the first one's drafts. Agreement: 2020
Mathematics 74/75 and 2020 Physics and Chemistry 79/80; every difference was solved a third time
by hand. A question with a print flaw both solvers met (two options right, no exact option, a
missing value) keeps the intended answer with a `defect`, so it rides as grace. Earlier sittings
(before 2019) are out of scope: the owner keeps the bank to 2019 onwards.

**No dash in Bengali** (" – " is refused): a hyphen, a colon or a full stop. Bengali inside
maths goes in `\text{}`.
