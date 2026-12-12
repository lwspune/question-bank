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

## Commands

```sh
npm run diagnose:seed-links                 # dry run: resolve + title-check the 13 cross links
npm run diagnose:seed-links -- --apply      # write them (needs 0349 applied)
npm run diagnose:smoke                      # read-only: refs, titles, cycle, probe supply, PYQ tags, simulated students
```

Run `diagnose:smoke` after any `learn:import` of a trig chapter (a re-numbered concept fails its
title check) and after any change to the pilot file. A re-import that would DROP a concept a cross
link names fails on purpose (`on delete restrict`): fix the link in `pilot.ts` and the table first.

## Order of first setup

1. Apply migration 0349 (production: by hand via psql, with `lock_timeout`).
2. `npm run diagnose:seed-links -- --apply`.
3. `npm run db:types` and commit `src/types/db.ts`.
4. `npm run diagnose:smoke` must end `ok` and report "13 in the DB, 13 in the file".
