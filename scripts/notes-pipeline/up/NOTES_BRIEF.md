# Board /notes (UP Board Class 12): the chapter agent's brief

One agent drafts the notes for ONE UP Board Class 12 chapter. **It reads and drafts; the main session
decides and writes.** Written 2026-12-18 (owner: "Start building up 12th board exam notes", UP Board
Class 12 first, English now, Hindi later).

**Read `scripts/notes-pipeline/cbse/NOTES_BRIEF.md` first and follow ALL of it** (hard limits,
"the pages are the existing subtopics", "every row is checked, every row is tagged", the per-chapter
steps, the tag map, the report, subject notes, text rules). This file lists only where UP differs,
and where the two disagree THIS file wins.

## What is different for UP

**Exam and names.** The DB exam is `UP Board Class 12`. `title` is "<chapter name>: UP Board Class
12 <Subject>". The tag map's `"exam"` is `"UP Board Class 12"`. Your task message gives the route
(`up-board-12-<subject>`), slug, page prefix, concept prefix and `<CONST>`.

**The model AND the content source** is the CBSE Class 12 notes chapter named in your task message
(`src/app/notes/cbse-12-<subject>/<slug>/_data/*`). UP Board sets its papers on the same NCERT book,
so that chapter is already the right depth, tone and shape: read its `chapter.ts` and every page
file before writing. **Do not copy it.** Two near-identical pages on one site hurt both in search,
and the UP paper is different. Write every definition, intuition, worked example, self-check,
practice rep and trap in your own words, with your own numbers and compounds, aimed at what the UP
paper asks (counted from YOUR dump). A standard fact or formula stays the same, of course; the
prose around it and every example must be new. Never reuse a CBSE slug or concept slug. Re-check
every fact against the NCERT PDF named in your task message.

**Every row is a board row.** The dump has only `BOARD <year>` rows, UP Board (UPMSP) papers 2023 to
2026, about seven different papers (series) a year on one pattern; repeats across series were
merged, so one row may stand for a question printed in more than one series. There are no textbook
rows: ignore the CBSE brief's textbook rules.

**There is NO official key.** UPMSP publishes no answer key and no marking scheme. Every MCQ key and
every model answer in the bank was written by us (each MCQ solved twice, blind). So:
- Solve EVERY MCQ yourself before looking at the star, and work EVERY numerical before reading its
  answer. List each difference with your working and confidence (HIGH / MED / LOW).
- Read every model answer's opening against the NCERT book, and the full answer of every row you
  feature or dispute. A wrong fact, a wrong number, an answer too thin for its marks, or one that
  answers a different question goes in the report with a corrected answer.
- A `**Note:**` in a solution about a misprint in the paper is deliberate: check it, do not remove it.
- A key or model-answer change is never yours to make: report it.

**The paper** (measured on the 2023 and 2026 papers; your dump's Q# column carries the printed
number, so check it against this). Questions are printed in Hindi and English; we store the English.
An assertion-reason item is rare. A long answer usually has an internal OR, and an OR may itself be
several small parts.
- **Chemistry (347), 70 marks:** Q1 six MCQs of 1 mark; Q2 and Q3 short answers of 2 marks (a part
  may split into two 1-mark halves); Q4 3 marks; Q5 4 marks; Q6 and Q7 long answers of 5 marks.
- **Physics (346), 70 marks:** Q1 six MCQs of 1 mark; Q2 six very short answers of 1 mark (a
  definition, a unit, a one-line reason); Q3 2 marks; Q4 and Q5 3 marks (numericals and short
  derivations); Q6 to Q9 long answers of 5 marks (a derivation, a labelled diagram, a numerical).
- **Mathematics (324), 100 marks:** Q1 five MCQs of 1 mark; Q2 five very short answers of 1 mark;
  Q3 and Q4 2 marks; Q5 and Q6 5 marks; Q7 to Q9 long answers of 8 marks.
- **Biology (348), 70 marks:** Q1 four MCQs of 1 mark; Q2 five very short answers of 1 mark; Q3 2
  marks; Q4 to Q6 3 marks; Q7 to Q9 long answers of 5 marks (often "with a labelled diagram").
- Worked examples are laid out as a full board answer, as the CBSE brief says (Given, Formula,
  Substitution with units, Answer with unit; reactions with their conditions).
- Teach the long-answer shape: a 5-mark answer is several named reactions, a derivation, or
  "explain with an example" in parts. Name in a trap where 5-mark answers lose marks.
- Assertion-reason: do NOT teach the four codes unless your dump has an assertion-reason row; if it
  does, teach the codes AS PRINTED in that row.

**Off-syllabus rows.** The 2023 and 2024 UP papers asked some topics the rationalised NCERT book
dropped. Same rule as the CBSE brief: teach it briefly, say in that concept which years asked it and
that the present NCERT book does not cover it. Do not drop the row.

**Counts and the intro.** The intro's first sentence states the bank fact: the total questions, all
from UP Board Class 12 papers of 2023 to 2026. `whyItMatters` gives the page's question count and
what the UP paper asked, with years. Count everything from the dump with a script.

**Featured questions.** Prefer a row from 2025 or 2026 when one fits as well as an older one, and a
row without a figure. Never feature a row you dispute.

**Scratch and output names** carry your prefix, as in the CBSE brief. Up to five agents write in
the same `generated-papers` folder at once, each on its own prefix: never open, edit or delete
another prefix's files. Keep tool output small: never `cat` a whole dump, read it in chunks of
about 150 lines.

Final message (short): the files written, pages and concepts, rows you dispute with one line each,
wrong model answers, refile candidates, and anything you are unsure of.

## UP Board Class 10 (2026-12-18)

The same rules, for `UP Board Class 10` Science (824) and Mathematics (822), 2025 and 2026 papers
(about seven series a year). Routes `up-board-10-science` and `up-board-10-maths`, page prefixes
`uts-<code>` and `utm-<code>`, concept prefixes `uts<code>` and `utm<code>`, consts `UT_SC_<CODE>`
and `UT_MA_<CODE>`, registered with `register.py up-science10 | up-maths10 <slug>` (chapter codes
as CBSE Class 10). **The model and content source is the CBSE Class 10 chapter**
(`src/app/notes/cbse-10-<subject>/<slug>/`), rewritten in your own words as above. The pages are
the DB subtopics, which carry CBSE Class 10's names. Written in the main session (owner: no agents).

**The paper** (measured on 2026 GJ and FV):
- **Science (824), 70 marks.** Part A: 20 MCQs of 1 mark, Q1-7 Physics, Q8-13 Chemistry, Q14-20
  Biology. Part B: three subsections in the same order; 2-mark short answers in pairs or threes
  (with a whole-question OR), "What happens when? Give equations only" items of 1 mark, a 4-mark
  answer ("differentiate between", structural formulas), and a 6-mark long answer with an OR
  ("describe the structure of the human heart with a diagram", "write an essay on human hormones").
- **Mathematics (822), 70 marks.** Section A: 20 MCQs of 1 mark. Section B: Q1 six parts of 2 marks
  (proofs of irrationality, a sector's area, a midpoint, a mean); Q2 six parts of 4 marks, attempt
  any five; Q3-Q5 one 6-mark question each with an OR (a word problem on a quadratic, a trigonometric
  identity, a combined solid).
- There is no assertion-reason item and no case-study set: do not teach either.
