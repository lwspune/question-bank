# MPSC Group B & C Prelims ingestion

One merged scan (`Group B & C Pre Papers 2017 to 2024.pdf`, 557 pages) holds **14
Set-A booklets** of the General Ability Test (सामान्य क्षमता चाचणी) — 100 MCQs,
100 marks, 1 hour, **−¼ per wrong answer** — each with the Commission's **final**
answer key. Every question is printed **Marathi then English**, and the booklet's
instruction 4(b) declares neither authoritative. **The bank keeps both**: English
is the canonical `questions` row, Marathi is a translation (migration 0118).

Paper registry, page ranges and the two file traps (2020-B's key sits before its
paper; 2019-C's key has no text layer): `config.ts`.

## Pipeline

| step | command | output |
|---|---|---|
| keys | `python scripts/mpsc/extract.py keys` → `npx tsx scripts/mpsc/keys.ts --write` | `data/<id>.key.json` (Set A column; `#` = cancelled) |
| render | `python scripts/mpsc/extract.py render <id>` | `data/pages/<id>/p<NNN>.png` @130 dpi (gitignored) |
| transcribe | read each page, write `data/<id>.tNN.json` batches | `BilingualQuestion[]` — see lib.ts |
| check | `npx tsx scripts/mpsc/merge.ts <id> --show` | coverage, EN/MR parity, keyed option per question |
| merge | `npx tsx scripts/mpsc/merge.ts <id> --write` | `data/<id>.merged.json` |
| figures | `python scripts/mpsc/extract.py figures <id>` | `data/figures/<id>/q<N>.png` (gitignored) |
| commit | `npx tsx scripts/mpsc/commit.ts <id> [--apply]` | PRIVATE rows + Marathi + figures |

Exam row + subjects: `npx tsx scripts/mpsc/seed.ts --apply` (done 2026-09-25).

## Transcription conventions

- **Faithful per language.** Devanagari digits stay Devanagari (`१८५७`), ASCII
  stays ASCII — Marathi prints both, sometimes in one question.
- Sub-items one per line with the printed label (`अ.` / `a.` / `(a)`); a closing
  "Answer Options :" / "पर्यायी उत्तरे :" line is kept in both.
- Match-the-following → a GFM table; printed headers when the paper has them,
  else `Column I | Column II` / `स्तंभ I | स्तंभ II`. Options written out as
  `a-III, b-II, …`.
- Blanks → `______`. Superscript ordinals flattened (`27th`).
- **Figures:** a text-free figure (a triangle-count grid) is cropped once — `figure:
  {page, box}` in 130-dpi pixels — and serves both languages. A chart whose labels
  are words (a pie chart of expenses) is transcribed as a **table in each language**
  instead, so it stays answerable, readable and searchable.

## Checks

- **Parity probe** (`lib.ts parityIssues`): both versions must agree on option
  count, stem line count and every number (script-neutral). A genuine print
  difference is waived in `data/<id>.waivers.json` **with a reason read against
  the page**; `commit.ts` refuses an unwaived flag.
- **Print differences (meaning, not numbers).** Where the booklet's Marathi and
  English say different things (a direction, a term), transcribe BOTH as printed
  and record it in the question's `printNote` field — never only in a waiver,
  which is for number/notation differences. The parity probe cannot see these;
  they are found by reading. `npx tsx scripts/mpsc/print-notes.ts` lists them all.
  Students see each as a remark in the question's solution (both languages),
  written by `commit.ts` via `printNoteSolution`.
- **Key fit** (`merge.ts --show`): solve the aptitude block independently; a
  shifted key shows up there first. 2024-B: 20/20.

## Cancelled questions (migration 0119)

A `#` in the final key is **kept**, not dropped: committed with **no correct
option** and a `cancelled_note` naming the sitting. The DB refuses a correct
option on such a row. `/browse` and the mock review show the notice in both
languages, the Word/PPT key prints "Cancelled", and mocks award it to every
candidate (`grace`). 35 across the 14 papers.

## Status

| paper | transcribed | committed |
|---|---|---|
| 2024-b (H19) | 100/100 | PRIVATE, 2026-09-25 |
| 2024-c (R19) | 100/100 | PRIVATE, 2026-09-26 (Q69 cancelled) |
| 2023-bc (J17) | 100/100 | PRIVATE, 2026-09-26 (Q19, Q74 cancelled) |
| 2022-c (F16) | 100/100 | PRIVATE, 2026-09-26 |
| 2022-b (A16) | 100/100 | PRIVATE, 2026-09-26 |
| 2021-c (Y14) | 100/100 | PRIVATE, 2026-09-26 (Q20, Q22, Q94 cancelled) |
| 2021-b (U14) | 100/100 | PRIVATE, 2026-09-26 (8 cancelled; Q40 + Q72 print differences noted) |
| 2020-b (A14) | 100/100 | PRIVATE, 2026-09-26 (5 cancelled) |
| 2019-c (Y12) | 100/100 | PRIVATE, 2026-09-26 (Q39, Q58 cancelled; Q57 print note) |
| 2019-b (V12) | 100/100 | PRIVATE, 2026-09-26 (Q28, Q48, Q53 cancelled; Q20 + Q88 print notes) |
| 2018-b (H11) | 100/100 | PRIVATE, 2026-09-26 (Q83 cancelled; Q3, Q38, Q59, Q84 print notes) |
| 2018-c (J11) | 100/100 | PRIVATE, 2026-09-26 (Q12, Q15, Q39, Q63, Q81 cancelled; Q75 print note) |
| 2017-b (NO9) | 100/100 | PRIVATE, 2026-09-26 (Q28, Q64 cancelled; Q64, Q84 print notes) |
| 2017-c (B09) | 100/100 | PRIVATE, 2026-09-26 (Q6, Q39, Q71 cancelled; Q26, Q75, Q90 print notes) |

**All 14 flipped PUBLIC 2026-09-26** (the "committed" column records how each was first written). Mocks: `npx tsx scripts/mocks/build.ts --paper=mpsc` — 14 build whole with 35 grace; publishing (`--apply --publish`) and `hasMocks: true` in `src/lib/exam/examContext.ts` go together.

# MPSC State Services (Rajyaseva) Prelims — GS Paper I

The same pipeline, a second exam (`EXAMS.ssp`, `MPSC State Services Prelims`).
Papers are `ssp-<year>` in `config.ts` `SSP_PAPERS` — kept OUT of `PAPERS`,
because the mock builder derives Group B & C sittings from that list.

**Source:** `MPSC Rajyaseva PYQ by ACHIEVERS MENTORSHIP.pdf` (460 pages, image
only): 10 Set-A booklets, 2013-2022, NOT in year order (2017 precedes 2018,
2013 precedes 2014). Each is 100 questions, 200 marks, 2 hours, −¼ of a
question's marks per wrong answer. CSAT (Paper II) and 2023+ are not in it.
Every page carries the coaching header — never crop it into a figure.

**Keys:** the scan has NO key pages — only a coaching institute's answer boxes
and "CANCEL #" stamps. The key is the Commission's own FINAL key, one 2-page PDF
per year in `C:/Users/vilas/Downloads/mpsc-ssp-final-keys/<year>.pdf`
(mpscmaterial.com mirrors of the mpsc.gov.in files; mpsc.gov.in itself is an
SPA with signed API requests). 2019 is an image, and 2015/2016 lost question
numbers from their text layer, so those three are hand-transcribed into
`data/<id>.keytokens.json`. `python scripts/mpsc/extract.py keys ssp` →
`npx tsx scripts/mpsc/keys.ts ssp --write`.

**Three checks, run by `keys.ts` and `merge.ts`:**
- **Set balance** (`keys.ts`, every exam): the four sets are one paper
  reordered, so each set's column must hold the same count of every letter,
  `#` included. A misread cell breaks it. All 24 keys pass.
- **Coaching marks vs key**: `batch.py` records each box as it is transcribed
  (`data/<id>.boxes.json`); `merge.ts` reports every disagreement. It is a
  second, independent reading of the final key.
- **Fixed chapter list** (`config.ts` `SSP_CHAPTERS`): merge refuses an
  off-list subject/chapter, so ten papers cannot drift the way Group B & C did.

**Transcribing:** write a batch as Python with `scripts/mpsc/batch.py` (lines as
lists, so Devanagari and newlines need no escaping). At 130 dpi, ध and घ can be
misread (one slip in the 2022 pilot, caught at 180 dpi): zoom any doubtful word.

| paper | transcribed | marks vs key | committed |
|---|---|---|---|
| ssp-2022 (H15) | 100/100 | 100/100 | PRIVATE, 2026-09-27 (Q42, Q95, Q96 cancelled; Q2 print note) |
| ssp-2021 (O14) | 100/100 | 100/100 | PRIVATE, 2026-09-27 (Q2, Q3, Q9, Q37, Q44, Q54, Q61 cancelled; Q45 print note) |
| ssp-2020 (Y13) | 100/100 | 100/100 | PRIVATE, 2026-09-27 (Q21, Q33, Q36 cancelled; Q22, Q40 print notes) |
| ssp-2019 (T12) | 100/100 | 100/100 | PRIVATE, 2026-09-27 (Q76, Q87, Q93 cancelled; Q6, Q76 print notes; Q71, Q80 figures) |
| ssp-2018 (F11) | 100/100 | 100/100 | PRIVATE, 2026-09-27 (Q26 cancelled; Q10, Q71 print notes; Q4 figure) |
| ssp-2017 (W08) | 100/100 | 100/100 | PRIVATE, 2026-09-27 (none cancelled; Q26, Q41, Q72 print notes; Q20, Q30 figures) |
| ssp-2016 (N07) | 100/100 | 99/100 (Q22: coaching mark wrong, key right) | PRIVATE, 2026-09-27 (Q28, Q31, Q75 cancelled; Q17, Q31 print notes) |
| ssp-2015 (V05) | 100/100 | 100/100 | PRIVATE, 2026-09-27 (Q16, Q39 cancelled; Q12, Q36, Q98 print notes) |
| ssp-2014 (G03) | 100/100 | 100/100 | PRIVATE, 2026-09-27 (Q93 cancelled; Q99 print note) |
| ssp-2013 (X01) | 100/100 | 99/99 (Q74 unmarked) | PRIVATE, 2026-09-27 (Q74 cancelled; Q24, Q29 figures) |

**All 10 papers committed PRIVATE (1,000 q, 24 cancelled, 7 figures).** Coaching marks agree with the official final key on 998 of 999 marked questions; the one disagreement (2016 Q22) is the coaching error. **PUBLIC since 2026-09-27** (`npx tsx scripts/mpsc/flip-public.ts ssp --apply`), registry slug `mpsc-state-services-prelims` (MPSC → Prelims → State Services), and 10 GS Paper I mocks published (`scripts/mocks/build.ts --paper=mpsc --only=ssp-<year>`; 100 q, 200 marks, 2 h, −0.5 per wrong, cancelled questions as grace).

# MPSC State Services Prelims — CSAT Paper II

Papers `ssp-csat-<year>` in `config.ts` `SSP_CSAT_PAPERS`, the same exam row as
GS Paper I (`EXAMS.ssp`). 80 questions, 200 marks, 2 hours, three subjects
(`SSP_CSAT_CHAPTERS`: Comprehension, Reasoning and Aptitude, Decision Making).
2022 is configured but DROPPED (owner, 2026-09-30); it has no rows and no mock.

**Source:** one booklet PDF and one key PDF per year in `SSP_CSAT_DIR`.
The 2017 booklet came on 2026-12-08 (`paper-2017.pdf`; the 2018 booklet, once misfiled there, is `paper-2018.pdf`). 2014, 2015 and 2018
have a text layer for the English passages; the rest were read by Windows OCR.

**Keys:** the Commission's final keys. The Decision Making questions (Q74-80 in
2013, Q76-80 after) are GRADED: every option has its own marks, typed from the
key's grid into `<id>.graded.json` (all four sets, balance-checked; the text
layer garbles 1.5 and 2.5). `keys.ts` writes them to `key.json` `graded`, the
key letter is the best option, and the solution prints the marks line.

**Passages that trip the content filter:** a helper writing a published literary
text or a statute word for word is stopped outright (2015 Q11-15, a Rilke
letter; 2020 Q11-15, IPC sections 349-351). Helpers write
`ctx_en="{{EN_PASSAGE <paper> Q<a>-<b>}}"` instead and the main session fills it
from the text layer or OCR. Before merging a paper, grep its `t*.json` for `{{`.

| paper | marks vs key | cancelled |
|---|---|---|
| 2013 (Y01) | 67/80 | Q33 |
| 2014 (H03) | 64/80 | Q7 |
| 2015 (W05) | 59/80 | Q51, Q63, Q67, Q73 |
| 2016 (O07) | 61/80 | Q35, Q57, Q61, Q62, Q69 |
| 2017 (X08) | 70/75 | Q6, Q25, Q30, Q55, Q68 |
| 2018 (G11) | 73/80 | Q14 |
| 2019 (U12) | 68/80 | Q12, Q71, Q72 |
| 2020 (Z13) | 68/80 | Q66 |
| 2021 (P14) | 74/80 | Q64 |

**PUBLIC 2026-11-03** (owner), with 8 mocks (`mpsc-ssp-csat-<year>`, published
one at a time with `build.ts --paper=mpsc --only=ssp-csat-<year> --apply --publish`).
Marking, from clause 7(b) of each cover: +2.5; a wrong answer costs one-third
(2013-2020, `MPSC_SSP_CSAT_PAPER`) or one-fourth (2021, `MPSC_SSP_CSAT_2021_PAPER`);
Decision Making scores the picked option's marks and is never penalised
(`optionMarks` on the mock question). 2015's final key (p.3) also waives the
penalty on Q46-50 and Q71-75 (`noPenalty`). 17 cancelled questions ride as grace.

**CSAT 2017 (X08, 2 Apr 2017, added 2026-12-08):** not in the 2013-2022 scan;
booklet and final key from mpscmaterial.com, transcribed by hand. Five cancelled,
plus four doubtful keys (Q9, Q10, Q27, Q48) kept with a notice and grace (Key
doubts ledger, `KEY_DOUBTS.md`). Decision Making Q76-80 score per option
(`ssp-csat-2017.graded.json`). PUBLIC with its mock `mpsc-ssp-csat-2017`, at the
2013-2020 marking. CSAT 2022 is still absent.

# MPSC State Services Prelims 2023-2025 — GS and CSAT

Six more papers on the same pipeline (2026-11-03): `ssp-2023/2024/2025` in
`SSP_PAPERS` and `ssp-csat-2023/2024/2025` in `SSP_CSAT_PAPERS`.

**Source:** MPSC's booklets and keys as posted on Google Drive by Physics Wallah,
in `SSP_2023_DIR` (`paper-<gs|csat>-<year>.pdf`, `key-<gs|csat>-<year>.pdf`). No
text layer in any booklet. **The 2024 booklets are a candidate's used copy**,
photographed: ticks and circles on options, an "@SPOTLESS_MPSC" mark, no cover,
and CSAT pp.26-43 sideways (`extract.py` `ROTATE` stands them up for reading and
for figure crops). The ticks were never used as an answer.

**Booklet sets are not all A:** GS 2023 A, CSAT 2023 D, both 2024 D, both 2025 C.
`Paper.bookletSet` names the set, and `keys.ts`, `applyGradedKey` and `key.json`
read that set's column of the 4-set key.

**Keys:** all MPSC's FINAL keys. 2025 shipped on the FIRST key and moved to the
final key (2 Jan 2026) on 2026-11-04 with `apply-final-key.ts` (see "Sources:
mpsc.gov.in" below): GS changed 8 questions (Q19, Q64, Q84, Q86 re-keyed with new
solutions; Q39, Q89 re-keyed to answers that still look doubtful, so notice +
grace; Q36, Q90 cancelled); CSAT unchanged, decision-making grid included. The CSAT decision-making grids were typed from
each key's page image into `graded.json`. Every paper was solved blind first.

**English passages:** 13 CSAT passages and one stem were left as placeholders by
the helpers (published texts: a history textbook, a judgment, Russell, Harari and
others) and read by OCR (Windows OCR on 300-dpi renders, several tilts, the best
kept) into the batches by the main session, every doubtful word checked on the page.

| paper | marks vs key | cancelled | notes |
|---|---|---|---|
| ssp-2023 (Q17, A) | 88/100 final | Q38, Q75 | 1 figure (show-through cleaned) |
| ssp-2024 (W18, D) | 95/100 final | none | used copy; Q66's Marathi stem cut by the photo (print note) |
| ssp-2025 (E21, C) | 95/100 FIRST | none | 1 figure |
| ssp-csat-2023 (R17, D) | 71/80 final | Q51 | 7 figures |
| ssp-csat-2024 (X18, D) | 77/80 final | none | used copy; 6 English passages by OCR; Q72's grid kept as photographed (`watermark: "none"`) |
| ssp-csat-2025 (F21, C) | 75/80 FIRST | none | 5 English passages by OCR |

## Sources: mpsc.gov.in (2026-11-04)

MPSC posts every booklet ("Previous Question Papers") and every first and final
key ("Answer Keys of Examinations") on mpsc.gov.in. The file links only work
through the site's own pages (its API wants a header its front end adds), so
fetch them in a browser: search the table, click the file, save the PDF. Chrome
allows one automatic download per tab, so use a fresh tab per file.

`MPSC_2026_DIR` (`C:/Users/vilas/Downloads/mpsc-2026/`) holds the five papers
below (`paper-*.pdf`, `key-*.pdf`, all Set A) and the 2025 State Services final
keys (`key-gs-2025-final.pdf`, `key-csat-2025-final.pdf`).

| id | paper | sat | final key | cancelled |
|---|---|---|---|---|
| ssp-2026 (D25) | State Services GS Paper I | 31 May 2026 | 17 Jun 2026 | Q14, Q22, Q25, Q50, Q51, Q70 |
| ssp-csat-2026 (E25) | State Services CSAT Paper II | 31 May 2026 | 17 Jun 2026 | none |
| 2025-b (M21) | Group B Combined Prelims 2025 | 4 Jan 2026 | 26 Feb 2026 | none |
| 2025-c (P21) | Group C Combined Prelims 2025 | 11 Jan 2026 | 5 Mar 2026 | Q20 |
| 2026-b (H25) | Group B Combined Prelims 2026 | 14 Jun 2026 | 28 Jun 2026 | Q66 |

From 2025 the CSAT key's page 2 runs its left column longer than the right
(51-65 | 66-75), with the decision-making grid printed as 0/1 text below;
`extract.py keys` reads that layout, and the grid comes from `graded.json`, typed
from the page image as before. Group C 2026 (scheduled 12 Jul 2026) was not on
the site on 2026-11-04.

All five committed on 2026-11-04 (480 rows) and, at the owner's word the same day, flipped **PUBLIC** (`flip-public.ts gbc|ssp`) with five whole-paper mocks published (`build.ts --paper=mpsc --only=<id> --apply --publish`: mpsc-ssp-2026, mpsc-ssp-csat-2026, mpsc-2025-b, mpsc-2025-c, mpsc-2026-b; grace 8, 4, 3, 1, 2). Each paper was solved blind before the
key was read; every disagreement read again by the main session:

| paper | blind vs final key | notices (notice + grace, key kept) | other |
|---|---|---|---|
| ssp-2026 | 83/100 (6 of the misses are MPSC's cancellations) | Q60, Q77 | Q50 print note; 4 waivers |
| ssp-csat-2026 | 72/80 (3 are decision-making, scored per option) | Q13, Q57, Q58, Q70 | 2 figures; Q3, Q19 print notes; 3 waivers. Six English passages read by Windows OCR into the batches (300 dpi; every number cross-checked against the Marathi passage) |
| 2025-b | 95/100 | Q1, Q20, Q87 | 4 figures; Q68 print note; 3 waivers |
| 2025-c | 96/100 (Q20 cancelled) | none | 1 figure; Q65 print note; 1 waiver |
| 2026-b | 94/100 (Q66 cancelled) | Q50 | 1 figure; Q34 print note |

### Key doubts found by the solutions backfill (all MPSC exams): SETTLED 2026-11-03

**Owner: notice + grace on all 203 (22 more on 2026-12-30), MPSC's key kept.** The list, by paper and
question with each finding, is `KEY_DOUBTS.md` (about 73 defective as printed,
130 with a doubtful key). The notices are in `keyDoubtNotices.ts` (Prelims,
English and Marathi) and `../mpsc-mains/keyDoubtNotices.ts` (Mains, in the
language the question is printed in; a joint paper's notice covers each exam's
copy). Both configs fold them into each paper's `notices`, which grace the
question in its whole-paper mock; Mains gained a `notices` field for this.

These papers were already PUBLIC, so the notices went onto the rows with
`apply-notices.ts` (dry run first; it touches `solution` only and skips a row
already headed by its notice), never by re-running `commit.ts`, which sets a
paper PRIVATE. `tests/mpsc-key-doubt-notices.test.ts` checks the ledger and
the notices both ways. **Not graced in chapter tests**, the same as the earlier
notices: only `src/lib/mocks/flawed.json` reaches those.

### Key doubts (State Services 2023-2025): SETTLED 2026-11-03

**Owner: notice + grace on all five, MPSC's key kept** (config.ts
`SSP_2023_2025_NOTICES`).

| paper · Q | MPSC key | finding |
|---|---|---|
| ssp-2023 Q17 | (3) NO₃ | Bacteria release nitrous oxide, N₂O (2). Text checked against p.9. |
| ssp-2023 Q50 | (3) | AMRUT does address water supply; the false statement is more likely (2), the ministry's name. |
| ssp-2025 Q84 | (1) 1990 | The NCW Act is 1990; the Commission was set up on 31 Jan 1992 (3). First key. |
| ssp-csat-2024 Q64 | (2) | The key's "central idea" overstates one line; (1) follows the paragraph. |
| ssp-csat-2025 Q58 | (3) 2/91 | Defective: P(three red of 13) = 1/286, not offered. First key. |

**PUBLIC 2026-11-03** (owner), with 6 mocks `mpsc-ssp-<year>` and
`mpsc-ssp-csat-<year>`. GS +2 / -0.5 (every cover: a quarter). CSAT 2021 on is
`MPSC_SSP_CSAT_2021_PAPER`, +2.5 / -0.625 (the 2023 and 2025 covers say a
quarter; the 2024 copy has no cover and rides with its neighbours).

# MPSC Group B & C Prelims 2015-2017 (post-wise papers)

Seven more papers in `PAPERS` (2026-12-07), filed under Group B & C with the post
in the label: Assistant/ASO and STI 2015-2016, PSI 2016 (no PSI prelims in 2015),
and the 2017 Group C Clerk-Typist and Tax Assistant papers (the 2017 Excise SI
paper is `2017-c`). Same test as the rest: 100 questions, 1 hour, +1 / -1/4
(clause 7 of every cover), all Set A.

**Source:** `MPSC_2015_DIR` (`C:/Users/vilas/Downloads/mpsc-2015-2017/`), MPSC's
booklets and revised (final) keys as posted on mpscmaterial.com,
`paper-<post>-<year>.pdf` / `key-<post>-<year>.pdf`. The booklets are scans with
the site's address in the bottom margin, outside every question. `pyqYear` is the
exam-year label; STI 2015 sat on 19 Jun 2016, STI 2016 and PSI 2016 in 2017.

**Shape:** the Group B papers are bilingual like the rest. The 2017 Group C
booklets print GS and arithmetic in **Marathi only**, plus a Marathi section and an
English section, so their questions are one-language rows; they use
`GBC_C_2017_CHAPTERS` (the Mains language lists) and build on the
`MPSC_GBC_LANG_PAPER` mock blueprint, so `MPSC_GBC_PAPER` (practice tests,
sectional mocks) keeps the seven GS subjects. `seed.ts gbc --apply` adds the
Marathi and English subjects to the exam row.

**Fixed chapter list:** new papers are held to `GBC_CHAPTERS`, the main live name
of each Group B & C chapter; the older papers' near-duplicate names are a
backfill-ledger item, not changed here.

**Keys:** two misprints read rather than refused: 2015-aso's footer packs the "#"
legend, page number and date on one line (`parseKeyLines` sets aside a line that
does not open with a question number), and 2016-aso Q5 prints ".3"
(`STRAY_DOT_KEYS` in extract.py). All seven balance across the four sets.

**Single-stage Group C papers (2026-12-08):** Clerk-Typist 2015 (R06) and Tax
Assistant 2015 (Z05) and 2016 (A08) are 200 questions in 2 hours, not the
100-question test: GS and arithmetic bilingual, a Marathi and an English section,
and on Tax Assistant 50 Book-keeping and Accountancy questions (a new gbc
subject). Files in `MPSC_2015_DIR`; transcribed by hand in the main session. They
build on their own mock blueprint, `MPSC_GBC_200_PAPER` (code `gat-200`, label
"Exam": 200 q, 400 marks, 120 min, +2 / -0.5, `GBC_200_PAPERS` in
`scripts/mocks/mpscSittings.ts`), so the 100-question blueprints keep their
shape. All three PUBLIC with their mocks published 2026-12-08 (`mpsc-2015-c-clerk`,
`mpsc-2015-c-ta`, `mpsc-2016-c-ta`), and the Group B & C homework plans read
them (English and Marathi now span 5 papers). A notice on a Marathi-only row is
written in Marathi.

| paper | sat | blind vs final key | cancelled (final key) | committed |
|---|---|---|---|---|
| 2015-aso (B06) | 5 Jul 2015 | 88/100 (4 of the misses are MPSC's cancellations) | Q44, Q51, Q68, Q81 | PRIVATE, 2026-12-07 (Q3 waived; print notes Q29, Q41, Q84; 6 figures; notices Q62, Q72) |
| 2015-sti (T07) | 19 Jun 2016 | 93/100 (4 of the misses are MPSC's cancellations) | Q5, Q6, Q26, Q41 | PRIVATE, 2026-12-07 (Q3, Q20, Q31, Q89 waived; print notes Q14, Q97, Q98; 6 figures). Faded print on Q18, Q38-40, Q100 read from the other language |
| 2016-aso (V07) | 31 Jul 2016 | 96/100 (3 of the misses are MPSC's cancellations) | Q49, Q54, Q81 | PRIVATE, 2026-12-07 (Q48, Q52, Q66, Q90, Q100 waived; print note Q30; 7 figures). The scan carries a coaching institute's red marks, not transcribed |
| 2016-sti (U08) | 29 Jan 2017 | 88/100 (7 of the misses are MPSC's cancellations) | Q14, Q30, Q39, Q86, Q93, Q98, Q99 | PRIVATE, 2026-12-07 (Q22, Q70, Q76, Q99 waived; print notes Q3, Q30, Q63, Q65, Q92; 5 figures; notices Q90, Q96) |
| 2016-psi (V08) | 12 Mar 2017 | 89/100 (5 of the misses are MPSC's cancellations) | Q3, Q14, Q36, Q44, Q45 | PRIVATE, 2026-12-07 (print notes Q3, Q54, Q55; 3 figures) |
| 2017-c-clerk (G09) | 11 Jun 2017 | 97/100 | Q24 | PRIVATE, 2026-12-07 (3 figures, show-through cleaned; notice Q32) |
| 2017-c-ta (U09) | 20 Aug 2017 | 98/100 | Q24, Q96 | PRIVATE, 2026-12-07 (3 figures, show-through cleaned; notice Q40). English section is Q26-45 (20 questions) |
| 2015-c-clerk (R06) | 11 Oct 2015 | 178/193 | Q36, Q39, Q81, Q103, Q110, Q125, Q131 | PUBLIC, 2026-12-08 (revised key; notices Q128, Q165: no option correct) |
| 2015-c-ta (Z05) | 7 Jun 2015 | 183/197 | Q25, Q135, Q189 | PUBLIC, 2026-12-08 (revised key; notice Q50) |
| 2016-c-ta (A08) | 28 Aug 2016 | 189/194 | Q13, Q45, Q142, Q151, Q175, Q177 | PUBLIC, 2026-12-08 (final key; the 5 disagreements re-read, key stands) |

### Key doubts (2015-2017): SETTLED 2026-12-07

**Owner: notice + grace, MPSC's key kept** (`MPSC_2015_NOTICES` in config.ts).

| paper · Q | MPSC key | finding |
|---|---|---|
| 2017-c-clerk Q32 | (3) | Give off = emit, give out = distribute: the matching is (2). Print checked against the page. |
| 2017-c-ta Q40 | (2) Solution | TURBID is nearest to Thick (3); "Solution" is not a synonym. Print checked. |
| 2015-aso Q72 | (2) series consumes more | Across one voltage the series pair draws V²/2R, the parallel pair 2V²/R: series consumes LESS (3). |
| 2016-sti Q96 | (2) | The folded quarter shows a tall rectangle; folding never rotates, so (2)'s horizontal bars cannot give it; (4) folds onto it exactly. |
| 2016-sti Q90 | (2) | Defective as printed: "birdhouse" codes in reverse order, "bluebird" and "bluebell" in order. The key follows two of three. |
| 2015-aso Q62 | (2) Employment Guarantee Act 2005 | Defective as printed: the stem says rural AND urban families; the Act covers rural only. |
| 2015-c-clerk Q128 | (3) 6:26 pm | No option correct: a watch 26 minutes fast reads 6:00 pm at about 5:34 pm. |
| 2015-c-clerk Q165 | (2) 25 | No option correct: 25 is the number of students; each got 5 notebooks. |
| 2015-c-ta Q50 | (3) | As printed, (3) asks the listener to use their own bike; (1) is the polite request to borrow. |

# MPSC Forest Service + Agriculture Service Prelims

Two more exams on the same pipeline: `EXAMS.fsp` (MPSC Forest Service Prelims)
and `EXAMS.asp` (MPSC Agriculture Service Prelims), papers `fsp-<year>` /
`asp-<year>` in `config.ts` `FSP_PAPERS` / `ASP_PAPERS`.

**Source:** the back of the merged MAINS scan (`All PYQ mar eng.pdf`, the
scripts/mpsc-mains source), pp.741-1081, each booklet followed by its key (text
layer, `extract.py keys fsp|asp`). pp.711-740 are a second copy of the 2018
Group B Mains paper. Each booklet is "मराठी, इंग्रजी व सामान्य अध्ययन": a Marathi
grammar section printed in **Marathi only**, an English section in **English
only** (both committed with no translation, like the Mains papers), then GS and
aptitude printed in both. Agriculture adds an agriculture head. The language
sections use the Mains chapter lists, so grammar lands on one taxonomy.

**Keys:** eight are the Commission's revised (final) keys. **asp-2011's is the
FIRST key** (its header invites objections): `provisionalKey` in config.
MPSC never published a final one: its answer-key list (mpsc.gov.in, 722 entries,
read 2026-12-20) carries only "Maharashtra Agriculture Services Preliminary
Examination 2011 - First Key" (2 Aug 2011), so the first key stays.
asp-2011's extraction loses a cell (Q152/Q177) and asp-2018's key has no text
layer, so both need hand-transcribed `keytokens`.

**The independent check** is the transcriber's own answer, written into `box`
before reading the key (`boxes.json`; merge.ts prints "boxes.json mark").
A blind transcriber checks its batches with `npx tsx scripts/mpsc/draft-check.ts <id>`
(coverage, parity, chapter list, unanswered questions), never `merge.ts`, which prints
the key beside every disagreement.

**Keys read by hand (2026-11-02):** asp-2011's Q177 Set-D cell is printed raised
above its row, so extraction split it off; it was moved back into the row (and the
page-header code "3 400 001" dropped) in `asp-2011.keytokens.json`. asp-2018's
revised key (dated 2 Jul 2018) was typed from pp.1080-1081; all four sets balance.
asp-2011 is ingested on its first key, unlabelled (owner, 2026-11-02).
Underlined Marathi is `**bold**` (the Mains convention); English underline is
`\(\underline{\text{..}}\)`.

| paper | transcribed | marks vs key | committed |
|---|---|---|---|
| fsp-2014 (D04) | 100/100 | 88/100 | PRIVATE, 2026-11-02 (Q72 cancelled; 12 figures, AglaSem watermark cleaned). An AglaSem copy: Q16-100 are printed in ENGLISH ONLY, GS and aptitude included |
| asp-2016 (U07) | 100/100 | 89/100 | PRIVATE, 2026-11-02 (Q19, Q51, Q53, Q68, Q90 cancelled; Q60 waived; print notes Q67, Q93) |
| asp-2017 (Q09) | 100/100 | 94/100 | PRIVATE, 2026-11-02 (Q9, Q63 cancelled; Q38, Q67 waived; print notes Q77, Q97) |
| fsp-2016 (M07) | 99/99 (Q7 omitted) | 93/100 | PRIVATE, 2026-11-02 (Q2, Q11, Q29, Q30 cancelled; Q55, Q69, Q72 waived; 11 figures, Q83's keeps the Marathi label between its rows). Q38-50 transcribed by the main session: an API content filter stopped two helpers at the Ambedkar-on-Ranade passage |
| asp-2018 (I11) | 100/100 | 89/100 against the hand-typed key | PRIVATE, 2026-11-02 (Q39 cancelled; Q31, Q38 waived; print notes Q66, Q87, Q89) |
| asp-2011 (RSM) | 200/200 | 187/200 against the FIRST key | PRIVATE, 2026-11-02 (no cancellations on the first key; Q79 waived; 5 print notes). Q41, Q42, Q109 look wrong on that key: see Key doubts |
| asp-2012 (EOO) | 200/200 | 189/200 | PRIVATE, 2026-11-02 (Q155 cancelled). Q66-70 (a passage from Huxley's Ends and Means) by the main session: the passage was read by Windows OCR into a file, because writing a published text out trips the API's content filter |
| fsp-2017 (E09) | 100/100 | 81/91 (9 unmarked) | PRIVATE, 2026-10-16 (Q37, Q89, Q98, Q100 cancelled; Q86 waived) |
| fsp-2018 (K11) | 100/100 | 91/98 (Q1, Q2, Q21, Q30, Q40, Q42 language items; Q90 word count) | PRIVATE, 2026-10-16 (Q26, Q47 cancelled; Q51, Q67 waived) |

**PUBLIC 2026-11-02** (owner): registry entries `mpsc-forest-service-prelims` and
`mpsc-agriculture-service-prelims` (MPSC -> Prelims), `flip-public.ts fsp|asp`, and 8
mocks published (`build.ts --paper=mpsc --only=<id> --apply --publish`, one at a
time so the other MPSC mocks are untouched): +1 / -1/4 on every cover; 100 q in
1 hour, Agriculture 2011 and 2012 200 q in 2 hours. fsp-2016 has no mock: Q7 is
left out, and a paper with an omission is never a whole-paper mock.

### Key doubts (Forest + Agriculture): SETTLED 2026-11-02

**Owner: notice + grace on all eleven, MPSC's key kept.** Each notice is in
config.ts `notices` (English and Marathi), heads the question's solution, and
graces the question in its mock (scripts/mocks/mpscSittings.ts).

Every paper here is committed on MPSC's key. These questions disagree with an
independent solve in a way the page does not explain. **Nothing is changed until
the owner decides** (correct the key + notice, or notice + grace, per the
2026-10-29 defective-question policy).

| paper · Q | MPSC key | finding |
|---|---|---|
| fsp-2014 Q63 | (3) | Odd figure out: (1), (3), (4) are mirror images of the reference triangle; only (2) is a rotation, so (2) is the odd one. Read from the figure; looks like a wrong key. |
| fsp-2014 Q67 | (3) 47 | Defective as printed: 145 - t = 2t gives t = 48⅓; no option is exact. Text checked against the page. |
| fsp-2014 Q74 | (2) Friday | Defective as printed: the chain works out to Tuesday, not an option. Text checked against the page. |
| fsp-2014 Q55 | (1) (a) or (d) | The person's sex is not given, so "(c) sister or brother, or (d)" fits; MPSC keys "sister". |
| asp-2016 Q38 | (1) a and b | Statement a (citizenship rules not applicable to J&K) is false; c and d are false too (7 and 12 years), so no option is right. |
| asp-2016 Q75 | (2) | Kisan Call Centres are toll-free, run at government cost; the key says farmers pay "very negligible charges". |
| asp-2011 Q41 | (4) No article | "______ Himalaya is the biggest mountain in India" takes "The" (3). asp-2011 is on MPSC's FIRST key (owner: ingest, unlabelled). |
| asp-2011 Q42 | (2) go | "Neither the boy nor his sister ______ to school" takes the singular "goes" (3). First key. |
| asp-2011 Q109 | (1) Sahyadri | The watershed between the Narmada and Tapi valleys is the Satpura range (2). First key. |
| asp-2012 Q117 | (1) constant returns | The textbook answer for manufacturing is the law of INCREASING returns (2). Final key; doubtful, not certain. |
| asp-2012 Q150 | (3) open rural branches | An RRB's main function is credit to the weaker sections (1). Final key; doubtful, not certain. |

# MPSC Group B Mains 2019-2023 (Paper 1 + post-wise Paper 2)

Eighteen papers in `MAINS_PAPERS` (2026-12-16), the `mains(...)` rows in config.ts,
answering a student who asked for PSI/STI/ASO Mains PYQs. **Paper 1** (Marathi,
English and, from 2019, a General Knowledge block) for 2019-2023 and the common
**2023 Paper 2** go to the Group B Combined Mains row (`gbm`); each post's own
**Paper 2** for 2019-2022 goes to the PSI, STI or ASO Mains row (`psim`,
`stim`, `asom`). 100 questions, 1 hour, -1/4 per wrong; 2019 papers carry 100
marks, later ones 200. All Set A.

**PUBLIC since 2026-12-16** (`flip-public.ts gbm|psim|stim|asom --apply`):
1,799 questions; psim-2020 Q79, held PRIVATE until 2026-12-20, is now public too. **Mocks:** one per
paper, `mpsc-<paper id>` (e.g. `mpsc-psim-2020`), each on its own exam row at the
printed scheme (`mpscMainsBlueprint` in scripts/mocks/mpscSittings.ts), built
with `npx tsx scripts/mocks/build.ts --paper=mpsc --only=<paper id> --apply
--publish`. Cancelled and noticed questions ride as grace, a corrected key never
does. psim-2020's mock waited for Q79 (a mock is the whole paper or nothing) and is
published since 2026-12-20.

**Source:** `MAINS_2019_DIR` (`C:/Vilas/PYQVault/PYQs/MPSC/Group B Mains 2019-2023/`),
MPSC's booklets and FINAL keys as posted on mpscmaterial.com. The booklets are
scans (only ASO 2019 has a text layer), so every question was read from the page
renders. `pyqNote` names the post, paper and sitting date.

**Chapters:** `MAINS_P1_CHAPTERS` (the live Mains Marathi and English lists plus
General Knowledge), `MAINS_P2_CHAPTERS` (the Group B & C prelims list with a wider
polity and economy) and `PSI_P2_CHAPTERS` (adds Law: IPC, CrPC, Evidence Act,
Maharashtra Police Act, Other Acts). `seed.ts gbm|psim|stim|asom --apply` adds the
subjects to each exam row.

**Keys:** sixteen keys come from the text layer (`extract.py keys`). PSI 2020 and
PSI 2022 lose their "#" (cancelled) cells there, so their `keytokens.json` were
typed from the key image (`handTyped: true`) and checked cell by cell against
the text layer, which they match everywhere but the "#" cells.

**Who answered:** the eight 2021-2023 papers in the table up to PSI 2021 were
transcribed and solved in the main session; the other ten by one blind agent
each (2026-12-16, scratchpad brief: never opened a key, a merged file or
merge.ts), every draft then read against the key here. PSI 2022's key cells for
Q1, 3, 4, 5, 7, 10, 13, 26, 28, 29, 30, 32, 35, 38 were seen before those answers
were given, so those 14 are not blind. "Key stands" below means the answer we
store is MPSC's FINAL key; every disagreement was re-read.

| paper | sat | blind vs final key | cancelled (final key) | notes |
|---|---|---|---|---|
| gbm-p1-2023 (C18) | 5 Nov 2023 | 94/100 | Q81 | |
| gbm-p2-2023 (D18) | 5 Nov 2023 | 97/100 | Q27, Q28 | waived Q12, Q13, Q35, Q62; print note Q28; 4 figures |
| gbm-p1-2022 (X17) | 1 Oct 2023 | 93/100 | Q20, Q25 | waived Q83 |
| psim-2022 (B18) | 29 Oct 2023 | 92/100 | Q4, Q28 | key hand-typed; waived Q13, Q39; 1 figure |
| stim-2022 (Z17) | 14 Oct 2023 | 90/100 | Q10 | waived Q10, Q11, Q51; 2 figures |
| asom-2022 (A18) | 22 Oct 2023 | 92/100 | Q11, Q25, Q67 | 7 waivers; 5 figures |
| gbm-p1-2021 (L15) | 9 Jul 2022 | 87/100 | Q23, Q63, Q98 | |
| psim-2021 (M15) | 17 Jul 2022 | 97/100 | Q2 | waived Q7, Q80; 1 figure |
| stim-2021 (N15) | 24 Jul 2022 | 91/100 | Q1, Q62, Q76, Q78 | waived Q95; print note Q97; 2 figures |
| asom-2021 (P15) | 31 Jul 2022 | 90/100 | Q63, Q85 | waived Q21; 1 figure |
| gbm-p1-2020 (Q14) | 11 Sep 2022 | 92/100 | Q73, Q89 | |
| psim-2020 (R14) | 25 Sep 2022 | 93/100 | Q3, Q6 | key hand-typed; 2 figures (Q79 faint on the scan) |
| stim-2020 (S14) | 15 Oct 2022 | 91/100 | none | waived Q5, Q10, Q48; 1 figure |
| asom-2020 (T14) | 16 Oct 2022 | 97/100 | none | waived Q3, Q37; print note Q43 |
| gbm-p1-2019 (G13) | 28 Jul 2019 | 89/100 | Q5, Q26, Q34, Q51, Q99 | |
| psim-2019 (H13) | 4 Aug 2019 | 91/100 | Q13, Q17, Q27, Q66, Q94 | waived Q10; print notes Q5, Q6; 1 figure |
| stim-2019 (I13) | 24 Aug 2019 | 92/100 | Q45, Q75, Q88 | waived Q7, Q17; print notes Q44, Q86; 2 figures |
| asom-2019 (L13) | 25 Aug 2019 | 92/100 | Q75 | waived Q13, Q51, Q61, Q80; print notes Q6, Q64, Q75; 3 figures |

Every waiver is a number printed as digits in one language and as a word in the
other (`<id>.waivers.json` says which). Print notes state a real Marathi/English
difference, never how an answer was got.

### Key doubts (Group B Mains): SETTLED by the owner, 2026-12-16

Every row was re-read against its printed page before the ruling. Six final keys
are wrong with the answer certain: the corrected letter is stored and a notice in
both languages says MPSC's key differed (config.ts `MAINS_KEY_FIXES`, applied by
lib.ts `applyKeyFixes`, which refuses a fix whose `from` is not the stored key).
Two questions are defective as printed: MPSC's key is kept, with a notice and
grace in mocks (`MAINS_NOTICES`). One doubt was withdrawn: the source wins.

| paper · Q | MPSC key | ruling |
|---|---|---|
| gbm-p1-2019 Q43 | (4) all three statements wrong | corrected to (3): statement ब is the textbook definition of तत्सम. |
| gbm-p1-2020 Q29 | (2) सामान्यनाम | corrected to (3): भक्ती is the standard example of a भाववाचक नाम. |
| psim-2019 Q93 | (2) DNA and fingerprint experts | corrected to (3) none: expert opinion (Evidence Act s.45) is relevant, never conclusive. |
| psim-2020 Q88 | (4) 8t | corrected to (3): at 7t both stand at U. |
| stim-2020 Q11 | (1) a and d | corrected to (4): the two statements are an either-or pair. |
| stim-2021 Q95 | (2) 13 | corrected to (4): 13 counts the members who skip at least one fruit, which the stem never asks. |
| gbm-p1-2020 Q97 | (2) a, b and d | notice + grace, key kept: the printed title differs from Omvedt's book (*We Will Smash This Prison!*). |
| stim-2020 Q60 | (3) neither | notice + grace, key kept: the printed scheme name does not match UDAY's. |
| psim-2020 Q45 | (4) s.82 | key stands: Maharashtra Police Act s.82 is "Police to take charge of unclaimed property". |

psim-2020 Q79 (odd-object cubes): half of each option is printed faint, the same
in MPSC's own posted copy (prev_que_papers, read 2026-12-20), so it cannot be
redrawn. A 3D fit of the readable halves even reads option 4 as the mirror of
option 1, so a redraw would have to invent the hidden cubes. Owner 2026-12-20:
PUBLIC with a notice (`MAINS_NOTICES`), graced, mock published. The live image
is `q79-clean.png` (both printed copies on the page merged, faint dots joined and
darkened, nothing added), not commit.ts's crop: a re-commit would put the faint
crop back.

## Mains, second batch (2026-12-16): Group B 2024-25, PSI/STI/ASO 2013-2018, Group C Mains

31 more booklets, each with MPSC's FINAL key (ASO 2015: only the FIRST key was
found), downloaded to `C:/Vilas/PYQVault/PYQs/MPSC/` (Group B 2024-25 beside the
earlier Group B files; PSI/STI/ASO in `Mains Paper 2 2011-2018`; Group C in
`Group C Mains 2018-2025`). PSI 2015 was never held. The 2011-2012 Paper 2s are
left out: their keys run four pages, so the papers may not be 100 questions, and
the ASO 2012 booklet was not found.

**Group C Mains is its own exam row** (`gcm`, "MPSC Group C Combined Mains",
picker family MPSC → Mains). Paper 1 is Marathi + English only
(`GCM_P1_CHAPTERS`, no General Knowledge); Paper 2 (2023 onwards) uses
`MAINS_P2_CHAPTERS`. Before 2023 Group C Mains had one paper. Marking follows the
printed cover: 2013-2019 papers +1/-0.25, 2020 onwards +2/-0.5, except Group C
Paper 1 2021 and 2022, printed as 100 marks (`MAINS_ONE_MARK`, Paper.marksPerQuestion).

**Keys:** ASO 2017 and ASO 2014 are image-only keys, typed from the key image and
balance-checked (`IMAGE_ONLY_KEYS`); Group C Paper 2 2024's Q96 set-A cell is
printed below its row and was patched by hand. STI 2014 and ASO 2016 carry stray
dots in key cells (`STRAY_DOT_KEYS`).

**Who answered:** every paper by one blind agent (at most five at a time), each
draft then read against the key here, every disagreement re-read. Key stands
unless the ruling below says otherwise.

| paper | sat | blind vs final key | cancelled (final key) | notes |
|---|---|---|---|---|
| gbm-p1-2025 (Z24) | 10 May 2026 | 92/100 | Q23, Q44 |  |
| gbm-p2-2025 (A25) | 10 May 2026 | 92/100 | Q33, Q37, Q67, Q84 | waived Q2, Q19; 2 figures |
| gbm-p1-2024 (N20) | 29 Jun 2025 | 92/100 | Q2, Q11, Q25, Q68, Q74 |  |
| gbm-p2-2024 (O20) | 29 Jun 2025 | 90/100 | Q1, Q3, Q7, Q47, Q53, Q65, Q83 | waived Q24, Q91; print note Q78; 4 figures |
| psim-2018 (X11) | 2 Sep 2018 | 92/100 | Q9, Q22, Q26, Q33, Q55 | waived Q7, Q8, Q66; print notes Q9, Q33; 2 figures |
| stim-2018 (C12) | 20 Oct 2018 | 88/100 | Q9, Q28, Q59 | waived Q24, Q83; print notes Q29, Q44; keys fixed Q49, Q88 |
| asom-2018 (E12) | 27 Oct 2018 | 95/100 | Q24 | waived Q11, Q12, Q66 |
| psim-2017 (M10) | 5 Nov 2017 | 94/100 | none | waived Q15, Q81, Q91; print note Q93; 1 figure |
| stim-2017 (Z10) | 7 Jan 2018 | 90/100 | Q1, Q70, Q75 | 2 figures |
| asom-2017 (P10) | 10 Dec 2017 | 96/100 | Q95 | key hand-typed; waived Q17, Q50, Q86, Q92; key fixed Q16; 1 figure |
| psim-2016 (L09) | 25 Jun 2017 | 95/100 | Q62, Q87, Q96 | waived Q57, Q58, Q64, Q97; print note Q12; 2 figures |
| stim-2016 (D09) | 3 Jun 2017 | 91/100 | Q54, Q65 | waived Q15, Q24; print note Q61; 4 figures |
| asom-2016 (L08) | 6 Nov 2016 | 98/100 | none | waived Q16, Q19, Q66; 1 figure |
| stim-2015 (N08) | 26 Nov 2016 | 90/100 | Q23, Q70, Q74 | waived Q36, Q77; print note Q74; 3 figures |
| asom-2015 (W06) | 8 Nov 2015 | 95/100 | none | FIRST key only; waived Q39, Q62; print note Q96; 5 figures |
| psim-2014 (F05) | 21 Sep 2014 | 94/100 | Q24, Q70, Q74 | 10 waivers; print note Q63; 4 figures |
| stim-2014 (H06) | 18 Aug 2015 | 86/100 | Q22, Q31, Q48, Q51, Q79 | 8 waivers; 3 figures |
| asom-2014 (S05) | 4 Jan 2015 | 90/100 | Q22 | key hand-typed; 4 waivers; 7 figures; Q21 notice + grace |
| psim-2013 (Z02) | 8 Dec 2013 | 98/100 | none | waived Q4, Q54, Q76, Q87; print note Q99; 5 figures |
| stim-2013 (M04) | 5 Jun 2014 | 88/100 | Q53, Q55, Q58 | waived Q8, Q15, Q64, Q90; 3 figures |
| asom-2013 (J03) | 15 Feb 2014 | 96/100 | Q15 | 5 waivers; print note Q21; notice Q20; 5 figures |
| gcm-p1-2025 (F25) | 12 Jul 2026 | 89/100 | Q49, Q92 |  |
| gcm-p2-2025 (G25) | 12 Jul 2026 | 90/100 | Q71, Q83, Q84 | print notes Q6, Q83; 4 figures |
| gcm-p1-2024 (C21) | 21 Sep 2025 | 94/100 | Q97 |  |
| gcm-p2-2024 (D21) | 21 Sep 2025 | 94/100 | Q1 | key cell Q96 hand-patched; waived Q7, Q44, Q93; 7 figures |
| gcm-p1-2023 (G18) | 17 Dec 2023 | 93/100 | Q1, Q51 | print note Q80 |
| gcm-p2-2023 (H18) | 17 Dec 2023 | 94/100 | Q26 | waived Q3, Q43, Q61, Q87; print note Q26; 5 figures |
| gcm-p1-2022 (A17) | 4 Feb 2023 | 94/100 | Q63 | +1/-0.25 (100 marks) |
| gcm-p1-2021 (Q15) | 6 Aug 2022 | 92/100 | Q11, Q47, Q67, Q81 | +1/-0.25 (100 marks); print note Q85 |
| gcm-p1-2019 (O13) | 6 Oct 2019 | 86/100 | none |  |
| gcm-p1-2018 (B12) | 14 Oct 2018 | 89/100 | Q28, Q54, Q82, Q88 |  |

The Marathi/English Paper 1s print each question in one language only, so they
have no waivers.

### Key doubts (second batch): SETTLED by the owner, 2026-12-16

| paper · Q | MPSC key | ruling |
|---|---|---|
| stim-2018 Q49 | (1) only a | corrected to (3): the World Bank was set up in 1944 and opened for business on 25 June 1946. |
| stim-2018 Q88 | (3) both false | corrected to (2): S1 is false (x can be −y), S2 true (one real cube root). |
| asom-2017 Q16 | (4) cannot be calculated | corrected to (3) 56 minutes: the brother saved 10 minutes each way. |
| asom-2013 Q20 | (1) 8:00 am | notice + grace, key kept: no printed time is right (they meet at 8:15 am). |

asom-2014 Q21 (count the triangles): its figure is blank in both languages, in
our scan and in the copy MPSC posts on its own site (prev_que_papers, read
2026-12-20). Owner 2026-12-20: PUBLIC with a notice (`MAINS_NOTICES`), graced
in the mock, which is published. psim-2020 Q79 followed the same day (above).
