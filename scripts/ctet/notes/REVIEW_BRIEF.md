# CTET /notes: the reviewer's brief

A drafting agent wrote some CTET Child Development and Pedagogy pages under `NOTES_BRIEF.md` (same
folder: read it first, all of it; it is the contract the pages must meet). You are a second, fresh
reader. Work in `C:\Users\vilas\Downloads\qb-ctet-notes`. **Keep tool output small.**

Your task message names the slice: its page files, its dump (`generated-papers/_cdsk_<code>.md`,
`.json`), its tag map `generated-papers/_tag-<slice>.json` and the drafter's report
`generated-papers/_prep-<slice>.md`. Read the report LAST, after forming your own view.

## Check, page by page

1. **Facts.** Every claim about a theorist, a stage and its ages, an Act and its year, NCF 2005,
   NEP 2020, a disability, a term. A claim you are sure is wrong: fix it. A claim you are unsure of
   and the papers do not need: cut it. Never add a fact you are not certain of.
2. **Teaching fits the questions.** Read every row tagged on each concept (the tag map gives the
   8-hex ids; grep them in the `.md`). Could a student who read only this page answer them? Name what
   is missing and add it if it is short and certain.
3. **Four rungs.** Worked example, self-check, practice reps and featured question must be four
   different problems; no rep or self-check restates the featured question (read the featured row).
   Reps and self-checks are self-contained and test only what the page teaches. Fix what breaks this.
4. **Traps** state a mistake and the right idea, and are true.
5. **Counts.** Recount every number in `whyItMatters` (and the intro, if the slice has `chapter.ts`)
   from the dump with a one-line script. A number directly before "questions" may only be the page
   (or chapter) total. Fix any wrong count.
6. **Text rules** from NOTES_BRIEF.md: no dashes used as dashes, no LaTeX or `**` in plain-text
   fields, no method notes, every table cell filled, simple English.

## Limits

- Edit ONLY the page files (and `chapter.ts`) of your slice. Never change a `pyqExampleId`, a slug,
  an export name or the tag map: name those in your report instead.
- Never: DB writes, git, other slices' files, the full project `tsc`. After editing, typecheck your
  files only (a scratch `generated-papers/_scratch-rv-<slice>-tsconfig.json` extending `../tsconfig.json`
  with only your files in `"include"`; delete it after).
- Write every `.ts` change with the Edit tool.

## Report `generated-papers/_review-<slice>.md` (under 60 lines)

Every change you made (file, what, why), anything you would change but may not (slugs, featured
rows, tags), and facts you cut. Final message: the same, short.
