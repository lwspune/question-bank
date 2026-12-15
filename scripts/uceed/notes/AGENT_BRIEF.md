# UCEED /notes: the chapter agent's brief

One agent drafts the notes for the UCEED chapter(s) named in its task message. **It reads and
drafts; the main session checks and writes.** Lane rules: `scripts/uceed/notes/NOTES.md`.
Work in the checkout `C:\Users\vilas\Downloads\qb-uceed-notes` (all paths below are relative to it).

**Keep tool output small.** Read files in chunks of about 150 lines; never `cat` a whole dump.
Name scratch files `generated-papers/_scratch-uceed<code>-*`: other agents share the folder.

## Read first

1. `scripts/cuet/notes/NOTES.md` (the content rules: they all apply here) and `scripts/uceed/notes/NOTES.md`.
2. The FORMAT model: `src/app/notes/cuet-ug-business-studies/business-environment/_data/*` and its
   tag map `scripts/cuet/notes/tags/sbe.json`, and its re-cut `scripts/cuet/notes/plans/business-studies/business-environment.ts`.
3. The VISUAL-REASONING model (how a picture skill is taught in words):
   `src/app/notes/ssc-cgl-reasoning/mirror-images/_data/*`.
4. The content sources named in your task message (other exams' notes chapters). Use their ideas,
   never their slugs, counts or featured questions.
5. Your dump: `generated-papers/_cdsk_uceed<code>.md` (one block per row: id prefix, year, Q#,
   FORMAT, difficulty, current subtopic, GRACE / CANCELLED flags, `FIG:` the figure's local PNG/JPG,
   stem, options with the key starred, `ANSWER:` for numeric rows, solution) and `.json` (full ids).

## Hard limits

- Write ONLY: `scripts/uceed/notes/plans/<area-dir>/<slug>.ts`, `scripts/uceed/notes/tags/<code>.json`,
  `src/app/notes/<route>/<slug>/_data/chapter.ts` and its page files (NOT `index.ts`, no route
  pages), `generated-papers/_prep-uceed<code>.md`, and your scratch files.
- Never: any DB access or `ship.py dump|plan|ship`, git, `src/lib/notes/*`, `scripts/uceed/data/*`,
  `src/lib/mocks/*`, any other folder. No `npm run` scripts.
- **Write every `.ts` file with the Write or Edit tool**, never a shell heredoc, `sed` or Python
  string (the shell eats backslashes).
- Typecheck only your own files: a scratch `generated-papers/_scratch-uceed<code>-tsconfig.json`
  extending `../tsconfig.json` with only your `_data` files in `"include"`, then
  `npx tsc --noEmit -p generated-papers/_scratch-uceed<code>-tsconfig.json`; delete it after. Never the full tsc.

## Checking

- The answers were blind-solved at ingestion and settled to IIT Bombay's FINAL key. Read every
  row's solution and check it is consistent with its stem and key. **Look at the figure** (Read
  the `FIG:` path) for every row you feature and every row whose solution reads oddly; for text
  rows (no figure) solve before looking at the key. Report any row where you disagree, with your
  working and confidence (HIGH / MED / LOW). Never change a key or a solution yourself.
- **Never feature a GRACE or CANCELLED row**, nor one you dispute.

## Per chapter, in order

1. **Plan the pages.** Read every row, then group the rows into 1-4 teaching pages (a chapter under
   ~20 rows is usually one page; ~120 rows about 4). A page is a skill a student practises
   (e.g. "Holes after folding and punching", "Views of a solid"), ideally 8+ rows. Write the plan
   `scripts/uceed/notes/plans/<area-dir>/<slug>.ts`, shape `ReshapePlan` from `../../../reshape`:
   `subject` and `chapter` exact DB names, `order` (teaching order of the NEW page names, which must
   differ from every current subtopic name in the chapter), `bySubtopic` (each new page -> the
   current subtopic names whose rows it takes; every current subtopic exactly once), `byPrefix`
   (new page -> 8-hex id prefixes for a row that should leave its subtopic's page), `expected`
   (PUBLIC rows per page), `total`. `<area-dir>` = the area name lower-cased, non-letters to `-`
   (`visualization-and-spatial-reasoning`).
2. **Write the pages** (file per page, file name = last word of the page slug, plus `chapter.ts`):
   - Exports `<CONST>_<PAGE>_NOTE` and `<CONST>_CHAPTER` (consts from your task message).
   - `subtopicName` = the NEW page name exactly as in the plan. `chapterName` = exact DB chapter
     name; `title` = "<chapter name>: UCEED".
   - 2-4 concepts a page. A method concept is `kind: "formula"` with NO `formula` field (or one in
     words) and an `authoredExample` set out as steps; a fact concept (symbols, artists, crafts,
     typefaces, camera settings, materials) is `kind: "reference"` with a `table`.
   - Teach the METHOD the questions reward: what to look at first, how to eliminate options, the
     usual distractor. Authored examples and self-checks describe a small case in words (a square
     sheet folded twice and punched once near a corner: how many holes, where).
   - Every concept features one of its own tagged rows (`pyqExampleId`, FULL uuid), not GRACE,
     not CANCELLED, not disputed; prefer a recent year. Its numbers and its answer appear nowhere
     else on the page (not in the worked example, self-check, practice or traps).
   - Practice reps and self-checks are self-contained and answerable from the page.
   - At least 12 traps a chapter, each naming a mistake and the right way.
   - Optional `visualizationSlug` from this list only, when it truly fits the concept:
     `imat-paper-folding`, `imat-cube-net-fold`, `imat-painted-cube`, `ssc-mirror-water-image`,
     `ssc-cylinder-net`, `ssc-symmetry-quarters`, `ssc-rigid-rotation`, `ssc-t2-figure-series`,
     `ssc-corner-dot-series`, `dice-sum-grid`, `torque-moment`, `hd-shadow-sun`,
     `opt-prism-dispersion`, `opt-convex-lens-rays`, `opt-concave-mirror-rays`,
     `opt-convex-mirror-rays`, `opt-refraction-tir`, `imat-syllogism-venn`, `sets-venn-two`,
     `sets-venn-three`, `imat-seating-circle`, `ssc-rank-row`, `ratio-bar-model`, `venn-two-events`.
   - Plain-text fields (title, oneLineDefinition, whyItMatters, concept name, table columns and cells,
     intro, cardBlurb) take no LaTeX and no `**`. No em or en dashes anywhere, no " - " used as a dash.
     No method notes ("answers derived", "we checked").
3. **The tag map** `scripts/uceed/notes/tags/<code>.json`, the shape of `scripts/cuet/notes/tags/sbe.json`:
   `"dump": "_cdsk_uceed<code>.json"`, `"prefix": "<page prefix>"`, `"expect"` (all rows),
   `"exam": "UCEED"`, `"subtopics"` (page slug -> NEW page name), `"concepts"` ([page slug, concept
   slug, "8hex 8hex ..."]). Every row exactly once, on the page the plan sends it to.
4. **Counts.** `python scripts/uceed/notes/counts.py <code>` (reads your tag map) prints the totals,
   years and difficulty per page and concept. Every number you write comes from it. The intro and
   `whyItMatters` may put a number directly before "questions" only for the chapter total or one
   page's total. Difficulty words are EASY, MODERATE, HARD.
5. **The intro** (`chapter.ts`): first sentence the bank fact ("<Chapter> has N past-year questions
   in UCEED Part A, from <first year> to <last year>, ..."); then what the paper asks and how to win
   the marks (MSQ means every correct option must be marked; numeric means no options); do not list
   the pages; over 260 characters, under 200 words. Plus `cardBlurb` (one sentence, 8-40 words).
6. **The report** `generated-papers/_prep-uceed<code>.md`, under 80 lines: the page list with counts,
   the featured row per concept, rows you dispute (working + confidence), rows you think belong in
   another chapter (one line why; do not move them), anything you are unsure of.

Finish with a short reply: files written, page count, disputes, anything the main session must decide.
