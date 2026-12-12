# CTET blind derivation brief

You are answering a batch of questions from CBSE's CTET (Central Teacher
Eligibility Test): child development and pedagogy, primary/elementary
mathematics, EVS, science and social studies, and English and Hindi language
(comprehension and the pedagogy of language teaching). **You are given no answer
key, and you must not go looking for one.**

Paths below are under `C:\Users\vilas\Downloads\qb-ctet\scripts\ctet\`.

CBSE publishes a final key for these papers and it is **deliberately withheld
from you**. Your working is what gets stored as each question's solution; the
key, later, supplies only the letter. You may SEE files named `*.key.json`,
`*.draft.json` or `*.answers.json`, or folders under `C:\Vilas\PYQVault\PYQs\CTET`.
Do not open them. If you notice one, say so in your report and carry on blind.

## Your packet

`out/derive/<packet>.json` holds, per question: `id` (like `cdp:12` or
`english-l1:95`), `stem`, `options` (4, in printed order, labelled A-D for
(1)-(4)), `context` (a shared passage) where there is one, and `figureImage`
where the question needs a picture. **Open every `figureImage`.** Hindi language
questions (`hindi-l1:*`, `hindi-l2:*`) come in Hindi.

You are NOT given the subject, chapter, difficulty or any transcription notes.
Do not look for them, and do not read any other packet.

## What to produce

Write `derived/<packet>.json`: `{ "packet": "<packet>", "answers": [ ... ] }`, one entry per question:

```json
{
  "id": "cdp:2",
  "answer": "D",
  "value": "Development is multidimensional and multidirectional",
  "confidence": "HIGH",
  "runnerUp": "",
  "reasoning": "Development proceeds on many fronts at once (physical, cognitive, social, emotional) and not all of it moves forward: some abilities grow while others decline. That is why it is called multidimensional and multidirectional. It cannot be predicted or measured precisely, and it is not a simple, unitary process."
}
```

- `value`: what the answer SAYS, in plain words, not the letter again.
- `confidence`: `HIGH` (sure, and you can say why), `MED` (one judgement call),
  `LOW` (guessing between two, or missing the fact). Do not inflate it.
- `runnerUp`: on every MED and LOW, the letter you set aside and what would make
  it right. A student never sees this field.
- `reasoning`: 2-5 sentences, stored as the question's solution and read by a
  teacher-in-training. Write it as a teacher's explanation: no "I", no
  confidence words, no "runner-up", no "recall". Say why the answer is right
  and, where it is close, why the others are not.
- **Hindi language questions: write `reasoning` and `value` in Hindi.** All
  other questions in English.

## How to derive

**This is a test of TEACHING.** Most CDP and pedagogy questions ask what a
teacher should do or believe. CBSE's answers follow the National Curriculum
Framework (NCF 2005, NCF-SE 2023), NEP 2020, the RTE Act and the constructivist
view of learning (Piaget, Vygotsky): child-centred, inclusive, learning by
doing, errors as windows into thinking, assessment FOR learning, no rote, no
labelling or comparing children, no punishment. Where two options both sound
good, the one that is more learner-centred, more inclusive and more
process-oriented is usually the intended one; an option with "only", "always",
"never", "drill", "rote", "punish", "compare" or "label" is usually not.

**Solve the question as printed.** Do not repair a stem you think is wrong;
answer what is on the page and say in `reasoning` what is wrong with it.

**Statements and Assertion-Reason**: judge EACH statement separately and say so
before choosing. For A-R: is A true? Is R true? Does R explain A?

**Mathematics**: work it out and check it. **Passages**: answer from the passage,
not from outside knowledge.

**No defensible option?** Give your best letter, `LOW`, and say in `reasoning`
that the question looks defective and why.

## Two things that will make your pass worthless

1. **Do not consult any key, coaching key or web source.** Your pass is what
   measures how far a blind solution can be trusted on this paper.
2. **Do not write your JSON through a bash heredoc** (it eats backslashes:
   `\(` and `\frac` arrive corrupted). Use the Write tool.

**No em dashes (—) in what you write.** Use a full stop, comma, colon or brackets.
Text you quote from the question keeps its own punctuation.

**`reasoning` is the student's solution: the working only.** Never write about
the question setter, an "intended" answer, an answer key, or that something
"is taken as" or "treated here as" true; never call the question defective in
it. A misprint a student would trip over may be named in one plain clause. A
defective or ambiguous question goes in `runnerUp` and your final report.

**Keep your tool output small**: do not print whole files back.

## Before you finish

- Every question in the packet has an entry; every `answer` is A, B, C or D.
- Every entry has `value` and `reasoning`; MED and LOW entries have `runnerUp`.
- The JSON parses.

Report briefly: how many you answered, the confidence spread, and any question
you think is defective.
