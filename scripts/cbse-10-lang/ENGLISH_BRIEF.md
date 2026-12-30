# Transcribing a CBSE Class 10 English paper

You draft `data/<id>.questions.json` for the papers you are given. You never touch the database or git, and never edit any other file.

## Input (already prepared)

`scripts/cbse-10-lang/out/<id>/`: `pNN.png` (every page), `qp.txt` (the paper's text layer; **some papers have none, and where there is one it silently drops quoted words and dashes, so read the page images and use the text only to save typing**), `ms.txt` (CBSE's marking scheme), and for sets 2 and 3 `diff.txt` (scheme and paper lines that set 1 does not have).
NCERT lesson text, to check literature answers: `C:/Users/vilas/AppData/Local/Temp/claude/s/479302621844/scratchpad/ncert/jeff101..109.txt` (First Flight) and `jefp101..109.txt` (Footprints without Feet). Grep them; do not read them whole.

## Output

```json
{ "paper": "2/1/1", "year": 2025, "_transcription": "anything odd", "questions": [ ... ] }
```

One row per printed sub-question, in printed order. Fields: `ref`, `marks`, `format` (`mcq` | `subjective`), `chapter`, `subtopic`, `difficulty` (`EASY` | `MODERATE` | `HARD`), `stem`, `context` + `setLabel` where a passage or extract is shared, `options` + `answer` for an MCQ, `solution`.

**refs**: `Q1(i)` … `Q3(xii)`, `Q4(a)`, `Q4(b)`, `Q6(a)(i)`, `Q8(iii)`, `Q10(b)`. Always lower-case roman and letters, whatever the paper prints ((A)/(1)/(a)). The sides of every OR are both transcribed. No `Q` is left out.

**marks**: as printed beside the part. In Q3 every item is 1; in Q8 and Q9 every item is 3; both sides of Q4, Q5 are 5 and of Q10, Q11 are 6. The parts of one extract must add up to 5 on each side, and Q1 and Q2 to 10 each. If a paper misprints a mark, use the marking scheme's and say so in `_flag`.

**2022 papers** (Term 2, 40 marks): Q1 and Q2 "any five of six" (1 each); Q3 letter OR paragraph, refs `Q3(i)`, `Q3(ii)`, 5 each; **Q4 editing is ONE row, ref `Q4`, 3 marks** and **Q5 completing the reported dialogue is ONE row, ref `Q5`, 2 marks**; Q6 short answers 2 each; Q7 long answers 4 each. A paper whose numbering differs: say so in your report before forcing it.

### Text rules

- As printed, official wording. Never repair a sentence; if the print is wrong, keep it and add `_flag`. Join lines broken only by the page. Keep paragraph numbers of a passage as `(1) ` at the start of each paragraph, paragraphs separated by a blank line. Leave out the word-count line and "P.T.O.".
- `context` = the passage alone (no "Read the passage given below", no "Answer the following"). The same string, byte for byte, on every part. `setLabel` = `<id>-P1`, `-P2` for passages, `<id>-E6a`, `-E6b`, `-E7a`, `-E7b` for extracts. A poem extract keeps its lines as separate lines (single newline). The printed source line `(A Letter to God)` stays at the end of the context if printed.
- A table is a GFM pipe table with a header row and a `|---|---|` row, in the context or stem where it is printed. A pie or bar chart whose numbers can all be read: transcribe its numbers as a table under the caption AND add `_figure: "Page N: what it shows"`. Any other picture the question needs: `_figure` only.
- "Use the given format" error boxes: keep the instruction sentence, leave the empty box out.
- A blank is `________`. Emphasis: `**bold**` or `*italic*` only if the print's emphasis matters to the question (an underlined word to replace). A money sign `$` is written `\$`.
- MCQ: exactly four options, labels A to D in printed order whatever the print calls them, text without the label. An error/correction option is `Error: allows; Correction: allow`. **With two or three options, or True/False, or words to choose in brackets: `subjective`, the choices staying in the stem.** An instruction such as "Complete the sentence by choosing an appropriate option" is part of the stem.
- **Skip every "For the visually impaired candidates, in lieu of" question.** They are not OR sides.
- Q8, Q9: the instruction ("Answer any four in 40-50 words") is not repeated in each stem. The lesson name in brackets, if printed, stays.

### Chapter and subtopic (exact strings; the checker refuses others)

- `Reading Comprehension`: `Descriptive and Factual Passages` (normally Q1), `Case-based Passages with Data` (the passage with figures, a survey or a table, normally Q2).
- `Grammar`: `Tenses and Verb Forms`, `Subject-Verb Agreement`, `Modals`, `Reported Speech`, `Determiners`, `Prepositions, Pronouns and Connectors`, `Word Choice and Word Forms`. File an error-correction item under what the error tests.
- `Writing Skills`: `Formal Letters`, `Analytical Paragraphs`.
- One chapter per lesson, subtopic `Extract-based Questions` (Q6, Q7), `Short Answer Questions` (Q8, Q9; 2022 Q6) or `Long Answer Questions` (Q10, Q11; 2022 Q7). Names: A Letter to God; Dust of Snow; Fire and Ice; Nelson Mandela: Long Walk to Freedom; A Tiger in the Zoo; Two Stories about Flying; How to Tell Wild Animals; The Ball Poem; From the Diary of Anne Frank; Amanda!; Glimpses of India; The Trees; Mijbil the Otter; Fog; Madam Rides the Bus; The Tale of Custard the Dragon; The Sermon at Benares; For Anne Gregory; The Proposal; A Triumph of Surgery; The Thief's Story; The Midnight Visitor; A Question of Trust; Footprints without Feet; The Making of a Scientist; The Necklace; Bholi; The Book That Saved the Earth; The Hundred Dresses [Outdated]; Animals [Outdated]; The Hack Driver [Outdated]. A question on two lessons goes to the first one it names.

### Answers

- An MCQ letter is the marking scheme's, never yours. If you are sure it is wrong, keep it and add `_flag`. Two letters accepted: keep the first letter and copy the scheme's words into `_flag`. **Marks to every student because no option is right: leave `answer` out, set `"_noCorrectOption": true`, and let the solution say in one or two sentences what the text supports and that none of the four choices gives it (no last "This is option" line).**
- `solution` is what a good student writes, **in our own words**, built on the scheme's points and correct by the lesson text. Never copy the scheme's lines.
  - 1 mark: one sentence, or the filled word in its sentence. Grammar: the answer, then one short sentence giving the rule. Error correction: `Error: X. Correction: Y.` then the rule.
  - 2 marks: 30 to 40 words. 3 marks: 40 to 50 words. Plain prose, one paragraph.
  - 6 marks (4 in 2022): 100 to 120 words, two or three paragraphs, with facts from the lesson.
  - Letter: a complete letter in the format (sender's address, date line `[Date]`, receiver, Subject, salutation, two or three paragraphs, close, name), about 120 words of body. One item per line for the address block. Paragraph: one complete paragraph, 100 to 120 words, using the given data correctly.
- MCQ: one to three sentences of reasoning, a blank line, then the last line exactly `This is option (B) <the option's text>.`
- **Never** mention the marking scheme, CBSE, marks, "value points", the textbook, or how the answer was found. **No em dash, no " – " or " - " used as punctuation** in a solution: use a full stop, comma, colon or brackets.

## Sets 2 and 3

A set repeats most of set 1's questions in another order. For a question printed word for word the same, write only:

```json
{ "ref": "Q3(iv)", "copyOf": "2025-2-1-1#Q3(i)" }
```

(add `"marks"` only if this set prints different marks). Match by content, never by number, and confirm on YOUR page image that the wording, the options and their order are the same. Any difference at all: transcribe it fresh with its own solution. A passage or extract repeats only if all its parts do too; a new part under an old passage is a fresh row with the same context string. Start from `diff.txt`, then walk every page.

## Finish

`npx tsx scripts/cbse-10-lang/check.ts <ids>` from the worktree root must say `clean` for every paper. It also adds the paper up to its printed total. Write JSON with a small script or the Write tool, never through a shell heredoc that eats backslashes.

Report, under 25 lines: rows and copied rows per paper, every `_figure`, every `_flag`, and anything in this brief that did not fit the paper.
