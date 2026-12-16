# RMS CET + AISSEE /notes: how a chapter is made

The RMS CET notes (owner, 2026-12-08): every chapter with 5+ PUBLIC questions, both classes, 82
chapters in `manifest.json`. Written in the main session (no agents, owner). The Class 9 Hindi
chapters are written in Hindi. The page rules are the Homi Bhabha ones
(`scripts/homi-bhabha/notes/NOTES_BRIEF.md`, "Per chapter" and "Text rules"), with these names:

| | Class 6 | Class 9 |
|---|---|---|
| exam (`plan.exam`) | `rms-cet-6` | `rms-cet-9` |
| code (ship.py arg) | `6<abbr>` | `9<abbr>` |
| subtopic slug | `rms6-<abbr>-<word>` | `rms9-<abbr>-<word>` |
| concept slug | `rms6<abbr><2 letters>-<word>` | `rms9<abbr><2 letters>-<word>` |
| export names | `RMS6_<ABBR>_<PAGE>_NOTE`, `RMS6_<WORD>_CHAPTER` | `RMS9_...` |
| papers in the bank | 2022, 2023, 2024, 2025 (four) | 2022, 2023, 2024 (three) |

`title` on the chapter is `<Chapter>: RMS CET Class 6 <Subject>`. The intro's first sentence states a
bank fact ("Percentage has 10 questions in the RMS CET Class 6 bank, ..."). Level: the RMS Class 6
paper tests Class 5 work; the Class 9 paper tests Class 8 work (NCERT). Teach at that depth.

## Steps per chapter

1. `python scripts/milschool/notes/ship.py dump <code>` (run from the worktree; DB settings come from
   the main checkout's .env.local in the process environment only).
2. Read every row and its solution; solve every key. A row with a `**Note:**` / notice, or a key
   you dispute, is never featured. Write disputes and solution errors into the chapter's plan header.
3. Plan `plans/<exam>/<slug>.ts` (ReshapePlan from `../../../reshape`, `exam` set), then
   `ship.py plan <code>` until `DRY RUN COMPLETE`. A 5 to 9 row chapter may be one page.
4. Pages `src/app/notes/<route>/<slug>/_data/<page>.ts` + `chapter.ts`; tag map `tags/<code>.json`
   (`"dump": "_cdsk_rms<code>.json"`, `"prefix": "rms6-<abbr>"`, `"exam": "RMS CET Class 6"`).
5. `ship.py ship <code> --dry`, then `ship.py ship <code>` (re-cut + register + tag: LIVE DB writes).
6. Per batch: `npm run notes:order`, `notes:nav-index`, `notes:chapter-loaders`, `chat:notes-data`,
   `gallery:index`, `seo:dates`; `npm run notes:lint`, `notes:latex`, `notes:intro`, `typecheck`.

## AISSEE (2026-12-16)

Owner decisions: both classes, every chapter with 5+ PUBLIC questions (98 chapters: Class 6 35,
Class 9 63), AISSEE's OWN notes with the RMS CET notes as a starting point (the manifest's `rms`
field names the matching chapter; 71 of 98 have one), drafted by up to 3 agents under
`AISSEE_BRIEF.md` (the agents' contract and the naming table), 4 books like RMS. The same steps as
above, with `ship.py <cmd> a6<abbr>` / `a9<abbr>`: the exam's `prefix` in manifest.json (`ais6`,
`ais9`) gives the slugs, and the dump is `generated-papers/_cdsk_<code>.{md,json}`. The scoped type
check for drafts is `npx tsc --noEmit -p scripts/milschool/notes/tsconfig.aissee.json` (it
extends the repo tsconfig and includes only `src/app/notes/aissee-*/*/_data/*.ts` and the AISSEE
plans). Finished model: Class 6 Average (`aissee-6-maths/average`).
