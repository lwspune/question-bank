# Step by step: the step-set lane (migration 0374)

A question card can show its worked solution one step at a time, with a
quick check before some steps (three options, the student picks one, a
wrong pick shows why). The sets are drafted by agents from the STORED
solution and written to `question_steps`; checks that many questions share
live once per chapter in `step_checks`. Students' picks land in
`step_check_answers` (signed in and signed out), the learning map.

Scope: HSC 12 and CBSE 12, Physics, Chemistry and Mathematics (2026-12-23); all of MHT-CET and NDA Mathematics, Physics, Chemistry, Biology (2026-12-25); JEE Mains Maths, Physics, Chemistry (2026-12-27, the first numeric questions)
(`STEP_BY_STEP_SUBJECTS` in `src/lib/steps/core.ts`; V's line is built from the same list).

A **numeric** question has no option to name, so `buildStepSet` holds its
keyed value instead: the last step must write it as a plain number (or one
inside its keyed range), and no check's answer may come to it.
`export.ts --chapter="<name>"` (repeatable) exports one chapter at a time.

All scripts run from the MAIN checkout (they read `generated-papers/` and,
for export and apply, `.env.local` there):

    npx tsx --tsconfig ../qb-steps/tsconfig.json ../qb-steps/scripts/steps/<script>.ts ...

(`--tsconfig` points `@/` at the worktree's code; without it tsx loads
main's.) Batch folder: `generated-papers/steps/<batch>/` (gitignored).

## The two passes

**Pass A: a bank per chapter.**

1. `export.ts --batch=<b>`: questions -> `questions-NNN.json` slices of 25
   (read-only; skips questions with no usable solution, see `exportSkip`).
2. `bank-export.ts --batch=<b>`: per chapter, `bank/<chapter key>/input.json`
   (concept cards + up to 80 sample solutions) and `bank/chapters.json`.
3. Agent, `BANK_BRIEF.md`: writes `drafts.json`, 30-80 formula, property,
   definition and fact checks that 2+ samples use. Never calculations.
4. `bank-assemble.ts --chapters=<key> --rebuild`: builds (ids, one shuffle),
   refuses bad ones (`assemble.md`), writes `blind.json`.
5. Blind agent, `BLIND_BRIEF.md` "Bank files": `blind-answers.json`.
6. `bank-assemble.ts`: keeps the checks answered right -> `final.json` and
   `for-drafters.json` (what Pass B's drafters read).

**Pass B: a set per question.**

1. Agent, `BRIEF.md`: `drafts-NNN.json` from the slice and its chapters'
   `for-drafters.json`. A step names a bank check `{"use": id}` or carries
   its own (calculations always their own).
2. `assemble.ts --only=NNN`: builds, refuses (rules in `lib/steps/core`
   `buildStepSet`, text problems, the cap), writes `blind-NNN.json`. A bank
   check whose answer is not worded in its step is listed, not refused.
3. Blind agent, `BLIND_BRIEF.md`: answers each own check, and says yes or no
   to each bank check's FIT on its step.
4. `apply.ts --only=...`: keeps right answers and fitting bank checks, drops
   a set left with none, re-reads each solution hash and chapter, and with
   `--apply` writes the used bank checks and the sets in ONE transaction
   (psql, `SUPABASE_DB_URL`). The table trigger refuses a set naming a check
   of another chapter.

## Rules learnt the hard way

- **At most 3 checks a question, at most 2 from the bank** (owner,
  2026-12-23; `capProblem`). Uncapped, bank checks were added ON TOP of a
  question's own: 3.3 checks a question, one bank check in 10 of 24 Maths
  questions. Capped: 2.6, the most-used bank check 6 times in 24.
- **A bank check asks one thing.** "The impedance of an RC and of an RL
  circuit" fits a step that uses only one of them badly.
- **Agents must read the whole input.** Bank inputs run ~470-500 lines and
  the Read tool stops near 320-350: two of three pilot bank agents covered
  only two thirds of the samples until sent back. The brief says so now.
- **The blind solver copies the option's first words** (`{pick, text}`):
  a solver that slipped a row is caught by the text, not trusted by index.
- A shared check's answer may be worded differently in the step: the
  wording match missed 32 of 128 good fits, so the blind FIT item decides
  and the match is only a warning.

## Measuring

`readout.sql` (read-only, production, 28 days after the switch
`chat_settings.step_by_step` goes on): the keep rule of experiment
`card-step-by-step`, misses by chapter, kind and concept, where students
stop, signed in against signed out, and per shared check its first meeting
apart from repeats.
