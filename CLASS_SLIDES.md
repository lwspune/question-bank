# Class slides: the rule book

One-hour sessions a teacher shows full screen (`/dashboard/lessons`). Read this before writing any session, for any
exam or subject. Owner's rules, 2026-12-31. "Test" marks a rule a test enforces.

## 1. The hour

| Stage | Minutes | What it does |
|---|---|---|
| Recall | 5 | One or two quick questions on what today needs |
| Basic | 15 | The class tries first, then the idea, then easy questions |
| Build | 15 | The next idea, then medium questions |
| Exam level | 20 | The types the paper keeps asking, then one harder question for those who finish first |
| Close | 5 | One common mistake, a recap of at most four points, homework |

- Basic to advanced, one idea building on the last. The class answers something before we explain it (test).
- Slides open one step at a time. At most four points or steps a slide (test). Simple English, short lines, no dashes.
- **15 to 18 slides before homework, 20 at most.** Over that, the hour runs out before the exam-level questions: move the weakest to homework.
- 60 minutes, five stages in order, homework last with its options shown (test).

**Chapter opener** (owner, 2026-12-31): ten minutes before session 1, once a chapter, its own short deck (`sessions/<exam>-openers.ts`).
Why it matters (2 min): the chapter in every past paper, drawn and worked out from the paper table by `chapterHistory.ts`, then up to
four types the paper repeats with the session that teaches each. Say what happened, never what the next paper will ask. Ready for
it? (8 min): four or five skills from *other* chapters, one easy question each by show of hands, with a one-line reminder and the
session that teaches it, read before it is named (test: not a session of this chapter; for NDA, only a chapter the class has already met). None teaches it: the reminder stands alone. No bank question, and nothing the sessions ask themselves (test). The daily live test compares the
"in 9 papers" counts with the homework plan. An exam without full past papers (AFCAT) gets only the second part.

## 2. Start from evidence, in this order

Run the brief for the chapter before writing (section 6). It gives all four.

1. **What is asked, and how often.** The daily homework plan groups past questions into *repeats* (the same question
   again) and *types* (the same method again), each with its papers. Types asked most get the most class time. Every type
   that came in 3 or more papers must appear in the chapter, in class or as homework (daily live test). One exception: when every bank question
   of the type carries a **Note:**, our own question teaches it.
   The slide says it by itself: "Past question, CDS 2024, this type came in 8 papers".
2. **What students get wrong.** `scripts/lessons/errors.sql`: questions 20 or more students answered where one wrong
   option drew at least 30% of them. Few exams have enough answers of their own, so read the same topic in every exam: a
   mistake in algebra is the same in NDA and CDS. Work out *why* that option looks right, and teach against it.
3. **The known traps.** The notes chapter's traps, and the exam guide's traps and playbook pages.
4. **The quick routes.** The notes' methods, the guide's formula page, and the options themselves: try a small number,
   put the option back in, last digit, size, units, symmetry.

## 3. How the evidence shows on the slides

- **Trap line** on a question: after the working, one line on why the wrong option looks right. At least two a session (test).
- **Faster line** on a question: a quicker route than the working. At least two a session (test). It must reach the right
  option on *this* question, and say when it works if it does not always work.
- **Common mistake** in the close: the session's biggest one, from the evidence.
- **A student number** ("46 in 100 chose this") only when 20 or more students answered that very question, the key is
  right, and the slide names the exam it came from. Otherwise describe the mistake and give no number. Never invent one.
- Never a student's name, class or school.
- No line about how we got an answer, and no filler. A trap or faster line that says nothing new is left out.

## 4. Questions

- From our own bank, PUBLIC, with a worked solution and one right option (daily live test). Past questions first.
- No question twice in a chapter (test). Leave out a question whose wording or key is doubtful and report it; one the bank marks with a **Note:** never goes on screen (daily live test).
- Solve every question yourself before using it. A wrong solution is fixed in the bank, not hidden on the slide.
- Easy to hard inside each stage. Long passages and big tables: at most one or two a session.
- Overlap with another exam: reuse its pictures and explanations, never its question ids, and go up to this exam's level.

## 5. Pictures

- A picture wherever it explains better than words, at least on half of the teaching slides (test). Moving when the idea moves:
  something meets, fills, turns, slides, grows or is cut.
- Drawn from numbers and to scale (`pictures.ts`, `figures.ts`, `geometry.ts`), never by eye. A new kind of picture gets
  a function there and a test.
- It never gives the answer away: wrap it in `withAnswer(...)` when it would.
- Curves and lines that carry the point are thick and coloured (`ink`): blue first, then orange. Axes stay thin.
- A picture must be true for *its* question: no generic curve beside other numbers, no two crossing lines called parallel.
- No labels on top of each other or cut off, or on a line. Look at every sheet, not only the tests.

## 6. Making a chapter

1. **Brief:** `npx tsx scripts/lessons/dump.ts <notes route> <chapter folder>` for types, papers, traps, methods and
   questions; `scripts/lessons/errors.sql` (put the topic words in the first line) for student errors.
2. **Plan the sessions** so each is one idea family, basic to exam level, with the most asked types given the most room.
3. **Write** `src/lib/lessons/sessions/<exam>-<chapter>.ts` in the short form of `write.ts`; add it to `registry.ts`;
   `scripts/lessons/ids.ts` fills in the full question ids.
4. **Check:** lesson tests, the live question test, typecheck, lint, then `page.tsx` + `walk.ts` (every slide, board and phone:
   nothing sideways, no maths errors) and look at the sheets.
5. **Merge** to local main only after the checks pass, chapter by chapter. Never push without the owner's word.

## 7. A whole subject with agents

Used for CDS Maths, NDA Maths (2026-12-31) and MHT-CET Physics, Chemistry and Maths (2027-01-01). Agents only when the owner has said so, and as many as the owner said.

1. **Write one or two chapters yourself first.** They are the example every agent copies.
2. **One writer per group of close chapters**, so its new pictures serve the whole group. The brief: this file, the example
   chapter, the chapter list with session counts, "keep tool output small". A writer edits only its own session files and its own
   `<topic>Figures.ts` with a test; never `registry.ts`, git or the database.
3. **A checker who did not write the chapter** reads it through `scripts/lessons/review.ts` (every slide as text) and works out each
   answer, trap, faster line and number. For "try a value" it works out every option at that value. It fixes small things and reports.
4. **The main session** commits each group, looks at every sheet, reads what the checkers changed, and settles every doubtful
   question itself before it goes on the owner's list: most turn out to be right.
5. **One heavy job at a time** (typecheck, tests, the slide walk) through a lock: several at once run this laptop out of memory.
6. The full gate runs once, at the end. The registry lists chapters in teaching order, not in the order they were finished.

7. **Check one chapter at a time while others are still being written** (a test config that sees only that chapter), or one agent's
   half-written file fails everybody's run. At the end run all chapters together once.
8. **The live test keeps answers for a while.** An "empty chapter" it saw before the questions existed makes it skip in silence:
   read how many it ran, not only that nothing failed.
9. **Tell checkers to work out every "faster" and "trap" line.** On NDA most of what they fixed was there: a faster line that three
   options also passed, a trap that led to no option.
10. Every agent's slide walk leaves a browser folder; clear them as you go, this laptop's disk is nearly full.

11. **Draw the picture kit before the writers start** when a subject has its own pictures (circuits, waves, molecules): six kits served
    54 Physics and Chemistry chapters, and a fault fixed in the kit was fixed everywhere.
12. **Check a chapter on its own, off the registry:** `scripts/lessons/check.ts <session file> <out folder>` (rules, live questions,
    slides as text, picture sheets) and `checkOpeners.ts` for openers; `sheet.ts` draws one sheet again. Typecheck the lesson files alone.
13. **Two more readers after the first checker still found faults on MHT-CET**, nearly all in trap lines, faster lines and pictures.
    Plan for a second look at every chapter, and a third where the second changed much.
14. **Before a question goes on the doubtful list, open the paper it came from.** About a third were our copy, not the paper.
15. **Load the page with its figures twice before calling one missing:** under load a figure can be late, not lost.

A new lesson learnt goes into this file, and into a test when a test can hold it.
