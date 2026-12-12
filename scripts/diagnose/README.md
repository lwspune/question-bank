# Prerequisite diagnosis (knowledge-graph pilot)

After a wrong answer, "Find what's missing" asks up to 3 short questions on the skills the
missed question needs and their prerequisites, then says which basic skill is missing, that the
basics look fine, or that it can't tell yet. The pilot is NDA Maths **Trigonometric Identities**
(owner-approved 2026-12-12).

## The pieces

| Piece | Where |
|---|---|
| Skills | Learn concepts (exam-independent, ~6 checked 4-option questions each), named `<learn chapter>/<code>` |
| In-chapter links | `learn_concept_prereqs` (Concept Ladder's, rewritten on every `learn:import`) |
| Cross-chapter links | `learn_concept_cross_prereqs` (migration 0349, ours), data in `src/lib/diagnose/pilot.ts` `CROSS_PREREQS` |
| NDA concept -> skills | `src/lib/diagnose/pilot.ts` `TRIG_IDENTITIES_SKILLS` (each PYQ has one /notes concept tag) |
| Engine (pure) | `src/lib/diagnose/`: `graph` · `belief` (DINA: slip 0.1, guess 1/options, prior 0.3) · `network` (exact inference over the prerequisite graph: a missing prerequisite makes a skill missing with 0.9) · `session` (which question next; a gap is confirmed by 2 misses, or by 1 miss under a confirmed skill) · `verdict` |
| Loader | `src/lib/diagnose/query.ts` (service role: Learn content is server-only) |
| A run (pure) | `src/lib/diagnose/run.ts`: earlier answers as evidence (bank PYQs practised, Learn answers and earlier runs' short questions, last 60 days, newest 20; each stored short question also keeps the option picked and when, for a later per-class weak-concepts readout), next step, the verdict card's content, request parsing, V's sentence |
| A run (server) | `src/lib/diagnose/service.ts`: start, answer, lesson opened; one `PilotConfig` (`pilot.ts` `NDA_TRIG_PILOT`) so a test can run it over a pilot of its own |
| Runs | `diagnose_runs` (migration 0351): a student reads their own, only the server writes; one open run per student and question |
| Routes | `POST /api/diagnose/start` · `/answer` · `/lesson` (signed in, rate-limited, `{ ok, data \| error }`) |
| Button | `src/components/diagnose/FindWhatsMissing.tsx`, under a wrong answer in mock review (`AttemptReviewList`) and `/drill` (`DrillRunner`), only on questions `diagnosableAmong` returns |

Probe answers are graded by `learn_check_answer`, which records nothing: they never move Learn
progress (owner, "keep separate"). A question reaches the browser without its key.

## Commands

```sh
npm run diagnose:seed-links                 # dry run: resolve + title-check the 13 cross links
npm run diagnose:seed-links -- --apply      # write them (needs 0349 applied)
npm run diagnose:smoke                      # read-only: refs, titles, cycle, probe supply, PYQ tags, simulated students
npm run diagnose:readout [-- --days=N]      # read-only: runs, verdicts, lessons opened, per source (staff left out)
```

Run `diagnose:smoke` after any `learn:import` of a trig chapter (a re-numbered concept fails its
title check) and after any change to the pilot file. A re-import that would DROP a concept a cross
link names fails on purpose (`on delete restrict`): fix the link in `pilot.ts` and the table first.

## Order of first setup

1. Apply migration 0349 (production: by hand via psql, with `lock_timeout`).
2. `npm run diagnose:seed-links -- --apply`.
3. `npm run db:types` and commit `src/types/db.ts`.
4. `npm run diagnose:smoke` must end `ok` and report "13 in the DB, 13 in the file".
5. Apply migration 0351 (production, same way) before the button's code deploys: the routes
   write `diagnose_runs`.
