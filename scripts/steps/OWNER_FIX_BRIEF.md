# Settling doubtful questions, then stepping them (owner, 2027-01-01: "You fix all")

## Check the original first (owner, 2027-01-01)

When a question or an option looks wrong, **open the original before you solve
or repair anything**. Most often we copied it wrongly. On 2027-01-01 the 500
doubtful MHT-CET and NDA questions were settled by solving, then checked
against the print: 29 were our own copying mistakes, 16 of them had been called
faulty or given a note, and 2 had been given a wrong new answer.

- The print is right: make our copy match it, and keep its answer.
- The print has the mistake: say so, then repair or add a notice as this brief says.
- No original found: say "original not found". Do not guess.
- **Look at the page as a picture, not its text layer**: a text layer drops
  parts of formulas.
- LWS mocks have a teacher's draft and a printed booklet. The booklet
  (`Anuj_Sir` folder) is corrected, so it is the original.
- Where the originals are: `C:/Vilas/PYQVault/PYQs/<Exam>/` (past papers),
  `C:/tmp/Practice/Maths/` (the NDA Maths practice book),
  `C:/Vilas/LWS_Pune/NDA_Subjects_Content/Test_Series/` (mocks).

Each question in your slice was skipped by the step drafters because something
about it is in doubt. For each one: work it out yourself, choose ONE verdict,
write the corrected text the verdict needs, and draft the steps.

Read `scripts/steps/BRIEF.md` first: its rules for steps and checks all hold
(its "Skip a question when" list does not: this brief replaces it). You have no
bank file: every check is your own.

**Keep tool output small.** Work only from your slice file and its figures. No
database, no git, no web. Write only your own output file.

## Input

`own-NN.json`: an array. As in BRIEF.md, plus `doubt` (what the drafter found;
it can be wrong), `flawed` (true = everyone gets the marks in mocks), and
`hasVisual` (true = the solution has an animation tied to its text).

## Work it out FIRST

Solve the question from its text and figure before you trust the doubt or the
stored solution. Redo every sum. Then choose:

| verdict | when | what you write |
|---|---|---|
| `keep` | the key is right (or right on the plain reading) and the stored solution is already sound and clear about any problem | steps only |
| `note` | the key stands, but a problem a student would meet (a misprint, an unstated assumption, a different exact value) is missing from the solution, buried at its end, or the solution has an error | `solution` (whole new text) + steps |
| `key` | the stored key is WRONG on the plain reading and exactly one other option (or number) is right, beyond doubt | `newKey` (letter) or `newNumeric`, `solution`, `proof`, steps |
| `stem` | one small misprint in the text (a sign, a digit, a subscript, a missing word), the key and the working both show exactly what was meant, and with it the question is fully right | `stem`: `[{"from","to"}]` (each `from` occurs once in `text`), `solution` without the misprint remark, `proof`, steps |
| `leave` | it cannot be made right: no option is right, two are, a figure is missing or contradicts the key, the data are inconsistent; or reaching the key means teaching false science or maths | `reason`, no steps. If the stored solution does not already warn the student at its START, also `solution`: a `**Note:**` that says what is wrong, then the working corrected as far as it is true |

- **Be slow to choose `key`.** A question whose key depends on a convention
  (NCERT's wording, "given mass" taken as one mole, a rounded constant) is
  `keep` or `note`, not `key`. If two readings are possible, it is not `key`.
- **Be slow to choose `stem`.** If two different corrections would work, it is
  `note` or `leave`.
- **Do not teach a false statement.** If the key can be reached only by saying
  something untrue, choose `leave`. A step may say "the paper takes one mole".
- When only the paper can settle it (is this printed or our typing slip?), add
  `"checkSource": "what to look for"` beside your best verdict.

## A new solution

- When the student needs a warning, it comes first:
  `**Note:** <the problem, one to three short sentences, and what the paper's key does, "as below">.` then a
  blank line, then the working. Take the remark out of the end.
- Otherwise just the working. Keep the stored working where it is right.
- LaTeX in `\( \)` / `\[ \]`, simple English, no en or em dashes. Say "the
  paper's key", never "stored", "derived", "official solution", "our answer",
  and never how the answer was got.
- Options are written `option (b)` in a solution, and `(B)` in the steps.

## Output: `out-NN.json`

One object keyed by question id, an entry for EVERY question:

```json
{
  "<id>": {
    "verdict": "note",
    "worked": "your own result and how, in one or two lines",
    "sure": "high | medium | low",
    "solution": "**Note:** ...\n\n...",
    "imageSeen": true,
    "steps": [ { "text": "...", "check": { "kind": "calculation", "concept": "<key>", "question": "...", "right": "...", "wrongs": [ {"text": "...", "why": "..."}, {"text": "...", "why": "..."} ] } }, { "text": "..." } ]
  },
  "<id>": { "verdict": "leave", "worked": "...", "sure": "high", "reason": "..." }
}
```

The steps follow the FINAL solution, stem and key. If a question's note matters
to the answer, one step says so in a few plain words. JSON doubles every LaTeX
backslash. Write the file with a short script or in parts, then check that it
parses, has every id, and that no string holds a tab or form feed (an eaten
backslash). Reply with the count of each verdict and nothing else.
