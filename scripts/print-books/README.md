# Print books

Hard-copy books for any exam: the **question bank** and the **notes**, as A4
Word files with an index and page numbers, plus a PDF of each. Made for
printing (first used for SPI, 2026-12-20).

```sh
npm run print:books -- --exam=spi                 # both books + PDFs -> generated-papers/print-books/spi/
npm run print:books -- --exam=nda --only=notes    # one book
npm run print:books -- --exam=cds --out=<dir> --no-pdf
```

Run it from the **main checkout** (it reads `.env.local`; read-only against
the database). Needs **pandoc** on PATH (notes) and **Microsoft Word**
(index, page numbers, PDF). Takes a few minutes; Word does the last part.

## What is in each book

**Question bank** (`<Exam>_Question_Bank.docx/.pdf`): the question paper's
format (`buildQuestionPaper`, the /browse Word download) on A4, two columns.

- Title, then a one-page **About the exam** sheet (from `about.ts`: who can
  apply, the date, the paper's pattern and marking, and a table of what this
  book holds, counted at build time), then an **index** (subjects and chapters
  with page numbers). An exam with no entry in `about.ts` prints no sheet: write
  one before printing for a new exam, from a checked source named in its
  comment, and re-check its dates when a new notice comes out.
- Each **subject starts on a new page**; chapters are numbered through the book.
- Every PUBLIC question of the exam (past-year and practice), numbered from 1
  in each chapter: subtopic order, past-year newest first, then practice.
  The source tag (`[SPI 2022]`) prints after past-year questions.
- A **passage shared by several questions prints once**, as "Common context
  for questions X-Y". Many papers store the passage on every question with no
  set id; `linkSharedContexts` links those for print only (the bank is not
  changed).
- An **answer key** after each chapter: the correct option only, no solutions.
- "Page X of Y" in the footer.

**Notes** (`<Exam>_Notes.docx/.pdf`): every /notes chapter of the exam,
mirroring the Notes Book: per concept the idea, the definition, the formula
with its symbols, the worked example or reference table, a Try it, the traps.
Try it answers at the end of each chapter. Maths are real Word equations
(pandoc). Same index, subject pages and footer.

## Order

Subjects follow the exam's paper (its first mock blueprint), or
`SUBJECT_ORDER` in `orders.ts`; subjects the paper does not name follow by
size. Chapters follow `CHAPTER_ORDER[<slug>]` when the exam has one (every
chapter must be on it, or the run stops and names the missing ones), else the
notes order, then the bank's `order_index`. Both books use the same order.

## Files

- `run.ts`: the command.
- `about.ts`: the About sheet for each exam (facts only, with their source).
- `qbank.ts`, `notes.ts`: build each `.docx`.
- `finish.ps1`: Word puts in the index at the `[[INDEX]]` paragraph and the
  footer, saves the `.docx`, exports the PDF.
- `lib.ts`: the pure core (order, shared passages, answer keys, notes text to
  HTML), pinned by `tests/print-books.test.ts`. `common.ts`: exam, A4 page.

## If Word hangs

`finish.ps1` drives a hidden Word. If a run is stopped while Word has the file
open, Word may ask next time whether to open "the file that caused a serious
error", hidden from the script, and the run waits forever. Close Word through
itself (never kill it, which flags the file again):

```powershell
$w = [Runtime.InteropServices.Marshal]::GetActiveObject('Word.Application'); $w.Documents.Close([ref]0); $w.Quit([ref]0)
```

then delete any `~$...docx` lock file beside the book and run again.
