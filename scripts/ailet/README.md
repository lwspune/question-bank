# AILET past papers

NLU Delhi's AILET (All India Law Entrance Test) BA LLB papers into
`question_kind='pyq'` rows on the `ailet` exam, one subject per printed section.
Taken up 2026-12-14 on the owner's call (no student had asked). The LLM and PhD
papers in the same file are out of scope.

**Pattern:** 150 MCQs, one mark each, minus 0.25 for a wrong answer.
- 2018-2021: five sections. English 35, Current Affairs and General Knowledge 35,
  Legal Aptitude 35, Logical Reasoning 35, Mathematics 10. 90 minutes.
- From 2022: three sections. English 50, Current Affairs and General Knowledge 30,
  Logical Reasoning 70. 90 minutes in 2022-2023, 120 since. AILET 2023 prints
  English and Logical Reasoning in alternating runs of 5 and 7.

## The source

Everything sits in `C:\Vilas\PYQVault\PYQs\AILET\` (not committed).

- **2018-2025:** `BALLB_2008-2025_master_papers.pdf`, NLU Delhi's scan of each
  booklet followed by its key page. A scan has no text layer: pages were
  rendered at 300 dpi and read with Windows OCR (`scripts/clat/ocr.ps1 -Lines`),
  into `work/ocr/<year>/pNNN.lines.json`. 2018's page pictures were missing, so
  they were rendered with PyMuPDF (`python -P -E`; `-I` hides the user
  site-packages where fitz lives).
- **2026:** the booklet's text layer, with `AILET2026_final_answer_key.pdf`.
- **2027:** Set A's text layer, with `AILET2027_provisional_key_SetA.pdf`.
- **Keys** are typed by hand from each key page into `keys/<year>.json`
  (`{source, answers:{ref: letter}}`; `W` = dropped, `A/B` = either accepted).
  `config.ts` `KEY_NOTICES` records what each key page says beyond letters.

| Year | Pages | Key | Blind vs key |
|---|---|---|---|
| 2018 | 298-333 | p334, PROVISIONAL | 143/150 |
| 2019 | 338-373 | p374, PROVISIONAL | 137/150 |
| 2020 | 376-405 | p406 | 118/124 (125 rows) |
| 2021 | 410-445 | p446; Q136 omitted, out of 149 | 140/149 |
| 2022 | 450-485 | p486 | 133/150 |
| 2023 | 490-521 | p522, PROVISIONAL (no final key in the file) | 134/150 |
| 2024 | 526-565 | p566 | 132/149 |
| 2025 | 569-608 | p609, moderated | 139/150 |
| 2026 | own file | final | 148/150 |
| 2027 | own file | PROVISIONAL (objections closed 15 Dec 2026) | 145/150 |

**2020 is short:** NLU Delhi's file lacks the pages with Q110-123 and Q137-147,
so 125 questions are kept (`absent` in years.json) and 2020 gets no mock. Its
key page marks some answers with `#`; they are read as plain letters.

**Re-key:** 2027 on NLU Delhi's final key. 2018, 2019 and 2023 rest on
provisional keys because no final key was found.

## How a paper is read

`extract.py` writes `data/<year>.questions.json`; nothing in it is retyped. The
docstring says how rows, options and passage blocks are found. The `years.json`
switches, per year:

- `notQ`: rows that open with the next number but sit inside a passage.
- `forceQ`: a question start OCR missed (page, height, number).
- `skip`: rows of a question that cannot be kept, dropped so they do not form a
  stray passage.
- `inkLabels`: find option letters OCR missed by the ink beside the line
  (2018-2020 scans).
- `passageSpansSections`: a passage covers every question up to the next block,
  across a section change (2023).
- `instructions`: phrases that mark a short general instruction, kept apart from
  passages.

The extractor also: reads roman-numeral options, tidies "vis-à-vis", joins a
lowercase run-on line to the line before, lets "Directions" (also OCR's
"Diiections") or a SECTION heading open a block, and drops a block that is a
heading alone.

**OCR is a draft.** Every question is proofread against its page picture, and
corrections go in `data/<year>.fixes.json` (find/replace or set one field, each
with a reason), never into the extracted file. A passage is fixed only by small
find/replace edits from the text layer or OCR; short options, labels, table
cells and a lost line may be typed from the page picture.

## Steps for one year

```sh
python -P -E scripts/ailet/extract.py <year>     # questions.json
npx tsx scripts/ailet/dump.ts <year>             # print the fixed paper to proofread and solve (no answers)
npx tsx scripts/ailet/validate.ts <year>         # paper checks + derivation checks
# blind solve -> data/<year>.derived.json (the key is NOT open while solving)
npx tsx scripts/ailet/report.ts <year>           # blind vs key, per section, each disagreement
# settle every disagreement -> data/<year>.adjudication.json
```

**Settling** (`lib.ts` `Adjudication`): when NLU Delhi's key stands, `solution`
rewrites the working. When the key is clearly wrong, `correctKey` + `grace` +
`notice`. A question with two answers or a defect is `grace` + `notice`. A
dropped question (`W`) or an either-answer key (`A/B`) is grace automatically.
A notice names "NLU Delhi's key" and ends "Every student gets this mark in our
mock."

## Into the bank (from the checkout whose `.env.local` is production)

```sh
npm run db:backup
npx tsx scripts/ailet/seed.ts --apply            # exam row + five subjects, right before the first commit
npx tsx scripts/ailet/commit.ts <year>           # dry run; refuses on any issue
npx tsx scripts/ailet/commit.ts <year> --apply   # PRIVATE pyq rows; graced rows -> src/lib/mocks/flawed.json
npx tsx scripts/ailet/publish.ts <year> --apply  # flip PUBLIC once every row has its solution and passage
npx tsx scripts/ailet/commit.ts <year> --sync   # a fix to a LIVE paper: text, options, passage, solution in place
npx tsx scripts/ailet/seed.ts --order --apply    # chapter + subtopic order from taxonomy.ts
npx tsx scripts/mocks/build.ts --paper=ailet --apply   # one draft mock per whole paper
npm run ingest:touchpoints -- --exam=ailet
```

A money `$` is stored as `\$` (`forStorage` in lib.ts; a bare `$` opens a maths zone), but the content hash is the printed text's, so a re-commit still finds its row.

`commit.ts` writes `flawed.json` beside itself (not under the working folder),
so commit the grace list from the checkout the script lives in. Rollback:
`delete from questions where source_file = '<sourceFile(year)>'`.
