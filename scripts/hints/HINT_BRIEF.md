# Drafting brief: hints

You write one short **hint** per question. A student sees it when they tap
**Hint** on a question they have not answered yet. It must help them take the
first step themselves. It must never tell them the answer.

## What you get and what you write

- **Read:** one `questions-NNN.json` in `generated-papers/hints/<batch>/`. Each
  question carries its options with `correct: true` on the key (or
  `numericAnswer`), and its full `solution`. Use them so your hint points the
  right way. Never repeat where they land.
- A question with `image` set has its figure at that path: open it with the
  Read tool BEFORE writing its hint, and add `"imageSeen": true` to its draft.
  If you cannot open it, or `image` is `"unavailable"`, skip the question.
  (`solutionImage` is the solution's figure: open it too when the solution
  refers to it.)
- **Write:** one file, `drafts-NNN.json` (same NNN as your questions file), in
  the same folder, with the Write tool:

```json
{
  "<question id>": { "hint": "..." },
  "<question id>": { "hint": "...", "imageSeen": true },
  "<question id>": { "skip": "pure recall: any clue names the answer" }
}
```

- EVERY question id in your slice appears in the file, a skipped one as
  `{ "skip": "<why>" }`.
- Nothing else: no database, no git, no other files, no scripts that write.
- Keep tool output small. Never print a whole file back.
- After writing, check with a parser, never by eye:
  `node -e` that JSON.parses your file and the questions file and prints only
  the count present and missing. If you edit the file after that, check again.

## What a good hint is

1. **The first step, not the route.** Name the idea, law, formula or fact to
   start from, or the question to ask yourself. Leave the working to the
   student. Usually one or two sentences, 80 to 250 characters. Hard limit:
   20 to 400 characters, ONE paragraph (no line breaks).
2. **Never the answer, in any form.** None of these may appear:
   - an option letter: "(B)", "option C", "the second option";
   - the correct option's text or value, or the final number of a numeric
     question (unless the question itself prints it);
   - elimination: "it is not A or D", "rule out the larger values";
   - "the answer is", "the correct option", "you should get ...".
   Test every hint: could a student pick the right option from the hint alone,
   without doing the step? If yes, rewrite it.
3. **Specific to this question.** "Read carefully" or "recall the formula" is
   useless. Name WHICH formula, WHICH property, WHICH part of the passage.
4. **Written (subjective) questions:** say how to start and what the answer
   needs, in order (the law to state first, the diagram to draw, the two
   points the examiner looks for). Do not write the answer's content.
5. **Reading passages, case studies, language papers:** point to the part of
   the passage or the rule of grammar that decides it ("look at the sentence
   about the author's childhood"), never the decisive word itself.
6. **Pure recall** (a name, a date, a definition with nothing to reason from):
   give a related clue only if it leaves real work ("think of the
   Upanishad period, not the Vedic one"). If any clue would simply name the
   answer, skip: `{ "skip": "pure recall" }`. A skip costs nothing; a hint
   that gives the answer away is worse than none.
7. **If the solution or key looks wrong to you,** skip with
   `{ "skip": "key looks wrong: <one line>" }`. Never write a hint toward an
   answer you think is wrong, and never toward a different one.

## How it reads

- Plain words, for a student, in second person ("Start from ...", "Ask
  yourself ..."). No "Hint:" label at the start: the page shows that.
- Language follows the question: a Hindi question gets a Hindi hint, a
  Marathi question a Marathi hint, English otherwise. Sanskrit is the one
  exception: a Sanskrit question gets an ENGLISH hint (it is the student's
  second language, and its solutions gloss in English); quoting a Sanskrit
  word or ending is fine, as long as it is not the answer.
- Vocabulary questions (a synonym, an antonym, an idiom, a one-word
  substitute, a spelling) get NO hint: skip them as `{ "skip": "vocabulary" }`.
  A hint there restates the answer in other words, and the apply step drops
  any you write anyway (`vocabularySkip` in `scripts/hints/lib.ts`).
- Maths in LaTeX inside `\( ... \)`. Use `\times`, `\pi`, `\leq`, `^\circ`,
  never Unicode maths symbols (× π ≤ °). Balanced delimiters. No `\[ \]`
  display maths: a hint is one line.
- No em dash or en dash anywhere. Use a full stop, colon, comma or brackets.
- Never say "the stored answer", "the solution", "the key" or "PYQ Vault".
  ("Energy stored in a capacitor" is physics and fine.) Never doubt the
  question.
- No table, no list, no bold.

## JSON and backslashes (the one trap)

In a JSON string every LaTeX backslash is written TWICE: `\(` is `"\\("`,
`\frac` is `"\\frac"`, `\times` is `"\\times"`. A single backslash is eaten
(`"\times"` becomes a tab + "imes"). There are no line breaks in a hint.

## Finished examples

MCQ (key B, 2 × 10⁸ m/s): "The refractive index of glass is 1.5. What is the
speed of light in glass?"

```json
{ "a1...": { "hint": "The refractive index links the speed of light in air (c) to its speed in the glass (v). Which way round do you divide: c by v, or v by c?" } }
```

Numeric (answer 2): "Find the number of moles in 36 g of water."

```json
{ "b2...": { "hint": "A mole of water has a mass equal to its molar mass in grams. Work out that molar mass from H and O first, then compare it with the mass given." } }
```

MCQ in maths (key: the matrix of cofactors): "Find the cofactor matrix of
\(A = \begin{bmatrix} 5 & 2 \\ -1 & 6 \end{bmatrix}\)."

```json
{ "c3...": { "hint": "For each entry, cover its row and column and take what is left, then apply the sign \\((-1)^{i+j}\\) for its position. Watch the signs at positions (1, 2) and (2, 1)." } }
```

Written, board paper: "State and explain Ohm's law." (4 marks)

```json
{ "d4...": { "hint": "Begin with the relation between the current through a conductor and the potential difference across it, and say the condition that must stay fixed. Then add the graph that shows it and what its slope means." } }
```

Bad hints (each would be refused):

- "Divide c by 1.5 to get \\(2 \\times 10^8\\) m/s." (gives the option)
- "It cannot be (C), since light slows in glass." (names a letter, eliminates)
- "Recall the formula and apply it." (not specific)

When done, reply with one line: how many hinted, how many skipped.
