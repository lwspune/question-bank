# Prerequisite diagnosis (knowledge-graph pilot)

After a wrong answer, "Find what's missing" (the button reads "Check my basics" since 2026-12-13) asks up to 3 short questions on the skills the
missed question needs and their prerequisites, then says which basic skill is missing, that the
basics look fine, or that it can't tell yet. The pilot was NDA Maths **Trigonometric Identities**
(owner-approved 2026-12-12); the same day the owner widened it to **all of NDA Maths**, mapped
chapter by chapter and live in batches. A chapter's button appears once its map is listed in
`src/lib/diagnose/nda-maths/index.ts`. All 30 chapters with /notes are mapped (2026-12-12).
**Linear Inequalities is the one left out:** it has no /notes chapter, so its PYQs carry no
concept tag and the button has nothing to start from. Write its notes first, then map it.

**Several subjects since 2026-12-13.** Maharashtra HSC Class 12 **Physics** followed (all 16
chapters, maps in `src/lib/diagnose/hsc-physics/`, basics from the Class 11 State Board Learn
course in `hsc-physics/basics.ts`). Each subject is one entry in `src/lib/diagnose/pilots.ts`
(`SUBJECTS`); a concept slug belongs to one subject only, so a question maps to at most one. The
owner's standing rule (2026-12-13): **the button shows in all four places for every subject**,
mock review, /drill, the question bank and /board. A basic's class on the verdict card comes from
the subject's own courses first (`levelFor`), so HSC Physics says "Class 11", not CBSE's level.
Only MCQs can start a check: HSC Physics has ~206 tagged MCQs (124 board papers, 82 textbook);
most of its tagged questions are written answers.
Maharashtra HSC Class 12 **Chemistry** came next the same day (all 16 chapters,
`src/lib/diagnose/hsc-chemistry/`, basics from the Class 11 State Board course in
`hsc-chemistry/basics.ts`): it had the most students missing tagged MCQs (275 in 30 days).
Maharashtra HSC Class 12 **Mathematics** followed (all 15 chapters, `src/lib/diagnose/hsc-maths/`,
basics in `hsc-maths/basics.ts`): 157 students missed its tagged MCQs in 30 days. Many of its Learn
chapters are also NDA Maths chapters, so NDA's cross links into them (the table is shared) apply
here once a map names both chapters; a map only adds links NDA has not made.
**MHT-CET Physics** came next (all 24 chapters, `src/lib/diagnose/mht-cet-physics/`, basics in
`mht-cet-physics/basics.ts`). Its Learn course is the Maharashtra HSC and Class 11 lessons, so HSC
Physics' cross links apply and its maps declare none of their own. **Owner's rule (2026-12-13): map a
subject only where Learn has that course's own lessons; never borrow another board's.** CBSE 12
Physics waits for that reason (its Learn course has lessons for 3 of its 14 chapters).
**MHT-CET Chemistry** followed (24 of its 29 notes chapters, `src/lib/diagnose/mht-cet-chemistry/`,
basics in `mht-cet-chemistry/basics.ts`). The rule is strict (owner, 2026-12-13): a map uses only
chapters of the exam's OWN Learn course, even where the same board's lessons sit under another
course. So Surface Chemistry, Alkanes, Alkenes, Alkynes and Aromatic Compounds wait (MH Class 11's
`hydrocarbons` and `adsorption-colloids` would cover them), and HSC Chemistry's links into Class 11
chapters outside the course (analytical chemistry, chemical equilibrium and so on) do not apply here.
Its data test pins every skill to the course's chapters.

**MHT-CET Maths** came last (22 of its 24 notes chapters with tagged questions,
`src/lib/diagnose/mht-cet-maths/`), on the same strict rule. Probability Distribution and Measures
of Dispersion wait: their lessons sit only in HSC's course. The course has no lesson on functions,
on the inverse of a matrix, or on the chain rule, implicit, logarithmic and parametric
differentiation, so those concepts lean on the nearest lessons it does have (relations; cofactors,
multiplication and the transpose; standard derivatives and the product and quotient rules).

## The pieces

| Piece | Where |
|---|---|
| Skills | Learn concepts (exam-independent, ~6 checked 4-option questions each), named `<learn chapter>/<code>` |
| In-chapter links | `learn_concept_prereqs` (Concept Ladder's, rewritten on every `learn:import`) |
| Cross-chapter links | `learn_concept_cross_prereqs` (migration 0349, ours), data in each chapter map's `cross` |
| Concept -> skills | one `ChapterMap` per bank chapter in `src/lib/diagnose/<subject>/<chapter>.ts` (shape: `pilot.ts`; each question has one /notes concept tag), listed in `<subject>/index.ts`; subjects in `pilots.ts` |
| Engine (pure) | `src/lib/diagnose/`: `graph` · `belief` (DINA: slip 0.1, guess 1/options, prior 0.3) · `network` (exact inference over the prerequisite graph: a missing prerequisite makes a skill missing with 0.9) · `session` (which question next; a gap is confirmed by 2 misses, or by 1 miss under a confirmed skill) · `verdict` |
| Loader | `src/lib/diagnose/query.ts` (service role: Learn content is server-only) |
| A run (pure) | `src/lib/diagnose/run.ts`: earlier answers as evidence (bank PYQs practised, Learn answers and earlier runs' short questions, last 60 days, newest 20; each stored short question also keeps the option picked and when, for a later per-class weak-concepts readout), next step, the verdict card's content, request parsing, V's sentence |
| A run (server) | `src/lib/diagnose/service.ts`: start, answer, lesson opened; one `PilotConfig` per subject (`PILOTS` in `pilots.ts`, each built by `configFromMaps`; a run uses the one whose tags carry the question) so a test can run it over pilots of its own; a run keeps at most the nearest 18 skills (the inference is exact over 2^n states) |
| Runs | `diagnose_runs` (migration 0351; source `mock`/`drill`/`bank`/`board` since 0352): a student reads their own, only the server writes; one open run per student and question |
| Routes | `POST /api/diagnose/start` · `/answer` · `/lesson` · `/eligible` (signed in, rate-limited, `{ ok, data \| error }`) |
| Button | `src/components/diagnose/FindWhatsMissing.tsx`, under a wrong answer in mock review (`AttemptReviewList`) and `/drill` (`DrillRunner`), only on questions `diagnosableAmong` returns. In the question bank (`QuestionCard`) and /board (`BoardQuestionItem`) through `FindWhatsMissingIfEligible`, which asks `/eligible` after the wrong pick: those pages are cached for everyone, so the server cannot decide it at render |

Probe answers are graded by `learn_check_answer`, which records nothing: they never move Learn
progress (owner, "keep separate"). A question reaches the browser without its key.

## Commands

```sh
npm run diagnose:seed-links                 # dry run: resolve + title-check every map's cross links
npm run diagnose:seed-links -- --apply      # write them (needs 0349 applied)
npm run diagnose:smoke                      # read-only: refs, titles, cycle, probe supply, PYQ tags, simulated students (every subject; --subject=<key>; --show prints runs)
npm run diagnose:sheet                      # read-only: generated-papers/diagnose-map-<key>.md per subject, each concept -> skills -> basics, for review (--subject=<key>)
npm run diagnose:readout [-- --days=N]      # read-only: runs, verdicts, lessons opened, per source (staff left out)
```

Run `diagnose:smoke` after any `learn:import` (a re-numbered concept fails its title check) and
after any change to a chapter map. A re-import that would DROP a concept a cross link names fails
on purpose (`on delete restrict`): fix the link in its map and the table first.

## Adding a chapter

1. `src/lib/diagnose/<subject>/<notes folder>.ts`: every /notes concept of the chapter -> 1 to 3
   Learn skills (titles exactly as in Learn), and the cross links its skills need into other Learn
   chapters (another chapter's of the subject, or an earlier class's). List it in `<subject>/index.ts`.
2. `npx vitest run tests/diagnose-<subject>-data.test.ts`, then `npm run diagnose:smoke`: the only
   failures may be "cross link in the files but not the DB" (the smoke simulates on the files'
   links). Read `npm run diagnose:sheet` for a link that looks wrong.
3. With the owner's OK: `npm run diagnose:seed-links -- --apply`, then the smoke must end `ok`.

## Adding a subject

1. A folder `src/lib/diagnose/<subject>/` with its maps and an `index.ts` exporting the maps and
   `configFromMaps(maps, { exam, subject, chapters }, [its Learn courses, own course first])`.
2. An entry in `SUBJECTS` (`pilots.ts`): key, label (V names it), notes route.
3. A data test `tests/diagnose-<subject>-data.test.ts` (copy the HSC Physics one); the
   "every subject's maps together" block there checks slugs and cross links across subjects.
4. Chapters as above; the button appears in all four places with no further code.

## Order of first setup

1. Apply migration 0349 (production: by hand via psql, with `lock_timeout`).
2. `npm run diagnose:seed-links -- --apply`.
3. `npm run db:types` and commit `src/types/db.ts`.
4. `npm run diagnose:smoke` must end `ok` with the DB and file link counts equal.
5. Apply migration 0351 (production, same way) before the button's code deploys: the routes
   write `diagnose_runs`.
