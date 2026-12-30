# Marathi solutions for MPSC (2026-12-18)

A student reading MPSC Group B & C in मराठी saw every explanation in English:
the Marathi copies (`question_translations`, migration 0118) carry the printed
question and options but no solution. This job carries each CHECKED English
solution into Marathi. It is not a new solve, and the key is never in question.

Scope (owner, 2026-12-18): **Group B & C Prelims only**, the questions with an
English solution and an empty Marathi one (1,443 on that day). Written in the
main session, no helper agents (owner's choice). The 72 rows that already have a
Marathi solution are notice-only on both sides and are left alone.

## Steps

All three scripts run with the MAIN checkout as the working folder (they read
its `.env.local`); the batch folder is `generated-papers/solutions/mpsc-mr/`
(gitignored).

1. `npx tsx scripts/mpsc/mr-sol-export.ts` writes `questions-NN.json` (50 a
   slice, by subject and chapter). Read-only.
2. Write `drafts-NN.json` beside each slice: `{ "<question id>": "<Marathi solution>" }`.
3. `npx tsx scripts/mpsc/mr-sol-apply.ts --only=NN` (dry run) runs `judgeMarathi`
   on every draft; fix every REJECT, read every warning.
4. `npm run db:backup`, then `--apply`. It writes only the empty Marathi
   solution and logs the ids to `written-*.json` (undo = set those back to null).

## Rules for a draft

1. **Same content as the English solution.** Every fact, step and number, the
   same answer. Add nothing, drop nothing. The checker warns when the numbers
   differ; a warning with a reason (a year written out, an option named by its
   value) is fine.
2. **Last line `म्हणून उत्तर (X) <the Marathi option text>.`**, X the key letter
   (A-D), as on MPSC Mains. The checker refuses any other last line or letter.
3. **The printed Marathi is the glossary.** Use the question's and options' own
   Marathi words (योजना, विधान, कलम, घटनादुरुस्ती ...); keep statement labels as
   printed, `(a)`, `(b)`. A name or term with no settled Marathi form may keep
   the English once, in brackets.
4. **Answer the question the Marathi print asks.** Where the two prints differ,
   open with the answer to the Marathi wording, then carry the English content.
5. **Maths stays the English solution's LaTeX** (`\( ... \)`), numbers in Latin
   digits as the paper prints them.
6. **No em or en dashes. No method notes or reviewer notes** ("verify", "the
   key says"). A note in the English that should not be there is left out of
   the Marathi and fixed in the English too.
7. Plain Marathi sentences a candidate would write, not word-for-word English
   order.

## Done: Group B & C Prelims, 2026-12-18

1,443 Marathi solutions written, in 29 slices, by the main session (no agents). Every PUBLIC Prelims question with
an English solution now has a Marathi one (1,515 with the 72 already there). Things learnt:

- **The checker's other refusals.** En and em dashes in option text: write `-`. Unicode maths
  symbols (Ω, ×, ÷, −, ★, δ, ©): write LaTeX (`\(\Omega\)`, `\(\times\)`, `\(-11\)`, `\(\copyright\)`). ₹ passes.
- **A code or cipher question can fall under the 50% Devanagari floor** because its working is Latin
  letters. Write the steps in fuller Marathi and quote fewer English words; do not lower the floor.
- **Five English solutions were wrong in an aside** (a district, an article, a place, an option count, a
  chairman). The Marathi carries the right fact. The English was fixed in place with a guarded write
  (`.eq("solution", <the text read>)`). These English solutions came from a backfill straight into the
  database, so no source file holds them and `apply-solution-edits.ts` has nothing to edit.
- **925 Prelims questions still have no solution in either language.** Out of this job's scope; phase 2 below took on the 2015-2017 part.

## Done: phase 2, the 2015-2017 rows, 2026-12-18

English first (batch `b50-mpsc-bc-1517`, SOLUTIONS_BACKFILL_SPEC.md log), then Marathi: 583 Marathi
solutions written in 12 slices, main session only. Every PUBLIC, uncancelled Group B & C Prelims question
with an English solution now has a Marathi one (2,095 Marathi; 0 missing). 328 PUBLIC uncancelled rows
still have no solution in either language: the 160 the English pass skipped and the hard 2018-2026 rows,
left for the owner to decide.

- **No db:backup again:** pg_dump lost its connection in `auth` four times. Each slice's `written-*.json`
  is the undo list (set those ids' `mr` solution back to null).
- **A degree-minute option fails the Unicode check** (`72° 6'`): write `\(72^\circ\,6'\)`.

## Done: phase 3, the rest, 2026-12-18

English batch `b51-mpsc-bc-rest` wrote 64 of the 328 (SOLUTIONS_BACKFILL_SPEC.md log); 57 Marathi solutions
followed. The other seven are language items with no Marathi translation row (English grammar, or Marathi
questions whose one solution is written in Marathi). The export
also takes `--exam=`: `mr-sol-export.ts --exam="MPSC Group B Combined Mains"` found 19 Mains General
Knowledge rows with an English solution and no Marathi one, now written (pass the same `--exam=` to
`mr-sol-apply.ts`). After this, every PUBLIC uncancelled row of both exams with an English solution has a
Marathi one; 264 Group B & C Prelims rows have none in either language.

- **One folder per run:** pass `--folder=mpsc-mr-<name>` to both tools (since 2026-12-30; the default stays
  `mpsc-mr`). Phase 2's is `mpsc-mr-phase2`, phase 3's Prelims run `mpsc-mr-phase3`; each holds its `written-*.json`.
- **A "numbers differ" warning is fine when the English lists a distractor's year** that the Marathi
  leaves out. Read it; it is not a rejection.

## Done: Group B Combined Mains, 2026-12-20

English batch `b52-gbm` (SOLUTIONS_BACKFILL_SPEC.md log) wrote 890 solutions; 329 Marathi ones followed
in 7 slices (folder `mpsc-mr-gbm`), main session only, none rejected. Every PUBLIC Group B Combined Mains
question that has a Marathi translation and an English solution now has a Marathi solution (351 of 400;
the other 49 have no English solution). The exam's other 700 rows are Paper 1 language questions with no
translation row, so there is nothing to translate.

- **Option text with an en dash or arrow** (`आई – मुलगी`, `ब → अ`) fails the text check on the last line:
  write `आई-मुलगी` and `ब \(\rightarrow\) अ`. A degree sign is `\(^{\circ}\)`.
- **Devanagari digits in an option** (`६० ते ५००`) are copied as printed on the last line; the working
  keeps Latin digits. The checker accepts both.

## Done: Group C Combined Mains and State Services Prelims, 2026-12-30

Group C Combined Mains: English batch `b54-gcm` first (SOLUTIONS_BACKFILL_SPEC.md log), then 257 Marathi
solutions (folder `mpsc-mr-gcm`). State Services Prelims, both papers: 1,706 Marathi solutions in 35 slices
(folder `mpsc-mr-ssp`). Drafted by helper agents (owner allowed up to 5), every draft read by the main session,
which alone wrote; none rejected. Both exams: every translated question with an English solution now has a
Marathi one (260 of 260; 1,938 of 1,938).

- **A last line built by script can double the letter** (`(C) (C) कथक`), because the export prints options as
  `"(A) text"`. The checker does not catch it: search the drafts for `\([A-D]\) \([A-D]\)` before applying.
- **A comprehension passage can differ between the two prints.** Follow the Marathi passage in the Marathi
  solution, then open the English passage before calling the English solution wrong: of the five flags
  on passages checked, four were true for the English print.
- **English solutions wrong in an aside, fixed in place, keys unchanged:** 2e61dcfd, e5a51782, d57038dd,
  314b3dc8 (the Jnanpith has honoured lifetime work since 1982, not 2005), 9c24b247, c88011f9, a6de5838.

## Done: Agriculture and Forest Service Prelims, 2026-12-30

Agriculture Service Prelims: 354 (folder `mpsc-mr-asp`). Forest Service Prelims: 118 (`mpsc-mr-fsp`).
Group B & C Prelims: 77 for the new b55 English solutions (`mpsc-mr-gbc4`, `mpsc-mr-gbc5`). None rejected.
No PUBLIC MPSC question with a Marathi copy and an English solution now lacks a Marathi solution.

- **English solutions wrong in an aside, fixed in place, keys unchanged:** 58a5316f, 5362f1eb, 0c17c1d1,
  31252b07, adb569de, 3ffd61ed.
- **Question text to check against the print:** 29ddb5a3 says "0.50 to 20° C"; it is probably 0.5 to 2.0.
