# Exam twins: "Asked in NDA" under a board question

A line under a board question (`/board`, homework days) names the entrance past papers that asked
the same question, the same with new numbers, or a similar one; the chapter page counts them.
Table `exam_twins` (migration 0220), one row per settled pair. Page side:
`src/lib/crossExam/` (wording, paper names, loader) and `src/components/crossExam/ExamTwins.tsx`.

## The three kinds

| kind | means | the student sees |
|---|---|---|
| `exact` | the same question; only wording or format differ | Asked in NDA 2 2023 · same question |
| `numbers` | the same question with new numbers or another matrix, same steps | Asked in NDA 1 2019 · new numbers |
| `similar` | the same specific task, so one worked example teaches both | Similar to NDA 1 2024 (quiet grey line) |

"Similar" never counts as "asked" in the chapter count (owner, 2026-11-06). The full definitions,
with what does NOT count, are in `BRIEF.md`, the agents' contract.

## What the database refuses (0220's trigger)

A target that is not a past-paper question (`question_kind = 'pyq'`), two questions of one exam,
either question not PUBLIC. Readers see a link only while both questions are PUBLIC. A deleted
question takes its links with it. Writes are service-role only.

## Runbook

Words used below:
- A **plan** (`pairs/<exam>-<subject>-<board>.json`, e.g. `pairs/nda-maths-sb.json`) lists the
  **runs** for one exam subject against one board family.
- A **run** is one or more exam chapters against the board chapters that teach them. It is named
  by a slug (`nda-maths-circles`).
- A **settled file** (`data/<slug>-<date>.json`) is one finished pass over a run. It holds the
  pairs, plus `reviewed`: the id of every exam and board question that run read, matched or not.
- A **comparison** is one board question read against one exam question. A settled file has made
  every comparison between its `reviewed.board` and its `reviewed.targets`.

**No comparison is ever made twice.** `src/lib/crossExam/pending.ts` subtracts what the settled
files read from what the chapters hold now. After a new NDA paper is ingested, only its questions
are read, against every board question. After a new board paper, only its questions are read,
against every NDA question. The old papers are never read again.

### A. After any ingest (the usual case)

1. `npm run twins:pending`. For each run with comparisons still to make, it prints the work
   (e.g. `nda-maths-circles: 3 exam x 81 board`) and the prep command to run. "all N runs up to
   date" means there is nothing to do.
2. For each run listed, do **C. One run** below.
3. Run `npm run twins:pending` again. When both sides gained questions, a run comes in two parts:
   the new exam questions against every board question, then the old exam questions against the
   new board questions. prep does part 1; commit it, then prep the same run again for part 2.

A question moved into a chapter counts as new. A question deleted, made PRIVATE or moved out takes
its links with it (0220), and nothing is re-read for it.

### B. Mapping a new exam or subject (the first time)

1. **Write the plan.** The syllabus map says which book sections teach each exam subtopic
   (`scripts/syllabus/data/<subject>-<exam>-rulings.json`, `coveredBy`); NEET has none yet, so
   match chapters by name. Use the bank's chapter names, which are not always the spine's. When one
   board chapter teaches several exam chapters, put them in ONE run, so each board question is read
   once against all of them. In the plan's `note`, list the exam chapters with no board chapter and
   so not run (for NDA Maths: Binary Numbers, Quadratic Equations, Height & Distance; the last two
   are Class 10 topics).
2. For Chemistry or Biology, pilot one chapter first: "numbers" and "same question" need their own
   meaning there (see Scaling below).
3. `npm run twins:pending -- scripts/cross-exam/pairs/<plan>.json` lists every run as "never run".
   Do **C** for each.

### C. One run, start to finish

1. **Prepare.**
   `npx tsx scripts/cross-exam/prep.ts --plan=scripts/cross-exam/pairs/<plan>.json --run=<slug>`
   This writes the same evidence to `generated-papers/cross-exam/<slug>-a` and `-b` (the two
   passes): `evidence/target.md`, `evidence/board-<n>.md` (about 135 board questions per slice;
   `--slices=N` to change) and `evidence/ids.json`, which records what the run read. It refuses to
   overwrite a folder that already holds agent drafts; pass `--force` to start over.
2. **Agents.** There is one agent per slice per pass, so 2 slices means 4 agents, at most 3 running
   at once (owner rule). Pass A and pass B never see each other's work. Brief each agent: "read
   scripts/cross-exam/BRIEF.md and follow it; your run dir is generated-papers/cross-exam/<slug>-a
   (or -b), you are slice N; keep tool output small". Each writes `out/board-<n>.json`, and each
   draft must pass `npx tsx scripts/cross-exam/validate.ts generated-papers/cross-exam/<slug>-a <n>`.
3. **Review sheet.** `npx tsx scripts/cross-exam/settle.ts scripts/cross-exam/pairs/<plan>.json <slug>`
   accepts the pairs both passes marked firm with the same kind, and drops pairs only ever marked
   "unsure". The rest go to `generated-papers/cross-exam/<slug>-review.md`, numbered and grouped
   under their exam question. These are the firm pairs only one pass found, and the pairs the
   passes labelled differently.
4. **Decide (main session).** Read each item: the board question and the exam question in full,
   and the source paper when the stored text looks wrong. Answer in
   `generated-papers/cross-exam/<slug>-decisions.json`: `{ "1": "numbers", "2": "reject", ... }`,
   choosing from exact, numbers, similar or reject, and answering every item. Use the calls in **D**.
5. **Settle.** Run the same settle command with `--write`. This writes
   `scripts/cross-exam/data/<slug>-<today>.json`; a second run of the same slug that day gets
   `-2`, `-3` and so on. A run that matched nothing is still written: what it read must count as
   read.
6. **Commit.** `npx tsx scripts/cross-exam/commit.ts <slug>-<date>` is a dry run: it checks every
   rule and counts the change. Add `--apply` to write it. The file is the record of its run:
   re-running writes nothing new, and a pair removed from the file is removed from the table.
   Then commit the file in git (`feat: NDA <chapter> exam twins`). An earlier run's file is never
   edited by a later run.
7. **Update the record.** Add the run's row to "Runs so far" below, and the totals line.
8. **Check the page.** The `/board` chapter shows the count in its header box. Pages are cached for
   a day, so a live page shows new links the next day, or after a deploy.

### D. Calls made while settling (NDA Maths, 2026-11-06)

Rules that came up again and again. Apply them the same way, so a chapter's counts mean the same
thing as the last one's.
- **Doubt goes to the weaker kind.** Decide each pair on its own reading; when still unsure
  between numbers and similar, choose similar: a false "Asked in NDA" line is worse than an
  understated one.
- **A multi-part board item that prints the exam's single ask is numbers.** A book question asks
  for "(i) axes (ii) foci (iii) eccentricity ..." and the exam asks only for the distance between
  the foci: if the part the exam asks is printed in the board question, it is numbers; if the exam
  asks something the board question never prints, it is similar.
- **Probability: the experiment decides.** When the probability is given outright ("a ship sinks
  with probability 1/5"), the setting is only a label, so a change of setting is still numbers.
  When it is worked out from the experiment (coins, dice, cards, balls), a different experiment is
  similar, however alike the counting.
- **One step of the exam question is not a match.** A board question that does only one step of
  what the exam question needs (finding the foci, when the exam needs a tangent at a focus) is
  rejected, not "similar".
- **A wrong stored question is fixed in the bank, not worked around.** Check it against the printed
  paper, correct it in place (an MCQ's `content_hash` does not include its passage), and judge the
  pair on the corrected text. Example: NDA 1 2025 Q91-92 had the passage
  sin⁻¹((x − 4x³)/27) where the paper prints sin⁻¹(x − 4x³/27); fixed 2026-11-06.

Added while settling NDA Maths against CBSE (2026-11-10):
- **A group is matched by its specific feature, never by its topic.** Some NDA questions draw a
  board question from every exercise of a chapter ("order and degree of a DE", "derivative of one
  function with respect to another", "absolute max/min on a closed interval"). Keep a pair only when
  both questions share the feature the NDA question turns on: a lower derivative raised above the
  highest one; the curvature form; inverse-trig with respect to inverse-trig, aᵘ with respect to uᵃ,
  f(u) with respect to u; cos 2x + x on a closed interval. The State Board runs did this; check one
  of them before settling a big group.
- **Both passes can share an over-broad group, and then settle accepts it unread.** After
  `settle.ts --write`, count the accepted pairs per NDA question; any question with 6+ pairs is
  read against the rule above, and pairs that fail it are removed from the settled file before
  `commit.ts`. Differential Equations lost 51 such pairs this way, Limits & Differentiation 11.
- **Bayes and total probability: the situation decides, like any word problem.** A different
  situation (HIV test against a building collapse) is similar even when every probability is given;
  numbers only when the situation is the same (managers and a scheme against managers and a bonus).
- **A board question that is one statement of a multi-statement NDA question is similar**, with the
  statement named in `why`; when the board answer is the whole of what NDA asks, use the stronger
  kind.

Added for Physics (NDA Physics against the State Board, Classes 10-12, 2026-12-03). Most of NDA
Physics is one-fact questions ("twinkling of stars is due to"), so the kinds read like this:
- **exact** for a fact: the board question asks the same thing and its answer is the NDA answer,
  in any format ("What is the reason for twinkling of stars?" against "Twinkling of stars is due
  to atmospheric ___"). A part of a longer board question that asks it counts, as in Maths
  ("Explain the formation of a primary rainbow" against NDA's statements on the primary rainbow).
- **numbers**: a calculation with the same ask and other values (power of a lens of focal length
  20 cm against 50 cm; a concave lens against a convex one is still numbers). A match-the-columns
  of the same pairs with one item more or less is numbers.
- **similar**: the board question explains or lists the phenomenon the NDA question names, but asks
  it another way ("A rainbow is the combined effect of refraction, dispersion and total internal
  reflection. Explain." against "A rainbow is produced due to ___"); or the same calculation
  with a different ask (lenses in contact: total power against focal length of the combination).
- **A one-formula question turned round is no match.** Power from focal length against focal length
  from power, refractive index from speed against speed from refractive index: the one line you
  would write is the formula, which is a topic. The same formula asked the same way is numbers.
- **A definition is no match for a calculation or a property** ("define focal power" against "power
  of a lens of focal length 25 cm"; "define relative refractive index" against a speed ratio).
- **The same cause of a different phenomenon is no match** (stars look higher than they are, and
  the Sun is seen before sunrise: both atmospheric refraction, different questions).

Read alone by the main session (owner, 2026-12-03: no agents): `prep.ts --single` writes only the
`-a` folder, the session writes its verdicts as that pass's drafts, and `settle.ts --single`
accepts its firm pairs and lists its "unsure" ones for a second look.

Added for Chemistry and Biology (NDA against MH Class 9 Science and Technology, 2026-12-03; pilots
Acids, Bases and Salts and plant and animal tissues). Nearly all NDA Chemistry and Biology is
one-fact questions, so the Physics reading carries over, with these settled by the pilots:
- **exact**: the board answer states the NDA answer, even when the board asks for more (a table of
  acids by basicity whose tribasic row is phosphoric acid, against "which is a tribasic acid?"; a
  table of hormones whose thyroid row says thyroxine controls metabolism). Check the board
  ANSWER in the data file before calling it exact: the evidence shows only the question.
- **numbers** is rare: NDA asks almost no Class 9 sums. The two found are molar mass and mass of
  n moles (Measurement of Matter). The Class 9 concentration and pH sums have no NDA twin.
- **similar**: the board answer carries the fact as one line of a longer note or a reason in an
  odd-one-out, or answers one statement of an NDA set. An odd-one-out whose justification names
  the fact (no water of crystallisation in common salt) is similar, not exact: its task is
  sorting.
- **NDA files facts under other chapters than the board does.** Lime water sits under Chemical
  Reactions, hard water under Hydrogen and Water, radioactive isotopes under Atomic Structure,
  and biogas under both Chemistry in Everyday Life and Biology's Ecology. Read the NDA chapter
  list for each board chapter's facts before fixing a run's targets, not the chapter names.

### E. What this does not cover

- **A question whose wording is corrected after a run.** Its pairs were judged on the old text and
  are not re-read automatically. When a correction changes what the question asks, re-read its
  pairs by hand: edit the settled file of the run that made them and commit it again.
- **A change to the plan.** A board chapter added to a run shows up in `twins:pending` as new
  work, so nothing extra is needed. A board chapter removed from a run keeps its old pairs until
  they are removed from the settled files by hand.

### F. Cleanup

The working folders (`generated-papers/cross-exam/<slug>-a`, `-b`, the review sheets and the
decisions files) are only needed until the run is committed. Delete them after the push, as the
owner's cleanup rule asks. The settled files in `data/` are the permanent record, and
`twins:pending` reads only them.

### G. Student handout for one chapter (Word)

When the owner asks for "the questions from <book chapter> that appeared in NDA" as a Word file
for students:

```sh
npm run twins:handout -- --chapter=<board chapter uuid> --chapter-no=<printed chapter number> --out=<file.docx> [--topic=<word>]
```

Run it from the main checkout (it reads `.env.local` for a read-only service-role query). It
reads only settled `exam_twins` pairs, so a chapter must have been through a run first; one with
no pairs, or pairs into more than one exam, stops with a message. `--topic` overrides the word in
"a large part of NDA <topic>" (default: the chapter name, part number dropped, lower case).

**The format is the owner's edit of 2026-12-03** (MH SB XI Trigonometry - II): a centred title and
subtitle, the counts, the three labels, a "How to use" line, then one table per topic in book
order (Book question · Question · Asked in NDA). The owner REMOVED the exact-match list, the NDA
questions in full, the "not in this chapter" note and the answer key, so they stay out. A4, 0.5"
margins, PYQ Vault footer. Order, labels and counts are the pure model in
`src/lib/crossExam/handout.ts` (`tests/cross-exam-handout.test.ts`): `section_seq` numbers book
SECTIONS, not questions, so rows sort by section, then question number, then roman sub-part.

Check the file before sending it: open it in Word (or export it to PDF) and look at the pages.

## Scaling (owner, 2026-11-06)

Full mapping (NDA, MHT-CET, JEE, NEET against CBSE and State Board, Class 11 and 12) is about
72,000 board-question-by-exam comparisons and about 33,000 proposed pairs: too many for the main
session to read each. Order: finish NDA Maths, then the other exams. Chemistry and Biology get a
one-chapter pilot each first: "numbers" and "same question" need their own definitions there (NEET
Biology tests NCERT facts), and the calibration below is for Maths only.

### Calibration (2026-11-06, NDA Matrices, `calibrate.ts`)

Two independent passes (A, B: 3 agents each, same BRIEF, no access to the settled file), scored
against the hand-settled run:

| | firm pairs | precision vs the settled set | recall |
|---|---|---|---|
| pass A | 128 | 93.8% | 67.8% |
| pass B | 124 | 97.6% | 68.4% |
| firm in BOTH (any kind) | 113 | 98.2% | 60.8% |

The 9 firm pairs outside the settled set were read: **all 9 are real matches the pilot missed**
(added to the run). So a pair that EITHER pass marks firm was right every time here (139 of 139).
What the passes miss is almost only "similar" (32 of the 34 settled pairs neither raised): boundary
cases like a 2x2 "is it invertible" vs a 3x3 statement question. **The kind is the weak point:** the
passes disagreed on it for 31 of the 113; taking the weaker kind gave 1 false "Asked" line but
understated 26 real "new numbers" matches as "similar".

**The method, from this:**
1. Two passes per slice.
2. Firm in both, same kind: accept as is.
3. Firm in both, kinds differ: the main session picks the kind (reads the pair).
4. Firm in one pass only: the main session reads it (all 26 were right here; keep reading until
   another subject confirms that).
5. Unsure only: drop. No sweep of unmatched exam questions (what it finds is "similar").

Here that is 57 pairs read instead of 185, about 70% less. Cost: about 190,000 agent tokens per
slice of about 135 board questions, so about 1.2 million per pass pair for a 400-question chapter.

## Runs so far

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-maths-application-of-derivatives-2026-11-06` | Application of Derivatives | HSC XII Application of Derivatives | 97 (3 exact, 38 numbers, 56 similar) | 49 | 22 (12 exact or numbers) |
| `nda-maths-binomial-distribution-2026-11-06` | Binomial Distribution | HSC XII Binomial Distribution | 185 (1 exact, 112 numbers, 72 similar) | 77 | 25 (23 exact or numbers) |
| `nda-maths-binomial-theorem-2026-11-06` | Binomial Theorem | SB XI Binomial Theorem | 70 (7 exact, 29 numbers, 34 similar) | 53 | 16 (13 exact or numbers) |
| `nda-maths-circles-2026-11-06` | Circles | SB XI Circle | 33 (0 exact, 15 numbers, 18 similar) | 24 | 13 (6 exact or numbers) |
| `nda-maths-complex-numbers-2026-11-06` | Complex Numbers | SB XI Complex Numbers | 109 (1 exact, 44 numbers, 64 similar) | 77 | 27 (14 exact or numbers) |
| `nda-maths-conics-2026-11-06` | Conics | SB XI Conic Sections | 59 (2 exact, 21 numbers, 36 similar) | 45 | 11 (8 exact or numbers) |
| `nda-maths-definite-integration-2026-11-06` | Definite Integration, Applications of Integration | HSC XII Definite Integration, HSC XII Application of Definite Integration | 144 (2 exact, 32 numbers, 110 similar) | 75 | 39 (12 exact or numbers) |
| `nda-maths-differential-equations-2026-11-06` | Differential Equations | HSC XII Differential Equations | 145 (6 exact, 42 numbers, 97 similar) | 84 | 40 (24 exact or numbers) |
| `nda-maths-differentiation-2026-11-06` | Differentiation | HSC XII Differentiation, SB XI Differentiation | 140 (4 exact, 15 numbers, 121 similar) | 123 | 34 (11 exact or numbers) |
| `nda-maths-functions-2026-11-06` | Functions, Logarithms | SB XI Functions | 58 (3 exact, 16 numbers, 39 similar) | 49 | 30 (10 exact or numbers) |
| `nda-maths-indefinite-integration-2026-11-06` | Indefinite Integration | HSC XII Indefinite Integration | 97 (2 exact, 39 numbers, 56 similar) | 74 | 30 (17 exact or numbers) |
| `nda-maths-limits-continuity-2026-11-06` | Limits & Continuity | SB XI Limits, SB XI Continuity | 157 (3 exact, 28 numbers, 126 similar) | 124 | 43 (13 exact or numbers) |
| `nda-maths-linear-inequalities-2026-11-06` | Linear Inequalities | HSC XII Linear Programming | 6 (0 exact, 0 numbers, 6 similar) | 6 | 2 (0 exact or numbers) |
| `nda-maths-lines-2026-11-06` | Lines | SB XI Straight Line | 113 (0 exact, 27 numbers, 86 similar) | 58 | 35 (13 exact or numbers) |
| `nda-maths-matrices-2026-11-06` | Matrices & Determinants | SB XI Determinants and Matrices, HSC XII Matrices | 186 (8 exact, 74 numbers, 104 similar) | 143 | 62 (26 exact or numbers) |
| `nda-maths-permutation-combination-2026-11-06` | Permutation & Combination | SB XI Permutations and Combination | 130 (2 exact, 59 numbers, 69 similar) | 86 | 46 (26 exact or numbers) |
| `nda-maths-probability-2026-11-06` | Probability | SB XI Probability | 244 (2 exact, 33 numbers, 209 similar) | 107 | 72 (25 exact or numbers) |
| `nda-maths-sequence-series-2026-11-06` | Sequence & Series | SB XI Sequences and Series | 45 (1 exact, 23 numbers, 21 similar) | 40 | 13 (5 exact or numbers) |
| `nda-maths-sets-relations-2026-11-06` | Sets & Relations | SB XI Sets and Relations | 25 (1 exact, 7 numbers, 17 similar) | 21 | 18 (7 exact or numbers) |
| `nda-maths-statistics-2026-11-06` | Statistics | SB XI Measures of Dispersion | 37 (0 exact, 24 numbers, 13 similar) | 31 | 14 (7 exact or numbers) |
| `nda-maths-trigonometry-2026-11-06` | Trigonometric Identities, Trigonometric Equations, Inverse Trigonometry, Properties of Triangle | SB XI Trigonometry - I, SB XI Trigonometry - II, HSC XII Trigonometric Functions | 282 (22 exact, 59 numbers, 201 similar) | 173 | 96 (39 exact or numbers) |
| `nda-maths-vectors-3d-2026-11-06` | Vectors, 3D Geometry | HSC XII Vectors, HSC XII Line and Planes | 257 (7 exact, 107 numbers, 143 similar) | 181 | 82 (46 exact or numbers) |

**NDA Mathematics, all 22 runs (2026-11-06):** 2,619 pairs (77 exact, 844 numbers, 1,698 similar) linking 1,700 board questions to 770 of NDA's 2,280 PUBLIC Maths questions (34%). **357 (16%) were asked as a board question, exact or with new numbers.** Three NDA chapters have no State Board chapter and were not run: Binary Numbers (14), Quadratic Equations (67), Height & Distance (26). Weakest by share: Statistics (14 of 165), Sequence & Series (13 of 93), Functions (26 of 115): NDA asks shortcuts and properties there, the books drill computation.

### NDA Mathematics against CBSE (plan `pairs/nda-maths-cbse.json`, 2026-11-10)

CBSE Class 11 and 12 (NCERT exercises, plus the CBSE Class 12 board papers 2022-2026), mapped from the syllabus rulings' `ncert.coveredBy`. Same method; the Matrices pilot first (two passes agreed on the kind for 86% of the pairs both found, against 73% on the State Board calibration; 72 of the 76 one-pass pairs kept).

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-maths-cbse-application-of-derivatives-2026-11-10` | Application of Derivatives | CBSE XII Application of Derivatives | 133 (5 exact, 48 numbers, 80 similar) | 89 | 50 (28 exact or numbers) |
| `nda-maths-cbse-complex-numbers-2026-11-10` | Complex Numbers | CBSE XI Complex Numbers and Quadratic Equations | 8 (2 exact, 1 numbers, 5 similar) | 5 | 8 (3 exact or numbers) |
| `nda-maths-cbse-conics-2026-11-10` | Circles, Conics | CBSE XI Conic Sections | 56 (1 exact, 17 numbers, 38 similar) | 44 | 13 (5 exact or numbers) |
| `nda-maths-cbse-differential-equations-2026-11-10` | Differential Equations | CBSE XII Differential Equations | 172 (13 exact, 37 numbers, 122 similar) | 92 | 37 (17 exact or numbers) |
| `nda-maths-cbse-integration-2026-11-10` | Indefinite Integration, Definite Integration, Applications of Integration | CBSE XII Integrals, CBSE XII Application of Integrals | 363 (14 exact, 70 numbers, 279 similar) | 209 | 83 (44 exact or numbers) |
| `nda-maths-cbse-inverse-trig-2026-11-10` | Inverse Trigonometry | CBSE XII Inverse Trigonometric Functions | 34 (2 exact, 10 numbers, 22 similar) | 26 | 11 (7 exact or numbers) |
| `nda-maths-cbse-limits-differentiation-2026-11-10` | Limits & Continuity, Differentiation, Logarithms | CBSE XI Limits and Derivatives, CBSE XII Continuity and Differentiability | 278 (3 exact, 45 numbers, 230 similar) | 163 | 91 (32 exact or numbers) |
| `nda-maths-cbse-linear-inequalities-2026-11-10` | Linear Inequalities | CBSE XI Linear Inequalities, CBSE XII Linear Programming | 1 (0 exact, 0 numbers, 1 similar) | 1 | 1 (0 exact or numbers) |
| `nda-maths-cbse-lines-2026-11-10` | Lines | CBSE XI Straight Lines | 51 (2 exact, 20 numbers, 29 similar) | 33 | 35 (17 exact or numbers) |
| `nda-maths-cbse-matrices-2026-11-10` | Matrices & Determinants | CBSE XII Matrices, CBSE XII Determinants | 234 (10 exact, 70 numbers, 154 similar) | 166 | 74 (27 exact or numbers) |
| `nda-maths-cbse-pc-binomial-2026-11-10` | Permutation & Combination, Binomial Theorem | CBSE XI Permutations and Combinations, CBSE XI Binomial Theorem | 68 (1 exact, 28 numbers, 39 similar) | 45 | 32 (18 exact or numbers) |
| `nda-maths-cbse-probability-2026-11-10` | Probability, Binomial Distribution | CBSE XI Probability, CBSE XII Probability | 323 (5 exact, 101 numbers, 217 similar) | 170 | 82 (44 exact or numbers) |
| `nda-maths-cbse-sequence-series-2026-11-10` | Sequence & Series | CBSE XI Sequences and Series | 19 (0 exact, 7 numbers, 12 similar) | 17 | 10 (4 exact or numbers) |
| `nda-maths-cbse-sets-functions-2026-11-10` | Sets & Relations, Functions | CBSE XI Sets, CBSE XI Relations and Functions, CBSE XII Relations and Functions | 116 (4 exact, 20 numbers, 92 similar) | 104 | 46 (17 exact or numbers) |
| `nda-maths-cbse-statistics-2026-11-10` | Statistics | CBSE XI Statistics | 63 (1 exact, 40 numbers, 22 similar) | 31 | 26 (16 exact or numbers) |
| `nda-maths-cbse-trigonometry-2026-11-10` | Trigonometric Identities, Properties of Triangle | CBSE XI Trigonometric Functions | 62 (0 exact, 4 numbers, 58 similar) | 32 | 23 (4 exact or numbers) |
| `nda-maths-cbse-vectors-3d-2026-11-10` | Vectors, 3D Geometry | CBSE XI Introduction to Three Dimensional Geometry, CBSE XII Vector Algebra, CBSE XII Three Dimensional Geometry | 301 (20 exact, 116 numbers, 165 similar) | 210 | 83 (54 exact or numbers) |

`nda-maths-cbse-pc-binomial-2026-12-04` read the one Binomial Theorem question NDA added after the
runs above against the same CBSE chapters: no twin.

**NDA Mathematics against CBSE, all 17 runs (2026-11-10):** 2,282 pairs (83 exact, 634 numbers, 1,565 similar) linking 1,437 CBSE questions to 705 of NDA's 2,280 PUBLIC Maths questions (31%); **337 (15%) were asked as a CBSE question, exact or with new numbers.** The CBSE board papers (1,766 of the 4,349 questions read) give 36 of the 83 exact pairs, about their share (CBSE 2026 printed NDA 1 2025's A² − 4A on the same matrix). Not run: Binary Numbers, Trigonometric Equations and Quadratic Equations (the rationalised NCERT books carry neither), Height & Distance (Class 10). Thin by design: Sequence & Series (the rationalised Class 11 book has no arithmetic progressions) and Linear Inequalities (1 pair). **Both boards together: 1,029 of 2,280 NDA Maths questions (45%) have a twin, 544 (24%) exact or with new numbers.** Next candidates: a Class 10 plan (Quadratic Equations, Height & Distance and arithmetic progressions sit in CBSE 10 and SSC 10).

Pilot method: 3 agents, then the main session read all 185 proposed pairs: kept all 163 firm
matches (3 re-labelled numbers -> similar), settled the 22 unsure (12 kept, 10 rejected), added 2
missed pairs. The calibration then added 9 more and moved one numbers -> similar (a matrix that is
its own inverse). What NDA asks that the board books do not drill: property shortcuts (|adj A|,
det(kA), cyclic determinants, triangle-trig determinants, counting matrices).

### NDA Physics against the State Board (plan `pairs/nda-physics-sb.json`, 2026-12-03)

MH State Board Class 10 (Science and Technology I and II), Class 11 and Class 12, mapped from the
syllabus rulings' `stateBoard.coveredBy` plus four chapters added by the owner (see the plan's
note). Read by the main session alone, one pass, no agents (owner); Optics first as the pilot.
MH State Board Class 9 Science and Technology (ingested 2026-12-03) was added the same day as
five `-2` runs (gravitation `-3`), matched by chapter name; only the new Class 9 questions were read.

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-physics-optics-2026-12-03` | Light and Optics | SB XI Optics, SSC X Refraction of Light, Lenses, Reflection of Light | 104 (20 exact, 21 numbers, 63 similar) | 60 | 46 (19 exact or numbers) |
| `nda-physics-em-spectrum-2026-12-03` | Light and Optics | SB XI Electromagnetic Waves and Communication System | 9 (1 exact, 0 numbers, 8 similar) | 6 | 7 (1 exact or numbers) |
| `nda-physics-electricity-2026-12-03` | Electricity and Magnetism, Units | SB XI Electric Current, Electrostatics, Magnetism; HSC XII Current Electricity, Electrostatics, Magnetic Fields due to Electric Current, Magnetic Materials, Electromagnetic Induction; SSC X Effects of Electric Current, Current Electricity | 85 (17 exact, 9 numbers, 59 similar) | 64 | 68 (21 exact or numbers) |
| `nda-physics-mechanics-2026-12-03` | Kinematics, Laws of Motion, Work Energy and Power, Units | SB XI Mathematical Methods, Motion in a Plane, Laws of Motion, Mechanical Properties of Solids; HSC XII Rotational Dynamics | 67 (3 exact, 9 numbers, 55 similar) | 47 | 63 (12 exact or numbers) |
| `nda-physics-waves-modern-2026-12-03` | Oscillations and Waves, Sound, Modern Physics | SB XI Sound, Electromagnetic Waves; HSC XII Oscillations, Superposition of Waves, Dual Nature, Structure of Atoms and Nuclei | 52 (11 exact, 3 numbers, 38 similar) | 38 | 40 (12 exact or numbers) |
| `nda-physics-heat-2026-12-03` | Heat and Thermodynamics | SB XI Thermal Properties of Matter; HSC XII Thermodynamics, Kinetic Theory of Gases and Radiation; SSC X Heat | 29 (2 exact, 1 numbers, 26 similar) | 20 | 25 (3 exact or numbers) |
| `nda-physics-gravitation-2026-12-03` (+ `-2`) | Gravitation, Astronomy, Units | SB XI Gravitation; SSC X Gravitation, Space Missions | 37 (3 exact, 13 numbers, 21 similar) | 34 | 13 (8 exact or numbers) |
| `nda-physics-fluids-2026-12-03` | Fluid Mechanics and Properties of Matter | HSC XII Mechanical Properties of Fluids | 8 (0 exact, 1 numbers, 7 similar) | 5 | 5 (1 exact or numbers) |
| `nda-physics-units-2026-12-03` | Units, Measurement and Dimensions | SB XI Units and Measurements | 4 (3 exact, 0 numbers, 1 similar) | 2 | 4 (3 exact or numbers) |
| `nda-physics-energy-2026-12-03` | Energy Sources | SSC X Towards Green Energy | 1 (0 exact, 0 numbers, 1 similar) | 1 | 1 (0 exact or numbers) |
| `nda-physics-optics-2026-12-03-2` | Light and Optics | IX Reflection of Light, Observing Space: Telescopes | 16 (1 exact, 0 numbers, 15 similar) | 7 | 14 (1 exact or numbers) |
| `nda-physics-electricity-2026-12-03-2` | Electricity and Magnetism, Units | IX Current Electricity | 7 (1 exact, 0 numbers, 6 similar) | 6 | 7 (1 exact or numbers) |
| `nda-physics-mechanics-2026-12-03-2` | Kinematics, Laws of Motion, Work Energy and Power, Units | IX Laws of Motion, Work and Energy | 16 (1 exact, 5 numbers, 10 similar) | 15 | 14 (5 exact or numbers) |
| `nda-physics-waves-modern-2026-12-03-2` | Oscillations and Waves, Sound, Modern Physics | IX Study of Sound | 11 (4 exact, 0 numbers, 7 similar) | 6 | 11 (4 exact or numbers) |
| `nda-physics-gravitation-2026-12-03-3` | Gravitation, Astronomy, Units | IX Observing Space: Telescopes | 0 | 0 | 0 |

**NDA Physics, all runs (2026-12-03):** 446 pairs (67 exact, 62 numbers, 317 similar), 50 of
them from Class 9. 291 of NDA's 473 PUBLIC Physics questions (62%) now have a twin (271 before
Class 9). Where the books stop: Class 9 covers motion, work and energy, sound, mirrors and
simple circuits, but not buoyancy and relative density (0/16; MH teaches it in Class 8), inertia
questions about everyday objects, or evaporation and boiling; the
human eye (taught in CBSE Class 10, run below), and static charge and
lightning (Class 8). Scientists, acronyms and astronomy have no board chapter at all.

### NDA Physics against CBSE Class 10 (plan `pairs/nda-physics-cbse.json`, 2026-12-03)

The two light chapters of NCERT Class 10 Science (the CBSE board papers and textbook questions on
them), read against NDA Light and Optics in one run so each board question is read once. Read by
the main session alone, no agents (owner). The rest of CBSE Classes 10-12 followed on 2026-12-04
(below).

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-physics-cbse-light-2026-12-03` | Light and Optics | X Light: Reflection and Refraction, The Human Eye and the Colourful World | 64 (37 exact, 8 numbers, 19 similar) | 55 | 42 (28 exact or numbers) |

Most of those 42 already had a State Board twin: NDA Physics with any twin went 291 to 298 of 473
(63%). What CBSE adds is firmness: 37 of its 64 pairs are exact, against 20 of 104 in the State
Board optics run.

### NDA Chemistry against MH Class 9 (plan `pairs/nda-chemistry-sb.json`, 2026-12-03)

MH State Board Class 9 Science and Technology (Classes 10-12 follow below; NCERT not run yet). Matched by
chapter and subtopic name (see the plan's note); read by the main session alone, no agents
(owner); Acids, Bases and Salts first as the pilot.

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-chemistry-acids-2026-12-03` | Acids, Bases and Salts, Chemical Reactions | IX Acids, Bases and Salts | 13 (3 exact, 0 numbers, 10 similar) | 11 | 11 (3 exact or numbers) |
| `nda-chemistry-matter-2026-12-03` | Mole Concept, Atomic Structure, Chemical Bonding | IX Measurement of Matter | 7 (1 exact, 2 numbers, 4 similar) | 7 | 6 (3 exact or numbers) |
| `nda-chemistry-carbon-2026-12-03` (+ `-2`) | Carbon and Its Compounds, Industrial and Applied Chemistry, Chemical Reactions; Chemistry in Everyday Life in `-2` | IX Carbon: An Important Element | 19 (3 exact, 0 numbers, 16 similar) | 11 | 17 (3 exact or numbers) |
| `nda-chemistry-substances-2026-12-03` | Chemistry in Everyday Life, Industrial and Applied Chemistry, Acids, Bases and Salts, Carbon and Its Compounds, Hydrogen and Water, Atomic Structure | IX Substances in Common Use | 17 (4 exact, 0 numbers, 13 similar) | 10 | 13 (2 exact or numbers) |

**NDA Chemistry (2026-12-03):** 56 pairs (11 exact, 2 numbers, 43 similar); 47 of NDA's 277
PUBLIC Chemistry questions (17%) have a Class 9 twin. Class 9 does not reach redox and oxidation
numbers, reaction types, isoelectronic species, cement, glass, paints or fertilisers: those are
for the Class 10-12 runs.

### NDA Chemistry against MH Classes 10-12 (same plan, 2026-12-03)

SSC Class 10 Science and Technology I, State Board Class 11 and HSC Class 12 Chemistry, matched by
chapter name; same method, one pass, no agents (owner). Six runs, one per group of NDA chapters.

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-chemistry-sb-acids-2026-12-03` | Acids, Bases and Salts, Hydrogen and Water, Mole Concept and Stoichiometry, Chemical Reactions, Industrial and Applied Chemistry, Carbon and Its Compounds | SSC X Acids, Bases and Salts, Environmental Pollution; HSC XII Ionic Equilibria; SB XI Introduction to Analytical Chemistry | 15 (2 exact, 0 numbers, 13 similar) | 14 | 13 (2 exact or numbers) |
| `nda-chemistry-sb-structure-2026-12-03` | Atomic Structure and Periodic Classification, Mole Concept and Stoichiometry, Chemical Bonding, Matter and Its States | SB XI Some Basic Concepts, Structure of Atom, Modern Periodic Table, Chemical Bonding, Nuclear Chemistry and Radioactivity; SSC X Periodic Classification | 35 (11 exact, 7 numbers, 17 similar) | 28 | 25 (14 exact or numbers) |
| `nda-chemistry-sb-reactions-2026-12-03` | Chemical Reactions, Metals and Non-Metals, Matter and Its States | SB XI Redox Reactions, Chemical Equilibrium; SSC X Chemical Reactions and Equations; HSC XII Chemical Thermodynamics, Electrochemistry | 23 (9 exact, 0 numbers, 14 similar) | 21 | 17 (6 exact or numbers) |
| `nda-chemistry-sb-elements-2026-12-03` | Metals and Non-Metals, Industrial and Applied Chemistry, Acids, Bases and Salts, Hydrogen and Water, Carbon and Its Compounds, Chemistry in Everyday Life, Atomic Structure and Periodic Classification, Chemical Reactions | SB XI Group 1 and 2, Group 13-15; HSC XII Groups 16-18, Transition and Inner Transition; SSC X Metallurgy | 38 (11 exact, 0 numbers, 27 similar) | 31 | 30 (9 exact or numbers) |
| `nda-chemistry-sb-organic-2026-12-03` | Carbon and Its Compounds, Chemistry in Everyday Life, Industrial and Applied Chemistry | SB XI Basic Principles of Organic Chemistry, Hydrocarbons; HSC XII Alcohols, Phenols and Ethers, Coordination Compounds; SSC X Carbon Compounds | 10 (5 exact, 1 numbers, 4 similar) | 9 | 8 (5 exact or numbers) |
| `nda-chemistry-sb-matter-2026-12-03` | Matter and Its States, Hydrogen and Water, Chemistry in Everyday Life, Carbon and Its Compounds, Practical Chemistry, Industrial and Applied Chemistry, Metals and Non-Metals | SB XI States of Matter, Adsorption and Colloids, Some Analytical Techniques, Chemistry in Everyday Life, Introduction to Analytical Chemistry; HSC XII Solutions, Solid State | 11 (1 exact, 1 numbers, 9 similar) | 11 | 11 (2 exact or numbers) |

**NDA Chemistry, all runs (2026-12-03):** 188 pairs (50 exact, 11 numbers, 127 similar). 127 of
NDA's 277 PUBLIC Chemistry questions (46%) now have a twin, 44 of them exact or numbers (47 with
Class 9 alone). Still bare: cement, glass, paints, fertilisers and most industrial processes,
which no board chapter asks about.

### NDA Biology against MH Class 9 (plan `pairs/nda-biology-sb.json`, 2026-12-03)

Same scope and method; plant and animal tissues first as the pilot.

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-biology-tissues-2026-12-03` | Plant Biology, Human Physiology | IX Introduction to Biotechnology | 12 (3 exact, 0 numbers, 9 similar) | 9 | 11 (3 exact or numbers) |
| `nda-biology-life-processes-2026-12-03` | Human Physiology, Plant Biology | IX Life Processes in Living Organisms | 9 (3 exact, 0 numbers, 6 similar) | 5 | 9 (3 exact or numbers) |
| `nda-biology-heredity-2026-12-03` | Genetics and Evolution, Cell Biology, Reproduction | IX Heredity and Variation | 4 (2 exact, 0 numbers, 2 similar) | 3 | 4 (2 exact or numbers) |
| `nda-biology-microbes-2026-12-03` | Microbiology and Disease, Biochemistry, Biodiversity and Classification | IX Useful and Harmful Microbes | 6 (3 exact, 0 numbers, 3 similar) | 5 | 6 (3 exact or numbers) |
| `nda-biology-classification-2026-12-03` | Biodiversity and Classification, Plant Biology, Reproduction | IX Classification of Plants | 4 (1 exact, 0 numbers, 3 similar) | 3 | 4 (1 exact or numbers) |
| `nda-biology-ecology-2026-12-03` | Ecology and Environment | IX Energy Flow in an Ecosystem, Environmental Management, Carbon: An Important Element | 4 (1 exact, 0 numbers, 3 similar) | 3 | 3 (1 exact or numbers) |

**NDA Biology (2026-12-03):** 39 pairs (13 exact, 26 similar); 37 of NDA's 199 PUBLIC Biology
questions (19%) have a Class 9 twin. Class 9 has no cell organelles, digestion, vitamins, blood
and circulation, respiration volumes, the eye, photosynthesis or flower reproduction, which hold
most of NDA Biology: those are Class 10-11 (or CBSE Class 9) runs. Its genetic-disorder and
Mendel questions have no NDA twin.

### NDA Biology against MH Classes 10-12 and CBSE Class 10 (2026-12-03)

SSC Class 10 Science and Technology II, State Board Class 11 and HSC Class 12 Biology (same plan,
nine `nda-biology-sb-*` runs, matched by chapter name), plus one CBSE run (plan
`pairs/nda-biology-cbse.json`): The Human Eye and the Colourful World against Human Physiology,
because NDA asks the eye's parts (cornea, retina, cones) as Biology. Same method, one pass, no
agents (owner). Not run: SSC X Disaster Management and Towards Green Energy.

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-biology-sb-body-2026-12-03` | Human Physiology, Biochemistry, Cell Biology | SSC X Life Processes Part 1, Control and Co-ordination; SB XI Animal Tissue, Biomolecules, Human Nutrition, Excretion and Osmoregulation, Skeleton and Movement | 23 (7 exact, 0 numbers, 16 similar) | 21 | 18 (7 exact or numbers) |
| `nda-biology-sb-systems-2026-12-03` | Human Physiology, Biochemistry | HSC XII Respiration and Circulation, Control and Coordination | 19 (11 exact, 0 numbers, 8 similar) | 17 | 15 (10 exact or numbers) |
| `nda-biology-sb-plants-2026-12-03` | Plant Biology, Reproduction, Biodiversity and Classification | SB XI Photosynthesis, Respiration and Energy Transfer, Plant Tissues and Anatomy, Morphology of Flowering Plants; HSC XII Plant Water Relation, Plant Growth and Mineral Nutrition, Reproduction in Lower and Higher Plants | 20 (9 exact, 0 numbers, 11 similar) | 14 | 16 (8 exact or numbers) |
| `nda-biology-sb-cell-2026-12-03` | Cell Biology, Biochemistry, Genetics and Evolution | SSC X Cell Biology and Biotechnology; SB XI Cell Structure and Organization, Cell Division; HSC XII Biotechnology | 12 (7 exact, 0 numbers, 5 similar) | 7 | 9 (6 exact or numbers) |
| `nda-biology-sb-genetics-2026-12-03` | Genetics and Evolution, Cell Biology | SSC X Heredity and Evolution; HSC XII Inheritance and Variation, Molecular Basis of Inheritance, Origin and Evolution of Life | 5 (3 exact, 0 numbers, 2 similar) | 5 | 4 (2 exact or numbers) |
| `nda-biology-sb-reproduction-2026-12-03` | Reproduction, Human Physiology | SSC X Life Processes Part 2; HSC XII Reproduction in Lower and Higher Animals | 15 (6 exact, 0 numbers, 9 similar) | 12 | 13 (6 exact or numbers) |
| `nda-biology-sb-classification-2026-12-03` | Biodiversity and Classification | SSC X Animal Classification; SB XI Living World, Systematics of Living Organisms, Kingdom Plantae, Kingdom Animalia, Study of Animal Type: Cockroach | 8 (2 exact, 0 numbers, 6 similar) | 8 | 8 (2 exact or numbers) |
| `nda-biology-sb-health-2026-12-03` (+ `-2`) | Microbiology and Disease, Human Physiology; Ecology and Environment in `-2` | SSC X Introduction to Microbiology, Social Health; HSC XII Human Health and Diseases, Enhancement of Food Production | 20 (12 exact, 0 numbers, 8 similar) | 18 | 13 (7 exact or numbers) |
| `nda-biology-sb-ecology-2026-12-03` | Ecology and Environment, Biodiversity and Classification | SSC X Environmental Management; HSC XII Biodiversity, Conservation and Environmental Issues, Ecosystems and Energy Flow, Organisms and Populations | 7 (1 exact, 0 numbers, 6 similar) | 7 | 5 (1 exact or numbers) |
| `nda-biology-cbse-eye-2026-12-03` | Human Physiology | CBSE X The Human Eye and the Colourful World | 4 (3 exact, 0 numbers, 1 similar) | 4 | 2 (2 exact or numbers) |

**NDA Biology, all runs (2026-12-03):** 172 pairs (74 exact, 98 similar). 105 of NDA's 199
PUBLIC Biology questions (53%) now have a twin, 53 of them exact (37 with Class 9 alone). The
Classes 10-12 books are pitched above NDA: most of their pairs are one fact inside a longer
answer, so similar outnumbers exact.

### NDA Physics, Chemistry and Biology against CBSE Classes 10-12 (2026-12-04)

Plans `pairs/nda-{physics,chemistry,biology}-cbse.json`. Every NCERT chapter that teaches a fact
NDA asks, read against ALL of that subject's NDA questions (NDA files a fact under other chapters
than the book does). Two agent passes per run, up to 10 agents at once (owner); the main session
read every disputed pair and every exact pair against the board answer. Class 12 Ecology was read
by the main session alone (one pass, `--single`) after the owner stopped the agents.

**Calls made while settling** (on top of the science rules in section D):
- **A fact asked the other way round is similar**, never exact (the board gives ploidy and asks
  the cells; NDA gives the cells and asks the ploidy). 13 exact pairs were demoted this way.
- **An open "what is X" or "find out about X" question is similar**, even when X's definition
  carries the NDA fact: the student can answer it without the fact.
- **A pair whose board answer names an option other than the NDA key is dropped**, even if the
  topic matches (NDA's key for neutralising stomach acid is pancreatic juice, not bile).
- **A board item that only states the NDA fact in its stem and asks something else** is no match.

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `nda-physics-cbse-electricity-2026-12-04` | Electricity and Magnetism, Units | X Electricity, Magnetic Effects; XII Electric Charges to Alternating Current (7 chapters) | 333 (62 exact, 42 numbers, 229 similar) | 249 | 70 (33 exact or numbers) |
| `nda-physics-cbse-optics-2026-12-04` | Light and Optics, Modern Physics | XII Ray Optics, Electromagnetic Waves | 132 (16 exact, 12 numbers, 104 similar) | 84 | 37 (15 exact or numbers) |
| `nda-physics-cbse-modern-2026-12-04` | Modern Physics | XII Dual Nature, Atoms, Nuclei | 19 (3 exact, 0 numbers, 16 similar) | 19 | 5 (2 exact or numbers) |
| `nda-physics-cbse-mechanics-2026-12-04` | Kinematics to Gravitation (6 chapters) | XI Units to Gravitation (7 chapters) | 52 (3 exact, 16 numbers, 33 similar) | 44 | 42 (16 exact or numbers) |
| `nda-physics-cbse-matter-heat-2026-12-04` | Fluids and Matter, Heat | XI Solids, Fluids, Thermal Properties, Thermodynamics, Kinetic Theory | 9 (1 exact, 2 numbers, 6 similar) | 8 | 8 (2 exact or numbers) |
| `nda-physics-cbse-waves-2026-12-04` | Oscillations and Waves, Sound | XI Oscillations, Waves | 13 (2 exact, 1 numbers, 10 similar) | 7 | 10 (3 exact or numbers) |
| `nda-chemistry-cbse-x-acids-reactions-2026-12-04` | all 12 | X Acids, Bases and Salts, Chemical Reactions and Equations | 300 (42 exact, 0 numbers, 258 similar) | 173 | 73 (23 exact or numbers) |
| `nda-chemistry-cbse-x-metals-carbon-2026-12-04` | all 12 | X Metals and Non-metals, Carbon and its Compounds, Periodic Classification | 203 (22 exact, 2 numbers, 179 similar) | 129 | 55 (15 exact or numbers) |
| `nda-chemistry-cbse-structure-2026-12-04` | Mole Concept, Atomic Structure, Bonding and 3 more | XI Basic Concepts, Structure of Atom, Periodicity, Bonding | 40 (0 exact, 12 numbers, 28 similar) | 25 | 24 (7 exact or numbers) |
| `nda-chemistry-cbse-equilibrium-redox-2026-12-04` | Acids, Reactions and 5 more | XI Thermodynamics, Equilibrium, Redox; XII Solutions, Electrochemistry, Surface Chemistry | 46 (1 exact, 2 numbers, 43 similar) | 26 | 21 (2 exact or numbers) |
| `nda-chemistry-cbse-organic-2026-12-04` | Carbon and 5 more | XI Organic Basics, Hydrocarbons; XII Alcohols, Phenols and Ethers | 3 (0 exact, 1 numbers, 2 similar) | 3 | 3 (1 exact or numbers) |
| `nda-chemistry-cbse-elements-2026-12-04` | Metals and 6 more | XII d- and f-Block, Coordination Compounds | 0 | 0 | 0 |
| `nda-biology-cbse-x-life-2026-12-04` | all 9 | X Life Processes, Control and Coordination | 156 (15 exact, 0 numbers, 141 similar) | 119 | 31 (7 exact or numbers) |
| `nda-biology-cbse-x-heredity-2026-12-04` | all 9 | X How do Organisms Reproduce, Heredity, Our Environment | 84 (22 exact, 0 numbers, 62 similar) | 59 | 16 (8 exact or numbers) |
| `nda-biology-cbse-xi-2026-12-04` | all 9 | all of CBSE XI Biology | 73 (2 exact, 0 numbers, 71 similar) | 44 | 58 (2 exact or numbers) |
| `nda-biology-cbse-xii-reproduction-2026-12-04` | all 9 | XII Reproduction in Flowering Plants, Human Reproduction, Reproductive Health | 51 (14 exact, 0 numbers, 37 similar) | 42 | 13 (5 exact or numbers) |
| `nda-biology-cbse-xii-genetics-2026-12-04` | all 9 | XII Inheritance, Molecular Basis, Evolution | 3 (1 exact, 0 numbers, 2 similar) | 3 | 1 (1 exact or numbers) |
| `nda-biology-cbse-xii-health-biotech-2026-12-04` | all 9 | XII Human Health, Microbes, both Biotechnology chapters | 69 (16 exact, 0 numbers, 53 similar) | 51 | 18 (8 exact or numbers) |
| `nda-biology-cbse-xii-ecology-2026-12-04` | all 9 | XII Organisms and Populations, Ecosystem, Biodiversity | 19 (0 exact, 0 numbers, 19 similar) | 19 | 5 (0 exact or numbers) |

**All three subjects (2026-12-04):** 1,605 pairs. Physics 558, Chemistry 592, Biology 455. NDA
questions with any twin, State Board and CBSE together: **Physics 329 of 473 (70%, was 298),
Chemistry 184 of 277 (66%, was 127), Biology 148 of 199 (74%, was 105).** Class 10 carries most
of it: NDA asks at Class 10 depth, so the Class 11-12 chapters add mostly similar pairs (a fact
inside a longer answer). Bare by design: Class 12 genetics, biotechnology, populations and
d-block chemistry, which NDA does not ask.

### JEE Mains against the State Board (plans `pairs/jee-{maths,physics,chemistry}-sb.json`, 2026-12-03 to 12-04)

JEE Mains Mathematics, Physics and Chemistry against MH State Board Class 11 and HSC Class 12,
matched by chapter name (each plan's note says which board chapter rides with which JEE chapter,
and why: no rulings spine covers JEE Physics or Chemistry, and the Maths rulings name topics the
bank no longer has). Read by the main session alone, one pass, no agents (owner, 2026-12-03);
order Maths, Physics, Chemistry. On a board page the line reads "Asked in JEE Mains" with the
paper's day and shift, and "See it" opens the panel, one tab per exam.

**Calls made while settling JEE** (on top of section D):
- **JEE is mostly similar, by design.** A JEE question is a board question's idea under a new
  setting, a list to match or two statements to judge, so exact is rare (24 pairs in all three
  subjects) and numbers needs the same steps on other data.
- **A group of JEE questions on one idea links one or two board items, never the whole chapter.**
  Ten JEE questions on spin only magnetic moments get the two board questions that teach it, not
  every board question that mentions unpaired electrons.
- **A reverse ask is similar.** The board names the amide that gives ethanamine; JEE names the
  product of propanamide: same reaction, the other way round.
- **A multi-part board item is similar,** unless its printed part is the JEE question with other
  numbers (section D's rule), as in the AgCl counts for cobalt ammine chlorides.
- **Two-statement and match-the-list questions** pair on the idea the statements test; the board
  has no such format, so they are never exact.

#### Mathematics

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `jee-maths-application-of-derivatives-2026-12-03` | Application of Derivatives | HSC XII Application of Derivatives | 39 (1 exact, 6 numbers, 32 similar) | 23 | 32 (5 exact or numbers) |
| `jee-maths-binomial-theorem-2026-12-03` | Binomial Theorem | SB XI Binomial Theorem | 127 (0 exact, 74 numbers, 53 similar) | 45 | 44 (10 exact or numbers) |
| `jee-maths-complex-2026-12-03` | Complex Numbers, Quadratic Equations | SB XI Complex Numbers | 30 (1 exact, 0 numbers, 29 similar) | 20 | 20 (1 exact or numbers) |
| `jee-maths-conics-2026-12-03` | Conic Sections | SB XI Circle, SB XI Conic Sections | 111 (0 exact, 16 numbers, 95 similar) | 55 | 69 (9 exact or numbers) |
| `jee-maths-definite-integration-2026-12-03` | Definite Integration, Application of Integrals | HSC XII Definite Integration, HSC XII Application of Definite Integration | 65 (1 exact, 16 numbers, 48 similar) | 37 | 46 (14 exact or numbers) |
| `jee-maths-differential-equations-2026-12-03` | Differential Equations | HSC XII Differential Equations | 68 (0 exact, 21 numbers, 47 similar) | 46 | 48 (14 exact or numbers) |
| `jee-maths-functions-2026-12-03` | Relations and Functions | SB XI Sets and Relations, SB XI Functions | 42 (0 exact, 2 numbers, 40 similar) | 29 | 35 (2 exact or numbers) |
| `jee-maths-indefinite-integration-2026-12-03` | Indefinite Integration | HSC XII Indefinite Integration | 18 (0 exact, 1 numbers, 17 similar) | 17 | 11 (1 exact or numbers) |
| `jee-maths-limits-differentiation-2026-12-03` | Limits and Continuity, Differentiation | SB XI Limits, SB XI Continuity, SB XI Differentiation, HSC XII Differentiation | 58 (0 exact, 10 numbers, 48 similar) | 29 | 34 (8 exact or numbers) |
| `jee-maths-lines-2026-12-03` | Straight Lines | SB XI Straight Line, HSC XII Pair of Straight Lines | 41 (0 exact, 9 numbers, 32 similar) | 25 | 25 (6 exact or numbers) |
| `jee-maths-matrices-2026-12-03` | Matrices, Determinants | SB XI Determinants and Matrices, HSC XII Matrices | 59 (1 exact, 1 numbers, 57 similar) | 51 | 24 (2 exact or numbers) |
| `jee-maths-permutation-combination-2026-12-03` | Permutations and Combinations | SB XI Permutations and Combination | 73 (0 exact, 19 numbers, 54 similar) | 39 | 52 (12 exact or numbers) |
| `jee-maths-probability-2026-12-03` | Probability | SB XI Probability, HSC XII Probability Distributions, HSC XII Binomial Distribution | 102 (0 exact, 16 numbers, 86 similar) | 46 | 69 (13 exact or numbers) |
| `jee-maths-reasoning-2026-12-03` | Mathematical Reasoning | HSC XII Mathematical Logic | 69 (1 exact, 3 numbers, 65 similar) | 19 | 43 (3 exact or numbers) |
| `jee-maths-sequence-series-2026-12-03` | Sequences and Series | SB XI Sequences and Series | 79 (1 exact, 2 numbers, 76 similar) | 37 | 41 (3 exact or numbers) |
| `jee-maths-statistics-2026-12-03` | Statistics | SB XI Measures of Dispersion | 62 (0 exact, 26 numbers, 36 similar) | 14 | 59 (23 exact or numbers) |
| `jee-maths-trigonometry-2026-12-03` | Trigonometric Identities, Trigonometric Equations, Inverse Trigonometric Functions, Properties of Triangle, Height & Distance | SB XI Angle and its Measurement, SB XI Trigonometry - I, SB XI Trigonometry - II, HSC XII Trigonometric Functions | 108 (2 exact, 12 numbers, 94 similar) | 70 | 72 (11 exact or numbers) |
| `jee-maths-vectors-3d-2026-12-03` | Vector Algebra, Three Dimensional Geometry | HSC XII Vectors, HSC XII Line and Planes | 218 (0 exact, 64 numbers, 154 similar) | 72 | 168 (39 exact or numbers) |

**JEE Mathematics, all 18 runs (2026-12-03):** 1,369 pairs (8 exact, 298 numbers, 1,063 similar)
linking 674 board questions to 892 of the 3,565 JEE Maths questions read (25%); 176 (5%) were
asked as a board question, exact or with new numbers. Quadratic Equations has no board chapter
of its own and rides with XI Complex Numbers (see the plan's note).

#### Physics

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `jee-physics-current-2026-12-03` | Current Electricity | SB XI Electric Current Through Conductors, HSC XII Current Electricity | 131 (1 exact, 9 numbers, 121 similar) | 43 | 87 (10 exact or numbers) |
| `jee-physics-electrostatics-2026-12-03` | Electrostatics | SB XI Electrostatics, HSC XII Electrostatics | 126 (1 exact, 13 numbers, 112 similar) | 58 | 91 (14 exact or numbers) |
| `jee-physics-em-waves-2026-12-03` | Electromagnetic Waves, Communication Systems | SB XI Electromagnetic Waves and Communication System | 100 (0 exact, 21 numbers, 79 similar) | 32 | 68 (12 exact or numbers) |
| `jee-physics-emi-ac-2026-12-03` | Electromagnetic Induction, Alternating Current | HSC XII Electromagnetic Induction, HSC XII AC Circuits | 190 (2 exact, 8 numbers, 180 similar) | 69 | 116 (9 exact or numbers) |
| `jee-physics-fluids-2026-12-03` | Mechanical Properties of Fluids | HSC XII Mechanical Properties of Fluids | 80 (0 exact, 15 numbers, 65 similar) | 22 | 79 (15 exact or numbers) |
| `jee-physics-gravitation-2026-12-03` | Gravitation | SB XI Gravitation | 97 (0 exact, 15 numbers, 82 similar) | 29 | 92 (15 exact or numbers) |
| `jee-physics-heat-2026-12-03` | Thermal Properties of Matter, Kinetic Theory, Thermodynamics | SB XI Thermal Properties of Matter, HSC XII Kinetic Theory of Gases and Radiation, HSC XII Thermodynamics | 113 (2 exact, 15 numbers, 96 similar) | 36 | 106 (17 exact or numbers) |
| `jee-physics-laws-of-motion-2026-12-03` | Laws of Motion, Work, Energy and Power | SB XI Laws of Motion | 119 (0 exact, 12 numbers, 107 similar) | 32 | 105 (7 exact or numbers) |
| `jee-physics-magnetism-2026-12-03` | Moving Charges and Magnetism, Magnetism and Matter | SB XI Magnetism, HSC XII Magnetic Fields due to Electric Current, HSC XII Magnetic Materials | 187 (1 exact, 11 numbers, 175 similar) | 68 | 115 (7 exact or numbers) |
| `jee-physics-modern-2026-12-04` | Dual Nature of Radiation and Matter, Atoms, Nuclei | HSC XII Dual Nature of Radiation and Matter, HSC XII Structure of Atoms and Nuclei | 285 (0 exact, 26 numbers, 259 similar) | 107 | 187 (19 exact or numbers) |
| `jee-physics-optics-2026-12-04` | Ray Optics, Wave Optics | SB XI Optics, HSC XII Wave Optics | 230 (0 exact, 20 numbers, 210 similar) | 104 | 145 (13 exact or numbers) |
| `jee-physics-oscillations-2026-12-03` | Oscillations | HSC XII Oscillations | 87 (1 exact, 15 numbers, 71 similar) | 44 | 67 (12 exact or numbers) |
| `jee-physics-rotation-2026-12-03` | System of Particles and Rotational Motion | HSC XII Rotational Dynamics | 85 (0 exact, 2 numbers, 83 similar) | 25 | 69 (2 exact or numbers) |
| `jee-physics-semiconductors-2026-12-04` | Semiconductor Electronics | SB XI Semiconductors, HSC XII Semiconductor Devices | 158 (0 exact, 0 numbers, 158 similar) | 49 | 85 (0 exact or numbers) |
| `jee-physics-solids-2026-12-03` | Mechanical Properties of Solids | SB XI Mechanical Properties of Solids | 65 (0 exact, 11 numbers, 54 similar) | 16 | 57 (11 exact or numbers) |
| `jee-physics-units-kinematics-2026-12-03` | Units and Measurements, Motion in a Straight Line, Motion in a Plane | SB XI Units and Measurements, SB XI Mathematical Methods, SB XI Motion in a Plane | 204 (0 exact, 28 numbers, 176 similar) | 59 | 173 (26 exact or numbers) |
| `jee-physics-waves-2026-12-03` | Waves | SB XI Sound, HSC XII Superposition of Waves | 82 (0 exact, 23 numbers, 59 similar) | 42 | 64 (19 exact or numbers) |

**JEE Physics, all 17 runs (2026-12-03):** 2,339 pairs (8 exact, 244 numbers, 2,087 similar)
linking 835 board questions to 1,706 of the 3,482 JEE Physics questions read (49%); 208 (6%)
were asked as a board question, exact or with new numbers. Gaps: JEE's banking and circular
motion questions are taught in XII Rotational Dynamics, not XI Laws of Motion; XI centre of
mass was not cross-mapped; galvanometer conversion has no board pair; the board has no RC
circuits.

#### Chemistry

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `jee-chemistry-alcohols-2026-12-04` | Alcohols, Phenols and Ethers | HSC XII Alcohols, Phenols and Ethers | 95 (0 exact, 0 numbers, 95 similar) | 32 | 56 (0 exact or numbers) |
| `jee-chemistry-amines-2026-12-04` | Amines | HSC XII Amines | 173 (0 exact, 0 numbers, 173 similar) | 34 | 91 (0 exact or numbers) |
| `jee-chemistry-atom-2026-12-04` | Structure of Atom | SB XI Structure of Atom | 95 (0 exact, 2 numbers, 93 similar) | 34 | 77 (2 exact or numbers) |
| `jee-chemistry-basic-concepts-2026-12-04` | Some Basic Concepts of Chemistry | SB XI Some Basic Concepts of Chemistry, SB XI Introduction to Analytical Chemistry, SB XI Redox Reactions | 193 (3 exact, 19 numbers, 171 similar) | 75 | 103 (16 exact or numbers) |
| `jee-chemistry-biomolecules-polymers-2026-12-04` | Biomolecules, Polymers | HSC XII Biomolecules, HSC XII Introduction to Polymer Chemistry | 229 (0 exact, 1 numbers, 228 similar) | 57 | 144 (1 exact or numbers) |
| `jee-chemistry-bonding-2026-12-04` | Chemical Bonding and Molecular Structure | SB XI Chemical Bonding | 155 (0 exact, 0 numbers, 155 similar) | 39 | 90 (0 exact or numbers) |
| `jee-chemistry-carbonyl-2026-12-04` | Aldehydes, Ketones and Carboxylic Acids | HSC XII Aldehydes, Ketones and Carboxylic Acids | 121 (0 exact, 0 numbers, 121 similar) | 35 | 68 (0 exact or numbers) |
| `jee-chemistry-coordination-2026-12-04` | Coordination Compounds | HSC XII Coordination Compounds | 315 (0 exact, 3 numbers, 312 similar) | 40 | 179 (3 exact or numbers) |
| `jee-chemistry-d-block-2026-12-04` | The d- and f-Block Elements, General Principles and Processes of Isolation of Elements | HSC XII Transition and Inner Transition Elements | 329 (1 exact, 3 numbers, 325 similar) | 51 | 197 (2 exact or numbers) |
| `jee-chemistry-electrochemistry-2026-12-04` | Electrochemistry | HSC XII Electrochemistry | 209 (0 exact, 15 numbers, 194 similar) | 49 | 118 (9 exact or numbers) |
| `jee-chemistry-equilibrium-2026-12-04` | Equilibrium | SB XI Chemical Equilibrium, HSC XII Ionic Equilibria | 193 (0 exact, 3 numbers, 190 similar) | 39 | 110 (2 exact or numbers) |
| `jee-chemistry-everyday-environment-2026-12-04` | Chemistry in Everyday Life, Environmental Chemistry | SB XI Chemistry in Everyday Life, HSC XII Green Chemistry and Nanochemistry | 50 (1 exact, 0 numbers, 49 similar) | 17 | 28 (1 exact or numbers) |
| `jee-chemistry-halogen-2026-12-04` | Haloalkanes and Haloarenes | HSC XII Halogen Derivatives | 130 (0 exact, 1 numbers, 129 similar) | 36 | 67 (1 exact or numbers) |
| `jee-chemistry-hydrocarbons-2026-12-04` | Hydrocarbons | SB XI Hydrocarbons | 100 (0 exact, 0 numbers, 100 similar) | 20 | 69 (0 exact or numbers) |
| `jee-chemistry-kinetics-2026-12-04` | Chemical Kinetics | HSC XII Chemical Kinetics | 224 (1 exact, 13 numbers, 210 similar) | 39 | 126 (13 exact or numbers) |
| `jee-chemistry-organic-basics-2026-12-04` | Organic Chemistry - Some Basic Principles and Techniques, Organic Reaction Mechanisms | SB XI Basic Principles of Organic Chemistry, SB XI Some Analytical Techniques | 251 (1 exact, 0 numbers, 250 similar) | 42 | 132 (1 exact or numbers) |
| `jee-chemistry-p-block-2026-12-04` | The p-Block Elements | SB XI Elements of Group 13, 14 and 15, HSC XII Elements of Groups 16, 17 and 18 | 263 (0 exact, 0 numbers, 263 similar) | 51 | 177 (0 exact or numbers) |
| `jee-chemistry-periodic-2026-12-04` | Classification of Elements and Periodicity | SB XI Modern Periodic Table | 147 (0 exact, 0 numbers, 147 similar) | 34 | 88 (0 exact or numbers) |
| `jee-chemistry-s-block-2026-12-04` | The s-Block Elements, Hydrogen | SB XI Elements of Group 1 and 2 | 113 (0 exact, 1 numbers, 112 similar) | 27 | 79 (1 exact or numbers) |
| `jee-chemistry-solid-state-2026-12-04` | Solid State | HSC XII Solid State | 54 (1 exact, 6 numbers, 47 similar) | 28 | 33 (5 exact or numbers) |
| `jee-chemistry-solutions-2026-12-04` | Solutions | HSC XII Solutions | 210 (0 exact, 12 numbers, 198 similar) | 38 | 109 (8 exact or numbers) |
| `jee-chemistry-surface-2026-12-04` | Surface Chemistry | SB XI Adsorption and Colloids | 114 (0 exact, 0 numbers, 114 similar) | 24 | 63 (0 exact or numbers) |
| `jee-chemistry-thermodynamics-2026-12-04` | Chemical Thermodynamics | HSC XII Chemical Thermodynamics | 187 (0 exact, 15 numbers, 172 similar) | 50 | 104 (10 exact or numbers) |

**JEE Chemistry, all 23 runs (2026-12-04):** 3,950 pairs (8 exact, 94 numbers, 3,848 similar)
linking 891 board questions to 2,308 of the 3,455 JEE Chemistry questions read (67%); 75 (2%)
were asked as a board question, exact or with new numbers. Chemistry reaches most JEE questions
but almost none firmly: the board asks a reaction or a reason in words, JEE asks the same idea as
an order to arrange or a list to match. Gaps: JEE Hydrogen and Isolation of Elements have no
board chapter (read in the s-block and d-block runs); XI States of Matter and XI Nuclear
Chemistry have no JEE chapter; JEE Environmental Chemistry (smog, ozone, BOD) has no board
counterpart at all, so that run pairs only drugs, detergents and green chemistry; the
quantitative estimations (Carius, Dumas, Kjeldahl) and Lassaigne's tests are not in the books.

### MHT-CET against the State Board (plans `pairs/mht-cet-{maths,physics,chemistry}-sb.json`, 2026-12-04)

MHT-CET Mathematics, Physics and Chemistry against MH State Board Class 11 and HSC Class 12,
matched by chapter name, as JEE was (each plan's note says which board chapter rides with which
CET chapter). Read by the main session alone, one pass, no agents (owner, 2026-12-04); order
Maths, Physics, Chemistry. On a board page the line reads "Asked in MHT-CET" with the paper's
date and shift.

**How the candidates were found.** Maths was read from the CET side: for each CET question, the
board items closest by shared three-word runs (numbers kept, then blanked). Physics and Chemistry
were read from the board side: for each board item, the three CET questions closest by weighted
word overlap, with the passage line and options dropped, and every list read by hand. A board item
whose wording CET did not reuse can be missed, so Physics and Chemistry carry fewer, firmer links
than JEE's: read their counts as a floor, not a census. Both lists are working files only (the
settled JSON records what was read).

**Calls made while settling MHT-CET** (on top of section D and the JEE calls):
- **CET lifts the book, so exact is common.** A CET question that is the book's own item, with
  some of its entries hidden behind the book's answer, is exact; so is one that asks a simple
  combination of the book's answer (a wavenumber for the book's wavelength, pOH for its pH, the
  ratio of the two wavelengths the book asks for). CET Maths has 293 exact pairs, against JEE
  Maths' 8.
- **The same stem with other options is similar,** not exact: "Which has the highest boiling
  point?" over four other compounds asks the idea, not the item.
- **A rewrite that halves every number and keeps the answer is numbers,** not exact (1.7 g CaCl2
  in 1.25 L for the book's 3.4 g in 2.5 L).
- **A board paper that reprints a textbook item** links to the same CET questions as the textbook
  item, so a CET question can carry two board twins that are one question.

#### Mathematics

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `mht-cet-maths-application-of-derivatives-2026-12-04` | Applications of Derivative | HSC XII Application of Derivatives | 42 (20 exact, 18 numbers, 4 similar) | 29 | 41 (37 exact or numbers) |
| `mht-cet-maths-complex-2026-12-04` | Complex Numbers, Quadratic Equations | SB XI Complex Numbers | 41 (10 exact, 12 numbers, 19 similar) | 33 | 40 (21 exact or numbers) |
| `mht-cet-maths-conics-2026-12-04` | Circle, Conic Sections | SB XI Circle, SB XI Conic Sections | 53 (11 exact, 19 numbers, 23 similar) | 32 | 51 (28 exact or numbers) |
| `mht-cet-maths-definite-integration-2026-12-04` | Definite Integration, Applications of Definite Integral | HSC XII Definite Integration, HSC XII Application of Definite Integration | 31 (13 exact, 16 numbers, 2 similar) | 23 | 28 (26 exact or numbers) |
| `mht-cet-maths-differential-equations-2026-12-04` | Differential Equations | HSC XII Differential Equations | 36 (22 exact, 11 numbers, 3 similar) | 33 | 34 (31 exact or numbers) |
| `mht-cet-maths-functions-2026-12-04` | Sets, Relations and Functions | SB XI Sets and Relations, SB XI Functions | 39 (2 exact, 12 numbers, 25 similar) | 19 | 39 (14 exact or numbers) |
| `mht-cet-maths-indefinite-integration-2026-12-04` | Indefinite Integration | HSC XII Indefinite Integration | 38 (20 exact, 11 numbers, 7 similar) | 31 | 35 (28 exact or numbers) |
| `mht-cet-maths-limits-differentiation-2026-12-04` | Limits, Differentiation | SB XI Limits, SB XI Continuity, SB XI Differentiation, HSC XII Differentiation | 66 (45 exact, 11 numbers, 10 similar) | 39 | 57 (47 exact or numbers) |
| `mht-cet-maths-linear-programming-2026-12-04` | Linear Programming | HSC XII Linear Programming | 51 (3 exact, 6 numbers, 42 similar) | 21 | 46 (8 exact or numbers) |
| `mht-cet-maths-lines-2026-12-04` | Straight Line, Pair of Straight Lines | SB XI Straight Line, HSC XII Pair of Straight Lines | 52 (11 exact, 27 numbers, 14 similar) | 34 | 50 (36 exact or numbers) |
| `mht-cet-maths-matrices-2026-12-04` | Determinants and Matrices | SB XI Determinants and Matrices, HSC XII Matrices | 72 (19 exact, 28 numbers, 25 similar) | 44 | 54 (34 exact or numbers) |
| `mht-cet-maths-permutation-combination-2026-12-04` | Permutations and Combinations | SB XI Permutations and Combination | 51 (6 exact, 16 numbers, 29 similar) | 37 | 50 (22 exact or numbers) |
| `mht-cet-maths-probability-2026-12-04` | Probability Distribution, Binomial Distribution | SB XI Probability, HSC XII Probability Distributions, HSC XII Binomial Distribution | 26 (15 exact, 8 numbers, 3 similar) | 22 | 24 (21 exact or numbers) |
| `mht-cet-maths-reasoning-2026-12-04` | Mathematical Logic | HSC XII Mathematical Logic | 14 (8 exact, 3 numbers, 3 similar) | 11 | 12 (9 exact or numbers) |
| `mht-cet-maths-sequence-series-2026-12-04` | Sequences and Series | SB XI Sequences and Series | 1 (0 exact, 0 numbers, 1 similar) | 1 | 1 (0 exact or numbers) |
| `mht-cet-maths-statistics-2026-12-04` | Measures of Dispersion | SB XI Measures of Dispersion | 20 (0 exact, 10 numbers, 10 similar) | 9 | 18 (8 exact or numbers) |
| `mht-cet-maths-trigonometry-2026-12-04` | Trigonometric Functions, Trigonometry - II | SB XI Angle and its Measurement, SB XI Trigonometry - I, SB XI Trigonometry - II, HSC XII Trigonometric Functions | 91 (40 exact, 18 numbers, 33 similar) | 61 | 82 (49 exact or numbers) |
| `mht-cet-maths-vectors-3d-2026-12-04` | Vectors, Line and Plane | HSC XII Vectors, HSC XII Line and Planes | 98 (48 exact, 40 numbers, 10 similar) | 65 | 94 (84 exact or numbers) |

**MHT-CET Maths, all 18 runs (2026-12-04):** 822 pairs (293 exact, 266 numbers, 263 similar)
linking 544 board questions to 756 of the 3,388 CET Maths questions read (22%); 503 (15%) were
asked as a board question, exact or with new numbers. Gaps: CET has only 11 Sequences and Series
questions, and one of them has a board twin; XI Binomial Theorem has no CET chapter and was not run.

#### Physics

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `mht-cet-physics-current-2026-12-04` | Current Electricity | SB XI Electric Current Through Conductors, HSC XII Current Electricity | 13 (3 exact, 4 numbers, 6 similar) | 12 | 12 (6 exact or numbers) |
| `mht-cet-physics-electrostatics-2026-12-04` | Electrostatics | SB XI Electrostatics, HSC XII Electrostatics | 21 (4 exact, 7 numbers, 10 similar) | 13 | 21 (11 exact or numbers) |
| `mht-cet-physics-emi-ac-2026-12-04` | Electromagnetic Induction, AC Circuits | HSC XII Electromagnetic Induction, HSC XII AC Circuits | 33 (9 exact, 6 numbers, 18 similar) | 22 | 30 (14 exact or numbers) |
| `mht-cet-physics-fluids-2026-12-04` | Mechanical Properties of Fluids | HSC XII Mechanical Properties of Fluids | 16 (2 exact, 2 numbers, 12 similar) | 13 | 14 (4 exact or numbers) |
| `mht-cet-physics-gravitation-2026-12-04` | Gravitation | SB XI Gravitation | 9 (3 exact, 0 numbers, 6 similar) | 6 | 9 (3 exact or numbers) |
| `mht-cet-physics-heat-2026-12-04` | Thermal Properties of Matter, Kinetic Theory of Gases, Thermodynamics | SB XI Thermal Properties of Matter, HSC XII Kinetic Theory of Gases and Radiation, HSC XII Thermodynamics | 40 (1 exact, 14 numbers, 25 similar) | 29 | 37 (13 exact or numbers) |
| `mht-cet-physics-laws-of-motion-2026-12-04` | Laws of Motion | SB XI Laws of Motion | 3 (0 exact, 1 numbers, 2 similar) | 3 | 3 (1 exact or numbers) |
| `mht-cet-physics-magnetism-2026-12-04` | Magnetic Fields Due to Electric Current, Magnetic Materials | SB XI Magnetism, HSC XII Magnetic Fields due to Electric Current, HSC XII Magnetic Materials | 24 (2 exact, 2 numbers, 20 similar) | 20 | 17 (3 exact or numbers) |
| `mht-cet-physics-modern-2026-12-04` | Dual Nature of Radiation and Matter, Structure of Atoms and Nuclei | HSC XII Dual Nature of Radiation and Matter, HSC XII Structure of Atoms and Nuclei | 20 (4 exact, 0 numbers, 16 similar) | 15 | 19 (4 exact or numbers) |
| `mht-cet-physics-optics-2026-12-04` | Optics (Ray), Wave Optics | SB XI Optics, HSC XII Wave Optics | 16 (2 exact, 4 numbers, 10 similar) | 13 | 16 (6 exact or numbers) |
| `mht-cet-physics-oscillations-2026-12-04` | Oscillations | HSC XII Oscillations | 11 (1 exact, 5 numbers, 5 similar) | 10 | 10 (5 exact or numbers) |
| `mht-cet-physics-rotation-2026-12-04` | Rotational Dynamics | HSC XII Rotational Dynamics | 7 (0 exact, 0 numbers, 7 similar) | 6 | 7 (0 exact or numbers) |
| `mht-cet-physics-semiconductors-2026-12-04` | Semiconductor Devices | SB XI Semiconductors, HSC XII Semiconductor Devices | 28 (7 exact, 2 numbers, 19 similar) | 20 | 24 (7 exact or numbers) |
| `mht-cet-physics-solids-2026-12-04` | Mechanical Properties of Solids | SB XI Mechanical Properties of Solids | 0 (0 exact, 0 numbers, 0 similar) | 0 | 0 (0 exact or numbers) |
| `mht-cet-physics-units-kinematics-2026-12-04` | Units and Measurement, Motion in a Plane | SB XI Units and Measurements, SB XI Mathematical Methods, SB XI Motion in a Plane | 9 (0 exact, 5 numbers, 4 similar) | 5 | 9 (5 exact or numbers) |
| `mht-cet-physics-waves-2026-12-04` | Sound, Superposition of Waves | SB XI Sound, HSC XII Superposition of Waves | 22 (5 exact, 7 numbers, 10 similar) | 17 | 22 (12 exact or numbers) |

**MHT-CET Physics, all 16 runs (2026-12-04):** 272 pairs (43 exact, 59 numbers, 170 similar)
linking 204 board questions to 250 of the 3,390 CET Physics questions read (7%); 94 (3%) were
asked as a board question, exact or with new numbers. Gaps: the solids run has no pair, because
CET's 10 questions there are on springs and stored energy, which XI Mechanical Properties of
Solids does not ask; laws of motion found its 3 pairs only at a lower cut (0.18); XI
Electromagnetic Waves and Communication System has no CET chapter and was not run.

#### Chemistry

| run | exam chapter | board chapters | pairs | board q matched | exam q with a twin |
|---|---|---|---|---|---|
| `mht-cet-chemistry-alcohols-2026-12-04` | Alcohols, Phenols and Ethers | HSC XII Alcohols, Phenols and Ethers | 6 (2 exact, 1 numbers, 3 similar) | 6 | 5 (3 exact or numbers) |
| `mht-cet-chemistry-amines-2026-12-04` | Amines | HSC XII Amines | 20 (4 exact, 0 numbers, 16 similar) | 15 | 20 (4 exact or numbers) |
| `mht-cet-chemistry-atom-2026-12-04` | Structure of Atom | SB XI Structure of Atom | 18 (7 exact, 4 numbers, 7 similar) | 12 | 18 (11 exact or numbers) |
| `mht-cet-chemistry-basic-concepts-2026-12-04` | Some Basic Concepts of Chemistry, Redox Reactions | SB XI Some Basic Concepts of Chemistry, SB XI Introduction to Analytical Chemistry, SB XI Redox Reactions | 23 (11 exact, 7 numbers, 5 similar) | 18 | 23 (18 exact or numbers) |
| `mht-cet-chemistry-biomolecules-2026-12-04` | Biomolecules | HSC XII Biomolecules | 26 (10 exact, 1 numbers, 15 similar) | 18 | 24 (9 exact or numbers) |
| `mht-cet-chemistry-bonding-2026-12-04` | Chemical Bonding and Molecular Structure | SB XI Chemical Bonding | 6 (0 exact, 1 numbers, 5 similar) | 5 | 6 (1 exact or numbers) |
| `mht-cet-chemistry-carbonyls-2026-12-04` | Aldehydes, Ketones and Carboxylic Acids | HSC XII Aldehydes, Ketones and Carboxylic Acids | 21 (4 exact, 0 numbers, 17 similar) | 17 | 18 (4 exact or numbers) |
| `mht-cet-chemistry-coordination-2026-12-04` | Coordination Compounds | HSC XII Coordination Compounds | 21 (11 exact, 0 numbers, 10 similar) | 17 | 19 (9 exact or numbers) |
| `mht-cet-chemistry-electrochemistry-2026-12-04` | Electrochemistry | HSC XII Electrochemistry | 55 (11 exact, 16 numbers, 28 similar) | 43 | 45 (24 exact or numbers) |
| `mht-cet-chemistry-green-2026-12-04` | Green Chemistry and Nanochemistry | HSC XII Green Chemistry and Nanochemistry | 12 (2 exact, 0 numbers, 10 similar) | 9 | 11 (2 exact or numbers) |
| `mht-cet-chemistry-group-1-2-2026-12-04` | Elements of Group 1 and 2 | SB XI Elements of Group 1 and 2 | 3 (3 exact, 0 numbers, 0 similar) | 3 | 3 (3 exact or numbers) |
| `mht-cet-chemistry-halogen-2026-12-04` | Halogen Derivatives of Alkanes | HSC XII Halogen Derivatives | 25 (6 exact, 0 numbers, 19 similar) | 14 | 25 (6 exact or numbers) |
| `mht-cet-chemistry-hydrocarbons-2026-12-04` | Alkanes, Alkenes, Alkynes, Aromatic Compounds | SB XI Hydrocarbons | 4 (0 exact, 0 numbers, 4 similar) | 3 | 4 (0 exact or numbers) |
| `mht-cet-chemistry-ionic-equilibria-2026-12-04` | Ionic Equilibria | HSC XII Ionic Equilibria, SB XI Chemical Equilibrium | 43 (14 exact, 13 numbers, 16 similar) | 28 | 37 (21 exact or numbers) |
| `mht-cet-chemistry-kinetics-2026-12-04` | Chemical Kinetics | HSC XII Chemical Kinetics | 57 (25 exact, 12 numbers, 20 similar) | 40 | 44 (27 exact or numbers) |
| `mht-cet-chemistry-organic-basics-2026-12-04` | Basic Principles of Organic Chemistry | SB XI Basic Principles of Organic Chemistry, SB XI Some Analytical Techniques | 7 (3 exact, 2 numbers, 2 similar) | 6 | 7 (5 exact or numbers) |
| `mht-cet-chemistry-p-block-2026-12-04` | Elements of Group 13, 14 and 15, Elements of Group 16, 17 and 18 | SB XI Elements of Group 13, 14 and 15, HSC XII Elements of Groups 16, 17 and 18 | 20 (4 exact, 0 numbers, 16 similar) | 16 | 18 (4 exact or numbers) |
| `mht-cet-chemistry-periodic-table-2026-12-04` | Modern Periodic Table | SB XI Modern Periodic Table | 1 (0 exact, 0 numbers, 1 similar) | 1 | 1 (0 exact or numbers) |
| `mht-cet-chemistry-polymers-2026-12-04` | Introduction to Polymer Chemistry | HSC XII Introduction to Polymer Chemistry | 24 (9 exact, 0 numbers, 15 similar) | 21 | 22 (8 exact or numbers) |
| `mht-cet-chemistry-solid-state-2026-12-04` | Solid State | HSC XII Solid State | 34 (9 exact, 10 numbers, 15 similar) | 26 | 31 (18 exact or numbers) |
| `mht-cet-chemistry-solutions-2026-12-04` | Solutions and Colligative Properties | HSC XII Solutions | 31 (8 exact, 7 numbers, 16 similar) | 26 | 27 (14 exact or numbers) |
| `mht-cet-chemistry-states-of-matter-2026-12-04` | States of Matter | SB XI States of Matter | 11 (3 exact, 4 numbers, 4 similar) | 10 | 10 (7 exact or numbers) |
| `mht-cet-chemistry-surface-2026-12-04` | Surface Chemistry | SB XI Adsorption and Colloids | 4 (2 exact, 0 numbers, 2 similar) | 4 | 4 (2 exact or numbers) |
| `mht-cet-chemistry-thermodynamics-2026-12-04` | Chemical Thermodynamics and Energetics | HSC XII Chemical Thermodynamics | 46 (12 exact, 17 numbers, 17 similar) | 35 | 42 (25 exact or numbers) |
| `mht-cet-chemistry-transition-2026-12-04` | Transition and Inner Transition Elements | HSC XII Transition and Inner Transition Elements | 20 (6 exact, 5 numbers, 9 similar) | 18 | 17 (8 exact or numbers) |

**MHT-CET Chemistry, all 25 runs (2026-12-04):** 538 pairs (166 exact, 100 numbers, 272
similar) linking 411 board questions to 481 of the 3,389 CET Chemistry questions read (14%); 233
(7%) were asked as a board question, exact or with new numbers. Physical chemistry (kinetics,
electrochemistry, thermodynamics, ionic equilibria, solid state, solutions) carries most of it,
because CET lifts the book's numericals; the organic and inorganic runs pair few, because CET asks
a named reaction or an order of properties that the board asks in words. Gaps: the four CET
hydrocarbon chapters read the one XI Hydrocarbons chapter (4 pairs); XI Nuclear Chemistry and XI
Chemistry in Everyday Life have no CET chapter and were not run.
