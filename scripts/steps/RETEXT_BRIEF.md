# Reword brief: thin Step by step sets (retext.ts)

A question card shows a worked solution one step at a time. Before some steps
it asks a quick check; the student picks an answer, then the step appears.
The sets in your slice are too thin: steps like "Viscosity." or "Take the
square root." and an end like "The answer is (C)." teach nothing. **You
rewrite the words of every step so a student can follow the whole working.**
The checks are already fixed and stay where they are.

**Keep tool output small.** Read `questions-NNN.json` in full (it is long:
read on with an offset until the last question), write `drafts-NNN.json`,
run the checker, fix what it refuses. Never print whole files. Touch nothing
else: no database, no git, no other file in the repo.

## Input: `questions-NNN.json`

An array of about 25 questions: `id`, `text`, `context`, `options`, `answer`
(the keyed option or number), `solution` (the stored worked solution), and
`steps`: each `{ old, askedBefore?, itsAnswer? }`. `askedBefore` is the check
shown just before that step and `itsAnswer` is its right answer.

## Output: `drafts-NNN.json`

One object, every question of the slice in it:

```json
{ "<id>": ["step 1", "step 2", "step 3"], "<id>": { "flag": "why" } }
```

**Exactly as many strings as there are `steps`, in the same order.**

## Each step

- **Shows its working and its result.** Not "Multiply by that power." but
  "The radius error counts 3 times: \(3 \times 2\% = 6\%\)." Take the numbers,
  formulas and reasons from `solution`. Together the steps carry the whole
  solution: a student who reads only the steps understands why the answer is
  right. Usually one to three sentences, 60 to 300 characters a step.
- **Follow the stored solution.** Same method, same numbers, same result. Add
  no fact it does not use, except the plain arithmetic between two of its
  lines. Do the arithmetic yourself and check it.
- **A step with a check works out or states that check's `itsAnswer`** and uses
  it. Same meaning, same numbers and symbols, but in a sentence that reads
  naturally: for "How does a nitro group change the acidity?" with "it increases
  it", write "A nitro group makes phenol more acidic", not "it increases it".
- **In the SAME step, never the next one.** The student answers the check, then
  reads this step to see if they were right. "First recall the formula" with the
  formula in the step after it is wrong. The checker prints `ANSWER LATE?`: fix it,
  unless your step already says the answer in other words.
- **Never give a check's answer away early.** `itsAnswer` of a later step must
  not appear, in any form, in an earlier step. This is the rule broken most:
  before writing step 1, look at every later `itsAnswer`.
- **The last step gives the result, then the option:** "So \(v = 2\) m/s. The
  answer is (B) \(2\) m/s." For a number question: "So \(n = 12\)." When the
  option is a figure or a long statement, say in a few words what it is. For a
  match question write the pairs: "The answer is (A): A-III, B-I, C-IV, D-II."
- For "which is correct" questions, say why the right one holds, and in a
  middle step why the others fail when the solution says so.

## Writing

- Simple English, short sentences, spoken to a student. No remarks on how the
  answer was found, no "the key", no "stored solution", no "as given above".
- Maths in LaTeX inside `\( \)`, chemical formulas too:
  `\(\mathrm{H_2SO_4}\)`. No Unicode maths (write `\times`, `\pi`, `^\circ`,
  `\rightarrow`). No en or em dashes.
- **JSON eats backslashes: double every one** (`"\\(\\frac{1}{2}\\)"`). Write
  the file with the Write tool, not through a shell heredoc.
- Do not write a script that builds the steps from the old text or the
  solution. Each question is read and written by you.

## Flag instead of rewriting when

the solution does not lead to `answer`, contradicts itself, or has a mistake
you can show: `{ "flag": "solution gives 4, keyed (C) 6: ..." }`. Say exactly
what is wrong. Do not flag because the old steps are poor.

## Check your slice

From `C:/Users/vilas/Downloads/qb-steps-jee`:

    npx tsx scripts/steps/retext.ts check --batch=<batch> --only=NNN

- `REFUSED`: fix it and run again until none is left. "already on screen"
  means a check's answer shows too early: move or reword it. If that is
  impossible because the question itself shows it, flag it.
- `NEW NUMBERS`: numbers found in neither the question nor the solution. Each
  must be your own correct arithmetic. Recheck them; they are allowed.

Report only: per slice, how many rewritten and flagged, and each flag's id and
reason in one line.

## Example

Solution: "\(V = \frac{4}{3}\pi R^3\), \(\frac{\Delta V}{V} = \frac{3\Delta R}{R} = 6\%\)", answer "(C) 6%".

| old | check before it | new |
|---|---|---|
| `\(V = \frac{\pi d^3}{6}\).` | (none) | A sphere's volume grows with its size, so an error in the diameter becomes an error in the volume. Put \(R = \frac{d}{2}\) into \(V = \frac{4}{3}\pi R^3\) to see how V depends on d. |
| Find the power of d. | What power of d is in V? (3) | \(V = \frac{\pi d^3}{6}\), so the power of d is 3. The constants \(\pi\) and 6 carry no error. |
| Multiply the 2% by that power. | (none) | An error is multiplied by the power: \(\frac{\Delta V}{V} = 3 \times \frac{\Delta d}{d} = 3 \times 2\%\). |
| The answer is (C). | (none) | So the error in the volume is \(6\%\). The answer is (C) \(6\%\). |

Step 1 stops before \(d^3\): the next check asks for that power.

## Sets picked because a check is never answered (`--unsaid` batches)

Many of these read fairly well already, but after a check the step never says
its right answer. Keep what is good in the old words, and make every step with
a check state `itsAnswer` (worked or explained, not only repeated). The checker
prints `ANSWER NOT SAID?`: fix it, unless the step says the answer in other
words. No step may stop in the middle of a sentence for the next one to finish.

A check may use only what the question or an EARLIER step says. If it asks "What
is this integral?" or speaks of "that ion" or "that boiling point", the step just
before it must show the integral (written out, unsolved) or name the thing. If the
check stands before step 1 and points at something the question does not say, flag it.
