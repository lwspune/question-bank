# Board /notes (CBSE Class 10 Social Science): what differs from the other lanes

Written 2026-12-30. **Read first and follow:** `scripts/notes-pipeline/cbse/NOTES_BRIEF.md` (limits, tag map,
text rules, per-chapter steps) and `scripts/notes-pipeline/WAVE2_AGENT_TASK.md` (checks, report). This
file lists what differs; where they disagree THIS file wins. In both, read the worktree as
`C:\Users\vilas\Downloads\qb-cbse10-gaps`.

## Names

DB exam `CBSE Class 10`, subject `Social Science`, route `cbse-10-social-science`, `title` "<chapter name>: CBSE
Class 10 Social Science". Page prefix `ctx-<code>`, concept prefix `ctx<code>`, CONST `CT_SS_<CODE>`. The tag
map's `"exam"` is `"CBSE Class 10"`.

## Model and source

- **Model:** the same chapter in `src/app/notes/rajasthan-10-social-science/<slug>/` (nearest), then
  `mp-10-social-science` and `bihar-10-social-science`. All teach the same NCERT book, so take the shape and the
  checked facts from them, but WRITE every definition, example, self-check, rep and trap fresh for CBSE.
- **Go deeper than they do.** They serve 5 to 25 one-line questions a chapter; CBSE has 28 to 181 and asks 2, 3
  and 5 mark answers. A big page gets 3 to 5 concepts, a page with 1 to 5 rows gets one or two.
- **Facts come only from the NCERT Class X book:**
  `C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\NCERT\Books\10th\<History | Geography | Polity |
  Economics>\NN. <Chapter>.pdf` (`python -P` or `pdftotext ... | grep -i`, small outputs). Dates, names and
  figures are the commonest wrong facts here: check every one. Where the bank's answer and the book differ on a
  number, the book wins on the page, and report it.
- Mostly `kind: "reference"` (events and dates, leaders and what they did, places, crops, industries,
  features, "distinguish between"). `kind: "formula"` where the concept is a method or a written answer: a
  5-mark answer set out point by point, a cause and effect chain, reading a source, the HDI or average-income
  sum. A `formula` concept carries an `authoredExample` laid out as a full board answer.

## The rows

- `BOARD <year>`: CBSE papers of 2022 to 2026 with CBSE's own keys and schemes. `TEXTBOOK`: the NCERT
  exercises. Tag both. Feature a board row when the concept has one.
- 2022 was the Term 2 paper (40 marks, no MCQs). From 2023 the paper has 80 marks: MCQs with assertion-reason
  (1), then 2, 3 and 5 mark answers, source-based sets (4 marks: a passage, then parts) and a map question
  (5 marks). Say which of these THIS chapter gets, counted from your dump.
- Assertion-reason codes: read them off your dump's options before you name one. Do not assume (D).
- **Map rows** (History 2, Geography): the answer says in words where the place is. Teach location in words
  (state, coast, river, nearby city); never write as if a map were on the page. List the places asked, with
  years, in one table: that is what students come for.
- A row with the notice "accepts" or a note about the board's key is settled: do not dispute it, do not feature it.

## Intro

First sentence: the total questions in this bank, from the NCERT exercises and CBSE's board papers of 2022 to 2026
(check the years in your dump).
