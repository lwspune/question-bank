# AISSEE /notes: the draft agent's brief

One agent drafts the notes for a few chapters of AISSEE (the All India Sainik Schools Entrance
Exam, run by NTA). Class 6 papers test Class 5 work; Class 9 papers test Class 8 work (NCERT
Class 8 for Maths, Science and Social Science). **You read and draft; the main session decides and
writes.** This file is the contract. Owner decisions (2026-12-16): AISSEE gets its OWN notes, with
AISSEE questions inside; the RMS CET notes are a starting point, never a link or a copy.

Work in `C:\Users\vilas\Downloads\qb-aissee-notes` (a git worktree). Paths below are relative to it.

**The finished model is AISSEE Class 6 Average.** Read all of it before writing anything:
- pages `src/app/notes/aissee-6-maths/average/_data/{chapter,total}.ts`
- its re-cut plan `scripts/milschool/notes/plans/aissee-6/average.ts`
- its tag map `scripts/milschool/notes/tags/a6av.json`
- its dump `generated-papers/_cdsk_a6av.md`

Every chapter's row is in `scripts/milschool/notes/manifest.json` (exam `aissee-6` / `aissee-9`,
`code`, subject, DB chapter name, URL slug, `abbr`, and `rms`: the matching RMS CET notes chapter,
or null). The subject's route is in `exams.<exam>.routes`. The dump is
`generated-papers/_cdsk_<code>.md` (readable: id prefix, paper and Q#, difficulty, current subtopic,
IMG when it has a figure, stem, options with the key starred, solution) and `.json` (full ids).

**Starting point.** When `rms` is set (e.g. `rms-cet-6/percentage`), read that chapter's pages at
`src/app/notes/rms-cet-<cls>-<subject route>/<slug>/_data/`: reuse its teaching, worked examples and
traps where they fit the AISSEE questions, and rewrite what does not. When `rms` is null, look for a
same-named chapter in the other class (Class 9 Intelligence: `src/app/notes/rms-cet-6-intelligence/`)
or in `src/app/notes/spi-*` (SPI is a Class 10 defence-school paper), and teach at the right depth.
The AISSEE dump decides the pages, concepts and featured rows; never feature or tag an RMS row,
never reuse an RMS slug, and never copy text that describes RMS papers or RMS counts.

A figure is at `C:\Vilas\PYQVault\PYQs\Sainik_Schools\figures\<paper id>\q<NNN>.png` (paper id
`aissee-6-2024`, `aissee-9-2021`, ...; NNN the question number, zero-padded). Open it when the stem
needs it. That folder is the ONLY thing you may open under `C:\Vilas`.

**Keep tool output small.** Read files in chunks of about 150 lines. Never print a whole dump.

## Names

| | Class 6 | Class 9 |
|---|---|---|
| `plan.exam` | `aissee-6` | `aissee-9` |
| plan file | `scripts/milschool/notes/plans/aissee-6/<slug>.ts` | `.../plans/aissee-9/<slug>.ts` |
| tag map | `scripts/milschool/notes/tags/<code>.json` (`a6av.json`) | `a9<abbr>.json` |
| subtopic slug | `ais6-<abbr>-<word>` | `ais9-<abbr>-<word>` |
| concept slug | `ais6<abbr><2 letters>-<word>` | `ais9<abbr><2 letters>-<word>` |
| export names | `AIS6_<ABBR>_<PAGE>_NOTE`, `AIS6_<WORD>_CHAPTER` | `AIS9_...` |
| chapter `title` | `<Chapter>: AISSEE Class 6 <Subject>` | `<Chapter>: AISSEE Class 9 <Subject>` |
| tag map `exam` | `AISSEE Class 6` | `AISSEE Class 9` |
| papers in the bank | 2020, 2022, 2023, 2024, 2025, 2026 | 2020, 2021, 2022, 2024, 2025, 2026 |

`<Subject>` in titles: Class 6 English, GK, Intelligence, Maths; Class 9 English, Science,
Intelligence, Maths, Social Science. The `<WORD>` of the chapter export is short and unique within
the class (`AIS6_AVERAGE`, `AIS9_LIGHT`). Page file names are the subtopic slug minus `ais6-<abbr>-`.

## Hard limits

- Write ONLY: your chapters' plan files, tag maps, `src/app/notes/<route>/<slug>/_data/<page>.ts` and
  `chapter.ts` (no `index.ts`, no route pages: the main session's register step writes those), and your
  report `generated-papers/_prep-<code>.md`.
- Never: `ship.py ship`, `--apply`, any DB write, `tag-chapter.ts`, git, `src/lib/notes/chapters.ts`,
  any other file or folder, any RMS file.
- Read-only commands are fine: the re-cut's dry run `python scripts/milschool/notes/ship.py plan <code>`
  (it reads the bank and writes nothing), and the scoped type check
  `npx tsc --noEmit -p scripts/milschool/notes/tsconfig.aissee.json` (only errors in YOUR files matter; other
  agents write in parallel). **Never run a full `tsc` or `npm run typecheck`** (three at once run out
  of memory).

## Per chapter, in order

1. **Read every row and its solution.** Solve every key yourself, as printed. List in the report any
   row whose key you dispute (with the full working), any row flawed as printed (a `**Note:**` at the
   top of the solution means the row carries a notice), and any solution with a real error. A flawed
   or disputed row is never featured. A row that belongs to another chapter: report it, and still
   place it on the closest page of yours (the main session decides).
2. **Re-cut into teaching pages.** Cut rows by what a question ASKS into pages of roughly 4 to 15
   rows, in teaching order (a page may only use what earlier pages taught). A chapter of 5 to 10 rows
   is usually one page; 11 to 25 rows two or three pages; bigger chapters up to about 6. Subtopic names
   are short, plain Title Case nouns ("Average and Total"). Write the plan in the Average plan's shape,
   every row by its 8-character id prefix, `expected` and `total` filled in, then run the dry run
   until it ends `DRY RUN COMPLETE`.
3. **Write the pages** (one file per page plus `chapter.ts`), copying the Average files' shape:
   - `chapterName` is the exact DB chapter name; each `subtopicName` is the plan's exact target name.
   - 2 to 3 concepts a page. `kind: "formula"` (needs an `authoredExample` and a `formula`) for a
     technique with working; `kind: "reference"` (needs a `table`) for named facts. GK, Science, Social
     Science and vocabulary are mostly reference concepts. Look at an RMS reference concept for the
     `table` shape.
   - Every concept features one of its tagged rows (`pyqExampleId`, the FULL uuid from the `.json`
     dump), from its own page, never a flawed or disputed row. Prefer a recent paper (2024 to 2026).
     Every concept needs at least one tagged row.
   - **Four rungs, four different problems:** worked example, self-check, practice reps and the featured
     question must all differ, and none may reuse the featured question's numbers or wording. Author
     the worked example first, from scratch.
   - Practice reps and self-checks are SELF-CONTAINED (no "the above", no "it"): each is lifted into a
     shuffled quiz alone. No practice rep may test a fact the page has not taught. Four reps a concept.
   - Traps: at least one a concept, three where the chapter honestly has them; each states the mistake
     and the right fact without pointing at another item. A trap MAY state a deciding fact.
   - Teach the facts and methods the PAPERS test, at the class depth above, and enough around them that
     a student can answer the next paper's version. Every number you write is re-derived; every fact you
     state is one you are sure of (leave out what you are not). Every count you state (`whyItMatters`,
     the intro) is counted from the plan and the dump, not estimated.
   - Intelligence and non-verbal items that need a picture: teach the rule in words and a worked example
     in text (a letter grid, a number pattern); feature a row whose stem reads without its figure where
     one exists; if every row needs a figure, feature one anyway (the page shows the figure).
4. **The intro** (`chapter.ts`): the first sentence states a bank fact ("Average has 10 questions in the
   AISSEE Class 6 bank, ..."); give the EASY / MODERATE / HARD split and which idea is asked most; do not
   list the pages (the cards below do); over 260 characters, under 200 words. Every question here is a
   past-paper question. Never say where a paper's text came from. `cardBlurb` lists what the chapter
   covers in one line.
5. **The tag map**, the Average map's shape (`"dump": "_cdsk_<code>.json"`, `"prefix": "ais6-<abbr>"`,
   `"expect": <PUBLIC rows>`, `"exam": "AISSEE Class 6"`), every PUBLIC row of the chapter exactly once,
   under a concept of the page its plan puts it on.
6. **The report** `generated-papers/_prep-<code>.md`: disputed keys and flawed rows (with working),
   solution errors, rows that belong elsewhere, the page cut with counts, the featured row per concept,
   anything you are unsure of. Under 60 lines.

## Text rules (gates fail on these)

- Plain-text fields take NO LaTeX and no `**`: `title`, `oneLineDefinition`, `whyItMatters`,
  `concept.name`, `formula.label`, table `columns`. Use words or Unicode there (°, ², ½, H₂O, ×, ÷).
- Maths elsewhere is `\\(...\\)` inside TS strings (double backslashes): `\\(\\frac{3}{4}\\)`,
  `\\(x^2\\)`. Never `\\iff` or `\\forall`. A lone backslash in a string is a bug (a test fails on it).
- A `reference` concept writes maths in its definition and steps in words or Unicode, not `\\(...\\)`.
- **No em dashes, en dashes, " - " or " -- " used as dashes anywhere in the text.** Use a full stop,
  colon, comma or brackets. (A range like "6 to 15" is fine; a minus sign in maths is fine.)
- Simple English: short sentences, everyday words, the way a good teacher talks to the class.
- Fill every reference-table cell with a real value; drop a row rather than dash it.
- `definition` may use `- ` bullets and `**bold**`; `formula.latex` holds every recallable formula the
  concept teaches; a pure method stays out of `formula.latex`.
- No method notes ("verified", "the key says", "solved twice") anywhere a student reads.

Final message: the files written, pages and concepts per chapter, disputed keys, flawed rows, rows that
belong elsewhere, and uncertainties. Keep it short.
