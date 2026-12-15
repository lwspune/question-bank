# CUET UG /notes lane

CUET UG gets its own notes (owner, 2026-12-15): it does not link to the CBSE 12 or NEET notes,
even where the chapter is the same. Physics shipped first (14 chapters, 28 pages, 2026-12-15),
then Chemistry (10 chapters, 25 pages, 2026-12-15), Biology (13 chapters, 30 pages, 2026-12-15),
Mathematics (13 chapters, 23 pages, 2026-12-15), Accountancy (13 chapters, 24 pages, 2026-12-15)
and Business Studies (12 chapters, 23 pages, 2026-12-15).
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
- **Recall chapters (most of Chemistry):** the prose has to teach the fact a recall PYQ asks.
  So feature the sibling the prose leaves as a test, or leave out of the prose the one detail
  the featured PYQ asks (its solution, shown on the page, teaches it). A concept with a single
  question may be taught in full. Never write a trap or self-check aimed at the featured answer.
- Never feature an IMG row or a grace / two-answer row.
- **Facts with numbers (most of Biology):** a fact a question asks as a number (1971, 15 to 20
  lobes, less than 50% PAR) may be taught; then feature a sibling, so no featured question's
  numbers sit in the prose. Match lists: leave out the one pair only the featured list asks.
- **Which-tool questions (Accountancy):** when every option names something the page teaches,
  leave out only the asked label. Never leave out a whole item whose absence makes a distractor
  look right: with trend analysis left out, a trend question read like comparative statements,
  so Tools of Financial Analysis features the horizontal-analysis row instead.
- **Case questions (Business Studies):** a question that names the concept from a case or a
  description counts as the test, so the prose may teach that concept in full. Feature only one
  question from a shared passage on a page. Where a law or figure has changed since the book
  (Consumer Protection's money limits), keep the key and add a trap saying which figure CUET keys.

## Keys

Never change an NTA key. A solution whose TEXT is wrong is fixed in place and recorded in
`question_reviews`. Where our working disagrees with the key, the row keeps the key, is never
featured, and goes on the owner's list. Physics: 2023 Q6 (capacitors parallel to series;
we get 2V, key 4V) and 2024 Q11 (crest emf 157 V, not an option; key 100 V). Both already
carry a notice and are grace in mocks. Chemistry: every key agrees; 2026 Q34 prints H₃PO₄ for
H₃PO₂, and one other row a formula misprint, neither changing the answer. Biology: every key
agrees with our working except where NCERT and the paper part: 2024 Q4 (nucleosome histones,
NCERT's octamer), 2024 Q27 (statement prints organic for NCERT's inorganic) and one row NTA
dropped carry a notice and grace; 2026 Q26 keys NCERT's list of sequenced genomes, though the
sea urchin's has since been sequenced.
Mathematics: every key agrees except 2025 Q24 (Determinants: NTA keys (B), (C), (D), but
|A| = 0 with (adj A)B = 0 gives infinitely many solutions OR none, so (D) is false; the row
has no notice yet and its solution calls (D) the NCERT rule: on the owner's list) and 2023 Q50
(Three Dimensional Geometry: the room's height is 3√3, no option matches; notice and grace).
Two rows NTA dropped (Relations and Functions, Application of Integrals) carry grace.
Accountancy: every key agrees except 2025 Q12 (Computerised Accounting System: NTA keys
encryption of data as the need for codification, where textbooks give easy processing; already
grace). 2026 Q27 keys a one person company's ₹2 crore turnover limit, which the 2014 Rules set
and a 2021 amendment removed; the textbook still prints it. A bank-overdraft row (2024) is
two-answer grace and 2023 Q49 (Admission) was dropped by NTA.
Business Studies: every key agrees. 2024 Q31 (SEBI functions) and 2026 Q21 (right to be heard)
are two-answer grace, and 2024 Q5 (Business Environment) was dropped. Two 2023 Consumer
Protection rows key the Act's original money limits (₹1 crore, ₹10 crore), revised in December
2021 to ₹50 lakh and ₹2 crore, and 2026 Q36 (Financial Markets) calls T+2 settlement current,
though India moved to T+1 in 2023; the keys stand.

## Chapters with no notes

A chapter gets notes when it has 5+ questions and is in the current syllabus. Physics leaves
out Communication Systems (2 q). Chemistry leaves out p-Block (5 q, 2023-24 only, no longer in
the NCERT book) and seven old-syllabus chapters of 1-4 q each (Surface Chemistry, Metallurgy,
Solid State, Chemistry in Everyday Life, Hydrocarbons, Polymers, Some Basic Concepts). Biology
leaves out three old-syllabus chapters: Strategies for Enhancement in Food Production (3 q),
Environmental Issues (2 q) and Reproduction in Organisms (1 q). Mathematics leaves out none: all 13
chapters have 6+ questions. Accountancy leaves out Accounting for Not-for-Profit Organisations
(5 q, 2023-24 only, no longer in the NCERT book) and Change in Profit-Sharing Ratio (2 q).
Business Studies leaves out Entrepreneurship Development (5 q, 2023-25, not in the current NCERT
book). It keeps Financial Markets, also out of the book, because CUET 2026 asked 5 questions on it.

## After the last chapter of a subject

`notes:nav-index`, `notes:chapter-loaders`, `chat:notes-data`, `seo:dates`, `gallery:index`
(commit only files whose content changed; the rest flip line endings), `notes:order -- --dry`
(the re-cut already sets the order), and `validate.ts <year>-<subject>` for each paper.
