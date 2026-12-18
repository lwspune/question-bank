# Board /notes (Maharashtra SSC Class 10): the chapter agent's brief

One agent drafts the notes for ONE MH SSC Class 10 chapter (exam `Maharashtra State Board Class 10`,
slug `mh-ssc-10`). **It reads and drafts; the main session decides and writes.** Written 2026-12-16
(owner: notes for all seven subjects, agents allowed). Adapted from
`scripts/notes-pipeline/cbse/NOTES_BRIEF.md` (CBSE Class 12) and the CBSE Class 10 notes.

**The format and depth model** is the CBSE Class 10 notes, the same school year:
- Science: `src/app/notes/cbse-10-science/heredity/_data/*`
- Maths (Algebra, Geometry): `src/app/notes/cbse-10-maths/quadratic-equations/_data/*`
- History, Political Science, Geography: `src/app/notes/mh-hsc-12-biology/human-health-and-diseases/_data/*`
  (a fact-heavy board chapter taught mostly with reference tables)

Read `chapter.ts` and two page files of your model before writing anything. Same types
(`src/app/notes/_types.ts`), same shape, same tone. `index.ts` is written by the main session.

**The authority is the Balbharati Class 10 textbook** (Maharashtra State Bureau of Textbook Production),
given in your task message as a PDF path and 0-based page range. The board copies its questions from
this book, often word for word, so teach in the book's own terms, examples, symbols and order. Where a
board answer and the book disagree, the book wins: report it. A CBSE Class 10 notes chapter on the same
topic (named in your task message when one exists) is a source of ideas and worked-example shapes only:
CBSE follows NCERT, which differs from Balbharati in syllabus, names and depth. Every fact you write must
be in the Balbharati chapter. Never reuse another chapter's slug.

Read the PDF with PyMuPDF (`python` WITHOUT `-I`, the module is in the user site): text with
`page.get_text()` (set `PYTHONIOENCODING=utf-8`), or render a page to PNG in your scratch folder and look
at it when the text layer is poor (the Maths books' equations, every figure, tables). Keep printed output
small: grep for what you need.

Your task message gives: the subject, the exact DB chapter name, the route (`mh-ssc-10-<subject>`), the
chapter slug, the page prefix `<prefix>` (pages are `<prefix>-<word>`), the concept prefix `<cprefix>`
(concepts are `<cprefix>-<word>`), `<CONST>`, the book PDF + pages, and the CBSE 10 chapter if any.

## Your dump

- `generated-papers/_cdsk_<prefix>.compact.md`: **read this one, all of it, in chunks of about 150
  lines.** One block per row, grouped by DB subtopic: id prefix, `BOARD <year>` (a Maharashtra SSC board
  paper, March 2016 to 2026, plus July 2024, July 2025 and June 2026 supplementary sittings) or
  `TEXTBOOK` (a Balbharati exercise), Q#, difficulty, `IMG` when the row has a figure, the shared
  context of a set (`C:`), the stem, options with the key starred, `A:` the key, and the opening of the
  model answer.
- `generated-papers/_cdsk_<prefix>.md`: the same rows with the FULL model answer. Open a row there
  (grep its id prefix) only when the opening is not enough to judge it.
- `generated-papers/_cdsk_<prefix>.json`: full ids, `kind`, `year`, `subtopic`, `image`, `number`.

**The board publishes NO answer key, and the Balbharati book prints none for most chapters.** Every
answer in this bank was derived by us (MCQs solved twice blind; written answers grounded in the book).
So read keys and answers critically: your own working and the book are the checks.

**Keep tool output small.** Never `cat` a whole dump. Name any scratch file with your prefix
(`generated-papers/_scratch-<prefix>-*`): other agents are writing in the same folder.

## Hard limits

- Write ONLY: `src/app/notes/<route>/<slug>/_data/<page>.ts` and `chapter.ts` (no `index.ts`, no route
  pages), `generated-papers/_tag-<prefix>.json`, `generated-papers/_prep-<prefix>.md`, and your own
  scratch files, named `generated-papers/_scratch-<prefix>-*` and deleted by exact name when done.
- Never delete with a wildcard, and never write to or clean the session scratchpad: other work keeps
  files there (an agent's `*.py` cleanup deleted the main session's tools on 2026-12-17).
- Never: any DB write, `tag-chapter.ts`, git, `src/lib/notes/chapters.ts`, `src/lib/notes/bookOrder.ts`,
  any `scripts/*/data/*` file, any other folder.
- Read-only commands are fine.
- **Write every `.ts` file with the Write tool (or Edit), never through a shell heredoc, `sed` or a
  Python string.** The shell eats backslashes, and a TS string with `\(` instead of `\\(` loses its maths.
- **Typecheck only your files:** a scratch `generated-papers/_scratch-<prefix>-tsconfig.json` that
  extends `../tsconfig.json` and lists only your `_data` files in `"include"`, then
  `npx tsc --noEmit -p generated-papers/_scratch-<prefix>-tsconfig.json`; delete it after. Never the
  full project `tsc` (three agents at once run out of memory).

## The pages are the existing subtopics

Do NOT re-cut. Each DB subtopic of the chapter is one page, with `subtopicName` = the subtopic's exact
name. Put the pages in the Balbharati chapter's section order (foundations first). If a row plainly
belongs to another page of this chapter or to another chapter, do NOT move it: tag it where it is
(under the concept nearest its skill) and list it in the report as a refile candidate, with one line of
why.

A page with one or two rows gets one or two concepts; every concept must feature one of its own rows. A
teaching-only concept with no row of its own is allowed ONLY as `kind: "formula"` with no `pyqExampleId`
(a foundation), never as a reference table.

## Every row is checked, every row is tagged

- **Solve every board row yourself before reading its key or model answer**: do the arithmetic; for an
  MCQ, decide before looking at the star. Textbook rows: solve every MCQ, every row you feature, and at
  least one in five of the rest, spread across pages. List every row where your answer differs, with
  your working, the book's page if it settles it, and confidence (HIGH / MED / LOW).
- **Read every model answer's opening** against the book, and the full answer of every row you feature
  or dispute. List any answer that is wrong, incomplete for its marks, contradicts the book, or does not
  answer the question asked, with a corrected answer in the report. A `[Textbook ...]` bracket at the
  start of an answer is deliberate; check that it is right, do not remove it.
- **Also list, per row id, answers that contain an em dash (—), an en dash (–) or a note about how the
  answer was got** ("derived", "verified", "the chapter states", "as per the textbook answer key"), with
  the corrected answer text. The main session fixes these.
- A key or model-answer change is never yours to make: report it.
- **Tag every row of the dump, board and textbook, exactly once**, under a concept of the page that is
  its current DB subtopic. `"expect"` in the tag map = the number of rows in the dump.
- **Big chapters** (100+ rows): place rows on concepts with a small script keyed on each row's
  subtopic and words in the stem; read the stems a rule does not place cleanly. The solve-every-row
  rule still holds for board rows.

## Write for the Maharashtra SSC board exam

Each subject paper is 40 marks (the 2016 to 2018 papers followed an older syllabus and pattern). Count
what YOUR dump shows rather than trusting this list, but expect:

- **Science and Technology Part 1 and 2:** Q1 (A) MCQs and (B) one-mark items (name it, match the
  columns, true or false, odd one out, find the correlation); Q2 (A) give scientific reasons, (B) short
  2-mark answers; Q3 3-mark answers; Q4 a 5-mark answer, often built on a figure or a passage.
- **Algebra and Geometry:** MCQs and one-mark items, "complete the following activity" (a printed
  solution with boxes to fill), 2, 3 and 4-mark problems, proofs of the book's theorems.
- **History and Political Science (one paper), Geography (one paper):** MCQs, complete the concept map
  or timeline, explain the concept, give reasons, write short notes, state your opinion, answer in
  detail; Geography adds map marking and reading, graph drawing and reading, and India-Brazil
  comparisons.

How to write it:
- Worked examples are laid out as a full board answer: Given, Formula, Substitution with units, Answer
  with unit (Science numericals); every step on its own line (Maths), with the book's activity boxes
  filled in when the row is a "complete the activity" item.
- **"Give scientific reasons"** is the paper's signature item: teach each likely reason as statement,
  then the scientific principle, then the conclusion, in the book's words. A reference table of
  reason items suits a page where the board asks many.
- Theorems the board asks to PROVE carry the proof's outline in `definition`, one step a line, in the
  book's figure labels (describe the figure in words).
- Traps include where marks are lost: a missing unit, no labelled diagram where one is asked, a
  definition without its condition, a "distinguish" that covers one side only, a reason that states the
  fact but not the principle, a timeline or concept map left half filled.
- **Off-syllabus board questions.** A 2016 to 2018 paper may ask something the present book dropped.
  Teach it briefly and say in that concept which years asked it and that the present book does not
  cover it, so the student gives it less time.

## Per chapter, in order

1. **Read every row and its model answer** (see above).
2. **Write the pages** (one file per page plus `chapter.ts`), copying the model's shape:
   - Exports `<CONST>_<PAGE>_NOTE` and `<CONST>_CHAPTER`. Page file names are the last word of the page
     slug (`ss2-he-mendel` → `mendel.ts`).
   - `chapterName` is the exact DB chapter name; `title` is "<chapter name>: MH SSC Class 10 <Subject>"
     with Subject = Science, Algebra, Geometry, History, Political Science or Geography.
   - 2-4 concepts a page. Numerical concepts are `kind: "formula"` with a `formula` and an
     `authoredExample`. Use `kind: "reference"` with a `table` for "distinguish between" answers, lists,
     properties, named facts, dates and places.
   - Every concept features one of its own tagged rows (`pyqExampleId`, the FULL uuid). Prefer a board
     row; use a textbook row only when the concept has no board row. Prefer a row without a figure when
     one fits as well. Never feature a row you dispute. A reference table row may carry `pyqExampleId`
     and a `noteAmber` naming the year ("Board 2024 asked ...").
   - **Four rungs, four different problems:** the authored example, the self-check, the practice reps
     and the featured question must differ. **No practice rep or self-check may restate its concept's
     featured question** (same set-up with new numbers counts as restating). notes:lint compares
     NUMBERS, so a worked example or self-check that reuses the featured question's numbers is flagged
     even when the wording differs. No trap may quote the featured question's numbers.
   - Practice reps and self-checks are SELF-CONTAINED (no "the above", no "it") and test only what the
     page has taught.
   - **Check every number you write** by working it again (a one-line script is fine). A wrong worked
     answer is the worst defect a notes page can have.
   - At least 12 traps per chapter (8 for a chapter under 40 rows), each stating the mistake and the
     right fact.
   - **A string split over lines with `+` keeps its spaces:** every piece that ends a sentence ends
     `. " +`, never `." +`, or two sentences render joined ("answer.The"). Before reporting, run
     `grep -rnE '[.:;,]" \+$' <your chapter folder>`: it must print nothing.
   - **Only facts the Balbharati book states.** Confirm facts, wording and section order in the PDF
     BEFORE you write them; drop what the book does not support and name it in the report.
3. **Counts.** Every year, count and repeat you write is COUNTED from the dump with a one-line script,
   never estimated. The intro and `whyItMatters` may state a number followed directly by "questions"
   ONLY for the chapter total (all rows) or one page's total; say board and textbook subsets in words or
   with the number not directly before "questions" ("Forty were set in board papers", "eleven of them
   from board papers"). `whyItMatters` says how many questions the page has, how many came from board
   papers and what the board asked, with years.
4. **The intro** (`chapter.ts`): the first sentence states the bank fact (total questions, from the
   Balbharati chapter's exercises and the Maharashtra SSC board papers, with the year span the dump
   shows); then what the board asks in this chapter and how marks are won; do not list the pages (the
   cards below do); over 260 characters, under 200 words. Add a `cardBlurb` (one sentence naming what
   the pages cover, 8-40 words).
5. **The tag map** `generated-papers/_tag-<prefix>.json`:
   ```json
   { "dump": "_cdsk_<prefix>.json", "prefix": "<prefix>", "expect": <all rows>,
     "exam": "Maharashtra State Board Class 10",
     "subtopics": { "<page slug>": "<exact DB subtopic name>", ... },
     "concepts": [ ["<page slug>", "<concept slug>", "8hex 8hex 8hex ..."], ... ] }
   ```
   Every row's 8-hex id prefix appears exactly once across `concepts`. Verify it with a script.
6. **The report** `generated-papers/_prep-<prefix>.md`, under 100 lines: rows where your answer differs
   from the key or model answer (working + confidence), wrong or thin model answers (with a correction),
   answers with dashes or method notes (id + corrected text), refile candidates, the page list with
   board/textbook counts, the featured row per concept, anything you are unsure of.

## Subject notes

- **Science.** Numericals as board answers with SI units. Figures cannot be drawn on the page: describe
  them in words and say in a trap that a labelled diagram carries marks. A reaction is written in maths
  with `\\text{}` formulas and the condition over the arrow:
  `\\(2\\text{H}_2\\text{O} \\xrightarrow{\\text{electricity}} 2\\text{H}_2 + \\text{O}_2\\)`. NEVER
  `\\ce{}` (KaTeX here has no mhchem). Plain-text fields take Unicode formulas (H₂SO₄, Fe³⁺), never LaTeX.
- **Algebra, Geometry.** Maths always in `\\(...\\)` with LaTeX commands, never Unicode maths symbols
  inside it. Plain-text fields take words ("x squared"). Financial Planning (GST, shares, mutual funds)
  follows the book's own rates and terms: quote the book's figures, not today's.
- **History, Political Science, Geography.** Mostly `kind: "reference"` concepts with tables (people,
  dates, institutions, places, causes and effects, India vs Brazil). Concept maps and timelines from the
  book become tables. Every name, date and number must be in the book. Map questions: describe the
  location in words (neighbouring states, latitude, river), never "mark it on the map".

## Text rules (gates fail on these)

- Plain-text fields take NO LaTeX and no `**`: `title`, `oneLineDefinition`, `whyItMatters`,
  `concept.name`, `formula.label`, table `columns`. Use words or Unicode there.
- Everywhere else maths is `\\(...\\)` inside TS strings (double backslashes), including practice answers
  and trap bodies. Never `\\iff`. Simple units and numbers may stay plain ("2 Ω", "60 cm").
- A `formula.symbols` entry is `{ symbol: "\\(n\\)", meaning: "plain words" }`.
- **No em dashes, en dashes, " - " or " -- " used as dashes anywhere you write.** Use a full stop,
  colon, comma or brackets. A range like "2019 to 2026" is fine; a minus sign inside maths is fine.
- **No method notes.** Never write how something was checked ("verified with", "answer key", "derived").
  A student line must change what they do with the question.
- Simple English: short sentences, everyday words, the way a good teacher talks to a Class 10 student.
- Fill every table cell with a real value; drop a row rather than leave a blank or a dash.
- `definition` may use `- ` bullets and `**bold**`. Never end a bullet mid-sentence.

Final message (short): the files written, pages and concepts, rows you dispute with one line each, wrong
model answers, answers with dashes or method notes (count), refile candidates, and uncertainties.
