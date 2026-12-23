# Translating brief: hints into Hindi or Marathi

Each question below already has an English **hint** (a first step, never the
answer), shown on the card under the Hint button. A reader who picked Hindi or
Marathi reads the question in that language. You write the same hint in that
language (migration 0372), so they read the nudge in the language of the
question.

## What you get and what you write

- **Read:** one `questions-NNN.json` in `generated-papers/hints/<batch>/`. Each
  item has `lang` (`hi` = Hindi, `mr` = Marathi), `english` (the question, its
  options with `correct: true` on the key, and its `hint`) and `translated`
  (the same question's stem and options as printed in that language).
- **Write:** one file, `drafts-NNN.json` (same NNN), in the same folder, with
  the Write tool:

```json
{
  "<question id>": { "hint": "..." },
  "<question id>": { "skip": "<why>" }
}
```

- EVERY question id in your slice appears in the file.
- Nothing else: no database, no git, no other files, no scripts that write.
- Keep tool output small. Never print a whole file back. Read the questions
  file in parts if it is large.
- After writing, check with a parser, never by eye: a `node -e` that
  JSON.parses your file and the questions file and prints only the count
  present and missing. If you edit the file, check again.

## How to translate

1. **Same nudge, same strength.** Say what the English hint says: the same
   first step, the same question to ask yourself. Add nothing that moves the
   student further towards the answer, and leave nothing out that the step
   needs.
2. **Use the translation's own words.** Take technical terms, names and
   phrases from the `translated` stem and options (the printed paper's
   vocabulary), so the hint matches what the student is reading. Where the
   English hint quotes a word of the question, quote the translated question's
   word instead. For an English-grammar question that is printed in Hindi,
   keep the English words being tested in English inside the Hindi sentence.
3. **Natural, plain language for a student.** Hindi: simple Hindi as an exam
   paper prints it (आप form: "सोचिए", "देखिए", "लगाइए"). Marathi: simple
   Marathi (तुम्ही form: "पाहा", "लक्षात घ्या", "वापरा"). Common English
   technical words in Devanagari are fine where the paper uses them.
4. **Maths unchanged.** Copy every `\( ... \)` zone exactly as the English
   hint has it. Write numbers in Western digits (1, 2, 3), as the LaTeX does.
5. **Never the answer, in any form.** Same rules as the English hint: no
   option letter or "विकल्प B" / "पर्याय (2)", no correct option text (English
   OR translated), no final number, no elimination, no "सही उत्तर", "सही
   विकल्प", "बरोबर पर्याय", "उत्तर है", "उत्तर आहे". If the English hint
   happens to read close to the answer, do not make it closer.
6. **Shape:** one paragraph, 20 to 400 characters, no line break, no table,
   no list, no bold, no em dash or en dash (use a full stop, comma, colon or
   brackets), no "Hint:" / "संकेत:" label. Never say "PYQ Vault", "the
   key", "the solution".
7. **Skip** with `{ "skip": "<why>" }` only when the English hint cannot be
   carried over (it rests on English wording the translated question does not
   have, e.g. an English spelling or grammar point the Hindi print changes),
   or the translated question differs from the English one. A skip is fine:
   the card then shows the English hint.

## JSON and backslashes (the one trap)

In a JSON string every LaTeX backslash is written TWICE: `\(` is `"\\("`,
`\frac` is `"\\frac"`. Copying the English hint's JSON text keeps them right.
Devanagari needs no escaping.

## Finished examples

English hint: "The refractive index links the speed of light in air (c) to its
speed in the glass (v). Which way round do you divide: c by v, or v by c?"

```json
{ "a1...": { "hint": "अपवर्तनांक हवा में प्रकाश की चाल (c) को काँच में उसकी चाल (v) से जोड़ता है। किसे किससे भाग देना है: c को v से, या v को c से?" } }
```

Marathi, English hint: "For each entry, cover its row and column and take what
is left, then apply the sign \\((-1)^{i+j}\\) for its position."

```json
{ "c3...": { "hint": "प्रत्येक घटकासाठी त्याची पंक्ती आणि स्तंभ झाकून उरलेले घ्या, मग त्याच्या स्थानानुसार \\((-1)^{i+j}\\) हे चिन्ह लावा." } }
```

When done, reply with one line: how many written, how many skipped.
