# MH-SSC-10 Marathi language paper (first language, code 01): lane brief

The board's Marathi first-language paper (मराठी प्रथम भाषा, book कुमारभारती) is a
subject of its own, printed in Marathi only. There is no English version and
there must never be one: every stem, passage and answer you write is Marathi.
No answer key exists anywhere, so the answers are ours.

Both lanes run in the MAIN session, never in agents (owner, 2026-12-02). Keep tool output small: never print a
whole JSON file, a whole passage or a folder listing; read one page at a time.

**Inputs**
- Pages: `scripts/mh-ssc-10/out/<paperId>/p-NN.png` (p-00 is the cover).
- The textbook, for lessons and poems the paper names but does not print:
  `C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\State-Board\02. 10th\10th_Mar_Kumarbharati_SB.pdf`
  Its text layer reads with PyMuPDF (fitz) once a doubled `ाा` is folded to `ा`:
  dump it once and grep. Its glossary pages give the board's meanings for idioms
  (वाक्प्रचार) and technical terms (पारिभाषिक शब्द, e.g. Bio-data = स्व-परिचय).
  (132 pages, has a Unicode text layer). Search it with PyMuPDF (`import fitz`),
  printing only the few lines around a hit, never whole pages.
- Catalog (chapters and subtopics): `CATALOG["Marathi (First Language)"]` in
  `scripts/mh-ssc-10/config.ts`. `chapter` must be one of its five chapters
  exactly; pick the closest `subtopic` from its list (a new one is allowed only
  when none fits; say so in your report).

---

## Lane 1: transcription (no answers)

Write `scripts/mh-ssc-10/data/<paperId>.t<N>.json`, one file per printed
section (`t1` = विभाग 1 … `t5` = विभाग 5), each a JSON array of:

```jsonc
{
  "ref": "Q1(अ)(2)",              // see "Refs"
  "format": "subjective",          // always
  "chapter": "गद्य (Prose)",
  "subtopic": "आकलन कृती (Comprehension Activities)",
  "difficulty": "EASY",            // EASY | MODERATE | HARD, your estimate
  "stem": "चौकटी पूर्ण करा :\n(i) भाषेतली गंमत जाणून घेण्याचा एक मार्ग - ____\n(ii) नदीसारखी प्रवाही - ____",
  "context": "<the passage, word for word>",   // sets only
  "setLabel": "1अ",                 // sets only
  "reviewFlag": true
}
```

Write each section's file as soon as that section is done, so a stop loses one
section, not the paper.

### Rules

1. **Copy the print exactly**, its spelling and punctuation included. Never
   correct, modernise or add a word. Digits as printed.
2. **One row per numbered task**: `(1)`, `(2)`, `(3)` under `1. (अ)` are three
   rows. Printed sub-items `(i)`, `(ii)` stay inside that row's stem, each on its
   own line, after the task's instruction (`कारणे लिहा :`, `चौकटी पूर्ण करा :`).
   Leave out the marks in the margin.
3. **Refs** follow the print: `Q1(अ)(1)`, `Q2(आ)`, `Q4(अ)(3)`, `Q5(आ)(2)`.
   Where the print gives alternatives for one task (`←किंवा→`, "कोणतेही एक",
   two poems for one table), each alternative is its OWN row with a suffix:
   `Q5(अ)(1) पर्याय 1`, `Q5(अ)(1) पर्याय 2`; `Q2(आ) पर्याय 1` (one per poem).
   "कोणत्याही दोन कृती सोडवा" over (1)(2)(3): each of the three is a row; the
   choice is the paper's, not the bank's.
4. **Passages (sets).** Every task built on a printed extract (prose passage,
   poem lines, the unseen passage) carries the extract in `context`, word for
   word, IDENTICAL on every sibling, plus the same `setLabel` (`1अ`, `1आ`, `1इ`,
   `2अ`). Paragraph breaks as blank lines; a poem keeps one printed line per
   line, its `॥१॥` verse marks included. A task printed BEFORE its passage on
   the page still belongs to that passage. `Q5(अ)(2)` (summary of the unseen
   passage) carries the unseen passage as its `context` with `setLabel` `5अ2`.
5. **Long passages and the output filter.** Typing a long published passage can
   stop your output mid-file. Write the passage in the FIRST row of its set and
   copy it into the siblings in a second step (read your own file back with a
   small script, never by printing it). If a passage is refused, leave `context`
   as `"PASSAGE-BLOCKED p-NN"`, finish the rest, and report it.
6. **Boxes and diagrams (आकृती, आकृतिबंध, चौकटी, ओघतक्ता).** No figure is
   attached, so the stem must carry the diagram as text:
   - a centre or title box with N empty boxes around or under it:
     `आकृती पूर्ण करा :\n<printed label> : ____ , ____ , ____ , ____` (one `____` per box);
   - labelled arrows to empty boxes: `माता \(\rightarrow\) ____ ; हरिणी \(\rightarrow\) ____`;
   - a printed grid (word-classification table, poem-appreciation table,
     योग्य जोड्या लावा): a GFM pipe-table, header row, then `|---|---|`, then the
     rows, empty cells left empty;
   - a box that already holds words (advertisement points, a notice, a poster,
     an autobiography's prompt words): write its words in printed order, one
     box per line, in the stem.
   `\(\rightarrow\)` is the only maths you should need; keep Marathi outside `\( \)`.
7. **Grammar and vocabulary items** (समास, शब्दसिद्धी, वाक्प्रचार, शब्दसंपत्ती,
   लेखननियम, विरामचिन्हे, पारिभाषिक शब्द …): the instruction line, then the
   items as printed. A "write the correct spelling" item keeps all printed
   variants separated by `/` as printed. English words the paper prints (Bio-data)
   stay English.
8. **Applied writing.** The task's instruction plus everything printed for it
   (the notice in the box, the points, the topic). The cover's general
   instructions (कृतिपत्रिकेसाठी सूचना) are not a question.
9. Unreadable word: best reading, and name it in your report.

**Report** (short): rows per section, any `PASSAGE-BLOCKED`, any new subtopic,
any doubtful reading with its page.

---

## Lane 2: model answers

Input: the merged `data/<paperId>.questions.json` (Lane 1's work, checked by the
main session), the page images, the textbook. Write
`data/<paperId>.a<N>.solutions.json` (any grouping of sections; join-answers.ts reads them all): a JSON array of `{ "ref", "solution" }`,
one per row, refs exactly as in the questions file. Do not change any stem.

An answer is what a strong student writes in the board exam, in standard
Marathi (प्रमाण भाषा) that follows the board's लेखननियम. It is shown to students
as the model answer.

1. **From the source only.** Comprehension answers come from the passage
   (`context`) and nowhere else; poem answers from the printed lines and, for
   the poet, theme and message, the textbook's own lesson. स्थूलवाचन answers come
   from that textbook lesson. No outside facts.
2. **Answer every printed sub-item**, in order, labelled as printed:
   `(i) …\n(ii) …`. A box diagram is answered as its filled boxes, one per line
   (`<label> : <answer>`) or as the same pipe-table with the cells filled.
3. **Grammar:** the answer alone, exact (समास: the compound's name; वचन: the
   other form; a spelling item: the one correct spelling; a वाक्प्रचार: अर्थ and
   one sentence of your own using it).
4. **स्वमत / काव्यसौंदर्य / रसग्रहण:** a full board answer: स्वमत about 60-80
   words in the first person; रसग्रहण in the board's order (आशयसौंदर्य,
   काव्यसौंदर्य, भाषिक वैशिष्ट्ये).
5. **Applied writing:** a complete model of board length and format.
   Letter: the printed notice's details used, full format (दिनांक, प्रति, विषय,
   मायना, मजकूर, समारोप, नाव/पत्ता). Summary: about one third of the passage.
   Advertisement, news, story, प्रसंगलेखन, आत्मकथन, वैचारिक: 100-200 words as
   the marks suggest, every printed point used.
6. **Format:** **bold** may mark a heading inside an answer (`**अर्थ:**`). No
   em dash anywhere: use a full stop, colon, comma or brackets. No notes about
   how you worked, no "verified", no remark to the reader, no English.
7. If a question cannot be answered from the paper and the book, write your
   best answer and name the ref in your report.

**Report** (short): rows answered, refs you were unsure of, and any reading in
the questions file you think is wrong (name it; do not edit it).
