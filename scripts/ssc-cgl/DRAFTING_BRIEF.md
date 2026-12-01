# SSC CGL drafting brief (for agents)

You draft one slice of one shift: the exact English question text, the four options, the
classification, difficulty, YOUR OWN derived answer and a short solution. The main session
reviews every block and compares your answers with SSC's key afterwards. Your answers must be
derived blind. Repo (git worktree): the one your prompt names.

## Source: the only thing you may read for the questions

- `scripts/ssc-cgl/out/<shiftId>/sheets/batch-*.png`: several questions per image, English only.
  Start here; your prompt names the batches that cover your range.
- `scripts/ssc-cgl/out/<shiftId>/sheets/qNNN.png`: one question, English + Hindi. Use it when a
  batch is unclear (fractions, exponents, square roots, small print).

**2022 and 2024 shifts (`t1-2022-...`, `t1-2024-...`) print differently.** Each question shows its number within its
section ("Q.14"); the red label above it ("Q64") is the number you write. The options print
"1." to "4.": write them as A to D in that order. `sheets/text.txt` holds the same questions
as text (no answers): copy wording from it to save typing, but the sheet is the source.
(5-13 Dec 2022, 17-24 Jul 2023 and 14 Jul 2023 Shifts 3-4 are a print with no text layer: no
`text.txt`, so type everything from the sheet. 2023 follows these same rules.)
The text loses maths set as pictures, misplaces superscripts (cm 3) and drops symbols, so
check every line against the sheet. These sheets print every stem in bold, so do not bold a
whole stem; bold only what the question singles out. An underlined word or segment is written
`\(\underline{\text{...}}\)` around exactly the underlined words. A question SSC printed in
Hindi only: write your English rendering, add `flawed: yes` and a `note:` saying so (the bank
must not pass off our translation as SSC's English), and still derive the answer. A stem SSC's
print cuts off (a picture stem squeezed at the right edge, a washed-out line): write what is
printed, put any words you infer in square brackets, and add `flawed: yes` with a `note:`.
Parts of a jumbled sentence printed "A:" to "E:" are written "A." to "E." (a stem line that
starts "A:" to "D:" is read as an option).

**Tier II Paper 1 (`t2-...`) is 150 questions in five parts**, each printed as a "Module" that
restarts at Q.1; you write the red label's number, 1-150:

| part | numbers | module | subject |
|---|---|---|---|
| A | 1-30 | Mathematical Abilities | Quantitative Aptitude |
| B | 31-60 | Reasoning and General Intelligence | Reasoning |
| C | 61-105 | English Language and Comprehension | English |
| D | 106-130 | General Awareness | name it: `subject:` as PART-B below |
| E | 131-150 | Computer Knowledge | Computer Knowledge |

**Before CGL 2022** (`t2-2020-11-15`, `t2-2022-01-29`, `t2-2022-02-03`, `t2-2022-08-08`) Paper 1
was **Quantitative Abilities alone**: one PART-A of 100 questions, Quantitative Aptitude, no
`subject:` line. The CGL 2019 sheet (`t2-2020-11-15`) carries the host's "prepp" watermark (ignore
it); its candidate read some questions in Hindi, so those print in Hindi only: write your English
rendering with `flawed: yes` and a note, as the brief says above.

So in Tier II the `subject:` line belongs to **PART-D**, not B. The 2024 print (`t2-2025-...`) is
the text print above, with `text.txt`, but it hides a strip at the top and bottom of each page:
a question starting at a page top can lose its first lines, and a picture there renders blank
or cut off. So every question's pictures follow its crop as "stem picture" / "option N
picture, as stored in the file" (SSC's own, in printed order): transcribe from them. Text the
crop lost is in `text.txt` (SSC's text layer): take it from there and add a `note:` saying so.
The CGL 2025 sheet (`t2-2026-01-18-s1`) is a SCAN: no `text.txt`, type everything from the
sheet. Its option numbers "1." to "4." are stamped by us at one place (the printed ones were
removed); a long option may print its text on the line below its number. Difficulty on the **Tier II scale**: graduate level, a step above Tier I, so an
item Tier I would call MODERATE is often EASY here; HARD is long working, rare words or obscure facts.

**SSC CHSL Tier I (`chsl-t1-...`) is its own exam, printed like the 2024 CGL shifts above**
(`text.txt`, red label = the number you write, options "1." to "4." as A to D), but its four
sections come in a DIFFERENT order:

| part | numbers | section as printed | subject |
|---|---|---|---|
| A | 1-25 | English Language | English |
| B | 26-50 | General Intelligence | Reasoning |
| C | 51-75 | Quantitative Aptitude | Quantitative Aptitude |
| D | 76-100 | General Awareness | name it: `subject:` as PART-B below |

**CHSL 2025 (`chsl-t1-2025-...`) is a SCAN**: SSC's challenge-module sheet saved as page pictures
(PW's copies). There is **no `text.txt`**: type everything from `sheets/`. Each question shows its
red number (write that one) and the "Click Here to Challenge Question No.: n" bar; the option
numbers "1." to "4." are stamped by us (the column that held the key is painted out), and an
option can start a little below its number when it continues on the next page. Questions in
Quantitative Aptitude and General Awareness print each line in English and then Hindi: write the
English only. A question printed in Hindi alone follows the Hindi-only rule above. A pale
watermark (Oliveboard's) lies across some pages: ignore it. Some shifts print a third language
(Kannada) under the Hindi: still English only. A picture prints once per language, one copy
under another: describe it once. A stray mark left of a stem (".00", "'5": the end of a long
"Q.No" label) or a leftover status word ("Answered") is not part of the question. Units inside
maths are upright: `\(\text{cm}^2\)`, never `\(cm^2\)`.

So in CHSL the `subject:` line belongs to **PART-D**, and passage sets (a "Comprehension:" cloze
or reading passage) are in **PART-A**. Everything said below about CGL's PART-B (General
Awareness) applies to CHSL's PART-D, and about CGL's PART-D (English) to CHSL's PART-A. CHSL
is a Class 12-level exam: rate difficulty on the same Tier I scale. The catalog is CGL's.

**SSC CPO Paper I (`cpo-t1-...`) is its own exam with CGL Tier I's section order but FIFTY a
section, 200 questions numbered straight through** (the red label is the number you write):

| part | numbers | section as printed | subject |
|---|---|---|---|
| A | 1-50 | General Intelligence and Reasoning | Reasoning |
| B | 51-100 | General Knowledge and General Awareness | name it: `subject:` as PART-B below |
| C | 101-150 | Quantitative Aptitude | Quantitative Aptitude |
| D | 151-200 | English Comprehension | English |

So everything below about CGL's PART-B (General Awareness, `subject:`) and PART-D (English, passage
sets) applies to CPO's B and D as written. CPO 2024 (`cpo-t1-2024-...`) is the TCS text print
(`text.txt`, options "1." to "4."); CPO 2025 (`cpo-t1-2025-...`) is the challenge-module sheet, read
like CHSL 2025: no `text.txt`, every line in English then Hindi (write the English), the option
numbers stamped by us. Its pages carry a "https://sscstudy.com/" footer and Oliveboard's pale
watermark: ignore both. CPO is a graduate-level exam: rate difficulty on the Tier I scale. English only.

**CGL 2026 Tier I (`t1-2026-...`)** is the 2025 render as Prepp prints it: read it exactly like a 2025
shift (no `text.txt`, English only, Prepp's watermark already gone from the sheets). Every stem of a
passage set is one picture holding the passage and the question; your prompt names the set.

## Rules

1. **Never open** `questions.json`, `geometry.json`, `rows.json` or anything else under
   `scripts/ssc-cgl/out/` except `sheets/` and your own draft. They hold SSC's key.
2. No database writes, no git, no edits to any repo file except your draft.
3. Never run `build.ts` without `--blind`.
4. Write your draft with the **Write tool** (a shell heredoc breaks on apostrophes and
   backslashes) to the path your prompt gives: `scripts/ssc-cgl/out/<shiftId>/drafts/part-<X>.txt`.
5. Keep tool output small; read text files in ~150-line chunks. Never dump `catalog.json`
   whole: grep it and read your subject's section in chunks.

## Format

Read the "Transcript" header comment in `scripts/ssc-cgl/lib.ts`, then the same PART in a
finished example, `scripts/ssc-cgl/transcripts/t1-2025-09-18-s1.txt` (PART-A Q1-25, PART-B
Q26-50, PART-C Q51-75, PART-D Q76-100). Each block:

```
=== <n>
subject: <PART-B only: History | Geography | Polity | Economics | Physics | Chemistry | Biology | Static GK | Current Affairs>
chapter: <exact chapter name from catalog.json>
subtopic: <exact subtopic name from catalog.json>
difficulty: EASY | MODERATE | HARD
answer: A-D
stem:
<question text>
A: <option>
B: <option>
C: <option>
D: <option>
solution:
<short working or reasoning>
```

- **Catalog:** chapter and subtopic must be exact names under your subject in
  `scripts/ssc-cgl/catalog.json` (several contain em dashes; copy them). PART-A is "Reasoning",
  PART-C "Quantitative Aptitude", PART-D "English". In PART-B every block needs `subject:`
  (settled facts go under **Static GK**: dances, music, art and monuments, festivals and days, books
  and authors, settled awards, sports rules, trophies and players, firsts, symbols, institutions and
  headquarters, older space missions, national parks. **Current Affairs** keeps only what depends on
  news: schemes, appointments, events, recent awards, recent books, recent missions, rankings. The
  rule with examples: `scripts/ssc-cgl/static-gk/README.md`). If nothing
  fits, use the closest and list the name you wish existed in your report.
- **Transcription:** faithful, word for word, including the paper's own wording, punctuation and
  typos. `**bold**` and `*italic*` as printed. Tables as GitHub pipe tables (header row, then a
  `|---|` separator row).
- **Math** in `\( ... \)` LaTeX. Never type these raw symbols anywhere: × ÷ → ← ≥ ≤ ≠ ≈ ∞ √ ∑ °
  ± · superscript or subscript digits, Greek letters, ½ ⅓ ¼ ¾, ∈ ∪ ∩. Write `\(\times\)`,
  `\(\ge\)`, `\(30^\circ\)`, `\(\sqrt{3}\)`, `\(\frac{a}{b}\)`, `\(\alpha\)`, `\(\text{cm}^3\)`.
  The rupee sign ₹ is fine. **Write every dollar sign escaped, `\$`** ("If 7 \$ 3 = 58",
  "\$350"): a bare pair on one line is read as maths and both signs vanish; `\$` always shows `$`.
- **Passage sets (PART-D):** your prompt says which questions share one passage (checked pixel
  for pixel). Write the passage once, in the set's first block, as a `context:` section before
  `stem:`; the other blocks get `context_from: <first number>`. The bold lead-in line ("Read the
  following passage ...") belongs to the context.
- **Difficulty** on the SSC Tier I scale: one-step or common-knowledge items EASY, two or three
  steps or specific facts MODERATE, heavy working, rare words or obscure facts HARD.
- **Solutions:** plain English, short, no em dashes. Quant shows the working (blank line between
  steps) and VERIFIES the answer a second way where cheap. GA gives the fact and, where useful,
  why the others are wrong. You may use web search for a GA fact; say in your report which
  answers rest on a search. Search the FACT (names, dates, terms), never the question's own
  wording: quiz sites carry these exact questions with their answers, and seeing one ends the
  blind derivation. If a result shows this question with an answer anyway, say so in your report.
- **Flawed:** if no option is right or two are, still give the best answer and add
  `flawed: yes` and `note: <why>` after `answer:`.
- **Figures:** if a question needs a picture (figure, diagram, map, chart) to be answered, add
  `figure: stem`, `figure: options` or `figure: stem+options` after `answer:` and name it in
  your report. Do not draw anything. The stem then says what the picture is for ("Two positions
  of this dice are shown in the figures below") exactly as printed; when the OPTIONS are
  pictures, write each option as `[figure]`. Your solution may describe what the picture shows.
  Maths or a table printed as a picture is NOT a figure: write it as LaTeX or a pipe table.

## Check, then report

From the repo root run, and fix until it prints `problems: 0` with your full number range:

```
npx tsx scripts/ssc-cgl/build.ts <shiftId> --blind --file=scripts/ssc-cgl/out/<shiftId>/drafts/part-<X>.txt
```

Final report, short: the numbers covered; every answer you are not confident of, one line why
(and whether a search settled it); catalog names you wish existed; any flawed or figure question.
