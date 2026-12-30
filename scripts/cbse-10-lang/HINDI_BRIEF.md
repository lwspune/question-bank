# Transcribing a CBSE Class 10 Hindi paper (Course A or Course B)

You draft `data/<id>.questions.json` for the papers you are given. You never touch the database or git, and never edit any other file. Ids: `2025-3-1-1` = Hindi A paper 3/1/1; `2025-4-1-1` = Hindi B paper 4/1/1.

## Input (already prepared)

`scripts/cbse-10-lang/out/<id>/`: `pNN.png` = every page of the question paper; `mNN.png` = every page of CBSE's marking scheme (skip its first pages of instructions to examiners); `ms.txt` = the scheme's text; `diff.txt` (sets 2 and 3) = which pages are pixel for pixel set 1's page (copy those without rereading), then the scheme lines set 1 does not have. **Read from the images.** `qp.txt` is a legacy font and useless; `ms.txt` is clean in some years and garbled in others, use it only to save typing where it reads properly.

When one scheme serves three sets, the `mNN.png` files are in **set 1's folder**, and the scheme's first columns print each set's own question numbers side by side. That table is also your map from set 1 to sets 2 and 3.

## Output

```json
{ "paper": "3/1/1", "year": 2025, "_transcription": "anything odd", "questions": [ ... ] }
```

One row per printed sub-question, in printed order: `ref`, `marks`, `format` (`mcq` | `subjective`), `chapter`, `subtopic`, `difficulty` (`EASY` | `MODERATE` | `HARD`), `stem`, `context` + `setLabel` where a passage is shared, `options` + `answer` for an MCQ, `solution`.

**refs** keep the printed part letters: `Q3(क)`, `Q8(ग)`, `Q1(iv)`; `ग.` is written `(ग)`. In 2026 most parts print (i), (ii), so `Q3(i)`. Both sides of every अथवा are transcribed: `Q13(क)`, `Q13(ख)`. No question is left out, except a "केवल दृष्टिबाधित परीक्षार्थियों के लिए" replacement, which is skipped.

| Year | Pattern (the checker adds it up) |
|---|---|
| A 2022 (40) | Q1 four of 2 each, all done · Q2 any 3 (2) · Q3 any 2 (3) · Q4 one of three topics (5) · Q5 letter OR (5) · Q6 and Q7: `Q6(i)(क)`, `Q6(i)(ख)`, `Q6(ii)(क)`, `Q6(ii)(ख)`, 2.5 each |
| B 2022 (40) | Q1 any 2 (2) · Q2 one of two (4) · Q3 any 2 (3) · Q4 topic (6) · Q5 letter (5) · Q6, Q7 as above, 2.5 each · Q8 story (5) |
| A 2023, 2024 (80) | Q1 to Q10 all MCQ, 1 each: Q1, Q2 unseen passages, Q3 to Q6 grammar any 4 of 5, Q7 and Q9 textbook extracts (5 each), Q8 and Q10 two MCQs each · Q11, Q12 any 3 (2) · Q13 any 2 (4) · Q14 topic (6) · Q15 letter (5) · Q16 (5) · Q17 (4). **2023's Q2 prints two poems, "पद्यांश एक" and "दो": refs `Q2(एक)(i)`, `Q2(दो)(i)`** |
| B 2023, 2024 (80) | Q1 to Q10 as above (Q6 any 4 of 6) · Q11, Q12, Q13 any 2 (3) · Q14, Q15 (5) · Q16 (4) · Q17 (3) · Q18 (5) |
| A 2025, 2026 (80) | Q1, Q2 unseen: 1, 1, 1, 2, 2 · Q3 to Q6 any 4 of 5 (1) · Q7 and Q9 extracts, five MCQs · Q8, Q10 any 3 (2) · Q11 any 2 (4) · Q12 topic (6) · Q13, Q14 (5) · Q15 (4) |
| B 2025, 2026 (80) | the same to Q10 · Q11 any 2 (3) · Q12, Q13 (5) · Q14 (4) · Q15 (3) · Q16 (5) |

A paper whose numbering or marks differ from this: say so in your report before forcing it.

### Text rules

- As printed, with the print's spelling (`ज़`, `फ़`, chandrabindu, `।`). Never repair a sentence; if the print is wrong keep it and add `_flag`. Join lines broken only by the page width.
- `context` = the passage or poem alone (no "निम्नलिखित गद्यांश को पढ़कर…"). The same string, byte for byte, on every part. `setLabel` = `<id>-P1`, `-P2` for unseen passages (`-P2a`, `-P2b` for the two poems of 2023), `<id>-G` for the textbook prose extract, `<id>-K` for the poem extract. A poem keeps its lines (single newline); paragraphs are separated by a blank line. A dialogue keeps one speech per line.
- 2023's Q5 (पद-परिचय) prints one sentence for all five words: put that sentence in each stem with only the asked word underlined, no context.
- Underline: `\(\underline{\text{शब्द}}\)` (in JSON the backslashes are doubled). Bold or italics only where the question depends on it (`**नहीं**`).
- A table (स्तंभ 1 / स्तंभ 2) is a GFM pipe table with a header row and `|---|---|`, in the stem. A blank is `________`.
- MCQ: four options labelled A to D in printed order whatever the print calls them, text without the label. **Where the print lists items (a) to (d) and then विकल्प I to IV such as "I. (a, b)", the items stay in the stem and the four विकल्प are the options.** Statements I, II, III and कथन / कारण stay in the stem, one per line.
- अनुच्छेद topics: the topic, then `संकेत-बिंदु:` and one `- ` line per point. The instruction "किसी एक विषय पर लगभग 120 शब्दों में अनुच्छेद लिखिए" opens the stem.
- For Q8, Q10, Q11 and the like, the group's instruction is not repeated in each stem. For grammar parts the stem must make sense alone: keep the bracketed instruction "(मिश्र वाक्य में बदलिए)", and where a part has none ("उन्हें ज्ञानपीठ पुरस्कार से सम्मानित किया गया।" under पद-परिचय) add the group's task in brackets: `(रेखांकित पद का परिचय दीजिए)`.

### Chapter and subtopic: exact strings

Print the lists with `npx tsx scripts/cbse-10-lang/check.ts --catalog hindi-a` (or `hindi-b`). The checker refuses anything else.
- `अपठित बोध (Unseen Passages)`: prose or poetry. `व्यावहारिक व्याकरण (Grammar)`: by the group's own heading. `रचनात्मक लेखन (Writing Skills)`: by the form asked.
- Lessons, one chapter each: subtopic `पठित अंश पर प्रश्न (Extract-based Questions)` for the extract MCQs; `बहुविकल्पी प्रश्न (Multiple Choice Questions)` for the separate MCQs of 2023 and 2024 (Q8, Q10); `लघु उत्तरीय प्रश्न (Short Answer Questions)` for 2 and 3 mark answers; `दीर्घ उत्तरीय प्रश्न (Long Answer Questions)` for the 4 mark answers and Course B's पूरक पुस्तक answers. A question on two lessons goes to the first it names.

### Answers, in Hindi

- An MCQ letter is the scheme's. If you are sure it is wrong, keep it and add `_flag`. Two letters accepted: keep the first and copy the scheme's words into `_flag`. Marks to every student because no option is right: leave `answer` out and set `"_noCorrectOption": true`; the solution then says what the text supports.
- `solution` is what a good student writes, in standard Hindi, **in our own words**, built on the scheme's points and true to the lesson. Never invent an event, a name or a quotation: where the scheme gives points, stay with them.
  - 1 mark: the answer, then one short reason. Grammar: the answer first, then the rule in a sentence (`मिश्र वाक्य: …`; पद-परिचय: every part the scheme lists; अलंकार: the name, then why these words show it; समास: विग्रह, then भेद).
  - 2 marks: 25 to 35 words. 3 marks: 50 to 60. 4 marks: 60 to 80, in one or two paragraphs.
  - अनुच्छेद: one paragraph of about 120 words covering every संकेत-बिंदु. पत्र: complete, औपचारिक or अनौपचारिक format, one item per line (`परीक्षा भवन`, `दिनांक: [दिनांक]`, address, `विषय:`, `महोदय/महोदया`, body, close, name), about 100 words of body. सूचना, विज्ञापन, संदेश, ई-मेल, स्ववृत्त, लघुकथा: complete, in the usual format, near the printed word limit. Use the names the question gives.
- MCQ: one to three sentences of reasoning, a blank line, then the last line exactly `सही विकल्प (B) <the option's text>।` (no second `।` if the option already ends in one).
- **Never** mention the marking scheme, CBSE, marks, or how the answer was found. **No em dash, no " – " or " - " used as punctuation** in a solution: use `।`, a comma, a colon or brackets.

## Sets 2 and 3

For a question printed word for word as in set 1, write only `{ "ref": "Q3(ख)", "copyOf": "2025-3-1-1#Q3(क)" }` (add `"marks"` only if they differ). Match by content, never by number, and confirm on YOUR page image that the wording, the options and their order are the same. Any difference at all: transcribe it fresh with its own solution. A passage repeats only if all its parts do too; a new part under an old passage is a fresh row with the same context string.

## Finish

`npx tsx scripts/cbse-10-lang/check.ts <ids>` from the worktree root must say `clean` for every paper. Write JSON with a small Python script (UTF-8) or the Write tool, never through a shell heredoc that eats backslashes.

Report, under 25 lines: rows and copied rows per paper, every `_figure`, every `_flag`, and anything in this brief that did not fit the paper.
