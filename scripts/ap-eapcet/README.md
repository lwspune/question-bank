# AP EAPCET lane (`ap-eapcet`)

APSCHE's EAPCET (Andhra Pradesh): one 160-question paper per shift,
single-correct MCQs numbered 1-160 straight through, +1 and no penalty, 3 hours. Two exam rows
grouped as one picker family (owner, 2026-12-09):

| Exam row | Sections (paper order) | Shifts |
|---|---|---|
| AP EAPCET Engineering | Mathematics 1-80 · Physics 81-120 · Chemistry 121-160 | 12-18 May 2026 |
| AP EAPCET Agriculture and Pharmacy | Botany 1-40 · Zoology 41-80 · Physics 81-120 · Chemistry 121-160 | 19-20 May 2026 |

Every question is an **English row with its Telugu print stored as a translation** (migration
0339, `put_question_translation`), solutions English only.

## Sources

- **Papers:** APSCHE's "Master Question Paper With Preliminary Keys" for every 2026 shift
  (EAPCET_ExamPapers.aspx), `C:\Vilas\PYQVault\PYQs\AP_EAPCET\2026\QPK_<day>TH_MAY2026_SHIFT_<s>.pdf`.
  A TCS print with **no text layer for questions**: each question is a stem picture (English then
  Telugu) and four option pictures, so everything is transcribed from pictures.
- **Key:** the green tick on each option in the same PDF, i.e. the **preliminary** key. APSCHE
  posted no final key for 2026 (checked 2026-12-09), so the ticks are the key of record. If a
  final key ever appears, compare it with `data/<paper>.key.json` and re-key.

## TS EAPCET on the same lane (2026-12-10/11)

TGCHE's TS EAPCET (TG EAPCET) has the AP shape exactly and the same two streams, as exam rows
**TS EAPCET Engineering** and **TS EAPCET Agriculture and Pharmacy** (family TS EAPCET). All 18
shifts of 2025 and 2026 are in: 2,880 q PUBLIC, 18 mocks.

- **Source:** AglaSem's re-hosted page images of TGCHE's master papers,
  `C:\Vilas\PYQVault\PYQs\TS_EAPCET\<year>\` (100 dpi JPGs, page 1 an AglaSem cover; `SOURCES.tsv`).
  The ticks are TGCHE's **FINAL** key; a dropped question carries a blue "Full Marks is being
  awarded" note (key it with `keyOverride` + `defect`, grace).
- **Paper ids** `ts-<year>-<MMDD>-s<shift>` (config `TS_PAPERS`). There are no extracted pictures:
  `tspages.py` is the front end (`python -P -E`). `index all` cuts each question's block,
  `sheet <paper> a b <out.png>` writes blind reading sheets (ticks and key digits whitened, options
  stamped (1)-(4)), and `strip <paper> n <out.png>` draws a 10% grid to read a figure box from.
- **Figures** crop `{"from": "strip", "box": [l, t, r, b]}`. Options that are drawings: option text
  "A".."D" and a strip crop over the options area (the strip already labels them).
- The rest (buildkey, compare, commit, PUBLIC, mocks with `--paper=ts-eapcet`, adding the paper
  to `TS_EAPCET_MOCK_PAPERS`) is the AP loop below.

## The loop, per paper (`2026-<MMDD>-s<shift>`)

1. **Extract** (once): `python -P -E scripts/ap-eapcet/extract.py all` cuts every picture to
   `ROOT/work/<paper>/` (`Qnnn_s1.png`, `Qnnn_o1-4.png`) and writes `manifest.json` with the
   ticked option.
2. **Read** from sheets with the tick removed, so the solve stays blind:
   `python -P -E scripts/ap-eapcet/sheets.py <paper> <a> <b> <scratchpad>/r_<a>.png`. Six
   questions a sheet for Maths and Physics/Chemistry; **three a sheet for Botany and Zoology**,
   whose long Telugu statements are unreadable at six.
3. **Transcribe** into `data/<paper>.questions.json` (`{year, questions}`, `indent=1`). Each
   question: `n`, `type` "MCQ", `text`, `options` A-D, `figure`, `subject`, `chapter` (from
   `CATALOG` in `config.ts`, which refuses anything else), `subtopic`, `difficulty`, a worked
   `solution` ending in ONE `**Answer: (X)**` line, and `te: {text, options}` (an option is `null`
   where it is printed once: a number, a formula, a Latin name). A question printed in English
   only gets `teMissing` with the reason.
   - Keep stems verbatim, typos included. Tables are GFM pipe tables (`| | List-I | | List-II |`),
     in the Telugu too.
   - Telugu inside maths goes in `\text{}`. **No em or en dash in any Telugu field**: commit.ts
     refuses `—`, ` – ` and ` -- ` there (a table header `జాబితా – I` is the usual one). The
     English keeps the source's own dashes.
   - A misprint or a Telugu print that says something different is a short closing paragraph
     of the solution, never a method note.
4. **Compare**: `python -P -E scripts/ap-eapcet/compare.py <paper>` lists every question where
   the blind answer differs from the tick. Solve each one again, then settle it:
   - **Tick right:** take it and rewrite the solution.
   - **Tick plainly wrong:** `keyOverride` = our letter, plus a `defect` naming APSCHE's option
     ("APSCHE's preliminary key marks option N … Everyone gets this question's marks.").
   - **Question defective, or two options defensible** (no option fits, two true options, an
     Assertion-Reason item where the tick's "R explains A" is weak): `answer` = the tick's letter,
     a `defect` notice, and a solution that ends on the reading we would have picked
     ("…which points to (B)."). A `defect` always makes the question grace in mocks.
5. **Figures**: a question with `figure: true` carries `crop`: `{"from": "s1", "box": [l, t, r, b]}`
   (fractions of the stem picture; crop the English half), `{"from": "options"}` (drawn options,
   whose text is then "A".."D"), or a stem crop with `"options": true` for both. `"from"` is
   required. `python -P -E scripts/ap-eapcet/figures.py <paper>`, then LOOK at
   `figures/<paper>/sheet.png`. The watermark gate can flag clean option sheets (anti-aliased
   Telugu): look at the crop and set `"watermark": "none"` on the question if it is clean.
   **Settle every crop BEFORE `commit.ts --apply`.** Figure bytes are part of `content_hash`, so a
   re-cropped figure re-applied inserts a NEW row beside the old one (2026-12-11: 4 duplicates on
   ts-2025-0429-s2, deleted while still PRIVATE). After a re-crop on a committed paper, delete the
   stale PRIVATE rows (same `question_number`, older `created_at`) before going PUBLIC.
   TS strip crops that include option labels: the sheet prints the key's digit ("4.") in small
   green type just left of the option number. `tspages.clean` (blind) whitens that margin since
   2026-12-11; still LOOK beside the (A)-(D) labels on the sheet.
   Strip crops often catch a sliver of the line above (a cut text row) or cut the option
   labels below: on 2026-12-11 9 of 11 crops on ts-2025-0430-s1 did. Count the dark pixels in
   each figure's first and last rows; a short dark run then a blank band at the top is a
   sliver to trim. TS Q1: when the cover's notes push Q1's stem to the foot of the page before
   its options, `tspages.index` reaches back into that page (fixed 2026-12-11).
6. **Key**: `npx tsx scripts/ap-eapcet/buildkey.ts <paper>` writes `data/<paper>.key.json` from
   the ticks with each `keyOverride` applied.
7. **Commit** from the main checkout (never copy `.env.local` into a worktree):
   `npx tsx --env-file=.env.local ../<worktree>/scripts/ap-eapcet/commit.ts <paper>` (dry run),
   then `--apply`. The first paper of a stream runs `seed.ts <paper> --apply` immediately before.
   commit.ts refuses a solution whose answer disagrees with the key, writes the Telugu, uploads
   figures and adds every grace row to `src/lib/mocks/flawed.json`. It refuses a paper once any
   row is PUBLIC: fix a live paper's solutions with `--resync`, and one figure with
   `refigure.ts <paper> <n> --apply`.
8. **Publish**: flip the paper's rows PUBLIC by `exams.name` + `source_file` (the sitting's
   label, e.g. `AP EAPCET 2026 Agriculture and Pharmacy, 20 May Shift 2`) in one transaction
   (psql, main checkout), add the paper to `scripts/mocks/apEapcetSittings.ts` and build:
   `npx tsx --env-file=.env.local ../<worktree>/scripts/mocks/build.ts --paper=ap-eapcet --apply --publish`.

## Status (2026-12-10)

All 14 shifts of 2026 PUBLIC (2,240 q, Telugu on all but 83), one mock each (MOCKS.md).
168 figures. 71 questions carry a notice and are grace; 23 of those keep our answer over the tick.

| Paper | Grace | Our answer over the tick |
|---|---|---|
| 12 May S1 | 3 | Q26, Q41 |
| 12 May S2 | 4 | Q6, Q7, Q14 |
| 13 May S1 | 7 | Q21, Q149 |
| 13 May S2 | 3 | Q23, Q41 |
| 14 May S1 | 3 | none |
| 14 May S2 | 4 | Q8 |
| 15 May S1 | 2 | none |
| 15 May S2 | 4 | Q151 |
| 18 May S1 | 1 | none |
| 18 May S2 | 3 | Q156 |
| 19 May S1 (Agri) | 5 | Q34 |
| 19 May S2 (Agri) | 10 | Q14, Q88, Q92, Q153 |
| 20 May S1 (Agri) | 10 | Q36, Q57, Q134, Q142 |
| 20 May S2 (Agri) | 12 | Q42, Q119 |

The Agriculture papers carry most of the grace: their Biology Assertion-Reason items often have
a tick that takes a weak reason as the explanation. The 83 rows without Telugu were printed in
English only (all of them Engineering Mathematics); each says why in `teMissing`.

**Not done:** 2025 and earlier (APSCHE posts the same master papers per year); a final key, if
APSCHE ever posts one for 2026. PDF downloads print Telugu with a bundled Noto Serif Telugu (2026-12-10).
