# UGC NET Paper 1 /notes: the chapter agent's brief

One agent drafts the notes for ONE chapter of UGC NET Paper 1 (General Paper on Teaching and
Research Aptitude). **It reads and drafts; the main session decides and writes.** Written 2026-12-22
(owner: notes wave 2, UGC NET has 81 visitors in 14 days and no notes; up to 10 agents, no push).

**Read `scripts/ctet/notes/NOTES_BRIEF.md` first and follow ALL of it** (hard limits, the pages are
the existing subtopics, every row checked and tagged, writing the pages, counts, text rules, the tag
map and the report). This file lists only where UGC NET differs; where they disagree THIS file wins.
Also read `scripts/notes-pipeline/WAVE2_AGENT_TASK.md` (worktree, checks).

## What the exam is

NTA's UGC NET, Paper 1: 50 MCQs, 100 marks (+2 a right answer, no negative marking), the common
paper every candidate sits before their subject paper. The bank holds 20 of the 21 shifts of the
June 2024 cycle (re-held in August and September 2024), 1,000 questions, read from NTA's own master
papers and keyed from NTA's final key. The reader is a postgraduate preparing for Assistant
Professor or JRF: write clear, adult, simple English.

## Names

- DB exam `UGC NET`, subject `General Paper`; route `ugc-net-paper-1`; `title` is "<chapter name>:
  UGC NET Paper 1"; the tag map's `"exam"` is `"UGC NET"`.
- Page prefix `ugn-<code>`, concept prefix `ugn<code>`, CONST `UGN_<CODE>` (your task message gives
  them). Page slug `ugn-<code>-<word>`, file `<word>.ts`, export `UGN_<CODE>_<WORD>_NOTE`, chapter
  export `UGN_<CODE>_CHAPTER`. You own the whole chapter, `chapter.ts` included.
- Your dump: `generated-papers/_cdsk_<prefix>.compact.md` (one block per row) and `.md` (the sitting,
  like `22 Aug Shift 2 Q11`, and the full solution). A row whose solution opens with a notice
  (`**Note:**`) is a NOTICE row: tag it, never feature it.

## The model

- **Theory chapters** (Teaching Aptitude, Research Aptitude, Communication, People Development and
  Environment, Higher Education System, Information and Communication Technology): the CTET CDP
  notes (`src/app/notes/ctet-cdp/learning-and-pedagogy/_data/`) for format: mostly
  `kind: "reference"` tables of named facts (types, levels, features, bodies and their years), with
  `kind: "formula"` for a method the paper tests (choosing the best teaching method, ordering the
  steps of research). Facts about bodies, policies, Acts, summits and dates (NEP 2020, UGC, NAAC,
  NIRF, SWAYAM, Kyoto, Paris, SDGs) are where wrong facts creep in: state only what you are certain
  of, and leave out the rest (name it in the report).
- **Method chapters** (Mathematical Reasoning and Aptitude, Logical Reasoning, Data Interpretation):
  `kind: "formula"` concepts with a `formula` box where there is a relation (percentages, ratios,
  averages, time and work, interest), each with an authored worked example laid out step by step.
  Model: SSC CGL notes (`src/app/notes/ssc-cgl-maths/`, `ssc-cgl-reasoning/`). Logical Reasoning
  includes Indian logic (pramana, types of inference, hetvabhasa): teach those as reference tables.
- **Comprehension** (one page, passage sets): teach HOW to answer passage questions (finding the
  main idea, the author's tone, inference versus stated fact, the title question), each as a method
  concept. Feature at most ONE question per passage; never copy a whole passage, quote a line at most.
- **Data Interpretation** rows carry a table or chart in the shared context: a featured row must be
  readable without a figure (prefer a table given in text).

## Answers

The key is NTA's FINAL key; 3 keys were corrected with a notice and 34 questions are grace. Decide
every row yourself before looking at the star. Where you disagree, list it with your reasoning and
confidence; never feature it. Read every solution; list any that is wrong or argues for the key
with a reason that does not hold, with a correction. A solution or key change is never yours.

## Counts

A page's `whyItMatters` gives the page's question count and what the shifts ask; the intro's first
sentence gives the chapter total "from 20 shifts of the June 2024 UGC NET (held in August and
September 2024)". Count everything from the dump with a script.
