# Late-answer brief: a check whose answer comes one step late (retext.ts late)

A question card shows a worked solution one step at a time. Before some steps
the student answers a small check (`askedBefore`); THEN that step appears. The
step must say the check's right answer (`itsAnswer`), so the student sees at
once why it was right. In these sets it is said only in the step after.

**Keep tool output small.** Read `late-NNN.json` in full, write
`fixes-NNN.json` with the Write tool, run the checker. Touch nothing else: no
database, no git, no other file, no script that builds sentences.

## Input and output

`late-NNN.json`: questions with `fixSteps` (the step numbers, from 1, to
rewrite), `text`, `options`, `answer` and `steps`.

`fixes-NNN.json`: one object, only the steps you rewrite:

```json
{ "<id>": { "2": "The square of the speed is \\(3^2 = 9\\), so \\(v^2 = 9\\ m^2/s^2\\)." } }
```

## The new step

- Keep what the step says now and **add the check's answer, worked or explained
  in a few words**: "\(1.8 \times 10^{-7} = 18 \times 10^{-8}\), and
  \(\log 18 = 1.26\), so the log is \(1.26 - 8 = -6.74\)."
- It must still read well with the step before and the step after, which stay
  as they are unless you name them. If the next step now only repeats yours,
  rewrite it too (add its number) so that it moves on.
- Do not give away the answer of a LATER check, or the final option.
- One to three short sentences, simple English. Maths in LaTeX inside `\( \)`,
  every backslash doubled in the JSON. No Unicode maths, no en or em dashes, no
  remark on how the answer was found.
- **Skip a question when the step already says the answer in other words** (the
  list is made by a rough word match). Work the numbers: if a check's answer or
  a step is wrong, skip it and name it in your report.

## Check your slice

```sh
cd C:/Users/vilas/Downloads/qb-steps-jee
npx tsx scripts/steps/retext.ts check --batch=jee-ends --only=NNN --quiet
```

Fix every REFUSED line, and every ANSWER LATE line you did not skip on
purpose. (MISSING lines are someone else's work.) Report: per slice, fixed /
skipped, and each mistake you noticed (id, wrong text, right text).
