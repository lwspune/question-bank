# CBSE Classes 6 to 9 (new NCERT books): one chapter, start to finish

You draft ONE chapter: every answerable question in it, a model answer for each,
and a clean redrawn figure wherever a question needs one. Read this whole file first.

You work only from the chapter's PDF. Never write to the database, never run git,
never open another chapter's draft unless told to. **Keep tool output small.**

## 1. Your inputs

Your message gives: chapter id (`c9Ma02`), book code and file (`iemh1`, 2), class, subject.

- Pages: `python scripts/ncert/middle-render.py <pdf> scripts/ncert/out/<id>` then READ the
  pictures `scripts/ncert/out/<id>/p-NN.jpg`, every page. The text layer mangles fractions,
  powers, tables and option order, so never transcribe maths or options from it.
- The PDF is `C:/Vilas/PYQVault/PYQs/CBSE/NCERT_6_9/<book>/<book><NN>.pdf` unless your message
  names another file. `p-00.jpg` is the first page; work out once how far the printed page
  number is ahead of the file number, and use the PRINTED number in refs.
- Some books print their own SOLUTIONS after the chapter. The renderer moves those pages to
  `out/<id>-key/`. **Never open that folder, and never read solution pages in the PDF's text.**
  Your answers are compared with them later, which only works if you have not seen them.

## 2. What goes in

Every printed question a student can answer in writing:

- every exercise set, "Figure it Out", "Keep the curiosity alive", "Questions and activities",
  end-of-chapter set, puzzle with a definite answer
- worked **Examples** that are posed as a question (bucket `solved`)
- questions printed inside the lesson ("Think and Reflect", "Math Talk", "Think about it",
  margin questions) **when the question stands on its own and has a real answer**

Leave out, and list each under `skipped` with a reason:

- posters, models, group projects, surveys, field visits, experiments the student must do,
  "discuss with your friends" with no question behind it, "write about your own family/village"
- map marking and colouring on a printed map
- a question that needs a photo or artwork you cannot fairly redraw (section 5)
- rhetorical questions and lead-ins ("Have you ever seen a sand heap?", "What do you notice?").
  A lesson question the text goes on to answer is still IN when a teacher could ask it on its
  own ("Why does a covered candle go out?", "Is burning magnesium a physical or a chemical
  change?"): put what was done or seen in `context`, answer from the text. In Maths, leave out
  a lesson question whose answer is the next theorem's own proof.
- an "Example" that only states a fact or a definition, with nothing asked

A question printed inside an Activity stays IN when it can be answered without doing it.
"Why do you think…", "Give your view…" stays IN: write one well-argued answer.

Split displayed sub-parts (i), (ii), (a), (b) into separate rows when each has its own answer.
Split only at PRINTED labels: two questions run together in one sentence stay one row.
Put the shared instruction in `context` and give the siblings one `setLabel`. Keep parts
together in one row when they only make sense together (a short chain, a match-the-columns
table, "arrange in order", a table to complete).

## 3. The two (or three) files you write

**`scripts/ncert/data/middle/<id>.json`** (the outline):

```json
{
  "book": "iemh1", "fileNo": 2, "chapterNo": 2,
  "chapterName": "Introduction to Linear Polynomials",
  "subtopics": ["Polynomials and Their Degree", "Linear Growth and Decay"],
  "sections": [
    { "group": "2.1 Introduction", "label": "Solved Examples", "kind": "solved_example", "refPrefixes": ["Eg 1 ", "Eg 2 "] },
    { "group": "2.1 Introduction", "label": "Exercise Set 2.1", "kind": "exercise", "refPrefixes": ["ES 2.1 "] },
    { "group": "End-of-Chapter Exercises", "label": "End-of-Chapter Exercises", "kind": "miscellaneous", "refPrefixes": ["EoC "] }
  ],
  "skipped": [{ "ref": "p.14 Math Talk", "why": "group activity" }]
}
```

- `chapterNo` = the number PRINTED on the chapter. `chapterName` = the printed title in title
  case, with plain letters (no maths, no diacritics lost: keep `Śhūnya` as printed).
- `subtopics`: 3 to 8 short topic names in teaching order, named for the idea a student would
  look for, not the book's playful heading. Every one must hold a question.
- `sections`: the book's blocks in printed order. `group` is the section heading, `label` the
  block. Lesson boxes ("Think and Reflect", "Math Talk", "Let's Explore") get their own
  `exercise` block, one per numbered heading. A block of worked examples is `solved_example` and holds only `solved` rows; every
  other block holds none.
- `refPrefixes` match the start of a ref, longest wins. **End each with a space** so `Eg 1 `
  cannot catch `Eg 12 `; that means every ref has a space after its number (below). When two
  headings share a page, list whole refs (`IT p.66 Q1`), if that page has under 10 questions.

**`scripts/ncert/data/<id>.exercise.json`** (the questions, in printed order). Write it as you
go, section by section, never all at the end:

```json
{
  "ref": "ES 2.1 Q1 (i)",
  "bucket": "exercise-subjective",
  "format": "subjective",
  "subtopic": "Polynomials and Their Degree",
  "difficulty": "EASY",
  "context": "Find the degree of the following polynomial.",
  "setLabel": "ES 2.1 Q1",
  "stem": "\\(2x^2 - 5x + 3\\)",
  "solution": "The highest power of \\(x\\) is 2.\n\n**Degree = 2**",
  "groundedIn": "§ 2.1 Introduction — degree is the highest power"
}
```

- Refs, unique in the chapter: `Eg 1 (p.17)` worked example · `ES 2.1 Q1 (i)` exercise set ·
  `EoC Q3 (ii)` end of chapter · `FiO 3.2 Q1` = the 2nd "Figure it Out" of Chapter 3, by order ·
  `IT p.14 Q1` a question inside the lesson, by printed page (Q1, Q2 run down that page,
  whatever box they sit in) · a named block takes its initials (`TDI Q1` Think, Draw and Infer) · `KC Q4` Keep the curiosity
  alive · `QA Q4` Questions and activities · `BQ Q1` The Big Questions at the start (all IN) · Science end set "Let Us Enhance Our Learning" is
  `EoC`, and its "Exploratory Projects" `EP`. Several blocks of one kind share initials.
- Four real rival options → `bucket: "exercise-mcq"`, `format: "mcq"`, `options`
  [{label,text}] A to D in PRINTED order, `answer`: the letter. Two or more right → `"msq"`,
  `answer`: `"A, C"`. Any other number of options → keep it `subjective` with the options in
  the stem. True/false and fill in the blank are `subjective`.
- `difficulty`: EASY, MODERATE or HARD for a student of THIS class.
- `groundedIn` (Science and Social Science, every row): `§ <heading>` exactly as printed in
  `npx tsx scripts/ncert/middle-check.ts <id> --anchors`, or `Fig. 5.2` / `Table 5.1`, then
  an EM DASH and what it says there. Several: separate with `;`. Pick the heading whose
  passage you actually used. Write the outline file first, since `--anchors` reads it. Anchors
  are lower case and may be cut or lose a letter ("let us think and re ect"): cite them as listed. If the chapter does not cover it and the answer is general
  knowledge, cite the closest heading and begin the note `outside:`.

## 4. Text rules

- Stem: the printed wording, printed mistakes included (say what is wrong in the solution).
  Fix only layout damage. If the stem points at something elsewhere ("the table above",
  "Example 3", "the previous question"), carry the needed data in `context` so the question
  stands alone. "In Fig. 5.26" becomes "In the figure"; never leave a figure number in.
- Maths in `\( … \)`, never `$`. In JSON every backslash is doubled. Units in `\text{}`.
- Tables: GFM pipe tables with the `|---|` row. Real line breaks via `\n` in JSON.
- Rupees: `₹`.
- Write both JSON files from ONE Python script, `scripts/ncert/out/<id>/gen.py`, using raw
  strings (`r"""..."""`) and `json.dump(..., ensure_ascii=False, indent=1)`. Put the
  arithmetic in it as `assert` lines. A fix is an edit to the script and a re-run. Create the
  script with the Write tool, never a shell heredoc.

**Solutions are for a child in this class.** Short sentences, everyday words.
- Maths: a line on the idea, then each step on its own line, then `**Answer:** …` in bold.
  Use only methods this class has met.
- Science and Social Science: the answer first, then two to four reasons or points. A
  comparison gets a table.
- Do the arithmetic with Python, twice, and check the answer in the original question.
- No em dashes or en dashes, no "NCERT", "the textbook", "this chapter", no notes about how
  you got it, no "answers may vary" alone: give one good answer, and say in a clause if
  others are fine.
- If a printed question is wrong or cannot be answered as set, say so in your report.

## 5. Figures: redraw, never copy

The book's pictures carry a copyright notice, so nothing is cropped from them. When a
question needs a figure, draw a clean one of your own as SVG:

- `scripts/ncert/data/figs/<id>/<slug>.svg`, and list it in `scripts/ncert/data/<id>.fig.json`:
  `[{ "ref": "ES 5.2 Q3", "file": "figs/c9Ma05/es-5-2-q3.svg" }]`. One figure may serve
  several refs (every sibling that needs it lists it).
- `viewBox="0 0 W H"` with W 320 to 640. White background. Black or dark lines 2 px, one or
  two soft fills at most. Text `font-family="Arial"` 16 px or larger. No `<image>`, no links.
- **Compute coordinates with Python**; angles, lengths, grid squares and graph points must be
  true to the question. Marks the question relies on (equal sides, right angle, labels,
  scale) must all be there. Nothing that gives the answer away.
- Draw the information, not the decoration: a boy beside a pole is a vertical line and a dot.
- Bar charts, pictographs, number lines, grids, dot patterns, circuits, ray diagrams, set-ups,
  simple maps drawn as schematics: yes. Photos, paintings, coins, real maps, faces: skip the
  question.
- If plain words carry it completely (a triangle with three given sides), put the words in the
  `context` and draw nothing. A table is typed, not drawn.
- An answer that asks to "draw" or "construct": give the steps in words. No answer figures.

Look at every drawn figure: the check below writes PNGs to `scripts/ncert/out/<id>-figs/`;
open each one and compare it with the page.

## 6. Finish

```
npx tsx scripts/ncert/middle-check.ts <id>
```

Fix the draft until it prints `CHECK OK`. Then walk the pages once more and tick off every
numbered question against your refs: each is a row or is in `skipped`.

Report in under 200 words: rows (mcq / written / solved), figures, skipped with reasons in
groups, anything printed wrong, anything you are not sure is right (name the refs).

## 7. Learned on the first run (2026-12-31)

- A WHOLE ref used as a prefix (`IT p.66 Q1`) takes NO space at its end: with one it matches nothing, and the row falls into the wrong section while every check passes.
- Two questions in one book with the same words need their own `context`: the bank refuses the second.
- Name an MCQ option by its letter A to D in the answer, never the book's (i) to (iv).
- No backslash before a quote mark in the JSON text itself.
- Seed the exam AND all three subjects before the first load (`seed-exam.ts`, `seed-subject.ts`).
- Load at most three chapters at once; the loader is safe to run again.
