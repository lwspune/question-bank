# SSC CGL ingestion

SSC CGL past papers into the bank under the **SSC CGL** exam (`question_kind='pyq'`), 12
subjects: Reasoning, Quantitative Aptitude, English, and General Awareness split into the eight
subjects CDS General Knowledge uses (History, Geography, Polity, Economics, Physics, Chemistry,
Biology, Current Affairs; owner, 2026-10-16), plus **Static GK** since 2026-11-19: the settled
facts (culture, festivals, books, sports, firsts) that had been filed under Current Affairs. Which
is which, and the move: [static-gk/README.md](static-gk/README.md).

**Status (2026-10-17): Tier I 2023, 2024 and 2025, every readable shift: 113 shifts, 11,234 rows,
PUBLIC since 2026-10-17 (`publish.ts`), with 111 mocks (one per shift; 16 Sep 2025 S3 and 21 Sep
2025 S2 are held, their hosted files lack a whole PART). `EXAM_REGISTRY` slug `ssc-cgl`. 2022 Tier I
(31 shifts, sheets built) is not ingested (owner: "till 2023 only").**

**Tier I 2026 (PUBLIC 2026-12-02): 29 shifts, 30 Sep to 22 Oct, from Prepp's per-shift files of
SSC's own print (AglaSem hosts none): 2,893 rows (7 more are word-for-word repeats of CGL 2025, kept
on their old rows via `repeats.json`), 2,892 PUBLIC, 1 HELD (1 Oct S3 Q15); 29 mocks, so 140 in all.
Keyed on SSC's PROVISIONAL key: every judgement disagreement takes the key (`blind:` + note), a
plainly wrong key keeps our answer with a notice (1 Oct S2 Q80, 1 Oct S3 Q46 and Q97, 15 Oct S1 Q79).
RE-KEY against SSC's FINAL key when it lands. 8, 9, 10, 12, 23, 24, 27, 28 Oct exist only as Prepp's
TYPED copy (not a source, parked); 30 Sep Shift 1 is hosted nowhere. See "2026: Prepp's print" below.
`commit.ts` created a subtopic for every new topic name; 728 rows were moved into an existing
subtopic that fits and 93 kept where none fits. It also made four new CHAPTERS (Probability, Logical
Sequence of Words, Oscillations and Waves, Work, Energy and Power), which the ebooks' pinned order
(`SSC_ORDER`, lib/ebooks/paperBooks.ts) then refused. Check `--dry` output for new chapter and
subtopic names before the next `--apply`; a new chapter also needs its place in `SSC_ORDER`.**

**Tier II Paper 1, CGL 2019-2025 (2026-10-17/18): 12 sittings, 1,600 rows, 1,598 PUBLIC, under its
own exam "SSC CGL Tier II" (`ssc-cgl-tier-2`), grouped with Tier I as picker family "SSC CGL". CGL
2019-2021 are Quantitative Abilities alone (100 q); CGL 2022 on, the five modules (150 q). 20 mocks.
See "Tier II" below.**

**SSC CHSL Tier I (2026-11-13): its own exam "SSC CHSL" (`ssc-chsl`), picker family "SSC" with
CGL. 24 shifts: 2024 (9, AglaSem's TCS prints, same reader as CGL 2024) and 2025 (15, PW's scans
of SSC's challenge-module sheet), 2,393 rows, 2,385 PUBLIC since 2026-11-13 (the 8 HELD 2024 questions
stay PRIVATE). Same lane, `Day.exam = "chsl"`, ids `chsl-t1-...`; CHSL prints English, Reasoning,
Quant, General Awareness (`CHSL_LAYOUT`). Blind agreement with SSC's key 96-100% per shift; where
SSC's key is plainly wrong ours is kept with a notice. Mocks: `SSC_CHSL_T1_PAPER`, one per shift,
`npx tsx scripts/mocks/build.ts --paper=ssc-chsl --apply --publish`. See "CHSL 2025" below.**

**SSC CPO Paper I (2026-11-14): its own exam "SSC CPO" (`ssc-cpo`), stage CPO in the "SSC" family.
16 shifts: 2024 (27-29 Jun, 8 shifts, PW's TCS prints, `cpo_2024`) and 2025 (9-12 Dec, 8 shifts,
sscstudy's browser prints of the challenge-module sheet, `cpo_2025`, read with `--page-frame`),
3,200 transcribed, 3,195 rows PUBLIC since 2026-11-14 (5 are word-for-word repeats, repeats.json). Same lane,
`Day.exam = "cpo"`, ids `cpo-t1-...`; CPO prints 50 each of Reasoning, General Knowledge, Quant,
English (`CPO_LAYOUT`). Blind agreement with SSC's key 95-100% per shift. Mocks: `SSC_CPO_P1_PAPER`
(200 q, 2 h, +1/-0.25), one per shift, 16 built as drafts 2026-11-14; publish after the deploy:
`npx tsx scripts/mocks/build.ts --paper=ssc-cpo --apply --publish`. CPO 2026 Paper I is held 20-28 Nov 2026.**

**Flawed questions are PUBLIC with a notice and ride as grace.** A `flawed: yes` block (defective as
printed, or a key we dispute) must carry a `notice:` line for students (build.ts refuses one
without); `studentSolution` puts it above the solution, and `publish.ts` copies it to the bank
without touching a solution edited there since. In a mock every flawed question is grace
(`scripts/mocks/sscSittings.ts`), so a doubtful key costs no one marks. Not `cancelled_note`
(migration 0119): SSC cancelled none of these, and most keep a sound key.

## The source, and why it is the only one

SSC never posts its papers. The only official copy is a candidate's **response sheet**: the
"challenge module" saved paper, behind the candidate login for a few weeks after each key.
It is SSC's own render: one fixed question order per shift (the same for every candidate of
that shift), English and Hindi, and the key coloured into each option's left cell. AglaSem
hosts these printed to PDF, one file per exam DAY holding every shift
(`DAYS` in `config.ts` records the URL; the files live in `C:\Vilas\PYQVault\PYQs\SSC\CGL\`).
Typed coaching compilations are NOT a source (they are derived).

Every sheet carries SSC's undertaking that the saved paper is "for my personal use". The owner
weighed that on 2026-10-16 and decided to ingest: questions are free to browse here, what we sell
is answers and mocks, and the big publishers carry the same papers.

**The 2025 Tier I key is PROVISIONAL.** These sheets come from the challenge window (opened
2025-10-16); the final key was released only through candidate login (until 2026-02-08).

## How the sheet is read

Questions and options are **images** (screen resolution), not text. Only `Q.No: n`, the
`PART-A..D (...)` headings and the `(Shift-n)` header are a text layer. The key is not text
either: it is the FILL of an option row's narrow left cell.

| fill | meaning |
|---|---|
| green | correct option, chosen by the candidate |
| yellow | correct option, not chosen |
| red | wrong option chosen |
| grey | not answered |

So the key is the one option row coloured green or yellow. AglaSem's watermark is page TEXT
drawn over the images, so the extracted image objects are clean SSC images.

## Pipeline

```sh
python -P scripts/ssc-cgl/extract.py <dayId> "<day pdf>"   # geometry.json + every image -> out/<dayId>/
npx tsx scripts/ssc-cgl/assemble.ts <dayId>               # -> out/<shiftId>/questions.json (part, images, key)
python -P scripts/ssc-cgl/sheets.py <shiftId>             # reading sheets, NO key colour -> out/<shiftId>/sheets/
# author transcripts/<shiftId>.txt (format: lib.ts) - stem, options, subject (GA only),
# chapter, subtopic, difficulty, OUR answer, OUR solution. Solve before comparing with the key.
npx tsx scripts/ssc-cgl/build.ts <shiftId> --partial      # check as you go, writes nothing
npx tsx scripts/ssc-cgl/build.ts <shiftId>                # -> out/<shiftId>/rows.json
npx tsx scripts/ssc-cgl/commit.ts <shiftId> [--apply]     # PRIVATE, through commitStaged
```

### Drafting with agents (from Shift 3)

The owner's standing ingestion policy (global CLAUDE.md, 2026-10-16): up to 5 agents at once,
one slice each, the main session reviews every draft and alone writes the DB and git. Here a
slice is one PART (25 questions). Each agent reads only `out/<shiftId>/sheets/`, writes
`out/<shiftId>/drafts/part-<A..D>.txt`, and checks it with

```sh
npx tsx scripts/ssc-cgl/build.ts <shiftId> --blind --file=out/<shiftId>/drafts/part-A.txt
```

`--blind` drops the key as it is read and prints only catalog, part and rendering problems,
so a draft stays a blind derivation. The main session concatenates the parts into
`transcripts/<shiftId>.txt`, reads every block, runs the normal `build.ts` (which compares with
the key) and settles each disagreement as above. A passage set is checked pixel-identical
across its questions before `context_from` is trusted.

The agent rules live in [DRAFTING_BRIEF.md](DRAFTING_BRIEF.md), so a prompt only names the slice (shift, PART,
range, output path, and the passage set). Measured on 19 Sep: 12 parts, about 2 to 3.5 minutes
each, 5 running at once.

**Find passage sets by comparing pixel ROWS from the top, not a fraction of each image's height.**
Two copies of one passage can differ in height (the question line below it differs), and a
"top 60%" slice then compares different lengths: 19 Sep S3 Q91 looked different from Q92-95 that
way, though its first 536 rows are identical.

`python -P` (not `-I`): PyMuPDF lives in user site-packages, and `-P` still keeps the script
and working directories off the import path.

`assembleQuestions` (lib.ts, tested) refuses any question that does not read as one stem cell
plus four option cells with exactly one key colour. The traps it handles, all found on the
first file:
- **Each question is its own table, so the key column's width varies** (x1 123, 129, 131; x0
  78-82). The cell filter is a band, never a measured page edge.
- **A stem cell starts a few points ABOVE its own `Q.No` label**, so cells sort by midpoint;
  by top edge every stem lands in the previous question.
- **The table's left edge moves with the page width** (16 Sep is a wider page than 18 and 19 Sep:
  0 cells read until the bands were measured from each page's table edge, BORDER-filled drawings).
- **A label can be clipped**: 16 Sep S1 printed Q48's label as "Q.No: 4". When the expected number
  starts with the label read, it is repaired and logged (`onRepair`), never silently.
- **A hosted file can lack a whole PART** (16 Sep S3 jumps from PART-B to PART-D). `DAYS` declares it
  (`missing`), and every check then expects exactly the questions that exist.
- **Hosted files can hold only some shifts** (13 Sep: Shifts 2, 3; 22 Sep: 1, 3), declared with
  `present`, and can mix renders: 20 Sep holds a readable Shift 1 on pages 2-5 (`extract.py
  --pages=2-5`) followed by a render with no text labels and then screenshots, not read yet.
- **A page break splits a row into two cells.** Too many cells means the page-straddling
  pair is re-joined (65 of 300 questions on 18 Sep).

## Answers: blind first, then the key

The transcript's `answer:` is ours, derived from the sheets (which never show the key).
`build.ts` then compares it with the key and refuses a disagreement without a `note:`.
On review:
- **Judgement items** (does a conclusion follow, is an assumption implicit) and facts we
  guessed: the bank carries SSC's key, and `blind:` keeps our original answer so the blind
  accuracy is never rewritten. **Rewrite the solution too**, so it argues the answer shown and
  names the other reading: changing only `answer:` left about 40 shipped CGL and CHSL rows
  showing SSC's answer under a solution that concluded ours (fixed in place 2026-11-14).
  `build.ts` fails a block whose last solution paragraph names the blind option and not the
  answer; a paragraph naming neither still passes, so read it.
- **Where the key looks wrong** (grammar, maths, fact): our answer stays, with a note, and the
  row is `flawed: yes`, so it stays PRIVATE until someone reviews it.

| shift | blind vs key | key adopted | ours kept (flawed) | other flawed |
|---|---|---|---|---|
| 18 Sep S1 | 98/100 | Q6, Q7 (judgement) | none | Q48 (asks the 2024 winner; the options fit 2023), Q88 (no true homonym of "fief") |
| 18 Sep S2 | 98/100 | Q36 (fact, our guess) | Q87 (error is in part 1, key says 2) | none |
| 18 Sep S3 (agents) | 97/100 | Q50, Q99 (judgement); Q44 (key adopted but held: no option states Art. 258A) | none | Q12 (contradictory syllogism), Q54 (1:1 and 5:5 both offered) |
| 19 Sep S1 (agents) | 97/100 | Q82, Q100 (judgement) | Q37 (Navy's own page: the final was against the Air Force, not the Army) | Q88 (no true homonym of "basilica") |
| 19 Sep S2 (agents) | 99/100 | none | Q22 (no one in a circle has 3 neighbours; key 20 fits 2) | Q95 ("NOT a factor": B and C also hinder) |
| 19 Sep S3 (agents) | 97/100 | Q14 (judgement), Q46 (fact unconfirmed either way); Q88 (key adopted but held: no English "line-up" sense of tableau) | none | none |
| 16 Sep S1 (agents) | 96/100 | Q40 (PM against CM), Q99, Q100 (judgement; the paper prints one rearrangement twice) | Q43 (Amrit Sarovar's target was 2023, not 2024) | none |
| 16 Sep S2 (agents) | 98/100 | Q1 ('between' counted inclusively) | Q20 (each letter +2 gives XCRQT; the key swaps two letters) | Q39 (ethylene does start germination), Q56 (no six consecutive integers average 6) |
| 16 Sep S3 (agents, 75 q) | 74/75 | none | Q88 (key B uses 'current' in the same sense) | none |
| 12 Sep S1 (agents) | 100/100 | none | none | Q82 (barely and scarcely both fit), Q88 (no true homonym of "introit") |
| 12 Sep S2 (agents) | 98/100 | Q9 (word list: DORP), Q98 (judgement) | none | Q88 (no true homonym of "gules") |
| 12 Sep S3 (agents, 99 rows) | 98/100 | Q21 (judgement) | Q82 ("the negotiations" needs "were") | Q33 (Hot Stage is a crime novel; no option fits). Q65 repeats 16 Sep S2 Q59 (repeats.json) |
| 14 Sep S1 (agents) | 98/100 | none | Q62 (the cost prices give a profit, the key says loss), Q84 ("No sooner had the findings published" lacks "been") | Q53 (1:1 and 25:25 both offered), Q88 (no true homonym of "pauldron") |
| 14 Sep S2 (agents) | 98/100 | Q43 (PMKSY's ministry, our guess) | Q41 (PSLV-C59 flew in December 2024, not October) | Q83 ("On" and "Upon" both fit) |
| 14 Sep S3 (agents, 99 rows) | 95/100 | Q38, Q65, Q82, Q89 (judgement) | Q96 (the key gives "adapt adapt to") | Q88 (no true homonym of "rheme"). Q53 repeats 12 Sep S2 Q52 |
| 15 Sep S1 (agents, 98 rows) | 97/100 | Q35 (fact unconfirmed), Q89 (judgement) | Q22 (the key's equation gives 16, not 12) | Q14 repeats 12 Sep S1 Q19, Q100 repeats 14 Sep S3 Q99 |
| 15 Sep S2 (agents) | 100/100 | none | none | Q56 (no four consecutive odd numbers average 5) |
| 15 Sep S3 (agents) | 100/100 | none | none | Q95 ("lest he fall" and "for fear of falling" both fit). Q99 repeats 12 Sep S1 Q100, Q100 repeats 15 Sep S2 Q100 (98 rows) |
| 17 Sep S1 (agents) | 98/100 | Q46, Q87 (judgement) | none | Q88 (no true homonym of "simony") |
| 17 Sep S2 (agents, 99 rows) | 96/100 | Q9, Q10, Q40 (judgement), Q44 (fact unconfirmed) | none | Q11 (the CIRCLE rule gives TRVFSB, no option). Q16 repeats 12 Sep S2 Q19 |
| 17 Sep S3 (agents) | 100/100 | none | none | Q88 (no true homonym of "corbel") |
| 23 Sep S1 (agents) | 96/100 | Q47 (judgement) | Q8 (some books are novels does not make all novels books), Q16 (84 fits no rule), Q19 (some pens are books follows; key D checked on the page) | Q73 (the radius is not fixed), Q80 (sceptic and skeptic both correct) |
| 23 Sep S2 (agents, 99 rows) | 96/100 | Q38 (fact, our guess) | Q35 (Muslim majority in J&K in 2011), Q41 (The Golden Gate won the 1988 Sahitya Akademi Award), Q77 ("in the absence of") | Q99 repeats 17 Sep S2 Q99 |
| 23 Sep S3 (agents) | 98/100 | Q99 (judgement) | Q21 (the possibility in II follows) | none |
| 26 Sep S1 (agents) | 98/100 | Q11 (judgement) | Q14 (nothing links bags to scales) | Q8 (the right-end digits sum to 14, no option) |
| 26 Sep S2 (agents) | 95/100 | Q96, Q99 (judgement); Q93, Q94 (key carried on defective items, held) | Q2 (Indore is on the 11th either way) | Q20 (diagonal 58.31, no exact option), Q31 (no 2021 winner fits both clues) |
| 26 Sep S3 (agents) | 99/100 | Q94 (judgement) | none | none |
| 13 Sep S2 (agents, 99 rows) | 98/100 | Q1, Q48 (judgement) | none | Q88 (no true homonym of "oriel"). Q100 repeats 12 Sep S1 Q100 |
| 13 Sep S3 (agents, 99 rows) | 97/100 | Q93 (judgement) | Q23 (the expression gives 20), Q98 (direct speech undoes the backshift) | Q95 (the options are longer than the highlight). Q99 repeats 12 Sep S1 Q100 |
| 20 Sep S1 (agents) | 98/100 | Q14, Q99 (judgement) | none | none |
| 21 Sep S1 (agents, 99 rows) | 98/100 | none | Q18 (I follows from the two statements), Q40 (earlier National Games were held across several cities) | Q6 repeats an earlier shift (repeats.json) |
| 21 Sep S2 (agents, 75 q) | 71/75 | Q48 (fact, our guess), Q89, Q96, Q97 (judgement) | none | Q93 (no true homonym of "trisagion") |
| 21 Sep S3 (agents, 99 rows) | 97/100 | Q10, Q100 (judgement) | Q22 (key 89 fits no rule; every rule gives 91) | Q99 repeats 14 Sep S2 Q100 |
| 22 Sep S1 (agents, 98 rows) | 97/100 | Q97, Q99 (judgement) | Q22 (some rats are dogs does not follow) | Q93 (no true homonym of "breviarium"). Q60 repeats 26 Sep S1 Q58, Q75 repeats 21 Sep S2 Q75 |
| 22 Sep S3 (agents) | 97/100 | Q89, Q94 (judgement); Q99 (key carried on a defective item, held) | none | Q93 (no true homonym of "paten"), Q99 (B and C print the same order) |
| 24 Sep S1 (agents, 99 rows) | 98/100 | Q76, Q96 (judgement) | none | Q30 (no 2021 winner is Nigerian), Q51 and Q54 (two options equal), Q95 ("as if" and "as though" both fit). Q5 repeats 19 Sep S3 Q6 |
| 24 Sep S2 (agents) | 95/100 | Q36, Q40, Q88, Q99 (judgement), Q42 (fact, our guess) | none | Q93 (no true homonym of "aporia") |
| 24 Sep S3 (agents) | 95/100 | Q39, Q77, Q98, Q99 (judgement) | Q12 (three of the four are palindromes) | Q89 (no option is active voice) |

## Repeated questions

SSC re-asks questions word for word across shifts (12 Sep S3 Q65 is 16 Sep S2 Q59). The bank keeps
one row per `(org, exam, content_hash)`, so the later copy is skipped, and `commit.ts` writes its
place to `repeats.json` (shift, number, the row it repeats). A mock of that shift must take the
question from there; the shift's own `source_file` holds one row fewer than its paper.

## The catalog

`catalog.json` is GENERATED by `seed-catalog.ts`: CDS's chapter and subtopic names for
Mathematics (renamed Quantitative Aptitude), English and the eight GK subjects, plus
`catalog-authored.json` (all of Reasoning, and SSC topics CDS lacks). When a question fits
nothing, extend `catalog-authored.json` and re-run the generator; never edit `catalog.json`.

## 2022-2024: the TCS response sheet

Before the 2025 challenge module, SSC's only copy of a paper was the candidate's TCS
**response sheet**. AglaSem hosts it as PDFs (2024: one file per day, running past its own
day; 2022: one file per shift). It prints the question as text and the key as the option
text's COLOUR (green right, red wrong), with a tick or cross icon beside each option and a
right-hand panel (Question ID, Status, Chosen Option: the candidate's own answer).

```
python -P scripts/ssc-cgl/tcs_extract.py <dir> "<pdf>"     # spans, images, icons, panels, frames
npx tsx scripts/ssc-cgl/assemble-tcs.ts --year=2024        # questions.json (KEY) + sheets/text.txt
python -P scripts/ssc-cgl/tcs_sheets.py <shiftId>          # masked reading sheets
# agents draft (DRAFTING_BRIEF.md, "2024 shifts"), then as for 2025:
npx tsx scripts/ssc-cgl/figures.ts <shiftId>               # figures/<shiftId>/ from SSC's image objects
npx tsx scripts/ssc-cgl/build.ts <shiftId>
npx tsx scripts/ssc-cgl/commit.ts <shiftId> --apply        # uploads figure pictures too
```

- **Shift = the sheet's own Exam Date + slot**, never the file (a 2024 file ends with the next
  day's first shift). `groupTcsShifts` keeps the first of two identical copies of a shift and
  refuses copies that differ.
- **Readers.** `tcs.ts` reads the text layer, and has learned each print's quirks, each with a
  test: scaled pages (gutter at x 104), "Q.n"/"Ans" broken over lines beside a wide picture,
  "Section :" and its name as separate spans, a label fused with the stem ("Q.11 Select..."),
  key colours by HUE (each year its own shade), the 18 Jul 2023 print's unlabelled header and
  text-glyph ticks, the right-hand panel as its own LINES (a stem tail can print past its x).
  `vector.ts` reads the 2022 **vector print** (5-13 Dec), which has no text at all: a question
  is the run of grey frames up to the one holding the panel box, numbered by order, and the key
  is the tick icon (an 84x84 picture against the cross's 31x21).
  The 2023 **scans** (17-24 Jul, 14 Jul from 2:30) are the same print, four sheets to a day file:
  each sheet is registered by its page range (`shiftPages`, found from its raster first page and
  printed Exam Time) and extracted to its own folder (`--pages`). The tick is a 23x23 picture,
  and each sheet's FIRST page is one raster picture with an OCR layer: its 1-3 questions are
  found by their OCR "Q.n" labels and keyed by `marks`, the green and red pixels tcs_extract.py
  reads in the icon column; `tcs_sheets.py` masks those regions by pixel (`unkey_scan`).
- **Masking** (`tcs_sheets.py`): key-coloured fills AND strokes repainted the body grey (2022
  underlines option text in the key colours), tick and cross icons and the panel painted white,
  the candidate's chosen option never shown. A question with no picture that still shows key
  colour **stops the run**; on a pictured one (a coloured chart) it is printed for a look.
  **The key also leaks through LAYOUT** (found 2026-10-17): in the vector print and the 2023
  scans the tick is wider than the cross, so the keyed option's number prints ~2 pt right of the
  others. `align_scan_rows` shifts each option row (a band halfway to its neighbours, so a tall
  option picture moves whole) and the run **stops** if the rows still start at different x.
  Icon pictures are recognised by pixel size AND position (within 40 pt of the frame's left
  edge, as vector.ts reads them): an option printed as a small picture can have a cross's size.
  The text-layer prints (2022 1-3 Dec, 2023 14/25-27 Jul, 2024) set labels at a fixed x.
- **Figures** (`figures.ts`): `figure:` names SSC's own image objects; a stem with several is
  stacked into one picture. A figure row is hashed with its picture bytes (figureAwareHash), so
  two mirror-image items with the same stock wording and answer letter are not filed as repeats
  of each other; `[figure]` options are stored as empty text beside `options.image_url`.
- **Watermark gate** (2026-12-02): `commit.ts` scores every figure file with the shared check
  (`scripts/lib/figures/watermark.ts`) before writing; one over the threshold is a validation
  error (dry run shows it, `--apply` refuses). SSC charts are often blue (461 of 3,960 figures trip
  it with no watermark), so LOOK at a flagged figure and, when clean, add `<shift>/<file>` to
  `watermark-clean.json`. Only figures a person has looked at go there (52 so far). A hosting
  site's watermark normally sits on the page, not in SSC's pictures; it gets in when a lane reads
  the page as a photo (CHSL 2025, CPO 2025) or crops the rendered page.
- **Stem pictures carry the question sentence** (found 2026-10-27): SSC often printed the whole
  question as one picture, so the page showed the sentence twice. `figures.ts` now trims it
  (`stemTrim.ts`: left-margin text lines in the sentence's type size, never a centred chart title,
  never lines hugging the figure). LOOK at the result: a picture whose heading carries data the
  stored text lacks, or whose bold title reads as a sentence, goes in `stem-trim-keep.json`.
  Shipped rows: `trim-stems.ts` (dry run makes every check; `--apply` swaps the picture in place,
  the row keeping its id, content_hash recomputed through rows.ts, logged to `stem-trim-log.json`).
- **Replacing a shipped row's pictures** (a better crop, a chart redrawn from its numbers):
  `refigure.ts <shift> <n> --from=<dir>`, same guards; `<dir>` must hold only that question's
  pictures (it refuses a file the row does not have). The 2023 scan's option crops now cut at the
  white gaps between pictures (`option_bands`), not halfway between the option marks: a tall
  picture is not centred on its mark (24 Jul 2023 S1 Q2 had arcs of its neighbours).
- **The site shows a stem picture at most 256 px tall** (options 112-128 px), and a smaller one at
  its own size, so a 130 px figure renders tiny. Fix by enlarging SSC's own pixels (`refigure.ts`
  with a LANCZOS-scaled copy). A chart whose labels stay unreadable is redrawn from the numbers
  printed on it (`redraw_charts.py`: values as data, checked to sum to the whole, SSC's order and
  colours), the owner's one exception to drawn figures. Never redraw a reasoning figure.
  **Three-circle Venn counting diagrams count as charts** (owner, 2026-10-27): the region numbers
  are the data, the circles are always the same. `redraw_venns.py` draws them from `venns.json`,
  and `tests/ssc-cgl-venns.test.ts` re-solves each question from that data against SSC's key. A
  circle SSC left unlabelled gets a label only when the question names it (`added`). A diagram
  whose overlaps are the puzzle (2024-09-17 S3 Q12, four shapes) stays SSC's picture.
- **Held for review** (beyond wrong keys): items SSC printed in Hindi only (our English is a
  translation), stems SSC's print cuts off or washes out, a chart whose legend is blank.
- **Not readable yet:** 1 Dec 2022 Shift 3 (the file starts mid-paper); 5 Dec S4, 7 Dec S2,
  9 Dec S3, 12 Dec S4 2022 (several different papers in one vector file, headers unreadable);
  7 Dec 2022 S3 (106 questions); 27 Jul 2023 S4 (not in the hosted file). Every other 2023
  sheet reads (39 shifts). More 2022 shifts (13 Dec S2 on) and 2021 sit on AglaSem listing
  pages not yet loaded.

## Tier II

Paper 1 Session I: five modules, each printed from Q.1, numbered here straight through
(`LAYOUTS[2]` in config.ts): A Mathematical Abilities 1-30 (Quantitative Aptitude), B Reasoning
31-60, C English 61-105, D General Awareness 106-130 (the CDS split, so `subject:` goes on PART-D),
E Computer Knowledge 131-150. Shift ids `t2-<sitting date>-s1`; `pyq_year` is the CGL cycle, not the
sitting year. Exam row and subjects: `seed-exam.ts --tier=2`, `seed-subjects.ts --tier=2`.

**CGL 2024 (the TCS text print, one file, two sittings):**

```
python -P scripts/ssc-cgl/tcs_extract.py t2-2025-01-18 "<pdf>"
npx tsx scripts/ssc-cgl/assemble-tcs.ts --year=2025 --tier=2     # --year is the SITTING year
python -P scripts/ssc-cgl/tcs_sheets.py t2-2025-01-18-s1          # and t2-2025-01-20-s1
```

This print draws pages inside a Form XObject, indents the keyed option, prints option text a hair
above its label, has no Question ID panel and hides a strip at each page's top and bottom; the
readers and masks handle each (tested), and every question's own pictures follow its crop.
Masked pictures are paired with their objects by drawing order (PyMuPDF maps by content digest).

**CGL 2025 (a scan, no text layer at all):**

```
python -P scripts/ssc-cgl/raster_extract.py t2-2026-01-18 "<pdf>"   # icons + panels -> raster.json
npx tsx scripts/ssc-cgl/assemble-raster.ts t2-2026-01-18           # questions.json (KEY from tick pixels)
python -P scripts/ssc-cgl/raster_sheets.py t2-2026-01-18-s1        # masked, realigned, stamped sheets
python -P scripts/ssc-cgl/raster_figures.py t2-2026-01-18-s1 --ruler=<n>   # read a stem figure's box
python -P scripts/ssc-cgl/raster_figures.py t2-2026-01-18-s1       # figures/<shift>/ from boxes.json
```

| sitting | blind vs key | key adopted | ours kept (flawed) | other flawed / held |
|---|---|---|---|---|
| 18 Jan 2025 | 149/150 | Q47 (judgement) | none | Q4 ("16 hours" for days), Q83 (already passive) |
| 20 Jan 2025 | 145/150 | Q54, Q87, Q136 (judgement); Q66 (two right), Q119 (Kanishka third, Rabatak fourth) held as flawed | none | Q16 (two right), Q122 (option misquotes Art. 124). Q108 GA not independent |
| 18 Jan 2026 | 148/150 | Q35 (figure unreadable) | Q3 (count gives 25/120, key 23/120) | Q35, Q59 HELD PRIVATE (`HELD` in config): washed-out figures |

The older papers (2026-10-18), all PUBLIC; same TCS text print, drafted by agents in four slices
(A, B, C, D+E) and settled in the main session against SSC's FINAL key:

| sitting (cycle) | blind vs key | key adopted | ours kept (flawed) | other flawed |
|---|---|---|---|---|
| 15 Nov 2020 (CGL 2019) | 100/100 | none | none | 3 Hindi-only on the sheet |
| 29 Jan 2022 (CGL 2020) | 99/100 | Q1 (B and C tie at 90%, key carried) | none | Q1 |
| 3 Feb 2022 (CGL 2020) | 99/100 | none | Q41 (OF : CG = 1 : 2, key 1 : root 2) | Q82 (21 months against a one-year period) |
| 8 Aug 2022 (CGL 2021) | 99/100 | Q53 (no option right) | none | Q4, Q53 (no option right) |
| 2 Mar 2023 (CGL 2022) | 148/150 | none | Q103 (B follows from A), Q138 (A10, key "A :10") | none |
| 3 Mar 2023 (CGL 2022) | 147/150 | Q94, Q105 (judgement), Q102 (no option stated) | none | Q102 |
| 6 Mar 2023 (CGL 2022) | 146/150 | Q42, Q82, Q94, Q102 (judgement) | none | none |
| 7 Mar 2023 (CGL 2022) | 147/150 | Q51 (judgement), Q150 (all four true) | Q34 (option 4 is the odd figure) | Q47 Hindi only, Q150 |
| 26 Oct 2023 (CGL 2023) | 149/150 | Q81 (already passive) | none | Q10 (inconsistent probabilities), Q81 |

A dollar sign is written `\$` (the site's escape, 2026-10-18): two bare ones on a line render as
maths, so `build.ts` refuses them (`literalDollar`). The 12 shipped rows that had them were fixed
in place by `repair.ts` (keeps the id, recomputes content_hash). GA answers resting on a fact search: 26 Oct
Q111, Q118.

Mocks (2026-10-17, owner): two per five-module sitting, built by `scripts/mocks/sscSittings.ts` `sscT2Sittings`: Sections I and II as ranked (130 q, 390 marks, 2 hours, +3/-1) and Computer Knowledge alone (20 q, 15 min), since SSC marks it qualifying only. A HELD question is left out and its section counted one short. CGL 2019-2021 (Quantitative Abilities alone) get one mock each on `SSC_CGL_T2_QUANT_PAPER` (100 q, 200 marks, 2 hours, +2/-0.5). Rebuild: `npx tsx scripts/mocks/build.ts --paper=ssc-cgl-tier-2 --apply --publish`.

## 2026: Prepp's print of the 2025 render

Prepp (`prepp.in/ssc-cgl-exam/question-paper-2026`, a page that refuses plain curl; read its links
in a browser) hosts one PDF per SHIFT, saved as `C:\Vilas\PYQVault\PYQs\SSC\CGL\2026_Tier1\SSC_CGL_2026_Tier1_<dd><Mon>_S<n>_Prepp.pdf`.
Half its list is SSC's own sheet (header "CANDIDATE RESPONSE SHEET/GRIEVANCE SYSTEM", `Q.No: n`
text labels, picture stems and options, the key a green cell); the other half is Prepp's TYPED
copy (questions numbered from 1401, "Correct Ans:" lines, garbled Hindi, short of 100), kept apart
in `2026_Tier1\typed_not_source\` and never read. Check a new file's first page before trusting it.

The sheet is the 2025 render, so it goes through `extract.py` + `assemble.ts`, per shift file:

```sh
python -P scripts/ssc-cgl/extract.py t1-2026-10-14-s2 "<shift pdf>"   # one per file: renderFiles() in config.ts lists them
npx tsx scripts/ssc-cgl/assemble.ts t1-2026-10-14                     # every shift file of the day
python -P scripts/ssc-cgl/sheets.py t1-2026-10-14-s2
```

What differs from AglaSem's print, all handled in `extract.py` ONLY for a file with no tan border
anywhere (`is_prepp`), so the 2025 days read byte-for-byte as before (checked on 16, 18, 23, 24 Sep):
- **Rules are grey** (0.17 and 0.5 fills), not tan: without them no table edge is found and the
  file reads 0 questions. Grey 0.5 is also SSC's "not answered" fill, which is why it is Prepp-only.
- **Decoration images**: a shadow frame round every question (2370 px wide), a diagonal logo
  (3906 px), a header logo (1490 px), and frame slices with upside-down boxes. Each became an
  extra "cell" (Q4 read 6 cells). SSC's own pictures are under 1000 px, so anything 1200 px or
  wider is dropped. The watermark is its own layer: the question pictures are clean.
- **Q100's key column is 65 pt wide** ("Q.No: 100"), past the 62 pt band; Prepp allows 70.
- **Figures** come from SSC's own image objects, as for the TCS print (`figures.ts` accepts the
  2025 render since 2026-12-01, `figuresFromImageObjects`): run `figures.ts <shiftId>` after the
  transcript is settled, then look at a contact sheet of `figures/<shiftId>/`. A 2026 stem is one
  picture holding the sentence AND the figure, so stemTrim does real work here (14 of 15 trimmed
  on 30 Sep S3, all clean).
- **A passage set's copies are not byte-identical** (each stem is one picture, passage and
  question together): compare pixel ROWS from the top, as above.

## CHSL 2025: the challenge-module scan

SSC posted no CHSL 2025 response sheets anyone re-hosts as text; the only copies are PW's 17 Drive
PDFs (`C:\Vilas\PYQVault\PYQs\SSC\CHSL\2025_Tier1\`): SSC's challenge-module page, captured as page
pictures, PART by PART (the capture order is per file, `order` in config), with Oliveboard's
watermark baked in and PW's logo laid over. CHSL 2026 Tier I has not been held yet.

- **Read** (`challenge_extract.py` -> `challenge.ts` -> `assemble-challenge.ts`): per page, the blue
  "Click Here to Challenge" markers start questions, PART buttons start captures, and pale table
  rules bound the option rows. The key is the row holding a green or yellow cell (red is the
  candidate's wrong pick). A capture's first page shows only the candidate's pick, so a question
  there can have no key (`key: null`, reported as unkeyed).
- **Traps found by agent disagreements, each fixed with a test** (`tests/ssc-cgl-challenge.test.ts`):
  the grey "Not Answered" bar's bottom edge read as a rule (key one letter up); a page break that is
  itself an option boundary (the row ends at the page foot); the stem box's top rule counted as an
  option boundary (only rules below the "Q.No" label count). When a reader change moves a key, every
  moved key is checked against the page picture before it is kept.
- **Sheets** (`challenge_sheets.py`): the key column is painted out to the FIRST column rule (the
  last one was a figure's line on the three-language print and ate first letters), "1."-"4." are
  stamped, blank runs squeezed; any key colour near the column fails the run.
- **Figures** (`challenge_figures.py <shift> <n>:<kind> ...`): the first copy (one per language) of
  the tall ink shapes in the stem's or option's band, key column painted, watermark whitened except
  on a photo, key colour fatal; writes `figures/<shift>/` and `out/<shift>/figure-review.png`. 41
  figure questions in 2025, every crop looked at.
- **14 Nov 2025 Shift 3** is another print (frameless, two lines per option, 1167 px): not read.
- **CPO 2025** (sscstudy's day files, two shifts each, `shiftPages`) prints a page frame: its top
  rule, a thick dark box border ("solid", which ends the options) and a grey status bar all read
  as rules without `--page-frame` (`challenge_extract.py`, `challenge_sheets.py`). Its figures:
  touching shapes join the crop (a mirror line and its labels), a pale ruled line is kept, and a
  stem drawn in two rows ("Figure 1" / "Figure 2") is cut by eye with `<n>:stem@Y0-Y1`.

## Not read yet (source problems, not ours)

- **14 Oct 2025** (re-exam, one shift labelled Shift 2): the hosted print has no vector table on
  its first pages and too few cells on most others for their labels; it also skips Q18-23 and
  prints PART-D twice. Needs a different reader (image-based), so it is left out.
- **20 Sep 2025 beyond Shift 1**: pages 6-38 are a render with no text `Q.No` labels and pages
  39-42 are screenshots.

## Hindi (2026-10-20, Tier I 2025)

A Hindi-medium student asked V for SSC CGL in Hindi. Every non-English question's cell
holds two images per field, English then Hindi (the English section, PART-D, prints
English only), so the Hindi is **read** from SSC's own image, never translated. It is
stored as a translation of the canonical English row (`lang 'hi'`, migrations 0118 +
0171): hash, key, stats and mocks are untouched, and the site's language switch shows
English / हिन्दी / Both wherever a row carries it. Solutions stay English (owner's call:
question and options first, Hindi solutions later if Hindi use shows up).

```sh
export SSC_CGL_OUT=<scratchpad>/ssc-out                    # keep page images off the repo's disk
python -P scripts/ssc-cgl/extract.py <dayId> "<day pdf>"   # as in Pipeline (~25 MB a day)
npx tsx scripts/ssc-cgl/assemble.ts <dayId>
python -P scripts/ssc-cgl/sheets.py <shiftId> --hindi      # -> $SSC_CGL_OUT/<shiftId>/hi-sheets/batch-*.png
npx tsx scripts/ssc-cgl/hi-skeleton.ts <shiftId> [first] [last]   # numbering + maths, NO English wording
# agents: one PART each, HINDI_BRIEF.md -> $SSC_CGL_OUT/<shiftId>/hi-drafts/part-<A|B|C>.txt
npx tsx scripts/ssc-cgl/hi-check.ts <shiftId> --file=<draft> --partial
# main session: read every block against the sheet, concatenate into hindi/<shiftId>.txt (committed)
npx tsx scripts/ssc-cgl/hi-check.ts <shiftId>
npx tsx scripts/ssc-cgl/hi-commit.ts <shiftId> [--apply]   # DRY RUN by default
```

- **No English wording reaches the reader**, the Marathi lane's lesson (a reader holding the
  English drifts into translating it). The skeleton carries only the English row's maths
  zones and its language-neutral options, so a formula is written alike in both prints.
- **The checks are the Marathi lane's** `checkMarathiPaper`: structure, Devanagari share of
  the stem, KaTeX, and the numbers of each question compared between the prints. Its
  messages say "Marathi"; read "the second print".
- **The two prints can say different things.** 18 Sep S1 Q50: the English says intra-state,
  the Hindi अंतर-राज्यीय (inter-state). The Hindi is stored as printed.
- A repeated question (`repeats.json`) is one row; the first shift written wins, and
  `hi-commit.ts` refuses to overwrite a row whose Hindi already reads differently.
- **Two narrow exceptions, both in `hindi.ts`.** A dollar sign used as an operator is
  written `\$`: two bare ones on a line render as maths, and `bareDollarFindings` refuses
  them (12 Sep S2 Q20 and S3 Q16 reached the bank that way and were fixed in place). A
  Hindi half SSC printed wholly in English gets no Hindi row: it is listed in
  `ENGLISH_ONLY_PRINT` (19 Sep S3 Q74) and the checks leave it out.
- **Done (2026-12-28): every 2025 Tier I shift with a hosted Hindi print**, all 38 in
  `hindi/`. A shift the hosted file prints short is read as far as it goes (13 Sep and
  22 Sep have two shifts; 16 Sep S3 has no Quant, 21 Sep S2 no Part A; 20 Sep is read from
  pages 2-5). PART-D (English) has no Hindi by design. Defects the Hindi print has and the
  English does not (an option repeated, a wrong number, a missing letter) are stored as
  printed; each is a `note:` in the committed file, not on the site.

## Not built yet

- **Hindi for 2022-2024 and 2026, and Hindi solutions.** The TCS sheets print Hindi too,
  in a text layer, but every 2022-2024 file on disk is the English-medium download
  (`_EN`, no Devanagari at all) and 2026 is Prepp's English print: a Hindi source has to
  be fetched first.
