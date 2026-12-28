# BPSC AEDO transcription brief

You are transcribing a **band** of pages from a scanned BPSC AEDO question
booklet (General Language, General Studies or General Aptitude; 100 items each)
into JSON. Read this whole file before starting.

All paths below are under `C:\Users\vilas\Downloads\qb-bpsc-aedo\scripts\bpsc-aedo\`.

**You transcribe. You do NOT answer.** Do not supply an answer or a hint, and do
not look for an answer key anywhere. A separate blind pass derives every answer
later, and it must not be anchored by a guess of yours.

---

## 1. Your inputs

For each page index `NN` in your band, in `out/<paperId>/`:

| file | holds |
|---|---|
| `pNN-c1.png` | the LEFT column: the page's first items |
| `pNN-c2.png` | the RIGHT column: the page's later items |
| `pNN.png` | the whole page: structure, figures, anything that spans the rule |

Each page is in ONE language. Read the left column top to bottom, then the right.

- **General Studies and General Aptitude** are bilingual, page by page: an
  ENGLISH page (odd index) is followed by a HINDI page (even index) carrying the
  SAME items. Your band names the English pages; read each one together with the
  Hindi page right after it. Every item gets its English AND its Hindi.
- **General Language** is not bilingual. Part I (General English) is Q1-30, in
  English only. Part II (General Hindi) is Q31-100, in Hindi only. Check the
  part headings on the page.

**If a crop looks sliced (a line cut down its middle, words missing at an
edge), say so in `bandReport.notes` and read that page from `pNN.png`.** A
rubber-stamped serial number (digits like `6297177`) is printed down the middle
of many pages. It is not part of any question: never transcribe it.

---

## 2. Your output

Write exactly one file: `data/<paperId>.<band>.json`

```json
{
  "band": "b1",
  "pages": [1, 2, 3, 4, 5, 6, 7, 8],
  "bandReport": {
    "numbersFound": [1, 2, 3],
    "itemsByPage": { "1": [1, 2, 3, 4], "2": [5, 6, 7, 8, 9] },
    "firstComplete": true,
    "lastComplete": true,
    "notes": ""
  },
  "questions": [ ...see section 4... ]
}
```

`bandReport`:
- `numbersFound`: every item number you actually saw, in order.
- `itemsByPage`: **one key per page in your band, including any page you found
  empty.** Fill it in page by page as you read, never reconstruct it at the end.
- `firstComplete` / `lastComplete`: is the first/last item **whole** on your
  pages, or does it start before / continue after them?
- `notes`: sliced crops, a defective question, an unreadable word, a number skipped.

---

## 3. Report on territory you do not own

If your first page opens mid-item, or your last page ends mid-item, transcribe
that item anyway (open the neighbouring page) and say so in `notes`. A question
in two bands is fine (the merge dedupes it); a question in no band is a silent gap.

---

## 4. One question object

**A bilingual item (General Studies, General Aptitude).** ENGLISH goes in the
top-level fields (it is the canonical version); HINDI goes in `hi`, read from
the Hindi page. Item 12 of a General Aptitude booklet, transcribed correctly:

```json
{
  "number": 12,
  "stem": "What is the largest 4 digit number that is divisible by 3, 7, 11, 13 ?",
  "options": [
    { "label": "A", "text": "9799" },
    { "label": "B", "text": "9009" },
    { "label": "C", "text": "9899" },
    { "label": "D", "text": "9999" }
  ],
  "hi": {
    "stem": "<the Hindi page's stem of item 12, verbatim>",
    "options": ["9799", "9009", "9899", "9999"]
  },
  "subject": "Basic Numeracy",
  "chapter": "<a chapter of Basic Numeracy in catalog.json>",
  "subtopic": "<a listed subtopic, or a short label of your own>",
  "difficulty": "EASY",
  "flags": []
}
```

**A General Language Part I item (English only):** the same shape with NO `hi`.

**A General Language Part II item (Hindi only):** the Hindi goes in the
TOP-LEVEL fields (`stem`, `options[].text`, `context`) and there is NO `hi`.
`subject` is `General Hindi`; `chapter` and `subtopic` are still the English
catalog strings.

- `options`: exactly 4, labels `A` `B` `C` `D` for the printed `(A) (B) (C) (D)`,
  **in printed order. Never reorder.** Options like "None of the above" are
  transcribed like any other.
- `hi.options`: the Hindi option texts, 4 plain strings, in the same order.
- A "Codes :" / "कूट :" grid becomes the four options written out as
  `A-iii, B-iv, C-i, D-ii`, and the "Codes :" heading line is dropped.
  Match-the-column options printed as `1-c, 2-b, 3-d, 4-a` stay as printed.
- `hi.context`: only if the item has a shared `context` (section 7); then give
  the Hindi of it too.

---

## 5. Transcribe what is printed

**Verbatim, in each language.** Do not correct spelling, grammar, arithmetic or
facts, in either language. If the booklet prints something wrong, record it and
say so in `notes`.

- **Do not translate.** Each language is read from its own column. Never fill a
  Hindi field by translating the English, or the reverse. If one language is
  unreadable at a spot, write `[illegible]` there and note it.
- Hindi keeps its own spelling, nukta, chandrabindu and punctuation (`।`).
  Digits stay as printed: Arabic digits where the page prints Arabic digits.
  `₹` stays `₹`.
- Numbered statements (`1.`, `2.`, `(i)`, `(ii)`, `A.`) are part of the **stem**,
  each on its own line. A closing line like "Which of the statements given above
  is/are correct?" stays in the stem.
- Collapse the ragged line-wrapping of ordinary prose into normal sentences.
- If two options are genuinely identical, transcribe both and flag it in `notes`.

**Where the two languages SAY different things** (a different place name, a
"not" in one only, a different number), transcribe BOTH as printed and add a
`printNote` to the question, one plain English sentence:
`"printNote": "The Hindi version says 'Gaya' where the English says 'Patna'."`
Do not decide which is right.

**Underlined words** (an underlined "not" / "नहीं", an underlined species name)
are written `\(\underline{\text{not}}\)` in the ENGLISH fields; italic
underline is `\(\underline{\textit{Plasmodium}}\)`. In a `hi` translation
write the word plain (`नहीं`). **But where the question is ABOUT the
underlined part** (General Hindi: "रेखांकित शब्द...", a misspelt word picked
out by underline), the underline is the question: write it
`\(\underline{\text{व्यवहारिक}}\)` in the top-level Hindi fields (the MH SSC
Hindi papers use the same markup). Underline only what the print underlines.

**Maths and symbols.** LaTeX inline delimiters `\( ... \)` for anything
mathematical: `\(x^2\)`, `\(\frac{1}{2}\)`. Every `\(` needs a matching `\)`.
Plain prose and plain numbers stay plain (`₹ 1,000`, `21%`).

**Tables.** A List-I / List-II match or a data table is a GitHub pipe table
**including the `|---|---|` separator row**, as in item 9 above. The column
headers carry the bracketed labels: `| List - I (District) | List - II (River) |`.
A List-II with MORE entries than List-I gets empty left cells: `| | v. Date-palm |`.

---

## 6. Figures

Some items cannot be answered from text alone: counting triangles, a map, a
chart, a figure series. For each such item:

1. Transcribe every word printed, in both languages.
2. If the OPTIONS are pictures, write them as `"Figure (1)"` ... `"Figure (4)"`
   in both `options` and `hi.options`.
3. Add a `figure` field locating the picture on the WHOLE-page image `pNN.png`,
   preferring the copy on the ENGLISH page:

```json
"figure": { "page": 25, "region": [0.55, 0.62, 0.95, 0.82], "note": "triangle figure for counting" }
```

`region` is `[left, top, right, bottom]` as fractions (0 to 1) of `pNN.png`'s
width and height. Everything the item needs, nothing from the next item. If the
figure carries WORDS (labels), say so in `note`; if the stamped serial number
crosses it, add `"watermark": "serial stamp crosses the figure"`.

4. Add `"FIGURE"` to `flags`.

A table you can write as a pipe table is NOT a figure: transcribe it.

---

## 7. Shared material (`context`)

Rare in this paper. Only material shared by **two or more** items (one passage
or data table governing several questions) goes in `context`, verbatim, with
the directions line removed, and its Hindi in `hi.context`. Anything unique to
one item goes in its stem: the identity hash is stem + options + answer and
EXCLUDES context, so two items whose stems then read the same collide and one
is silently dropped. Most items have no context. Do not invent one.

**Directions lines (General Language above all).** A printed directions line
that says WHAT is asked ("Choose the word opposite in meaning...", "check each
part for errors...", "रिक्त स्थान की पूर्ति...") goes, verbatim, as the first
paragraph of the stem of EVERY item it governs, then a blank line, then the
item's own text. Without it "CONCEAL" with four words could be a synonym or an
antonym item. (A passage still goes in `context`.)

**Find-the-error items:** each printed segment on its own line followed by its
label, e.g. `I helped everyone (A)`, for the segments (A)-(C) only. The options
are the segment texts, and option D is printed `No error` / `कोई त्रुटि नहीं`.
Do not add underline markup.

---

## 8. Classify every question

`subject`, `chapter` and `subtopic` come from `catalog.json`. **Read it first.**

- `subject` and `chapter` are **hard-validated**: copy the strings exactly, and
  the chapter must belong to that subject. `subtopic` is soft: prefer a listed
  one; if none fits, write a short label of your own.
- Each paper uses only its own subjects:
  - **General Language:** `General English` (Q1-30) and `General Hindi` (Q31-100).
  - **General Aptitude:** `Logical Reasoning and Analytical Ability` (series,
    analogies, coding, directions, blood relations, syllogisms, arrangements,
    Venn diagrams), `General Mental Ability` (clocks, calendars, counting
    figures, cubes, dice, mirror images, paper folding), `Basic Numeracy`
    (arithmetic), `Data Interpretation and Data Sufficiency`. The chapter lists
    in `catalog.json` decide.
  - **General Studies:** the rest of the catalog.
- **Bihar first** (General Studies). An item about Bihar goes in a Bihar subject
  even when the topic also exists nationally:
  - its history, rulers, Nalanda/Vikramshila, freedom movement (Champaran),
    art, festivals, literature, personalities -> `Bihar History, Art and Culture`
  - its physiography, rivers, floods, climate, soils, forests, crops, minerals,
    industries, population, districts -> `Bihar Geography`
  - its government, legislature, Panchayati Raj, commissions, budget, economy,
    state schemes -> `Bihar Polity, Economy and Schemes`
- Not about Bihar specifically: `History`, `Geography`, `Polity and
  Governance`, `Economy`, `Environment and Ecology`, `Physics`, `Chemistry`,
  `Biology`, `Computer Knowledge`; news of the last year or two (national or
  world) -> `Current Affairs and IR`.

`difficulty`: `EASY`, `MODERATE` or `HARD`, your honest read for a prepared
candidate. Default `MODERATE`.

---

## 9. Write files with the Write tool

Write your JSON with the Write tool, never a shell heredoc: a heredoc eats
backslashes, so `\(` and `\frac` arrive corrupted and nobody can see it. Write
Hindi as real Devanagari characters, never `\u` escapes.

**Keep your tool output small**: do not print whole files or images back.

Write NO other files (no temp scripts, no crops) and delete nothing. To check
your JSON, use a one-line `node -e` that reads it. To look closer at a spot,
view the existing page or column image; do not save crops.

---

## 10. Before you finish

- Every item number in your band is present exactly once.
- Every bilingual question has 4 options A-D and 4 `hi.options`, none blank;
  every General Language question has 4 options and NO `hi`; no `answer` field.
- Every `\(` has a matching `\)`; every pipe table has its separator row, in
  both languages.
- Every figure item has `figure` + the `FIGURE` flag.
- `subject` and `chapter` are copied exactly from `catalog.json`.
- Your JSON parses: `node -e "JSON.parse(require('fs').readFileSync('<file>','utf8'))"`.

Report in your final message, briefly: the item numbers you covered, items you
flagged, figure items, `printNote` items, and any page whose crop you worked around.
