# Grading a school test folder (grading:offline)

For a teacher's own unit test: a folder of scanned answer sheets, graded by an
AI model with no one watching, then a graded PDF in each student's folder and a
marks workbook for the class. It marks by the same rules as the online answer
sheets ([GRADING.md](GRADING.md)) and checks every grade with the same checker,
whichever model gave it. Claude by default; OpenAI and DeepSeek too (see
"Providers"). Added 2026-12-26.

## The folder

```
<test>/
  9th/
    9th Science Question Paper.pdf      <- exactly one PDF at the class's top
    Aarav Mane/Aarav Mane.pdf            <- one folder per student: PDFs or photos
    Soham Bochare/Soham.pdf
  10th/
    ...
```

A single class can also sit straight in `<test>` (paper plus student folders).
A class folder with two PDFs at its top is skipped with a warning: it cannot
tell which one is the paper.

## The routine

1. `npm run grading:offline -- "<test folder>" --dry` prepares the pages and
   prints what would be sent and the expected cost. Nothing is sent.
2. `npm run grading:offline -- "<test folder>"` asks the model to draft each
   class's marking scheme from its question paper, and stops.
3. Read `grading-inbox/offline/<test>/<class>/scheme.md`: answers, how marks
   split, the attempt-any choices, and the judgment calls to confirm. Fix
   anything in `scheme.json` next to it (the check runs again on approval).
4. `npm run grading:offline -- "<test folder>" --approve` (or `--approve=9th`
   for one class) grades every sheet of the approved classes, in one batch
   where the provider has a batch service (most end within the hour), retries
   any failure once with the problems named, then writes:
   - `<student folder>/<Student> - graded.pdf`: the summary, then their pages
     with red marks;
   - `<test>/<test> - marks.xlsx`: a sheet per class (marks per question, `-`
     not attempted, `NC` not counted, total, "check these") and a Notes sheet
     (the scheme's judgment calls, pages skipped as blank, the cost).
5. Look at every "check these" line and at the PDFs before handing them out:
   the red marks were placed by the model and no person has looked at them.

`--auto-approve --total=N` (for nda-tracker's written tests,
[tracker-grade](../tracker-grade/README.md)) approves a drafted scheme in the
same run when it passes its check and adds up to N, and grades the sheets
straight away; a scheme that does not still stops for step 3.

Stopping a run is safe: batches already sent are collected by the next run,
and one-at-a-time answers are saved as each arrives. `--no-wait` sends a batch
and exits. `--fresh` grades everything again (`--fresh=<student folder name>`
for one). Editing `scheme.json` after approval un-approves it. A
`scheme.json` already in the class's work folder before any draft (written by
hand, or put back by tracker-grade for a late round) is used as the draft: the
run waits for `--approve` instead of drafting a new one over it. Student
folders added later are graded on the next run, against the approved scheme.

**A sheet graded before two-page photos were split** (before 2026-12-28):
`npm run grading:offline -- "<test folder>" --resplit` splits its photos and
moves every mark onto the page it sat on, then rebuilds the marked pages, the
report and the workbook from the answer it was graded with. **No API call, no
cost.** A sheet whose moved marks fail the checker, or whose total would change,
is put back exactly as it was. Close any open graded PDF first: Windows will not
let it be replaced.

**Chapter-wise strength is in every report** (owner, 2027-01-02). Give
`--exam="<bank exam name>" --subject=<name>` once, on any run of the test: they
are kept in `state.json`, and as soon as the scheme is approved its questions are
given their chapters, before a sheet is marked. A run without them warns.
For sheets graded before that,
`npm run grading:offline -- "<test folder>" --chapters --exam="<bank exam name>" --subject=<name>`
gives each scheme question the chapter of the bank question it is
(`src/lib/answerSheets/chapterStrength.ts`: the sitting whose questions match the most by number
and words, then a word match across the subject for the rest) into the class's
`chapters.json`, and rebuilds every graded report with a "Chapter-wise
strength" bar section, weakest first. The exam name is the bank's (e.g.
"Maharashtra HSC Class 12"); main checkout only, as it reads the bank. **No API
call, no cost; the bank is only read.** `scheme.json` is not touched (that
would undo its approval). A question with no match shows under "Other": write its chapter into
`chapters.json` and run `--chapters` again (a chapter written by hand is kept
where the bank has no match). Sheets
graded after it get the section on their own, and `tracker-grade:send` carries
each question's chapter to the tracker. Read the printed sitting and the count
of questions with a chapter before trusting it.

## Providers

`--provider=` picks who grades; the choice, model, effort and price are kept in
`state.json`, so later runs of the same test need no flags.

| Provider | Key in `.env.local` | Sends | Model | Price |
|---|---|---|---|---|
| `anthropic` (default) | `ANTHROPIC_API_KEY` | one batch, half price | Claude Opus 5.6 unless `--model=` | known for Claude models |
| `openai` | `OPENAI_API_KEY` | one batch, half price | `--model=` required | `--price=` required |
| `deepseek` | `DEEPSEEK_API_KEY` | one sheet at a time, full price | `--model=` required | `--price=` required |

- `--price=IN,OUT[,CACHED]`: dollars per million tokens at the standard (not
  batch) price, read off the provider's pricing page. Without CACHED, cached
  tokens are billed at the full input price, so the count never comes out low.
  A real run refuses to start without a price; `--dry` shows tokens only.
- `--one-at-a-time` sends one request after another at full price, even where a
  batch service exists. DeepSeek always works this way (no batch service).
- `--effort=` goes to Claude (default high) and to OpenAI's reasoning models
  (left out unless given). DeepSeek takes none. `--max-tokens=` caps the answer
  (32,000; DeepSeek 8,192).
- Claude and OpenAI enforce the answer's JSON shape. DeepSeek only promises JSON,
  so the shape goes into its instructions and every answer is checked against
  it; a wrong shape is retried like any other failure.
- **One grader per test.** Once a sheet is graded, a different provider or model
  is refused unless the whole test is graded again (`--fresh`), so no class is
  marked by two models. A switch is also refused while a batch is still running.
- Model names and prices of OpenAI and DeepSeek are not kept in the code: they
  change too often. Check them on each provider's own pages before a run.
- **DeepSeek and handwriting, unverified (2026-12-26):** third-party write-ups say
  its API takes images on its flash model, capped near 384 tokens an image. That
  would shrink a page to about 550 px, likely too small to read handwriting. Try
  it on sheets already graded by hand before trusting it with a class.

## In a session (`--session`, no API, no cost)

A Claude session reads the pages itself and writes what the API would have
answered; the checks, red marks, report and workbook are the same code.

1. `npm run grading:offline -- "<folder>" --session` prepares `pages/` and `grid/`
   for each student. The scheme (`scheme.json`) is written by the session and
   approved with `--approve`.
2. Read every page (the `grid/` copy for positions) and write
   `students/<id>/answer.json`: the shape of `GRADE_SCHEMA` in `grading.ts`.
3. Run the same command again: it checks each new or changed answer, draws it and
   writes the report. A student whose answer did not change is not listed.
4. **Look at every preview page.** On the first run (2026-12-30) every one of the
   seven books had a mark on top of the handwriting or a circle beside the error.
   A circle's x, y is its centre; a note starts at x and runs right, so one that
   starts past 70% is cut off; put a score in the blank right-hand margin.

State shows the grader as `session`. To mark a later round of a test an API
started, add `--join`: the approved scheme and the sheets already graded stay.

## What it costs, and why

Measured on the first test (19 sheets, two classes): $2.34 by the dry run's
estimate with Claude Opus 5.6, around 11 cents a sheet. What keeps it there,
without touching quality (owner, 2026-12-26):

- **Batch service** (Claude, OpenAI): half price on every token.
- **The rules and the class's scheme start every request**: Claude caches them
  (written once per class at 2x, read by every other sheet at a tenth); OpenAI
  and DeepSeek cache a shared start on their own.
- **Almost-white pages are not sent** (under 0.1% ink, `pages.py ink`). Ruled
  paper alone is far above that: on the first test the faintest answer page
  measured 2.2%. So only an empty scan is skipped, never a short answer.
- **Pages go at the size pages.py prepares** (long side 2000 px), inside what
  the model reads unshrunk, so nothing is paid for and thrown away.
- **A photo of two pages is split into its two pages** before anything is sent
  (2026-12-28: 9 of the first tracker test's 14 photos were open books). Each
  page then reaches the model at full detail, and its marks have the whole
  width. The cut runs through the gap between the two pages' writing, so it
  never slices an answer; each split page is straightened by its ruled lines
  and the desk trimmed. A sheet graded before this: `--resplit` (below).
- **The model answers with the grade file only.**

Not yet done: testing a cheaper setting (Opus at medium effort, Sonnet 5.6, or
another provider) against sheets already graded by hand. Until that shows the
same marks, the default stays Claude Opus 5.6 at high effort.

## Privacy

Student names never go to the provider (requests are numbered), but the scans
do, and a name written on a sheet goes with them. Each provider keeps what it is
sent under its own terms: read them before sending a class's sheets (a free tier
may use what it is sent to improve its models; DeepSeek's servers are in China). The work folder
(`grading-inbox/offline/`, gitignored) holds copies of the scans: delete it
once the PDFs and workbook are handed over.

## Ledger

- 2026-12-28: Two-page photos are split into their pages (`pages.py`), and
  `--resplit` moves an already graded sheet onto them without the API. On the
  first tracker test the marks of 5 one-mark answers on one spread overlapped
  into one smudge and a note ran over a score. The fold itself is no guide on a
  curved page (a darkest-column guess landed 32-64% across, the true fold
  44-52%), so the cut is the path through the gap that crosses the least ink.
  Spread or not is ruled lines ACROSS both halves plus an empty gap at the
  cut: rules alone could not tell a sideways cover page from a spread.
- 2026-12-28: A hand-placed `scheme.json` counts as a draft (`--approve` takes
  it, no draft is made over it). Needed for nda-tracker's late rounds, whose
  local folder may be gone; it also lets a scheme written by hand after two
  failed drafts be approved, which it could not before.
- 2026-12-27: `--auto-approve --total=N` for nda-tracker's written tests (owner:
  the scheme comes off the paper with no person approving it). It approves
  only a scheme that passes its check and matches the teacher's total.
- 2026-12-26: Built. The dry run and the token-count check passed on the first
  test's folder; no sheet has been graded by the API yet.
- 2026-12-26: Provider-independent: OpenAI (batch) and DeepSeek (one at a
  time) beside Claude, `--one-at-a-time` for any. Dry runs passed for all three;
  no real call made to OpenAI or DeepSeek yet (no keys), so their request
  formats are written from their documentation and unproven.
