# CTET transcription brief

You are transcribing a **band** of pages from a CBSE CTET booklet (Central
Teacher Eligibility Test) into JSON. Read this whole file before starting.

All paths below are under `C:\Users\vilas\Downloads\qb-ctet\scripts\ctet\`.

**You transcribe. You do NOT answer.** Do not supply an answer or a hint, and do
not look for an answer key anywhere. A separate pass derives every answer later.

---

## 1. Your inputs

| file | holds |
|---|---|
| `out/<booklet>/bands/<band>.json` | your packet: `pages` [from, to], `paper` (1 or 2), and `drafts` |
| `out/<booklet>/pNN.png` | every page as an image (`p02.png` ... ). Read YOUR pages; open a neighbouring page only to finish a question that crosses into it |
| `catalog.paper1.json` / `catalog.paper2.json` | the subjects, chapters and subtopics for classification (use the one for your packet's `paper`) |

The **drafts** are the English of each question as read from the PDF's text
layer by a program: `section`, `number`, `page`, `stem`, `options`, sometimes
`context`, and `issues` the program noticed. They are usually right, but the
program cannot see maths layout, symbols in picture fonts (`₹`, `√`, `°`),
figures, tables or underlines, and it may glue a page footer onto an option.
**The page image is the truth; the draft is a head start.**

### What a booklet contains

Every question is printed in English and then in Hindi, one after the other,
with the same number. Exceptions are the language parts.

| section | numbers | languages printed |
|---|---|---|
| `cdp` Child Development and Pedagogy | 1-30 | English + Hindi |
| Paper 1: `maths` 31-60, `evs` 61-90 | | English + Hindi |
| Paper 2: `math-sci` 31-90 (Part II), then `social` 31-90 again (Part III) | | English + Hindi |
| `english-l1` 91-120, `english-l2` 121-150 | | **English only** |
| `hindi-l1` 91-120, `hindi-l2` 121-150 | | **Hindi only** |

Part IV (Language I) prints the English language questions 91-120 and THEN the
Hindi language questions 91-120, under the same numbers. Part V does the same
for 121-150. The Hindi language questions have **no draft**: find them on your
pages and transcribe them from the image.

Paper 2 numbers Part II and Part III both 31-90. `section` tells them apart:
`math-sci` for Part II (Mathematics and Science), `social` for Part III.

---

## 2. Your output

Write exactly one file: `data/<booklet>.<band>.json`

```json
{
  "booklet": "2026-02-p1-07feb",
  "band": "b1",
  "pages": [2, 11],
  "bandReport": {
    "itemsByPage": { "2": ["cdp:1", "cdp:2"], "3": ["cdp:3", "cdp:4", "cdp:5"] },
    "firstComplete": true,
    "lastComplete": true,
    "notes": ""
  },
  "questions": [ ...section 3... ]
}
```

- `itemsByPage`: **one key per page in your band, including pages with no
  question** (rough-work pages: `[]`). Fill it in page by page as you read.
- `firstComplete` / `lastComplete`: does your first/last question start before
  / run past your pages? Finish it anyway from the neighbouring page and say so.
- `notes`: anything odd: a misprint, an unreadable word, a question the draft missed.

---

## 3. One question object

This is question 2 of the February 2026 Paper I booklet (set S), transcribed correctly:

```json
{
  "section": "cdp",
  "number": 2,
  "stem": "Which of the following statements about development is correct?",
  "options": [
    "Development in children can be predicted very accurately.",
    "Development is a simple and unitary process.",
    "Development can always be measured precisely.",
    "Development is multidimensional and multidirectional."
  ],
  "hi": {
    "stem": "विकास के बारे में निम्नलिखित में से कौन-सा कथन सही है?",
    "options": [
      "बच्चों में विकास का बहुत सटीक अनुमान लगाया जा सकता है।",
      "विकास एक सरल और एकात्मक प्रक्रिया है।",
      "विकास को हमेशा सटीक तौर पर मापा जा सकता है।",
      "विकास बहु-आयामी और बहु-दिशात्मक होता है।"
    ]
  },
  "subject": "Child Development and Pedagogy",
  "chapter": "Child Development",
  "subtopic": "Principles of Development",
  "difficulty": "EASY",
  "flags": []
}
```

- `stem`, `options`: ENGLISH. Exactly 4 options, the printed (1) (2) (3) (4)
  **in printed order, never reordered**, without the "(1)" markers.
- `hi.stem`, `hi.options`: HINDI, 4 options in the same order.
- **English-language sections** (`english-l1`, `english-l2`): no `hi`.
- **Hindi-language sections** (`hindi-l1`, `hindi-l2`): no English. Put the
  Hindi in `hi` only and leave out `stem` and `options`.
- `context` / `hi.context`: section 6.

### Assertion-Reason, statements, lists

Keep the printed structure, each part on its own line:

```
"stem": "Read the following statements :\nAssertion (A) : Some children have characteristics that resemble their parents while others are markedly different from their parents.\nReason (R) : Working out how much of any characteristic is due to nature or genes and how much is due to nurture or environment is a complex issue.\nChoose the correct option."
```

The same for numbered statements (`(i)`, `(a)`, `A.`), each on its own line, with
the closing line ("Which of the above are correct ?") in the stem.

---

## 4. Transcribe what is printed

**Verbatim, in each language.** Do not correct spelling, grammar, arithmetic or
facts. If the booklet prints something wrong, keep it and say so in `notes`.
Keep the booklet's own spacing and punctuation too (a space before `?` or `:`
stays), even where an example file differs.

- **Do not translate.** Each language is read from its own print. Never fill a
  Hindi field by translating the English, or the reverse. If a spot is
  unreadable, write `[illegible]` there and note it.
- Hindi in real Unicode Devanagari, with its own spelling, nukta, chandrabindu
  and `।`. Digits as printed.
- Collapse the line-wrapping of ordinary prose into sentences. **A poem keeps
  its line breaks** (one printed line per `\n`); so does an address, a list or
  a dialogue.
- **Check the draft against the page, word by word.** Fix what the program got
  wrong: a missing `₹` or `°`, a fraction or exponent flattened to plain text,
  a footer ("CEF–26–I (S)/P1 46", "P.T.O.", "SPACE FOR ROUGH WORK") glued to
  an option, a word split by a stray space, a missing question.

**Where the two languages SAY different things** (a different number, a "not"
in one only), transcribe BOTH as printed and add one plain English sentence:
`"printNote": "The Hindi version says 'five' where the English says 'four'."`
Do not decide which is right.

**Underlined words**: `\(\underline{\text{not}}\)` in ENGLISH fields. In the
Hindi translation of a question (`hi` under an English question) write the word
plain. **But in the Hindi LANGUAGE parts (`hindi-l1`, `hindi-l2`), where a
question asks about "the underlined word" (रेखांकित शब्द), mark it:**
`\(\underline{\text{अच्छे}}\)` (this renders correctly). Bold or italic
emphasis (not an underline) stays plain everywhere.

**Maths**: LaTeX inside `\( ... \)`: `\(\frac{3}{4}\)`, `\(x^2\)`, `\(\sqrt{49}\)`,
`\(5 \times 3\)`, `\(60^\circ\)`. Every `\(` needs its `\)`. Decimals take a plain
point (`2.5`), even where the typeface draws it as a raised dot. Plain numbers and
money stay plain (`₹ 60`, `350 g`, `21%`). Use the same LaTeX in the Hindi
fields for the same maths.

**Tables**: a GitHub pipe table **with the `|---|---|` separator row**, in both
languages. A table you can write this way is NOT a figure.

---

## 5. Figures

Many Mathematics and EVS questions need a picture (a shape, a clock, a map, a
bar graph, a pattern). For each such question:

1. Transcribe every word printed, in both languages.
2. If the OPTIONS are pictures, write them as `"Figure (1)"` ... `"Figure (4)"`
   in both `options` and `hi.options`.
3. Add a `figure` field locating the picture on the page image:

```json
"figure": { "page": 14, "region": [0.12, 0.30, 0.88, 0.52], "note": "bar graph of fruits sold" }
```

`region` is `[left, top, right, bottom]` as fractions (0 to 1) of `pNN.png`'s
width and height: everything the question needs, nothing from the next one.
The English and Hindi copies usually share ONE figure: locate the first copy.
If the figure carries WORDS, say so in `note`.

4. Add `"FIGURE"` to `flags`.

---

## 6. Shared material (`context`)

A reading passage or poem that governs several questions (the language parts,
and sometimes a data table) is that questions' `context`.

**ENGLISH passages: do not retype them.** Write `"context": "@draft"` on every
question the passage governs, and add `"contextPoem": true` if it is a poem (or
anything whose printed line breaks matter). The merge fills the passage in from
the PDF's own text, which the program already holds for each question (the
`contextLines` in your drafts). Retyping long published passages can get your
output blocked, and a band that stops half-way loses everything after it. If a
draft has NO `contextLines` for a passage question, say so in `notes` and still
write `"@draft"`; do not retype it. **Decide from the page which questions a
passage governs**: where the printed direction gives no question range, the
drafts' `contextLines` run on past the passage's real end (onto the pedagogy
questions that follow); those questions get NO context.

**HINDI language passages** (`hindi-l1`, `hindi-l2`): there is no usable text
layer, so type the passage once into `hi.context` on the FIRST question it
governs, and write `"hi": { "context": "@prev", ... }` on the others. Without
the "Read the passage and answer..." direction line. Anything that belongs to one question alone goes in its stem: the
question's identity is stem + options + answer and EXCLUDES context, so two
questions whose stems then read alike ("Choose the correct option.") collide
and one is silently lost. If a passage question's stem is that generic, keep
enough of the printed question in the stem to tell it apart.

---

## 7. Classify every question

`subject`, `chapter`, `subtopic` come from your catalog. **Read it first.**
`subject` and `chapter` are hard-validated: copy them exactly, and the chapter
must belong to the subject. `subtopic` should be a listed one.

- `cdp` -> `Child Development and Pedagogy`.
- Paper 1 `maths` -> `Mathematics`; `evs` -> `Environmental Studies`.
- Paper 2 `math-sci` -> `Mathematics` or `Science` by content (Mathematics is
  printed first, about 31-60); `social` -> `Social Studies`.
- `english-l*` -> `English Language`; `hindi-l*` -> `Hindi Language`.
- **A question about TEACHING the subject** (how to teach, assess, correct
  errors, use materials, a classroom situation) goes in that subject's
  **"Pedagogy of ..."** chapter (`Pedagogy of Mathematics`, `Pedagogy of EVS`,
  `Pedagogy of Science`, `Pedagogy of Social Studies`), or for the language
  parts `Pedagogy of Language Development`. A question that tests the content
  itself goes in a content chapter. In the language parts, a question on the
  passage goes in `Reading Comprehension`.

`difficulty`: `EASY`, `MODERATE` or `HARD`, your honest read for a prepared
candidate. Default `MODERATE`.

---

## 8. Write files with the Write tool

Write your JSON with the Write tool, never a shell heredoc (a heredoc eats
backslashes, so `\(` and `\frac` arrive corrupted). Hindi as real Devanagari,
never `\u` escapes.

**Keep your tool output small**: do not print whole files or images back.
Write NO other files in the repo and delete nothing there. You MAY make
enlarged crops of a page to read small Devanagari, but only in your scratchpad
folder, and delete them before you finish: **delete each crop you made BY ITS
NAME, never `rm` a whole folder or a wildcard** (the scratchpad is shared with
other agents). To check your JSON, use a one-line
`node -e "JSON.parse(require('fs').readFileSync('<file>','utf8'))"`.

---

## 9. Before you finish

- Every question that STARTS on your pages is present exactly once, keyed by
  `section` + `number`, including the Hindi language questions (no draft) and
  any question the drafts missed.
- Every non-language question has 4 `options` and 4 `hi.options`, none blank.
  English-language questions have 4 `options` and no `hi`; Hindi-language
  questions have `hi` with 4 options and no `options`.
- Every `\(` has its `\)`; every pipe table has its separator row.
- Every figure question has `figure` + the `FIGURE` flag.
- `subject` and `chapter` copied exactly from the catalog.
- Your JSON parses.

Report in your final message, briefly: the section:number range you covered,
questions the drafts missed or got badly wrong, figure questions, `printNote`
questions, and anything you could not read.
