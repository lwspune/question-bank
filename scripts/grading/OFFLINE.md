# Grading a school test folder (grading:offline)

For a teacher's own unit test: a folder of scanned answer sheets, graded by
Claude through the Batch API with no one watching, then a graded PDF in each
student's folder and a marks workbook for the class. It marks by the same rules
as the online answer sheets ([GRADING.md](GRADING.md)) and checks every grade
with the same checker. Added 2026-12-26.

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
2. `npm run grading:offline -- "<test folder>"` asks Claude to draft each
   class's marking scheme from its question paper, and stops.
3. Read `grading-inbox/offline/<test>/<class>/scheme.md`: answers, how marks
   split, the attempt-any choices, and the judgment calls to confirm. Fix
   anything in `scheme.json` next to it (the check runs again on approval).
4. `npm run grading:offline -- "<test folder>" --approve` (or `--approve=9th`
   for one class) grades every sheet of the approved classes in one batch,
   waits for it (most end within the hour), retries any failure once with the
   problems named, then writes:
   - `<student folder>/<Student> - graded.pdf`: the summary, then their pages
     with red marks;
   - `<test>/<test> - marks.xlsx`: a sheet per class (marks per question, `-`
     not attempted, `NC` not counted, total, "check these") and a Notes sheet
     (the scheme's judgment calls, pages skipped as blank, the cost).
5. Look at every "check these" line and at the PDFs before handing them out:
   the red marks were placed by Claude and no person has looked at them.

Stopping a run is safe: batches already sent are collected by the next run.
`--no-wait` sends and exits. `--fresh` grades everything again (`--fresh=<student
folder name>` for one). Editing `scheme.json` after approval un-approves it.
`--model=` and `--effort=` change the model (default Claude Opus 5.6 at high
effort); the choice is kept in `state.json`.

## What it costs, and why

Measured on the first test (19 sheets, two classes): about $2.40 by the dry
run's estimate, around 11 cents a sheet. What keeps it there, without touching
quality (owner, 2026-12-26):

- **Batch API**: half price on every token.
- **The rules and the class's scheme are the cached system prompt**: written
  once per class at 2x, read by every other sheet at a tenth.
- **Almost-white pages are not sent** (under 0.1% ink, `pages.py ink`). Ruled
  paper alone is far above that: on the first test the faintest answer page
  measured 2.2%. So only an empty scan is skipped, never a short answer.
- **Pages go at the size pages.py prepares** (long side 2000 px), inside what
  the model reads unshrunk, so nothing is paid for and thrown away.
- **Claude answers with the grade file only.**

Not yet done: testing a cheaper setting (Opus at medium effort, or Sonnet 5.6)
against sheets already graded by hand. Until that shows the same marks, the
default stays Opus 5.6 at high effort.

## Privacy

Student names never go to the API (requests are numbered), but the scans do,
and a name written on a sheet goes with them. The work folder
(`grading-inbox/offline/`, gitignored) holds copies of the scans: delete it
once the PDFs and workbook are handed over.

## Ledger

- 2026-12-26: Built. The dry run and the token-count check passed on the first
  test's folder; no sheet has been graded by the API yet.
