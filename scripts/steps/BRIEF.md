# Step-set drafting brief (Step by step on the question card, migration 0374)

You turn a question's worked solution into **numbered steps** for a student,
with **quick checks** in between. The card shows the steps one at a time.
Before some steps it asks a check first: the student picks one of three
options, then the step appears. A check's answer is **what that step works
out or uses** (a formula, a property, a definition, a fact, or a small
calculation), so a student who gets it right has just done that step.

**Keep tool output small.** Read your slice file, open each figure you need,
write your drafts file. Do not print files back to the terminal.

## Input

`questions-NNN.json`: an array. Each question has `id`, `exam`, `subject`,
`chapter`, `format` (`mcq` | `subjective` | `numeric`), `context` (a shared
passage or null), `text`, `options` (MCQ only, `correct: true` on the key; `image` when the option is a picture: open it, students see it), `numericAnswer` and
`numericAnswerMax` (numeric only: the keyed value, and the top of its range
or null),
`solution` (the worked solution you split), `image` (a figure path, or null,
or `"unavailable"`), `solutionImage`, and `concepts`: the concept cards of
the question's notes chapter, each `{ key, name }`.

## Output

Write `drafts-NNN.json` beside it (same NNN): one object, keyed by question id.
Every question in the slice gets an entry, either a draft or a skip:

```json
{
  "<id>": { "imageSeen": true, "steps": [ { "text": "..." }, { "text": "...", "check": { ... } } ] },
  "<id>": { "skip": "why, in a few words" }
}
```

`imageSeen: true` only when the question has an `image` and you opened it
(required then; leave it out otherwise).

## The steps

- **3 to 12 steps.** One move each: read off what is given, pick the
  formula, substitute, simplify, conclude. A short solution gets 3 or 4.
- **Follow the stored solution.** Same method, same numbers, same result.
  Do not solve it a different way, and do not add facts it does not use.
  You may drop a closing "Check:" or a remark on why other options are wrong,
  or keep it as the last step's second sentence.
- **MCQ: the last step names the keyed option in brackets**, like
  `The answer is (A) \(10\sqrt{2}\) A.` **Numeric: the last step writes the
  keyed value as a plain number** (`numericAnswer`, or a value inside
  `numericAnswer` to `numericAnswerMax`), like `So \(n = 12\).`: a set whose
  last step gives no such number is refused.
  Written: the steps together cover every point of the model answer.
- **Every step says something by itself** (`thinProblem` refuses it otherwise):
  never a bare topic or instruction ("Viscosity.", "Take the square root."),
  never an end that only names the letter ("The answer is (C)."): write the
  result with it. The steps keep the solution's working and numbers.
- **Show the working and the result in full sentences**, usually one to three
  and 60 to 300 characters: "The radius error counts 3 times:
  \(3 \times 2\% = 6\%\).", not "Multiply by that power." A student who reads
  only the steps must understand why the answer is right. Do each sum
  yourself and check it. No step stops in the middle of a sentence.
- For a match question the last step writes the pairs: "The answer is (A):
  A-III, B-I, C-IV, D-II." For "which is correct" say why the right one holds.
- Each step at most 900 characters. Line breaks inside a step are fine.
- **Maths in LaTeX inside `\( \)` or `\[ \]`**, never Unicode symbols
  (write `\times`, `\pi`, `^\circ`, `\leq`, `\rightarrow`, not × π ° ≤ →).
  Chemical formulas too: `\(\mathrm{H_2SO_4}\)`. Powers and subscripts only
  inside maths.
- **JSON eats backslashes.** In the file every LaTeX backslash is doubled:
  `"\\(\\dfrac{1}{2}\\)"`. A single `\t`, `\f`, `\n`, `\b` before a command
  name (`\times`, `\frac`, `\neq`, `\beta`) is read as a tab, form feed,
  line break or backspace and breaks the maths.
- No en or em dashes (write a full stop, comma, colon or brackets). No notes
  on how the answer was got ("answers derived", "Solution by ..."), no
  "stored answer". Simple English.

## The checks

- **1 to 3 checks per question, at most 2 of them from the bank.** Usually
  2 or 3; 1 on a short solution. Every check is a tap before the next step,
  so choose the ones that teach most. A set over the cap is refused.
- **A question that calculates keeps one check of its own on that
  calculation** (the number a step works out), besides any bank checks.
- Put each on the step whose result it asks. Not on the last step of an MCQ.
- `kind`: one of `formula`, `property`, `definition`, `fact`, `calculation`.
- `concept`: one `key` from the question's `concepts` list, **copied
  exactly**, the card that teaches what the check tests. `null` only when the
  list is empty.
- `question`: at most 300 characters, asks one thing, and **names what it asks
  about**: "What is the molar mass of \(\mathrm{CaCO_3}\)?", never "Its molar
  mass is", "What is this integral?" or "So \(\beta =\)". It may use only what
  the question or an EARLIER step says.
- `right`: the answer, short. `wrongs`: **exactly 2**, each a mistake a real
  student makes (a sign slip, the inverted formula, the neighbouring
  definition), each with a `why`: one sentence saying what that mistake is.
  Three different options of similar length, each at most 200 characters. No
  two options equal in value (\(\dfrac{11}{14}\) and \(\dfrac{55}{70}\)).
- **The step with the check says the check's answer**, worked or explained, in
  words that read naturally. In that SAME step, never the next one: the student
  picks, then reads it to see if they were right.
- **The answer must not already be on screen.** The student sees the
  question, its options and the earlier steps. If `right` appears there, the
  check is refused. Ask before the step that first says it.
- **Never ask the question's own final answer** (an MCQ check whose `right`
  is the keyed option's text is refused; on a numeric question, a check
  whose `right` comes to the keyed value is refused). A check is a step on
  the way.
- A check must be answerable by a student who knows the topic, from what is
  on screen. A second reader answers every check blind; a check they get
  wrong is dropped, so a vague check is wasted.

**Before you write a set, list its checks' answers, then read your earlier
steps against that list.** Giving an answer away early is the commonest
refusal. Two more traps of the checker: on a numeric question a check answer
that begins with the keyed number is refused, and the word "times" between two
numbers in any text is refused (write \(5 \times 3\), or "multiply 5 by 3").

## Shared checks from the chapter's bank

Your prompt names a bank file for each chapter in your slice
(`for-drafters.json`): checks already written and verified for the whole
chapter, each `{ id, kind, concept, question, answer }`.

- **Use a bank check when one asks exactly what a step uses:**
  `{ "text": "...", "check": { "use": "<id>" } }`. Copy the id exactly. The
  step must work out or use that check's `answer`, and say it in plain words
  or maths, so the student sees what they were asked.
- **Write your own check** for a calculation (never shared), or when no bank
  check fits the step. A good set mixes both: a bank check for the formula,
  your own for the number it gives.
- The rules above still hold: the bank check's answer must not already be on
  screen (the question, its options, the earlier steps), and it must not be
  the question's own answer. Do not use the same bank check twice in one
  question.
- A second reader is told which bank check sits on which step and says
  whether it fits. A bank check placed on a step that does not use it is
  dropped.

## Skip a question when

- the solution is a bare statement with nothing to split (one fact, one
  definition): write `"skip": "nothing to split"`;
- the solution disagrees with the key, or looks wrong: `"skip": "key doubt: ..."`
  (say what), and do not fix it;
- its figure is `"unavailable"`, or the question needs a figure you cannot read.

- its key rests on something the question does not state, its figure
  contradicts the key, or two options are printed the same (say which).

## A finished example

Question `1609b939-...` (CBSE Class 12 Physics, MCQ, key (A) `\(10\sqrt{2}\) A`):
"An ammeter connected in series in an ac circuit reads 10 A. The maximum
value of current at any instant in the circuit is :"

```json
{
  "1609b939-1808-4163-8529-ed7ff7770847": {
    "steps": [
      {
        "text": "An ac ammeter works on the heating effect of the current, so it reads the root mean square value. Here \\(I_{rms} = 10\\) A.",
        "check": {
          "kind": "fact",
          "concept": "cbp-ac-resistor/cbpac-rms-value",
          "question": "Which value of an alternating current does an ac ammeter read?",
          "right": "The rms value",
          "wrongs": [
            { "text": "The peak value", "why": "An ammeter follows the heating effect, which depends on the rms value, not the peak." },
            { "text": "The average over half a cycle", "why": "That average is used for charge flow, but the heating effect follows the rms value." }
          ]
        }
      },
      {
        "text": "For a sinusoidal current the rms value and the peak value \\(I_0\\) are related by \\(I_{rms} = \\dfrac{I_0}{\\sqrt{2}}\\).",
        "check": {
          "kind": "formula",
          "concept": "cbp-ac-resistor/cbpac-rms-value",
          "question": "How is the rms value of a sinusoidal current related to its peak value \\(I_0\\)?",
          "right": "\\(I_{rms} = \\dfrac{I_0}{\\sqrt{2}}\\)",
          "wrongs": [
            { "text": "\\(I_{rms} = \\sqrt{2}\\,I_0\\)", "why": "That makes the rms value bigger than the peak, which it never is." },
            { "text": "\\(I_{rms} = \\dfrac{2I_0}{\\pi}\\)", "why": "That is the average over half a cycle, not the rms value." }
          ]
        }
      },
      { "text": "So \\(I_0 = \\sqrt{2}\\,I_{rms} = 10\\sqrt{2}\\) A, about 14 A." },
      { "text": "The answer is (A) \\(10\\sqrt{2}\\) A. Dividing by \\(\\sqrt{2}\\) instead of multiplying gives \\(\\dfrac{10}{\\sqrt{2}}\\) A, and the options with \\(\\pi\\) mix up the rms value with the average." }
    ]
  }
}
```

Step 3 has no check: its result is the keyed option, which a check may not ask.
