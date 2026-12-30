# Missing solutions backfill: spec

Owner decision, 2026-10-24: write a worked solution for every question that
has only an answer. This file is the brief for the work: an orchestrating
session (Claude Opus 5.5) builds the pipeline, exports batches, checks drafts
and alone writes; drafting agents (Claude Haiku 5.5, at most 3 at once) solve
the questions (owner, 2026-10-24; first written for one Sonnet 5.5 session).
Read the repo's `CLAUDE.md` first: its rules apply here
(plan first, test first, one branch per change, `npm run gate`, no push unless
the owner asks).

## 1. Why

V, the study chatbot, explains a question only from OUR solution
(`V_SPEC.md`, rule 7). When a question has only its final answer, V can say
the idea and the answer but not the working. Example, 2026-10-24: a student
tapped Ask V on a notes practice question ("Two 10 g particles with 1 μC each
sit on a table with μ = 0.25. Least separation at which they stay at rest?",
answer 0.6 m) and got the idea and "the answer is 0.6 m", no steps.

A worked solution fixes this at the root: V explains from it, students see it
on the site, and V's rule ("never do your own working") stays as it is.

## 2. What is missing (measured 2026-10-24; re-measure before you start)

**Part A, bank questions** (`questions.solution` empty, `visibility = 'PUBLIC'`):
10,854 of 116,525. About 117 of those can never be filled: 116 carry a
`cancelled_note` (102 MPSC, 4 JIPMAT, 10 UPSC) and one IPMAT Indore MCQ has no
correct option. So roughly 10,737 are fillable. The biggest groups:

| Exam | Kind | Missing | With a figure |
|---|---|---|---|
| Foundation Course | practice | 2,659 | 271 |
| NEET | practice | 1,769 | 237 |
| MPSC Group B & C Prelims | pyq | 1,385 | 22 |
| MPSC State Services Prelims | pyq | 983 | 7 |
| MPSC ASO Mains | pyq | 900 | 0 |
| MPSC STI Mains | pyq | 600 | 0 |
| JIPMAT | pyq | 581 | 44 |
| IPMAT Indore | pyq (MCQ 522, numeric 148) | 670 | 5 |
| MPSC PSI Mains | pyq | 500 | 0 |
| MPSC State Services Mains | pyq | 200 | 0 |
| IPMAT Rohtak | pyq | 172 | 9 |
| MH State Board 11 / JEE / MPSC Group B Mains / MH SB 9 / NDA | practice / pyq | 425 | 0 |

Re-measure with:

```sql
select e.name, q.question_format, q.question_kind, count(*)
from questions q join exams e on e.id = q.exam_id
where q.visibility = 'PUBLIC' and coalesce(trim(q.solution), '') = ''
group by 1, 2, 3 order by 4 desc;
```

**Part B, notes quick practice reps** (`practiceSet` in
`src/app/notes/**/_data/*.ts`, type `PracticeProblem` in
`src/app/notes/_types.ts`): 19,260 reps, and only 3,292 have even a one-line
`method`. The rest have a prompt and an answer only. (Worked examples, 4,352,
and self-check examples, 5,410, already have full steps: leave them alone.)

## 3. Rules that never bend

1. **The answer key is the truth.** Solve each question yourself first,
   without looking at the key, then compare. Write the solution only when your
   working reaches the stored answer. If it does not, write NOTHING for that
   question and add it to the disputes list (section 6). Never change a key,
   an option, the question text or `numeric_answer`.
2. **Never overwrite.** Only fill an empty `solution` (or a rep with no
   steps). A solution someone already wrote stays.
3. **Skip, and list, these:** questions with a `cancelled_note` (cancelled or
   withdrawn, no key: 116 rows), questions with no key at all (an MCQ with no
   correct option, a numeric row with no `numeric_answer`), `publish_blocked`
   rows, PRIVATE rows, and questions whose figure you cannot see. A question
   with an `image_url` that needs the figure: open the image; if you still
   cannot read what you need, skip it. A question whose text points at a
   figure it does not carry (about 368 rows mention a figure, diagram or graph
   and have no image) is exported with `pointsAtFigure: true`: the solver
   skips it unless the text alone gives everything needed. (Only about a
   quarter of such hits really depend on the figure, `npm run audit:figures`,
   so skipping all of them would drop solvable rows.) `apply.ts` rejects any
   solution that leans on a figure its row does not carry. Never describe a
   figure you have not seen.
4. **The solution is not part of a question's identity.** `content_hash`
   (`src/lib/upload/hash.ts`) is built from the text, the options and the key
   (MCQ) or excludes the solution by design (subjective, numeric). Filling it
   in keeps every row's id and hash. Do not touch any other column.
5. **Language follows the question.** English questions get English
   solutions. MPSC Mains rows are Marathi language papers stored in Marathi:
   their solutions are written in Marathi. MPSC Prelims rows are English with
   a Marathi translation (`question_translations`, migration 0118): write the
   English solution only; the translation's solution is out of scope. A
   Marathi reader still sees it: `solutionVersions`
   (`src/lib/i18n/bilingual.ts`) falls back to the English solution.
6. **Back up before any bulk write:** `npm run db:backup`.

## 4. How a solution is written

Same style as the solutions already in the bank (read 20 of them for the
exam first).

- Short steps, one idea per line, usually 3 to 8 lines. Start from what the
  question gives, end with the answer it asks for. For an MCQ, the last line
  names the option, as "So the answer is (B) 3."
- Plain words. Never "stored" for the answer or key ("the stored answer");
  as science it is fine ("bile is stored in the gall bladder"). Never doubt
  the key.
- Maths inside `\( ... \)` inline and `\[ ... \]` on its own line. Use LaTeX,
  not Unicode symbols, for maths (`\pi`, `\times`, `\leq`, not π × ≤). Balanced
  delimiters.
- No em dash or en dash anywhere (`CLAUDE.md`, voice rule). Use a full stop,
  colon, comma or brackets.
- Real line breaks, never a literal backslash-n.
- A table is a GFM pipe-table with its `|---|` separator line.
- Factual (GK, polity, history) questions: give the fact and why the other
  options are wrong in one line each, no essay.
- Numeric (IPMAT `numeric`) questions: end with the number the key holds.
  "Reaches the key" means `matchesNumericAnswer` (`src/lib/mocks/answers.ts`),
  the rule mocks grade by, so 0.5 and 1/2 are the same answer.

## 5. Build first (a small pipeline, tested)

The bank already has per-exam scripts that write solutions
(`scripts/imat/apply-solutions.ts` is the closest pattern). Build one shared
pipeline under `scripts/solutions/`, test first:

1. **`scripts/lib/solutionText.ts`**: the pure checks every solution must pass
   before it is written: empty, control characters (an escape eaten on the
   way), en or em dash, unbalanced `\( \)` / `\[ \]`, literal `\n`
   (`literalNewlineFields`), "stored" for the answer or key, and a line break inside a
   `\( ... \)` zone. That last one is how an escape eaten by JSON shows:
   `"\neq"` in a JSON string is a line break followed by "eq", and `\nu`,
   `\nabla`, `\not` the same, none of which is a control character the other
   check sees. Lift the rest from `scripts/imat/apply-solutions.ts`
   `problems()` rather than retyping them, and have the IMAT script use the
   shared one. Spec: `tests/solution-text.test.ts`.
2. **`scripts/solutions/export.ts`**: writes a batch of questions to solve
   (gitignored, under `generated-papers/solutions/`): id, exam, subject,
   chapter, text, context, options with labels, the key, format,
   `numeric_answer`, `image_url`. The key goes in a SEPARATE file from the
   questions, so the solving step stays blind. Selection by `--exam`,
   `--limit`, and the priority order of section 7. Questions sharing a passage
   (`context`) stay in the same slice, so one solver reads them together. The
   skips of rule 3 are left out and listed. Read-only.
3. **The drafts**: one JSON per batch,
   `{ "<questionId>": { "solution": "...", "solvedAnswer": "B" } }`, written
   by solving from the questions file alone.
4. **`scripts/solutions/apply.ts`**: dry run by default, `--apply` writes.
   For each draft: the checks of step 1 pass, `solvedAnswer` equals the key,
   the row is still PUBLIC, not blocked, not cancelled, and its solution is
   still empty (re-read at write time). Anything else is listed and not
   written. An update whose filter matches no row returns no error, so the
   update selects the row back and only a returned row counts as written.
   Prints counts: written, disputed, skipped and why.

Part B is a code change, so it needs the owner's OK on a before/after sheet
(`CLAUDE.md`, UI changes):

5. Add `steps?: string[]` to `PracticeProblem`. `PracticeSet.tsx` shows the
   steps under the answer once it is revealed (as worked examples show
   theirs), and `src/lib/chat/notesItem.ts` gives them to V as the SOLUTION
   of a practice rep. Tests first, then fill the steps chapter by chapter,
   editing the `_data` files with the Edit tool (shell heredocs eat
   backslashes in LaTeX). Keep `method` where it exists. Rule 1 applies here
   too: a rep's `answer` is one we wrote, not an official key, so it can be
   wrong. Solve blind; a rep whose working does not reach its answer gets no
   steps and goes on the disputes list. After each chapter:
   `npm run notes:lint`, `npm run notes:latex`, typecheck.

## 6. Disputes and skips

Every question whose working does not reach the key, and every skip, goes
in `generated-papers/solutions/disputes-<batch>.md` (gitignored: it may quote
student-facing content but no student data): id, exam, the key, what you got,
one line on why. The owner reads it. A dispute is a question, not a verdict:
the key may be wrong, or the question may be defective as printed. Never act
on it yourself.

## 7. Order of work

1. **Build** section 5, steps 1 to 4, with tests. Gate, merge.
2. **Pilot:** 100 bank questions (40 NEET practice, 40 Foundation, 20 IPMAT
   Indore) and one notes chapter (`jee-mains-physics/electrostatics`, which
   holds the 0.6 m question). Stop and show the owner: the counts, 10
   solutions picked at random, and the disputes. Continue only on their OK.
3. **Then by use, busiest first:** questions students tap Ask V on
   (`chat_interactions.asked_question_id`), questions in published mocks
   (the JSON list `mock_tests.questions`, where `status = 'published'`; read
   `src/lib/mocks/` for its shape), then the rest of each exam, biggest groups
   first. (Measured 2026-10-24: only 2 Ask V questions lack a solution, so for
   the bank this step is small.) For notes, the items students ask V about
   first (`chat_interactions.asked_notes_item`), then chapters in order of
   traffic.
4. **MPSC Mains (Marathi) last,** as its own batch, after the owner has seen
   five Marathi solutions.

Agents: drafting is done by Haiku 5.5 agents, at most 3 at once (owner's
standing rule for ingestion work). Drafting by agents is what makes it blind:
a session that exports both files and drafts itself has the key file in reach.
Agents only draft from the questions file; they never see the key file, never
write to the database and never touch git. Only `apply.ts` compares a draft to
the key. The main session checks every batch and alone runs `apply.ts`,
commits and merges.

On a four-option MCQ, flawed working can still land on the right letter, so
"reaches the key" does not prove the working sound. The main session's read
(section 8) is the check on that; record in the progress log how many read
solutions it rejected, so the pilot shows how often it happens.

## 8. Done, per batch

- `apply.ts` dry run clean, then `--apply`; counts recorded in the batch's
  commit message (or the progress log below for DB-only batches).
- 10% of the batch read by the main session before applying.
- Every Marathi draft that reaches the key read in full before applying
  (b31, b36: about one in eight has a wrong grammar term or gloss).
- A picture question the solver skipped without opening its picture goes
  back as its own small batch (b35b: one solver skipped 19 unopened).
- `npm run audit:text -- <source substring>` shows no new hits. Its argument
  is a `source_file` substring, not an exam name: an exam name scans nothing,
  prints "NOTHING SCANNED" and still exits 0.
- The SQL of section 2 shows the gap shrinking by what was written.

## 9. Out of scope

Solutions for Marathi translations of English questions; withdrawn or
cancelled questions; PRIVATE rows; changing any key; V working out its own
steps (owner considered it 2026-10-24 and chose this backfill instead).

## 10. Progress log

One line per batch: date, exam, written, disputed, skipped.

- 2026-10-24: spec written; nothing filled yet.
- 2026-10-24, pilot (3 Haiku agents, 104 exported): written 92 (NEET 34,
  Foundation 37, IPMAT Indore 21). Disputed 2, both with the key right and the
  draft wrong (fungi class, reading passage). Settled by the main session 2
  (one letter mislabelled under correct working, one "stored" reworded).
  Skipped 10 by the solvers, 1 at export (no key). Main session read 15 of 92
  before writing and rejected none; one loose wording seen after ("morels and
  truffles are edible mushrooms": they are sac fungi; fixed to "fungi").
- 2026-10-24, b01 MPSC Group B & C Prelims (324 exported): written 182.
  Disputed 9 (key right 5, question ambiguous 1, key doubtful 3: in the
  batch's disputes file). Skipped 114 by the solvers, nearly all current
  affairs Haiku does not know; 19 left undrafted. Read 25 of 182, rejected 0.
- 2026-10-24, b02 MPSC Group B & C Prelims (324 exported): written 252.
  Disputed 8 (key right 5, key doubtful 2, judgement 1). Skipped 64. Read 30
  of 252: 2 wording slips (a fund's name, "one more triple bond") fixed before
  writing, plus 3 option symbols put in LaTeX. Paused here at the owner's
  word; b03 is exported (324 questions) but not drafted.
- 2026-10-24, b03 MPSC Group B & C Prelims (324 exported, resumed after the
  pause): written 164. Disputed 10 (key right 3, key doubtful 2, judgement 5).
  Skipped 150 (geography and history of Maharashtra Haiku does not know).
  One solver left out solvedAnswer: read from its own last lines, all 22
  matched. Read 30 of 164, rejected 0.
- 2026-10-24, b04 MPSC Group B & C Prelims (398 exported, the rest of the
  exam): written 307. Disputed 7 (key right 3, judgement 4). Skipped 84.
  Read 35 of 307: one calendar solution rewritten to work from the
  question's clue, one quoted symbol put in LaTeX. Group B & C first pass
  done: 905 written of 1,351 fillable; the rest are skips and disputes.
- 2026-10-24, b05 MPSC State Services Prelims (324 exported): written 190.
  Disputed 12 (key looks wrong 1: Krebs hydration; key doubtful 1; key right
  4; judgement 6). Skipped 108, 14 undrafted. Read 30 of 190, rejected 0. A
  solver flagged one duplicated question and one garbled one (disputes file).
- 2026-10-24, b06 MPSC State Services Prelims (324 exported): written 231.
  Disputed 13 (key doubtful 2, key right 4, judgement 7). Skipped 79. One
  solver escaped its line breaks twice (33 drafts) and one left out
  solvedAnswer (23); both mended, and apply.ts now does it itself
  (repairDraft). Read 30 of 231, rejected 0.
- 2026-10-24, b07 MPSC State Services Prelims (328 exported, the rest of the
  exam): written 195. Disputed 15 (key doubtful 1, key right 5, judgement 9).
  Skipped 117 (mostly Maharashtra history). Read 30 of 195: one wording slip
  fixed before writing. State Services first pass done: 616 written of 961.
- 2026-10-24, b08 IPMAT Indore (324 exported, in-mock first; 64 numeric):
  written 287. Disputed 16 (two maths ones re-derived: key right; nine
  sentence-order items, the drafting model's weakest kind). Skipped 20.
  Read 35 of 287, rejected 0. The doubled-backslash check raised one false
  alarm on a matrix row break; the check was fixed (environments skipped).
- 2026-10-24, b09 JIPMAT (324, in-mock first) + NDA (17): written 302.
  Disputed 8 (key right 5, judgement 3). Skipped 31. Read 35 of 302 and the
  six the solvers flagged; one triangle count held back (asserted, not
  shown). Four content defects listed for the owner. In-mock questions now
  done everywhere except MPSC Mains (Marathi, last by the spec).
- 2026-10-24, b10 Foundation Course (324 exported, 35 with pictures):
  written 266. Disputed 13 (key doubtful 2, key right 4, judgement 7).
  Skipped 44. One solver answered its 7 picture questions without opening
  them: held back, and apply.ts now rejects a picture question's draft
  without "imageSeen": true. Read 35 of 266: one wording slip fixed.
- 2026-10-24, b11 Foundation Course (324, 39 with pictures): written 279.
  Disputed 11 (key doubtful 3, judgement 8). Skipped 34. Every picture
  draft carried imageSeen. Read 35 of 279: one misleading line fixed.
- 2026-10-24, b12 Foundation Course (324, 37 with pictures): written 281.
  Disputed 6 (key right 2, key doubtful 1, judgement 3). Skipped 37, several
  for malformed questions (duplicate or empty options) now listed for the
  owner. Read 30 of 281, rejected 0. Running total: 3,028 written.
- 2026-10-24, b13 Foundation Course (324, mostly chemistry): written 276.
  Disputed 2 (one key looks wrong: Fe2O3 + CO redox). Skipped 44, many for
  malformed items (blank or duplicate options). Read 30 of 276, rejected 0.
  Running total: 3,304 written.
- 2026-10-24, b14 Foundation Course (324, 31 with pictures): written 272.
  Disputed 6 (one key looks wrong: the solutions matching; key right 1;
  judgement 4). Skipped 46. Read 30 of 272, rejected 0. Running total 3,576.
- 2026-10-24, b15 Foundation Course (324, atoms, electricity, motion):
  written 282. Disputed 11 (keys look wrong 4, key or figure wrong 1,
  question defect or ambiguous 4, key right 2). Skipped 31. Read 30 of 282:
  one `\times` outside maths delimiters, which prints as text; fixed, and
  `solutionProblems` now refuses it. The same scan found 3 b04 rows already
  live with it (SUGGESTIONS.md ledger). From slice 07, agents read numbered
  statements 1 to 4 as options (a) to (d) in order, saying so. Running
  total 3,858.
- 2026-10-24, b16 Foundation Course (324, light, magnetism, gravitation):
  written 276. Disputed 12 (keys look wrong 2: refraction-angle and fuse
  wire; key doubtful or question cut off, garbled or ambiguous 7; key right
  3). Skipped 36. Read 30 of 276, rejected 0. Running total 4,134.
- 2026-10-24, b17 Foundation Course (324, sound, energy, pressure, light):
  written 286. Disputed 16 (keys look wrong 4, doubtful 3, question
  ambiguous 6, key acceptable 1, key right 3; one picture opened by the main
  session). Skipped 22, two of them held back by the main session although
  the key matched (a misprinted item; a key pairing Nm with erg). One
  solution reworded to agree with its option. Read 30 of 286, rejected 0.
  Running total 4,420.
- 2026-10-24, b18 Foundation Course (last 29) + NEET (295): written 275.
  Disputed 17 (keys look wrong 4, doubtful 3, question cut off or
  incomplete 3, key right 7). NEET carries duplicate questions, some with
  different keys. Skipped 32. Read 45 of 275 (a larger sample for NEET
  biology): one right letter on a wrong reason, rewritten, and the brief now
  asks for the true reason on statements questions. Running total 4,695.
- 2026-10-24, b19 NEET (324, respiration, chemistry): written 279.
  Disputed 8 (question ambiguous 3, key acceptable 1, key right 4; one
  picture opened by the main session). Skipped 37. Read 45 of 279: one
  unbalanced equation rewritten, one figure-to-option mapping line added.
  Running total 4,974.
- 2026-10-24, b20 NEET (324, physics and physical chemistry, 66 pictures):
  written 298. Disputed 5 (key looks wrong 1, doubtful 1, key right 2, and
  one letter slip under right working, relabelled and written). Skipped 20;
  2 never drafted (a late solver edit dropped them; the brief now asks for a
  re-check after any late edit). Read 45 of 298, all clean. Running total
  5,272.
- 2026-10-24, b21 NEET (324, kinematics, optics, properties of matter, 73
  pictures): written 294. Disputed 8 (key looks wrong 1, doubtful 1,
  question defect or ambiguous 3, key right 3; three pictures opened by the
  main session, which found one solver had read each of two graphs from the
  other's question). Rejected 3 (a degree sign in the last line), fixed.
  One held back (a key pairing x^2 y = c with a rectangular hyperbola).
  Skipped 21, 1 never drafted. Read 45 of 294. Running total 5,566.
- 2026-10-24, b22 NEET (324, rotation, work-energy, biotechnology, 40
  pictures): written 300. Disputed 8 (key looks wrong 1, doubtful 1, text
  and figure disagree 1, key acceptable 2, key right 3; four pictures
  opened by the main session). Skipped 16. Read 45 of 300, all clean; the
  brief now forbids reading a figure to fit an option. Running total 5,866.
- 2026-10-24, b23 NEET (last 141) + IPMAT Indore (200): written 298. NEET
  done. Disputed 10 (key doubtful 1, key acceptable 6 incl. four sentence
  orderings, key right 3). Rejected 1 (answer line not last), fixed.
  Skipped 33, many IPMAT English items with two defensible options. Read 45
  of 298, all clean. Running total 6,164.
- 2026-10-24, b24 IPMAT Indore (last 122) + JIPMAT (202): written 300.
  IPMAT Indore done. Disputed 1 (solver arithmetic slip, key right).
  Skipped 23, mostly JIPMAT reasoning items whose options are pictures the
  row does not carry. 30 drafts lacked solvedAnswer and were read from
  their own last line. Two matrices given brackets. The main session
  checked the bar chart behind five data questions. Read 40 of 300.
  Running total 6,464.
- 2026-10-24, b25 JIPMAT (last 51) + IPMAT Rohtak (172) + MH SB 11 (100):
  written 296. JIPMAT and IPMAT Rohtak done. Disputed 9 (keys doubtful 3:
  two roots truncated rather than rounded, one passage reading; ambiguous
  or unsettleable 3; key right 3; one picture opened by the main session).
  Skipped 18. Read 40 of 296, all clean. Running total 6,760.
- 2026-10-24, b26 MH SB 11 (last 32) + JEE Mains (117) + MH SB 9 (59):
  written 204. Disputed 0, rejected 0, skipped 4. Read 35 of 204, all
  clean. Every fillable row outside MPSC Mains is now drafted. Running
  total 6,964.
- 2026-10-24, owner cleared the MPSC Mains ENGLISH booklets (the Marathi
  half still waits for 5 samples). export.ts gained --subject.
- 2026-10-24, b27 MPSC ASO Mains, English booklet (338): written 259.
  Skipped 70 (grammar and vocabulary items where two answers are
  acceptable English). Disputed 9 (key looks wrong 1: musomania for
  melomania; doubtful 6; ambiguous 1; key right 1). One solution's false
  rule ("career has one r") rewritten. Read 40 of 259. Running total 7,223.
- 2026-10-24, b28 MPSC STI (215) + PSI (110) Mains, English booklets:
  written 241. Skipped 67. Disputed 17 (key looks wrong 1: "have seen ...
  a few minutes ago"; doubtful 4; ambiguous 5; Indian-textbook convention
  2; key right 5, mostly rhetorical-question transformations). Read 40 of
  241. Running total 7,464.
- 2026-10-24, b29 MPSC PSI (79) + State Services (100) + Group B Combined
  (30) Mains, English booklets: written 159. The English half of MPSC
  Mains is done. Skipped 45. Disputed 5 (key doubtful 1; Indian-textbook
  convention 3; key right 1). Read 35 of 159. Running total 7,623. Next:
  the Marathi half, after the owner reviews 9 Marathi sample drafts.
- 2026-10-24, owner reviewed the Marathi samples and approved the Marathi
  half, with a Marathi last line ("म्हणून उत्तर (X) ..."). The 7 samples
  that matched the key were written (7,630).
- 2026-10-24, b30 MPSC ASO Mains, Marathi booklet (324): written 214.
  Skipped 99 (the brief now says skip when two options are close).
  Disputed 11 (keys look wrong 2: पूर्ण भविष्यकाळ, मिश्रवाक्य; unsettled
  2; key right 7, all technical grammar: प्रयोग, संधी, उच्चारस्थान). The
  agents are weak on technical Marathi grammar, so the main session read
  every matched प्रयोग/संधी/विभक्ती/उच्चार solution (25): one wrong
  mechanism rewritten (नीरव), one held back (misprinted option). Running
  total 7,844.
- 2026-10-24, b31 MPSC ASO (220) + STI (104) Mains, Marathi booklets
  (324): written 178. Skipped 144 (word origins, शब्दसिद्धी and विशेषण
  sub-types the agents would not settle). Disputed 2 (key right 1, Marathi
  prefixes on अजाण; doubtful 1, शब्दशक्ती for the clock sentence). The
  main session read all 179 matched solutions: 22 fixed before writing
  (wrong glosses such as जलद, loose rules such as द्विगु "first word
  stressed" and विसर्ग to ओ, a last line off the option text), 1 held
  back ('आपण'). Running total 8,022.
- 2026-10-24, b32 MPSC STI (259) + PSI (70) Mains, Marathi booklets
  (329): written 180. Skipped 137. Disputed 8 (key right 5, the drafts
  wrong on बाईलखाद्या, उपसर्ग, इत्थंभूत, लक्षणा and a ने-subject भावे
  sentence; defensible 2; doubtful 1, a जे ... ते sentence keyed "none of
  these"). The main session read all 182 matched: 15 fixed before writing
  (वड्याचे तेल glossed wrongly, a सामान्यरूप example that broke its own
  rule, द्वितीया and चतुर्थी sharing स, ला, ते), 2 held back. One slice
  file came back missing 4 of 35 ids after a check "by eye"; the brief now
  requires a parser check. Running total 8,202.
- 2026-10-24, b33 MPSC STI (4) + PSI (236) + State Services (90) Mains,
  Marathi booklets (330): written 166. Skipped 156. Disputed 8 (key right
  2, युवती plural and धनुः + वात; defensible 1, क्वचित; doubtful 5,
  including two keys that call क्रियाविशेषण विकारी). The main session read
  all 166 matched: 17 fixed before writing (adjective examples for a noun
  rule, option labels written in Marathi letters, wrong options left
  unexplained), none held back. Running total 8,368.
- 2026-10-24, b34 MPSC State Services (7) + Group B Combined (43) Mains,
  Marathi booklets (50): written 19. Skipped 30. Disputed 1 (key
  defensible, शोभणे as सकर्मक). Read all 19 matched: 6 fixed (two called a
  'झाल्यावर' sentence मिश्र when it is केवल; a word origin; the old
  धर्मिवाचक/धर्मवाचक division; unexplained misspellings). This ends the
  new questions in the MPSC Mains Marathi booklets: what is left there is
  only questions the agents skipped (a second pass is the owner's call).
  Running total 8,387.
- 2026-11-03, b35 MPSC Forest Service Prelims (383 exported, 11
  cancelled left out): written 213, plus 3 of the 23 picture questions
  sent back in b35b (one solver had skipped 19 pictures unopened).
  Disputed 7 (key right 4: a proverb, two passages, the 2016 paper's T20
  count; judgement 3). Skipped 160+20, nearly all current affairs and
  close options. Read 40 + all 53 Marathi: 5 English fixed before
  writing (3 Unicode maths), 4 Marathi corrected in place after (किरकिर
  is अनुकरणवाचक; a garbled option line; an unexplained option; quote
  marks).
- 2026-11-03, b36 MPSC Agriculture Service Prelims (672 exported, 9
  cancelled left out): written 400. Disputed 8 (key right 4, key
  doubtful 4: "King Solomon" as a period, two right adverb positions, a
  passage subject, जिवाची उलघाल). Skipped 264, mostly facts and dates
  Haiku does not know. Read 70 + all 88 matched Marathi: 18 fixed before
  writing (wrong grammar terms: जेथे is not a pronoun, परीस is the
  शब्दयोगी अव्यय, तज्ज्ञ is tat + jña, भावकर्तृक; figs ARE grown in the
  peninsula; a "same date as above"). Running total 9,003.
- 2026-11-03, b37 MPSC State Services Prelims (1,047 exported: the new
  CSAT and 2023-2025 GS, plus what no batch had tried) and b38 (20 Group
  B Combined Mains GK): written 668 + 9. Disputed 30. Read about 160
  and every Marathi match; 3 wording fixes and 29 drafts whose answer
  line was not last (moved by script before writing).
- 2026-11-03, b39 + b40, the RETRY pass (owner: "complete whole mpsc
  remaining solutions end to end"): every MPSC question an earlier batch
  had skipped, 1,664 + 766, drafted by Sonnet 5.5 agents because Haiku
  had already declined them. Written 450 + 152; disputed 55 + 22; about
  1 in 4 solved, nearly all of the rest current affairs, dates and
  Maharashtra facts no solver could confirm. Read all 150 Marathi
  matches: 12 fixed (a misglossed word, a made-up word "पडवले",
  grammar-term slips) and 3 turned to skips (two settled by
  elimination, one with a second fair answer).
- 2026-11-03, b41: 56 picture questions solvers had skipped without
  opening the picture, sent back on their own: written 10. Two drafts
  had lost every LaTeX backslash ("(60^circ)", "8 div 2"), which no
  check caught; `solutionProblems` now refuses it (commit 8ca624baf and
  after). MPSC now 5,223 of 7,179 PUBLIC with a solution, up from 3,318
  this morning; about 1,820 remain, each declined by two solvers.
  Running total 10,292.
- 2026-11-03, b42 + b43: the ~1,820 left, sent to web-checked agents
  (search the fact, never the question; no quiz or key sites). Sonnet
  agents barely searched and one ignored the source rule, so the rest
  went to Opus, which settled half to three quarters of each fact
  group. Written 660 + 130. Eight drafts turned to skips on thin or
  single sources, two settled only by elimination.
- 2026-11-03, b44: every remaining disagreement (144 drafts that
  reached another answer, 83 "no option fits" skips) read by the main
  session: 24 keys hold and got a solution; the other 203 are listed by
  paper in `scripts/mpsc/KEY_DOUBTS.md` for the owner (about 73
  defective as printed, 130 with a doubtful key). MPSC now 6,037 of
  7,179 PUBLIC with a solution; 1,142 without: those 203 plus about
  940 no solver could settle (mostly current affairs, dates and
  Maharashtra facts). Running total 11,106.
- 2026-11-03, owner ruled on KEY_DOUBTS.md: notice + grace on all 203,
  MPSC's key kept. Each notice now heads its question's solution (204
  rows, 113 Marathi translations; `scripts/mpsc/apply-notices.ts`), so
  those 203 are no longer without a solution; the whole-paper mocks grace
  them. MPSC now 6,240 of 7,179 with a solution; the ~940 left are the
  questions no solver could settle.
- 2026-11-16, second pass (owner: "fix this", the 2,082 PUBLIC rows
  without a solution; scope B + C + D + Mains grammar). Measured first:
  189 are cancelled (left alone), 452 came from five MPSC papers added
  on 11-04 after the backfill ended, ~494 were October Haiku skips no
  stronger model had retried, ~147 were held disputes, ~800 were old
  MPSC rows three solvers had declined.
- 2026-11-16, b45 the five new MPSC papers (Group B 4 Jan 2026, Group C
  11 Jan 2026, Group B 14 Jun 2026, State Services GS + CSAT 31 May
  2026), Haiku: written 301 of 452, disputed 3, skipped 148 (2025-26
  current affairs, Maharashtra facts). Read 37 and all 4 Marathi: one
  ionic charge (Ca^{2+}) outside maths markers, which no check caught;
  `solutionProblems` now refuses a power or subscript outside the
  markers (tests/solution-text.test.ts).
- 2026-11-16, b46 RETRY of the Foundation, NEET practice, IPMAT, JIPMAT
  and NDA rows (641, Sonnet, told to mark broken questions "DEFECT:"):
  written 216 that reached the key; read 30, held 2 (a hedged hepatitis
  answer, an unbacked growth-rate claim), fixed 2 lost maths markers.
  Disputed 78 and ~130 DEFECT skips, every one read by the main session
  with its picture opened.
- 2026-11-16, b48 the practice fixes that review produced (owner: "fix
  the clear ones, list the rest"): 86 Foundation, NEET practice and NDA
  practice rows changed in place, hash recomputed
  (`scripts/reviews/apply-practice-key-fixes-2026-11-16.ts`, data and
  reasons in `scripts/reviews/data/`): 45 keys flipped where the main
  session, the blind solver and NCERT agree (e.g. an egg with 10
  chromosomes gives 18 autosomes, not 9), 40 misprints corrected
  (duplicate options, Excel-mangled ratios, wrong units, a figure
  description that contradicted its figure), each with a solution. The
  soda-lime row was first flipped and then reverted the same day: its
  key is not clear (textbooks 3:1, reality 1:3). The Foundation sources
  (`scripts/foundation/data`) carry the same edits, so a re-commit
  reproduces the fixed rows. Past-paper keys (IPMAT, JIPMAT) were never
  changed. The 104 questions not fixable on the evidence are listed in
  SUGGESTIONS.md (2026-11-16). No fresh db:backup: pg_dump lost its
  connection mid-COPY of `questions` three times ("SSL SYSCALL error:
  EOF"); the 11:01 backup of the same day stood in, and every touched
  row was saved first (`generated-papers/solutions/b48-practice-fixes`).
- 2026-11-16, b49 web-checked Opus pass on the 151 new-paper rows b45
  left (the rules now in DRAFT_BRIEF.md "Web-checked pass"): written 92,
  disputed 1 (Karve's 1916 aims), skipped 58 (thin or disagreeing
  sources, a few TWO-FIT/DEFECT). Every match read with its sources
  (government sites, PIB, the Acts, the Economic Surveys, newspapers).
  Yield by topic: current affairs 16-19 of 20, Maharashtra and history
  facts 6-11 of 20.
- 2026-11-16, b47 one Opus pass on the 264 MPSC Mains grammar rows three
  solvers had declined, told to settle them from Walimbe, Molesworth,
  Date-Karve or a dictionary it could open and never from memory:
  written 44, disputed 2, skipped 218 (most "TWO-FIT": two options both
  defensible by the references). Yield about 1 in 6, so a further pass
  is not worth it. Every Marathi match read in full.
- 2026-11-17, totals: 2,082 PUBLIC rows without a solution on 11-16,
  1,344 after (189 of them cancelled): 653 solutions written
  (301 + 216 + 92 + 44) plus 85 practice rows fixed with a solution.
  Running total 11,844.
- 2026-12-18, b50 MPSC Group B & C Prelims 2015-2017 (the rows published
  after b01-b04), main session only, drafted blind of the key: written
  1,076, skipped 160 (unreadable picture questions and the like).
  Disputes settled against the key, no key changed: dc497691 D,
  80316c02 C, 1350aba3 B (re-derived, key right); f118bcc9 and a5e26175
  skipped. An `--apply` fetch failed after 17 writes; the re-run wrote
  the rest and the undo list was rebuilt
  (`written-recovered-2026-12-18-run6.json`). Then 583 Marathi solutions
  for the new rows (scripts/mpsc/MR_SOLUTIONS.md). No fresh db:backup
  (pg_dump dropped mid-COPY each time); the undo files stand in. 328
  PUBLIC uncancelled Group B & C rows still have no solution (the 160
  skipped plus the hard 2018-2026 rows), parked for the owner.
- 2026-12-18, b51 MPSC Group B & C Prelims, the 328 left after b50, main
  session only, drafted blind of the key: written 64, skipped 264.
  Twelve disputes: four re-derived and written to the key (e71f244c C,
  b7de83cd D, c15e5659 B, 2f82c099 C), eight skipped (3b546033,
  7e2b9592, 635c4170, 3038ac95, 748fa562, 9a634945, 5544fd2c, 06f93402);
  no key changed. The 264 are mostly 2015-2018 news facts no reliable
  source confirmed, two-fit Marathi grammar items and picture puzzles
  that could not be read with certainty. Yield about 1 in 5; a further
  pass is not worth it without a better source. Marathi for the 64 and
  for 19 Group B Combined Mains rows that lacked one: MR_SOLUTIONS.md.
- 2026-12-20, b52 MPSC Group B Combined Mains (Paper 1 language and
  Paper 2 General Studies, 2019-2025), main session only, drafted blind
  of the key: 963 drafted, 890 written, 68 skipped. Disputes: ce422bf2
  re-derived and written to the key (D); six skipped as key doubts
  (9dd500a5, b4ef7845, 36fb6dea, 95d8287f, 2979cf22, plus e24c44f7 as
  unverifiable); five stay disputed from before (43a45696, b1b4c1a2,
  098e8fdf, b0887aea, 0dd9dd8e). No key changed: the doubts wait for
  the owner (notice + grace, like scripts/mpsc/KEY_DOUBTS.md). After it,
  119 of the exam's 1,100 PUBLIC rows have no solution. Marathi for the
  329 new General Studies solutions: MR_SOLUTIONS.md.
- 2026-12-20, b53 MPSC Group B & C Prelims, `--retry` on the 262
  fillable rows still without one (76 cancelled left out). The 119
  disputed 2 to 4 times in b50/b51 were not re-solved: they need the
  owner's key ruling. Of the other 143 (2015-2016 news facts and figure
  puzzles), 4 drafted: 976b8fdd written, three disputed and skipped
  (635c4170 key C, 1de66dd5 key D, f118bcc9 key C). Stopped there:
  yield too low without a better source. 337 PUBLIC uncancelled rows
  have no solution.
- 2026-12-30, b54 MPSC Group C Combined Mains (995 empty, 17 cancelled
  left out), drafted blind by Sonnet agents in 25 slices, every draft read
  in the main session: 978 drafted, 861 written, 104 skipped (misprints,
  two defensible answers, facts no reliable source confirmed), 13 left
  disputed. No key changed. The 13: f8d2b528, d09e609d, 994e6ea5,
  35e741f7, 5d837695, 5e4894cc, a19d2bbf, 3b1737f7, a95d7ce5, 830d4e12,
  8ab93fdc, 8b3da816, 51355a10. Main-session corrections: 76983f06 and
  216e724a (wrong letter), 6d1e79c6 (rewritten). Learnt: a last line that
  quotes an option with an en dash is rejected, so tell agents to write
  "-". English and Marathi language rows have no translation row and get
  one solution. Marathi for the 257 General Studies ones: MR_SOLUTIONS.md.
- 2026-12-30, b55 MPSC Group B & C Prelims, a last web pass over the 261
  fillable rows still without one (76 cancelled left out). Slices 1-6 by
  Sonnet agents (blind, sources required), 7-8 (Marathi, Polity,
  Reasoning with pictures) in the main session. 99 written, 8 disputed,
  154 skipped (no reliable source, or two options fit). No key changed.
  238 PUBLIC rows now have no solution, 76 of them cancelled. Stop here
  unless a better source turns up. Every new one that has a Marathi copy
  got its Marathi solution too (77).
  Owner said yes to notice + grace on 15 (2026-12-30). Each was checked
  again first: 13 written (KEY_DOUBTS.md), 2 left out. 71da323e (the three
  statements read as alternative debt targets, so key D can stand) and
  3b546033 (no source found against singing as an aim of Karve's
  university). Weaker, not asked: 635c4170, 66648625, ca1dfd8a.
