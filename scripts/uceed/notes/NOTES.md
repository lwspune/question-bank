# UCEED /notes lane

UCEED (IIT Bombay's B.Des entrance) gets its own notes, one route per Part A area (owner,
2026-12-15: UCEED before CBSE 12 Biology because the exam is on 17 January 2027). Six areas,
22 chapters, 906 PUBLIC questions 2015-2026. Creativity (2 q, one chapter) gets no notes: a
chapter needs 5+ questions, and the area is a mock blueprint subject, so its rows stay put.

## Who writes them

Up to 3 agents at once draft chapters to `AGENT_BRIEF.md` (owner OK 2026-12-15, these notes
only). An agent writes the plan, the tag map, the pages and a report. The main session reads
every draft against the dump, re-derives anything disputed, and alone runs `ship.py ship`
(the only DB write), the generators and git.

## Codes and slugs

`manifest.json` lists each chapter with a code: the area letter (v k o e a l) plus a two-letter
abbr (`vpf` = Visualization, Paper Folding and Cutting). From the code:

- page slugs `uc<letter>-<abbr>-<word>` (`ucv-pf-holes`), globally unique
- concept slugs `uc<letter><abbr>-<word>` (`ucvpf-symmetric-holes`)
- consts `<area const>_<ABBR>_<PAGE>_NOTE` (`UCEED_VS_PF_HOLES_NOTE`), chapter `<area const>_<ABBR>_CHAPTER`

## Flow, one chapter

1. `python scripts/uceed/notes/ship.py dump <code>`: the chapter's PUBLIC rows to
   `generated-papers/_cdsk_uceed<code>.{md,json}`, with format (MCQ / MSQ / NUMERIC), GRACE
   (on `src/lib/mocks/flawed.json`), CANCELLED, and each figure's local path
   (`C:\tmp\PYQPs\UCEED\figures\<year>\Qnn.*`).
2. An agent drafts, to `AGENT_BRIEF.md`: the re-cut `plans/<area>/<slug>.ts` (a `ReshapePlan`
   for `scripts/uceed/reshape.ts`; target page names are NEW subtopic names), the tag map
   `tags/<code>.json`, the pages under `src/app/notes/<route>/<slug>/_data/`, and a report
   `generated-papers/_prep-uceed<code>.md`.
3. `python scripts/uceed/notes/counts.py <code>`: the only source for any count in an intro or
   `whyItMatters`.
4. `ship.py plan <code>` (dry run of the re-cut), then `ship.py ship <code>`: re-cut (bank +
   `data/<year>.questions.json`), register in `src/lib/notes/chapters.ts`, tag.

DB steps get the production Supabase settings in that one process (ship.py reads them from the
main checkout's `.env.local`); a worktree never holds a `.env.local`.

## Why a re-cut

The ingest named a subtopic per question shape, so Mental Rotation has 31 subtopics for 118
questions and Civic Awareness 21 for 30. One page per subtopic would leave most pages with one
question. The re-cut groups them into 1-4 teaching pages a chapter (owner chose ~55 pages).
`/browse`'s UCEED subtopic filter changes with it.

## Content rules (on top of the CUET lane's, `scripts/cuet/notes/NOTES.md`)

- **Keys are IIT Bombay's FINAL keys.** Never changed here. Where our working disagrees, the row
  keeps the key, is never featured, and goes on the owner's list in the report.
- **Never feature a GRACE or CANCELLED row.** MSQ and numeric rows may be featured: the card
  renders both, and the figure shows above the stem.
- Nearly every question is a picture. The notes teach the METHOD in words (what to check first,
  how to rule options out); the featured question's picture is the worked case. Computed
  visualizations already in the codebase may be reused (`visualizationSlug`, list in
  `AGENT_BRIEF.md`); no new drawings.
- Design-knowledge chapters (art, craft, architecture, typography, brands, photography): teach
  only facts the solutions in the dump and well-known references agree on; a fact we are unsure
  of is left out.
