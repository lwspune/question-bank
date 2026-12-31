# Chapter bank brief (shared checks for Step by step, migration 0374)

A question card can show its worked solution one step at a time, with a
quick check before some steps (three options, the student picks one). Many
questions of a chapter lean on the same few formulas, properties,
definitions and facts. Your job is to write those checks **once for the
whole chapter**, so every question that uses the idea can ask the same,
already verified check. Calculation checks are never shared; you do not
write them.

**Keep tool output small.** Read your `input.json`, write your
`drafts.json`. Do not print files back to the terminal.

## Input

`bank/<chapter key>/input.json`: the chapter's `exam`, `subject`, `chapter`,
how many `questions` it has, its notes `concepts` (each `{ key, name }`), and
up to 80 `samples` spread across the chapter (`text`, `context`, `solution`).
The samples show which ideas the chapter's solutions really use, and how
often. **Read the whole file.** It is long: if the reader stops before the
end, read on from that line (an offset) until you reach the last sample.

## Output

Write `drafts.json` in the same folder: an array of checks.

```json
[
  {
    "kind": "formula",
    "concept": "cbp-ac-resistor/cbpac-rms-value",
    "question": "How is the rms value of a sinusoidal current related to its peak value \\(I_0\\)?",
    "right": "\\(I_{rms} = \\dfrac{I_0}{\\sqrt{2}}\\)",
    "wrongs": [
      { "text": "\\(I_{rms} = \\sqrt{2}\\,I_0\\)", "why": "That makes the rms value bigger than the peak, which it never is." },
      { "text": "\\(I_{rms} = \\dfrac{2I_0}{\\pi}\\)", "why": "That is the average over half a cycle, not the rms value." }
    ]
  }
]
```

## What to write

- **One idea, one to three checks.** For each formula, property,
  definition or fact that **two or more samples use**, write a check that
  asks it. A second or third check on the same idea must ask something
  different (the formula; when it applies; its unit or sign), never the same
  thing in other words. Most chapters end up with 30 to 80 checks.
- **Skip what only one sample uses.** That question can ask it itself.
- `kind`: `formula`, `property`, `definition` or `fact`. Never `calculation`.
- `concept`: one `key` from `concepts`, **copied exactly**, the card that
  teaches it. Every check needs one; if `concepts` is empty, write `[]`.
- **It must stand alone.** No numbers, names or figures from any one
  question: the check is asked inside many different questions. "What is the
  rms value here?" is wrong; "How is the rms value related to the peak
  value?" is right.
- `question`: a whole question that **names what it asks about** ("What is
  the spin-only magnetic moment for n unpaired electrons?", never "Its value
  is"), at most 300 characters, **one thing asked**. Not two
  formulas or two facts at once ("the impedance of an RC and of an RL
  circuit"): a step that uses one of them cannot carry the check. Write two
  checks instead.
- `right`: the answer, **short and in the words a solution would use**
  (`\(X_L = \omega L\)`, "the rms value"), so a step that uses the idea says
  it the same way.
- `wrongs`: **exactly 2**, each a mistake a real student makes (the inverted
  formula, the neighbouring definition, the wrong sign), each with a `why`:
  one sentence naming that mistake. Three different options of similar
  length, each at most 200 characters, no two equal in value.
- Use only what the samples and the textbook agree on. A second reader
  answers every check blind; a check they get wrong is dropped.

## Writing rules

- **Maths in LaTeX inside `\( \)`**, never Unicode symbols (write `\times`,
  `\pi`, `^\circ`, `\leq`, not × π ° ≤). Chemical formulas too:
  `\(\mathrm{H_2SO_4}\)`.
- **JSON eats backslashes.** Every LaTeX backslash is doubled in the file:
  `"\\(\\dfrac{1}{2}\\)"`. A single `\t`, `\f`, `\n`, `\b` before a command
  (`\times`, `\frac`, `\neq`, `\beta`) breaks the maths.
- No en or em dashes. Simple English. No notes on how an answer was got.
