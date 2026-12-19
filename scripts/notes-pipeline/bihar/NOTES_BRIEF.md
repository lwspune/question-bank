# Board /notes (Bihar Board Class 12): what differs from UP

Written 2026-12-19 (owner: Bihar Board Class 12 notes, Physics first, main session only, no push).
**Read `scripts/notes-pipeline/cbse/NOTES_BRIEF.md` and `scripts/notes-pipeline/up/NOTES_BRIEF.md`
first and follow both.** This file lists only where Bihar differs; where they disagree THIS file wins.

## Exam, names, prefixes

- DB exam `Bihar Board Class 12`; route `bihar-12-<subject>`; `title` is "<chapter name>: Bihar
  Board Class 12 <Subject>"; the tag map's `"exam"` is `"Bihar Board Class 12"`.
- Physics: page prefix `bhp-<code>`, concept prefix `bhp<code>`, CONST `BH_PH_<CODE>`
  (`register.py bihar-physics <slug>`; codes are register.py's CHAPTERS table).
- Dump from the MAIN checkout (it has `.env.local`):
  `npx tsx scripts/notes-pipeline/cds-gk/dump.ts Physics "<Chapter>" bhp-<code> --exam="Bihar Board Class 12"`,
  then `python scripts/notes-pipeline/cbse/compact-dump.py bhp-<code> --head=900`.
- Tag from the main checkout too: `npx tsx scripts/notes-pipeline/jee/tag-chapter.ts generated-papers/_tag-bhp-<code>.json`.
- Page titles: "Bihar Board Class 12 <Subject>" is long, so a chapter name over ~30 characters loses
  the subject from its <title> and can collide with UP's. `tests/notes-titles.test.ts` catches it;
  fix with `titleSubject: "Bihar Class 12 <Subject>"` on that registration (Physics needed it twice).

## The model and the source

The UP Board Class 12 notes of the same chapter (`src/app/notes/up-board-12-<subject>/<slug>/`) are
the nearest model, and CBSE Class 12 the second. This is the THIRD set of notes on one NCERT
chapter: write every definition, example, self-check, rep and trap fresh, with new numbers. Never
reuse a UP or CBSE slug.

## The paper (BSEB Intermediate Science, `scripts/bseb-inter/config.ts` PAPER_RULES)

- **Physics (117), 70 marks, 3 h 15 min:** Section A, 70 MCQs of 1 mark, ANSWER ANY 35 (on an OMR
  sheet); Section B, 20 short answers of 2 marks, answer any 10; 6 long answers of 5 marks, answer
  any 3. Half the marks are MCQs, so most rows are MCQs: teach the quick recall and the one-line
  numerical, and name in traps the option a hurried student picks.
- The 2-mark answer is a definition with its formula, a short reason, or a two-step numerical; the
  5-mark answer is a derivation, a labelled diagram with its working, or a longer numerical.
- Papers in the bank: Physics 2022 (Set I), 2024, 2025, 2026; no open scan of 2023 exists. Say
  "2022 and 2024 to 2026", never "2022 to 2026".
- Questions print Hindi then English; we store English only.

## Answers

BSEB publishes no key. Every MCQ was solved by us, with a reader's pen ticks as a second reading
(`scripts/bseb-inter/data/<id>.settled.json`). Solve every row yourself first. A solution that
opens with **Note:** about a defective question is deliberate (that row is grace in mocks). Fix a
wrong solution in place at the end, in one batch (db:backup first); a key doubt goes on the owner
list, never flipped.

## Old-syllabus topics

Bihar still asks some topics the rationalised book dropped (Physics: Communication Systems, logic
gates, the junction transistor, the metre bridge and potentiometer; checked against the 2023 book's
text, which still teaches magnetisation, magnetic intensity and susceptibility). Teach briefly and
say which years asked it and that the present NCERT book drops it.
