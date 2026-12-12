# Prerequisite diagnosis (knowledge-graph pilot)

After a wrong answer, "Find what's missing" asks up to 3 short questions on the skills the
missed question needs and their prerequisites, then says which basic skill is missing, that the
basics look fine, or that it can't tell yet. The pilot was NDA Maths **Trigonometric Identities**
(owner-approved 2026-12-12); the same day the owner widened it to **all of NDA Maths**, mapped
chapter by chapter and live in batches. A chapter's button appears once its map is listed in
`src/lib/diagnose/nda-maths/index.ts`. All 30 chapters with /notes are mapped (2026-12-12).
**Linear Inequalities is the one left out:** it has no /notes chapter, so its PYQs carry no
concept tag and the button has nothing to start from. Write its notes first, then map it.

## The pieces

| Piece | Where |
|---|---|
| Skills | Learn concepts (exam-independent, ~6 checked 4-option questions each), named `<learn chapter>/<code>` |
| In-chapter links | `learn_concept_prereqs` (Concept Ladder's, rewritten on every `learn:import`) |
| Cross-chapter links | `learn_concept_cross_prereqs` (migration 0349, ours), data in each chapter map's `cross` |
| NDA concept -> skills | one `ChapterMap` per bank chapter in `src/lib/diagnose/nda-maths/<chapter>.ts` (shape: `pilot.ts`; each PYQ has one /notes concept tag), listed in `nda-maths/index.ts` |
| Engine (pure) | `src/lib/diagnose/`: `graph` · `belief` (DINA: slip 0.1, guess 1/options, prior 0.3) · `network` (exact inference over the prerequisite graph: a missing prerequisite makes a skill missing with 0.9) · `session` (which question next; a gap is confirmed by 2 misses, or by 1 miss under a confirmed skill) · `verdict` |
| Loader | `src/lib/diagnose/query.ts` (service role: Learn content is server-only) |
| A run (pure) | `src/lib/diagnose/run.ts`: earlier answers as evidence (bank PYQs practised, Learn answers and earlier runs' short questions, last 60 days, newest 20; each stored short question also keeps the option picked and when, for a later per-class weak-concepts readout), next step, the verdict card's content, request parsing, V's sentence |
| A run (server) | `src/lib/diagnose/service.ts`: start, answer, lesson opened; one `PilotConfig` (`nda-maths/index.ts` `NDA_MATHS`, built by `configFromMaps`) so a test can run it over a pilot of its own; a run keeps at most the nearest 18 skills (the inference is exact over 2^n states) |
| Runs | `diagnose_runs` (migration 0351): a student reads their own, only the server writes; one open run per student and question |
| Routes | `POST /api/diagnose/start` · `/answer` · `/lesson` (signed in, rate-limited, `{ ok, data \| error }`) |
| Button | `src/components/diagnose/FindWhatsMissing.tsx`, under a wrong answer in mock review (`AttemptReviewList`) and `/drill` (`DrillRunner`), only on questions `diagnosableAmong` returns |

Probe answers are graded by `learn_check_answer`, which records nothing: they never move Learn
progress (owner, "keep separate"). A question reaches the browser without its key.

## Commands

```sh
npm run diagnose:seed-links                 # dry run: resolve + title-check every map's cross links
npm run diagnose:seed-links -- --apply      # write them (needs 0349 applied)
npm run diagnose:smoke                      # read-only: refs, titles, cycle, probe supply, PYQ tags, simulated students (every concept; --show prints runs)
npm run diagnose:sheet                      # read-only: generated-papers/diagnose-map.md, each concept -> skills -> basics, for review
npm run diagnose:readout [-- --days=N]      # read-only: runs, verdicts, lessons opened, per source (staff left out)
```

Run `diagnose:smoke` after any `learn:import` (a re-numbered concept fails its title check) and
after any change to a chapter map. A re-import that would DROP a concept a cross link names fails
on purpose (`on delete restrict`): fix the link in its map and the table first.

## Adding a chapter

1. `src/lib/diagnose/nda-maths/<notes folder>.ts`: every /notes concept of the chapter -> 1 to 3
   Learn skills (titles exactly as in Learn), and the cross links its skills need into other Learn
   chapters (another NDA chapter's, or Class 9/10's). List it in `nda-maths/index.ts`.
2. `npx vitest run tests/diagnose-nda-maths-data.test.ts`, then `npm run diagnose:smoke`: the only
   failures may be "cross link in the files but not the DB" (the smoke simulates on the files'
   links). Read `npm run diagnose:sheet` for a link that looks wrong.
3. With the owner's OK: `npm run diagnose:seed-links -- --apply`, then the smoke must end `ok`.

## Order of first setup

1. Apply migration 0349 (production: by hand via psql, with `lock_timeout`).
2. `npm run diagnose:seed-links -- --apply`.
3. `npm run db:types` and commit `src/types/db.ts`.
4. `npm run diagnose:smoke` must end `ok` with the DB and file link counts equal.
5. Apply migration 0351 (production, same way) before the button's code deploys: the routes
   write `diagnose_runs`.
