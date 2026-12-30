# MPSC /notes: how a chapter is made

The MPSC notes (owner, 2026-12-14): the General Studies subjects of **MPSC Group B & C Prelims**
and **MPSC State Services Prelims** (History, Geography, General Science, Polity, Economics,
Reasoning, in that order; then Environment, a State Services subject only, 2026-12-15; then Comprehension, its five passage-theme chapters merged into Reading Comprehension and both chapters cut by question skill, 2026-12-15; then Decision Making, both chapters cut by kind of situation, each page teaching which answers MPSC's per-option key gives full marks and which it gives none, 2026-12-15), every chapter with 5+ PUBLIC questions, pages per exam (the two exams
cut their chapters differently). Written in the main session (no agents, owner). Current Affairs
and the language papers are left out (half-life; a different kind of page).

**Language (owner):** English prose, and **MPSC's own Marathi term in brackets** after each key term
the first time a page uses it: Constituent Assembly (घटना समिती), princely state (संस्थान). Take the
Marathi from the paper's own print (`dump-mr.ts`), not from memory, so it matches what the student
reads in the exam. Plain-text fields (`title`, `oneLineDefinition`, `whyItMatters`, `concept.name`,
table `columns`) stay English. A table may carry a Marathi column where the Marathi name is itself
what MPSC asks (a newspaper, a society, a book).

The page rules are the SSC CGL ones (`scripts/ssc-cgl/NOTES_BRIEF.md`, "Per chapter", "Text rules"
and "General Awareness"), with these names:

| | Group B & C | State Services |
|---|---|---|
| exam (`plan.exam`) | `gbc` | `ssp` |
| code (ship.py arg) | `g<abbr>` | `s<abbr>` |
| subtopic slug | `mpscg-<abbr>-<word>` | `mpscs-<abbr>-<word>` |
| concept slug | `mpscg<abbr><2 letters>-<word>` | `mpscs<abbr><2 letters>-<word>` |
| export names | `MPSCG_<ABBR>_<PAGE>_NOTE`, `MPSCG_<WORD>_CHAPTER` | `MPSCS_...` |
| route | `mpsc-group-b-c-<subject>` | `mpsc-state-services-<subject>` |

`<abbr>` is unique within an exam across subjects (manifest.json). `title` on the chapter is
`<Chapter>: MPSC Group B & C <Subject>` (or `MPSC State Services <Subject>`). The intro's first
sentence states a bank fact. Many 2015 to 2017 rows have no stored solution: prefer a row with a
solution when featuring, and never feature a row with no key, a notice, or a stem you dispute.
A notice opens the solution with `**Notice:**` in an English row and `**सूचना:**` in a
Marathi-only row; search for both when building the bad list. A featured row with no solution is
allowed only after you solve its key by hand (and, for a figure, check it against the picture).

## Steps per chapter

1. `python scripts/mpsc/notes/ship.py dump <code>`, then
   `npx tsx scripts/mpsc/notes/dump-mr.ts <code>` with the production settings in the process
   environment only (never a `.env.local` in a worktree).
2. Read every row and its solution; solve every key. Write disputes into the plan header.
3. Plan `plans/<exam>/<slug>.ts` (ReshapePlan from `../../../reshape`; `absorb` merges a
   near-duplicate chapter), then `ship.py plan <code>` until `DRY RUN COMPLETE`. The re-cut edits
   the paper transcripts (`data/<id>.tNN.json`) and `data/<id>.merged.json` IN PLACE, so a
   re-merge or re-commit keeps the teaching subtopics.
4. Pages `src/app/notes/<route>/<slug>/_data/<page>.ts` + `chapter.ts`; tag map `tags/<code>.json`
   (`"dump": "_cdsk_mpsc<code>.json"`, `"prefix": "mpscg-<abbr>"`, `"exam": "<exam name>"`).
5. `npm run db:backup` before the first live re-cut of a session; `ship.py ship <code> --dry`, then
   `ship.py ship <code>` (re-cut + register + tag: LIVE DB writes).
6. Per batch: `npm run notes:order`, `notes:nav-index`, `notes:chapter-loaders`, `chat:notes-data`,
   `gallery:index`, `seo:dates`; `npm run notes:lint`, `notes:latex`, `notes:intro`, `typecheck`.

## Marathi grammar (`/notes/mpsc-marathi`, 2026-12-30)

One set of 14 chapters, 54 pages, written in Marathi (even the plain-text fields), serves all nine
exams that ask Marathi: home exam Group C Combined Mains, the rest in `alsoExams`.

- **Shared topics.** The nine exams' 452 topic names became 55, the same in every exam, because an
  `alsoExams` chapter needs the same names everywhere. The list, each question's topic and the old
  names are in `marathi-topics.json`; `marathi_topics.py` has `files` (transcripts), `sql` (live
  merge) and `undo`. A new Marathi paper must use these names: `tests/mpsc-marathi-topics.test.ts`.
- उतारा आकलन (passages, 288 questions) has no page.
- MPSC's own answer is taught where grammar books differ, and named as MPSC's. A question whose
  answer looks wrong is never featured.
- `register_marathi.py` registers all 14 chapters and leaves an exam out of a chapter it never asked.
