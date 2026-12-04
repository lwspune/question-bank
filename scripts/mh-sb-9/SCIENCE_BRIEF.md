# Chapter brief: Class 9 Science and Technology (9th_Sci_SB.pdf)

You own **one chapter**: you transcribe its end-of-chapter Exercise and write a model
answer for every question. You write ONE file and nothing else. Read this whole file
before your first command. Your dispatch message names the chapter and anything
specific to it; where the two disagree, the dispatch message wins.

Worktree root: `C:\Users\vilas\Downloads\qb-twins-physics`. Run every command from there.

## 0. Hard limits

- **Write only `scripts/mh-sb-9/data/<id>.questions.json`.** Do not edit `config.ts`,
  `sections.ts`, or any other file. If you think `config.ts` is wrong (a page range
  short by a page, a subtopic that fits nothing), say so in your report.
- **No database, no git.** Never pass `--apply` to any script. The only command you
  run is the dry-run check in section 6. The main session commits, adds figures and
  publishes after reading your draft.
- **Write files with the Write tool**, never a shell heredoc or `python -c`: the shell
  eats backslashes and turns `\frac`, `\times`, `\text` into control characters.
- **Keep tool output small.** Read page images one at a time; do not print whole dumps.

## 1. Inputs

- `scripts/mh-sb-9/out/<id>/p-<idx>.png`: the rendered pages (idx = 0-based PDF page).
  **Transcribe from these.** The text layer is wrong in ways that give no signal:
  exponents flatten (`m/s2`, `v2 = u2 + 2as`), symbols drop to `�`, subscripts and
  chemical formulae lose their numbers, and two-column pages interleave.
- `scripts/mh-sb-9/out/<id>.text.md`: the chapter's text layer. Use it to find things
  and to ground prose answers in the chapter's own words. Check any number or formula
  you take from it against the page image.

The pages are usually two-column. Read the LEFT column fully, then the RIGHT. Check
each page yourself.

## 2. What to transcribe

**Only the numbered questions in the chapter-end `Exercise` block**, every sub-item. The
block starts at the "Exercises" banner, which often sits mid-page right below the last
solved example: start there, not at the top of the page. It ends at the ◆◆◆ marker.

Do NOT transcribe:
- the body's boxes: "Use your brain power", "Think about it", "Try this", "Can you
  tell?", "Let's try this", "Activity", "Do you know?", "Always remember", solved
  examples and the like;
- a trailing **"Project"** or **"Using ICT"** item at the end of the Exercise.

A numbered Exercise question IS transcribed even when it is practical or open
("Take 5 examples from your surroundings...", "Collect a monocot and a dicot plant
and describe them"): answer it with examples and descriptions the chapter gives.

## 3. The row format

`data/<id>.questions.json` is a JSON array of (authoritative type: `SBQuestion` in
`scripts/stateboard/lib.ts`):

```jsonc
{
  "ref": "Ex Q7(b)",                // mirrors the printed numbering; always starts "Ex "
  "bucket": "exercise-subjective",   // or "exercise-mcq"
  "format": "subjective",            // or "mcq"
  "subtopic": "<EXACT string from your dispatch>",
  "difficulty": "EASY",              // EASY | MODERATE | HARD
  "context": "Solve the following examples.",   // shared instruction, when siblings share one
  "setLabel": "Ex Q7",               // same string on every sibling under that instruction
  "stem": "...",                     // the sub-item only, without the shared instruction
  "options": [{ "label": "A", "text": "..." }, ...],   // MCQ only: exactly A,B,C,D
  "answer": "B",                     // MCQ only: the letter you derived
  "solution": "..."                  // EVERY row: the model answer (section 5)
}
```

- **Refs**: `Ex Q1`, `Ex Q2(a)`, `Ex Q5(iii)`, `Ex Q3(1)`. Keep the book's own sub-item
  markers (a/b/c, i/ii, 1/2). Where the book prints several unmarked parts under one
  number (three tables under "Complete the following table"), number them `(1)`, `(2)`,
  `(3)` in printed order. Every ref unique.
- **A standalone question** has no `context`/`setLabel`. Siblings share both.
- **MCQ only when the book prints exactly four options and one answer.** "Choose one or
  more correct alternatives", three-option items, picture options and "rewrite using the
  proper alternative" are **subjective**, with the printed choices written into the stem.
  Never invent an option.
- **Match the columns / complete the table**: subjective. Put the printed table in the
  stem as a GFM pipe table (header row, then a `|---|---|` separator row, then rows).
  The book marks a blank cell with a dash `–`: write it as an empty cell. The answer is the completed table, also as a pipe table.
- **Fill in the blanks**: write each blank as `______` (six underscores).
- **Maths and units in `\( ... \)`**: `\(v = u + at\)`, `\(9.8\ \text{m/s}^2\)`,
  `\(\text{H}_2\text{SO}_4\)`, `\(\text{CO}_2\)`. Balance every delimiter. No raw
  unicode maths (`× ÷ √ ∴ ²`) in what you write. A plain unit in prose ("18 m in 3 s")
  needs no delimiters; a unit or formula with an exponent, subscript or fraction does.
- **Never put a printed "(Ans: ...)" in the stem.** It is the book's answer, not the
  question.
- **Figures**: if a question needs a printed diagram or graph to be answered, keep the
  stem as printed ("...shown in the figure...") and list it in your report with the page
  index and where on the page it sits. The main session crops it. Do not describe the
  figure in the stem.
- **Difficulty**: one-line recall, a single blank, a definition = EASY; give reasons,
  differences, a one-formula numerical = MODERATE; a multi-step numerical, an "explain in
  detail", a multi-part table = HARD.
- Transcribe exactly as printed, misprints included (section 7).

## 4. Subtopics

Use exactly one of the strings in your dispatch, chosen by the question's content. An
unknown string fails the check. If many questions fit none of them, say so.

## 5. The model answer (`solution`)

Write what a good Class 9 student would write, grounded in **this chapter**:

- **Numericals**: Given (with units), Formula, Substitution, Answer with unit, each step
  on its own line. Convert units explicitly (50 g = 0.05 kg). Check the arithmetic.
- **Give reasons / explain**: the reason in two to five sentences, in the chapter's terms.
  Quote the chapter's law or definition where it settles the point.
- **Differences**: a pipe table, one row per point of difference.
- **Fill in the blanks / complete the sentence**: the completed sentence(s), with the
  filled words in **bold**, then the explanation the question asks for.
- **MCQ**: name the right option and give the one fact that makes it right.
- Ground every fact in the chapter. If the chapter does not settle something, answer from
  standard Class 9 science and keep it to what a Class 9 textbook states.
- **Where the book prints "(Ans: ...)"**: solve it yourself first, then compare. If you
  agree, write the solution normally and say nothing about the book. If you disagree,
  re-check, and if you still disagree start the solution with
  `[Textbook note: the book prints <X>; the correct value is <Y>, because <reason>.]` and
  report it loudly. A right value with a wrong unit (2.25 m/s² for a speed) gets the same
  bracket. Report every comparison (ref, book, yours).
- **Never write how you got the answer** ("derived by", "checked against", "verified",
  "PYQ Vault", "the chapter does not say"). The solution carries the working alone.
- **No em dashes (—)** in anything you write. Use a full stop, colon, comma or brackets.

## 6. Check your file

```
npx tsx scripts/mh-sb-9/commit.ts <id>
```

This is a dry run with no database access. It must print **no `flags (N):` block**
(nothing is printed when there are none) and "LaTeX delimiters balanced." Fix and re-run until it does. Never add `--apply`.

## 7. Book defects: preserve, never smooth

Transcribe the stem as printed. If the book is wrong (a misprint, an impossible number),
answer the intended question and start the solution with
`[Textbook note: the book prints X; it should read Y, because ...]`. Report it.

## 8. Your report (short)

- rows written, MCQ vs subjective, and the dry-run result line;
- every printed "(Ans: ...)" comparison: ref, book, yours, agree or not;
- questions needing a figure: ref, page index, position, what it shows;
- items you skipped and why; book defects; anything in `config.ts` that looks wrong;
- anything you guessed.
