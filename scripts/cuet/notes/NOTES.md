# CUET UG /notes lane

CUET UG gets its own notes (owner, 2026-12-15): it does not link to the CBSE 12 or NEET notes,
even where the chapter is the same. Physics shipped first (14 chapters, 28 pages, 2026-12-15).
The other subjects follow the same lane; each subject is a branch of its own.

## Who writes them

The main session writes every chapter (owner: no agents for this lane). Every PUBLIC row of
the chapter is read and solved before a page is written.

## Codes and slugs

`manifest.json` lists each chapter with a code: the subject letter plus a two-letter abbr
(`pce` = Physics, Current Electricity). From the code:

- page slugs `cuet<letter>-<abbr>-<word>` (`cuetp-ce-drift`), globally unique
- concept slugs `cuet<letter><abbr>-<word>` (`cuetpce-resistivity`)
- consts `<subject const>_<ABBR>_<PAGE>_NOTE` (`CUET_PH_CE_DRIFT_NOTE`)

## Flow, one chapter

1. `python scripts/cuet/notes/ship.py dump <code>`: the chapter's rows to
   `generated-papers/_cdsk_cuet<code>.{md,json}`. Read and solve every one.
2. Plan the pages. CUET has only 9-25 questions a chapter, so a page holds a group of
   subtopics. Write the re-cut as `plans/<subject>/<slug>.ts` (a `ReshapePlan` for
   `scripts/cuet/reshape.ts`). The target page names must be NEW subtopic names; reshape
   refuses when the live chapter has drifted from the plan's source list.
3. Write the tag map `tags/<code>.json` (every row, one concept each).
4. `python scripts/cuet/notes/counts.py <code>`: the only source for any count written in
   an intro or `whyItMatters`.
5. `ship.py plan <code>` (dry run of the re-cut), then write the pages under
   `src/app/notes/<route>/<slug>/_data/`.
6. `ship.py ship <code>`: re-cut, register in `src/lib/notes/chapters.ts`, tag. The re-cut also
   rewrites `scripts/cuet/taxonomy.ts` and the `data/*.questions.json` subtopics so a
   re-ingest lands on the new pages.
7. Probes: `npm run notes:arc -- <route> <slug> --terms` and
   `npm run quiz:coverage -- <route> <slug>`.

DB steps need the production Supabase settings passed to the one process (ship.py reads
them from the main checkout's `.env.local`); a worktree never holds a `.env.local`.

## Content rules

- **quiz:coverage must show a tick for every chapter:** 12+ traps a chapter, and a
  `reference` concept carries no LaTeX formula in its prose (make it a `formula` concept,
  or say the relation in words).
- **The featured PYQ's numbers appear nowhere else on its page:** not in the worked
  example, self-check, practice or traps. A student who has read the page must still have
  to solve the PYQ.
- Plain-text fields (title, oneLineDefinition, whyItMatters, concept name, formula label,
  table columns and cells, the chapter intro) take no LaTeX and no `**`: use Unicode
  (χ, μr, Vz). Reference table rows are `{ cells: [...] }`.
- No em or en dashes, no method notes.

## Keys

Never change an NTA key. A solution whose TEXT is wrong is fixed in place and recorded in
`question_reviews`. Where our working disagrees with the key, the row keeps the key, is never
featured, and goes on the owner's list. Physics: 2023 Q6 (capacitors parallel to series;
we get 2V, key 4V) and 2024 Q11 (crest emf 157 V, not an option; key 100 V). Both already
carry a notice and are grace in mocks.

## After the last chapter of a subject

`notes:nav-index`, `notes:chapter-loaders`, `chat:notes-data`, `seo:dates`, `gallery:index`
(commit only files whose content changed; the rest flip line endings), `notes:order -- --dry`
(the re-cut already sets the order), and `validate.ts <year>-<subject>` for each paper.
