# Matching basics ideas to Learn lessons

Back to basics teaches a missed idea from its lesson's video, else the Learn lesson, else our short note (`src/lib/basics/teach.ts`). `src/lib/basics/ideaLessons.json` says which lesson: `"<idea>": "<course>:<lesson chapter>/<lesson>"`, or `null` = read, and no lesson covers it. An idea missing from the file is not matched yet and keeps its note.

/dashboard/basics-gaps lists the ideas "not matched to a lesson yet" and those no lesson covers, most students first.

To match more:

1. `npm run basics:match -- --out=<scratch file>` lists every idea students have missed that is not in the file, beside its chapter's lessons (`--all` = every live idea). It reads production and writes nothing but that file. From a worktree: `npx tsx --env-file=../Question_Bank/.env.local scripts/basics/match-sheet.ts --out=...`.
2. Pick the lesson that TEACHES the idea. A shared topic is not enough. When the title does not settle it, read the lesson's text (`learn_concepts.body`): if the idea's main word is never in it, write `null`. An idea that spans two lessons takes the first one.
3. Another chapter's lesson is fine when it is the one that teaches it (the spin-only magnetic moment goes to the d-block lesson).
4. Keep the file sorted, then run `npx vitest run tests/basics-teach.test.ts` and `npm run test:prod-contract -- tests/basics-lessons-live.test.ts`.

After a new Learn course or chapter, look again at the `null` rows of that subject.

First pass, 2027-01-02: the 608 ideas missed by then, 576 matched, 32 with no lesson. One more (JEE Mains, Height & Distance) has no Learn chapter.
