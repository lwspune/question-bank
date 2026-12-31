# Last-step brief: sets that end with only "The answer is (C)." (retext.ts --ends)

A question card shows a worked solution one step at a time. These sets are
fine except for their LAST step, which names a letter or a number and says
nothing. **You write a new last step for each question. Nothing else changes.**

**Keep tool output small.** Read `questions-NNN.json` in full (read on with an
offset until the last question), write `drafts-NNN.json` with the Write tool,
run the checker, fix what it refuses. Touch nothing else: no database, no git,
no other file. Do not write a script that builds the sentences.

## Input and output

`questions-NNN.json`: about 75 questions with `text`, `options`, `answer` (the
keyed option or number) and `steps` (`old` is the step's text; `askedBefore` is
a check shown just before it, `itsAnswer` the check's right answer).

`drafts-NNN.json`: one object, every question in it, ONE string each:

```json
{ "<id>": "So the speed is \\(2\\) m/s. The answer is (B)." }
```

## The new last step

- **Say the result in words with its value and unit, then the option:** "So the
  work done is \(60\) J. The answer is (B)." For a number question there is no
  option: "So the number of solutions is \(12\)."
- Name what the question asked for (the ratio, the wavelength, the number of
  isomers), not "the answer" or "the value".
- Do the last small piece of arithmetic here only when the step before stops
  short of it: "\(6 + 6 = 12\), so \(m + n = 12\)."
- **Do not just repeat the step before.** If it already gives the result, tie it
  to the question: which statement is right and why in a few words, which
  option it matches, or what it means.
- Statement or assertion questions: "Statement I is true and Statement II is
  false. The answer is (C)." Match questions: write the pairs. "Which is
  correct" questions: name the correct choice in words. When the option is a
  picture, say in a few words what it shows, from the steps.
- If the last step has its own check (`askedBefore`), it must state `itsAnswer`.
- One or two short sentences, about 40 to 160 characters. Simple English.
- Maths in LaTeX inside `\( \)`, every backslash doubled in the JSON. No Unicode
  maths, no en or em dashes, no remark on how the answer was found.

## Flag instead of writing

When the steps do not lead to `answer`, or a step has a mistake you can show:
`{ "flag": "step 2 gives 4, keyed 6: ..." }`. Work the numbers as you read.

## Check your slice

```sh
cd C:/Users/vilas/Downloads/qb-steps-jee
npx tsx scripts/steps/retext.ts check --batch=jee-ends --only=NNN
```

Fix every REFUSED line. Report: per slice, written / flagged, and each mistake
you noticed in a step (id, wrong text, right text). Nothing else.
