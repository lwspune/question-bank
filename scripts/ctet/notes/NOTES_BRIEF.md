# CTET /notes: the page agent's brief

One agent drafts a few PAGES of the CTET Child Development and Pedagogy (CDP) notes. **It reads and
drafts; the main session decides and writes.** Written 2026-12-16 (owner: CTET notes, CDP first, one
set of notes serving both CTET Paper I and Paper II, up to 5 agents).

Work in `C:\Users\vilas\Downloads\qb-ctet-notes` (a git worktree). Paths below are relative to it.

## What CTET is

The Central Teacher Eligibility Test, set by CBSE. Paper I is for teachers of Classes 1 to 5, Paper II
for Classes 6 to 8. Both papers open with the SAME 30-question CDP section, on the same syllabus, so
these notes serve both. Questions are mostly classroom situations ("A teacher notices ... What should
she do?") and named ideas (Piaget's stages, Kohlberg's levels, Gardner, Vygotsky's ZPD, CCE, NCF 2005,
RTE 2009, NEP 2020, inclusion). The bank holds CBSE's printed booklets:
- Paper I: August 2023, January 2024, July 2024, December 2024, and three of 2026 (7 Feb, 8 Feb, 1 Mar).
- Paper II: August 2023, January 2024, July 2024, two of December 2024 (14 Dec, 15 Dec), and three of
  2026 (7 Feb, 8 Feb, 1 Mar).

The reader is a trainee teacher (a D.El.Ed or B.Ed student, or a graduate), often more at home in
Hindi than English. Write simple English: short sentences, everyday words.

## The model

**Format and depth:** CBSE 12 Biology, Biodiversity and Conservation:
`src/app/notes/cbse-12-biology/biodiversity-and-conservation/_data/` (`chapter.ts`, `species.ts`,
`importance.ts`, `loss.ts`, `conservation.ts`). Read `chapter.ts` and two page files before writing
anything. Same types (`src/app/notes/_types.ts`), same shape. Mostly `kind: "reference"` concepts
with tables; table rows may carry `pyqExampleId` + `noteAmber` ("Paper II, December 2024: ...").

## Your dump

`generated-papers/_cdsk_<code>.md` (readable) and `.json` (full ids), where `<code>` is `ctcd`
(Child Development), `ctlp` (Learning and Pedagogy) or `ctie` (Inclusive Education). Each row:
`### <8-hex id> | [NOTICE |] <Paper I|Paper II> | <sitting> Q<n> | <difficulty> | <DB subtopic>`,
then `Q:` stem, `O:` options with the key starred, `S:` solution. **Read only the rows of YOUR pages**
(grep the subtopic name; read in chunks of about 150 lines). Never print a whole dump.

A `NOTICE` row carries a note at the top of its solution (a misprint, the Hindi and English versions
differing, or a key we depart from). **A NOTICE row is never featured**, but it IS tagged.

## Hard limits

- Write ONLY: the `_data/<page>.ts` files your task names, under
  `src/app/notes/ctet-cdp/<chapter slug>/_data/`, plus `generated-papers/_tag-<slice>.json`,
  `generated-papers/_prep-<slice>.md` and your own scratch files `generated-papers/_scratch-<slice>-*`.
  **Not** `chapter.ts`, unless your task says you own the whole chapter. Never `index.ts` or route pages.
- Never: any DB write, `tag-chapter.ts`, git, `src/lib/notes/chapters.ts`, any other folder.
- Write every `.ts` file with the Write (or Edit) tool, never through a shell heredoc, `sed` or a
  Python string (the shell eats backslashes).
- **Typecheck only your files:** a scratch `generated-papers/_scratch-<slice>-tsconfig.json` that
  extends `../tsconfig.json` and lists only your `_data` files in `"include"`, then
  `npx tsc --noEmit -p generated-papers/_scratch-<slice>-tsconfig.json`; delete it after. Never the
  full project `tsc` or `npm run typecheck` (five agents at once run out of memory).
- **Keep tool output small.**

## The pages are the existing subtopics

Do NOT re-cut. Each DB subtopic is one page; `subtopicName` = the subtopic's exact name; the page slug
and file name are given in your task. If a row plainly belongs to another page, do NOT move it: tag it
on its own page under the nearest concept and list it in the report as a refile candidate.

## Every row is checked, every row is tagged

- **Decide every row's answer yourself before looking at the star.** CTET keys are CBSE's FINAL keys,
  and a few were already overruled with a notice. Where you still disagree, list the row in the
  report with your reasoning and confidence (HIGH / MED / LOW). Never feature a row you dispute.
- Read every solution. List any that is wrong, or that argues for the key with a reason that does
  not hold, with a corrected solution in the report. A solution change is never yours to make.
- **Tag every row of your pages exactly once**, Paper I and Paper II alike, under a concept of its
  own page.

## Writing the pages

- 2 to 5 concepts a page, by what the questions ASK. A page with 1 to 5 rows: 1 or 2 concepts. The
  84-row theorists page: one concept per big idea (Piaget's stages, Piaget's processes, Vygotsky,
  Kohlberg, plus whatever the rows need).
- `kind: "reference"` with a `table` for named facts: stages and their ages, levels, theorists and
  their terms, types of assessment, disabilities and their signs, what a policy says.
- `kind: "formula"` with an `authoredExample` (a classroom situation worked step by step to the best
  teacher action) for a METHOD the papers test: choosing the best response, telling formative from
  summative use. The `formula` box is optional; leave it out for a pure method. A concept with an
  equation (IQ = mental age ÷ chronological age × 100) MUST be `kind: "formula"` with the `formula` box.
- Every concept features one of its own tagged rows (`pyqExampleId`, the FULL uuid from the `.json`),
  **always a Paper I row** (the notes are registered under Paper I and the lint checks the featured
  row's subtopic there), never a NOTICE or disputed row. Prefer a recent sitting (2024 to 2026). A
  table row's `pyqExampleId` may be a Paper I or Paper II row. Every concept needs at least one tagged row.
- **Four rungs, four different problems:** worked example, self-check, practice reps and the featured
  question must all differ; none may restate the featured question. Author the worked example first,
  from scratch, with a new classroom situation.
- Practice reps (four a concept) and self-checks are SELF-CONTAINED (no "the above", no "it") and test
  only what the page has taught.
- Traps: at least one a concept, more where the papers honestly set them. CTET's distractors have a
  pattern worth teaching: options that blame the child, punish, rank, label, drill or rely on rote,
  "always" and "never", "only the teacher". A trap states the mistake and the right idea.
- **Only facts you are sure of.** Theorist claims, ages, stage names, Acts and their years, NCF 2005
  and NEP 2020 points: state only what you are certain the standard sources (NCERT/NCTE texts, the
  Acts themselves) say; leave out the rest and name it in the report.
- Teach what the PAPERS test, deep enough that a student can answer the next paper's version.

## Counts

Every count you write is COUNTED from the dump with a one-line script, never estimated. A page's
`whyItMatters` says how many questions the page has across both papers, then the split in words
("84 questions: forty-one from Paper I and forty-three from Paper II"). A number directly before
"questions" may ONLY be the page total; write the paper split and any year counts in words or with the
number not directly before "questions". Then say what the papers ask, with sittings.

## Text rules (gates fail on these)

- Plain-text fields take NO LaTeX and no `**`: `title`, `oneLineDefinition`, `whyItMatters`,
  `concept.name`, `formula.label`, table `columns`. Use words or Unicode there.
- Maths (rare here) elsewhere is `\\(...\\)` inside TS strings (double backslashes). Never `\\iff`.
- **No em dashes, en dashes, " - " or " -- " used as dashes anywhere you write.** Use a full stop,
  colon, comma or brackets. A range like "2 to 7 years" is fine.
- **No method notes.** Never write how something was checked ("verified", "the key says", "CBSE's
  key", "solved twice"). A student line must change what they do with the question.
- Fill every table cell with a real value; drop a row rather than leave a blank or a dash.
- `definition` may use `- ` bullets and `**bold**`. Never end a bullet mid-sentence.
- Quote a stem as printed when you must; never copy a whole comprehension passage.

## Names

| | Child Development | Learning and Pedagogy | Inclusive Education |
|---|---|---|---|
| chapter slug | `child-development` | `learning-and-pedagogy` | `inclusive-education` |
| page slug | `ctet-cd-<word>` | `ctet-lp-<word>` | `ctet-ie-<word>` |
| concept slug | `ctetcd<2 letters of word>-<name>` | `ctetlp<2>-<name>` | `ctetie<2>-<name>` |
| page export | `CTET_CD_<WORD>_NOTE` | `CTET_LP_<WORD>_NOTE` | `CTET_IE_<WORD>_NOTE` |
| chapter export | `CTET_CD_CHAPTER` | `CTET_LP_CHAPTER` | `CTET_IE_CHAPTER` |

Page file name = `<word>.ts`. Example: page `ctet-cd-theorists`, file `theorists.ts`, export
`CTET_CD_THEORISTS_NOTE`, concepts `ctetcdth-piaget-stages`, `ctetcdth-vygotsky`.

## chapter.ts (only when your task gives you the whole chapter)

`chapterName` = the exact DB chapter name; `title` = "<chapter name>: CTET Child Development and
Pedagogy"; `intro`: the first sentence states the bank fact (total questions across both papers and
the sittings); the EASY / MODERATE / HARD split; which ideas are asked most; no page list; over 260
characters, under 200 words. `cardBlurb`: one sentence, 8 to 40 words. `subtopicOrder`: the page slugs
in the order your task gives.

## The tag map `generated-papers/_tag-<slice>.json`

```json
{ "dump": "_cdsk_<code>.json", "prefix": "ctet-<cd|lp|ie>", "expect": <rows on your pages>,
  "exam": "CTET Paper I",
  "subtopics": { "<page slug>": "<exact DB subtopic name>", ... },
  "concepts": [ ["<page slug>", "<concept slug>", "8hex 8hex 8hex ..."], ... ] }
```
Every row of your pages appears exactly once. Check it with a script.

## The report `generated-papers/_prep-<slice>.md` (under 80 lines)

Rows where your answer differs from the key (reasoning + confidence), wrong solutions (with a
correction), refile candidates, per page the concepts with row counts and the featured row, facts you
left out as unsure.

Final message (short): files written, pages and concepts, disputed rows (one line each), wrong
solutions, refile candidates, uncertainties.
