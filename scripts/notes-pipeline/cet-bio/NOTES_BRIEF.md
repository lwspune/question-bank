# MHT-CET Biology /notes: the chapter agent's brief

One agent drafts the notes for ONE MHT-CET Biology chapter. **It reads and drafts; the main session
decides and writes.** Written 2026-12-22 (owner: notes wave 2; MHT-CET Biology is the one MHT-CET
subject without notes; up to 10 agents, no push).

**Read `scripts/ctet/notes/NOTES_BRIEF.md` and follow its hard limits, "the pages are the existing
subtopics", "every row is checked, every row is tagged", "writing the pages", counts, text rules, tag
map and report sections**, reading "Paper I/II" as "MHT-CET". Also read
`scripts/notes-pipeline/WAVE2_AGENT_TASK.md`. Where they disagree THIS file wins.

## What the exam is

MHT-CET (PCB group): Biology is 100 MCQs of 1 mark (Botany and Zoology), **no negative marking**,
set on the Maharashtra State Board (Balbharati) Class XI and XII Biology books, mostly XII. The bank
holds the past papers by shift; the `.md` dump carries each row's year and shift. The reader is a
Class 12 student in Maharashtra preparing for the CET: simple English, short sentences.

## Names

- DB exam `MHT-CET`, subject `Biology`; route `mht-cet-biology`; `title` is "<chapter name>: MHT-CET
  Biology"; the tag map's `"exam"` is `"MHT-CET"`.
- Page prefix `cetb-<code>`, concept prefix `cetb<code>`, CONST `CET_BI_<CODE>` (your task message
  gives them). Page slug `cetb-<code>-<word>`, file `<word>.ts`, export `CET_BI_<CODE>_<WORD>_NOTE`,
  chapter export `CET_BI_<CODE>_CHAPTER`. You own the whole chapter, `chapter.ts` included.

## The model and the source

- **Fact source and the nearest content:** the Maharashtra HSC Class 12 Biology notes of the same
  chapter (`src/app/notes/mh-hsc-12-biology/<slug>/`), written from and checked against the same
  Balbharati book. The Balbharati XII chapter PDFs are in
  `C:\Vilas\LWS_Pune\HR\Employees\Old_Employees\08. Sainath\LWS Academy\Books\12th Standard\12th_State_Board_Biology\NN_<Chapter>.pdf`
  (read with `pdftotext`, small outputs). The four Class XI chapters (Biomolecules, Respiration and
  Energy Transfer, Human Nutrition, Excretion and Osmoregulation) have no Balbharati book on disk:
  use NCERT Class XI Biology (`C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\NCERT\Books\11th\Biology\kebo1NN.pdf`)
  and the NEET notes of the same topic (`src/app/notes/neet-botany/`, `neet-zoology/`); where the
  Balbharati book is known to differ, follow the rows and their answers.
- **The style model is an MCQ exam's notes**, not a board's: NEET Botany / Zoology pages
  (`src/app/notes/neet-botany/<chapter>/_data/`) for depth and concept shape, and
  `src/app/notes/mht-cet-chemistry/` for how an MHT-CET intro is written (no negative marking: tell
  the student to attempt every question; which pages give the most marks per hour). Mostly
  `kind: "reference"` tables (names, examples, functions, "which of these", match the columns,
  sequences of events), with `kind: "formula"` only for a real relation (a genetic ratio, a
  population growth equation, ploidy counts) with a worked example.
- **Do not copy the HSC 12 pages.** Two near-identical pages hurt both in search, and the CET asks
  MCQs. Write every definition, example, self-check, rep and trap fresh, aimed at what the CET asks
  (counted from YOUR dump), and run the overlap check against `mh-hsc-12-biology/<slug>` and every
  other sibling of the slug. Traps name the option a hurried student picks.

## Answers

The keys came with the bank's source papers and were audited when the bank was built; a few may
still be wrong. Decide every row yourself before looking at the star; list every difference with your
reasoning and confidence (HIGH / MED / LOW). A row whose solution opens with **Note:** is a NOTICE
row: tag it, never feature it. A key or solution change is never yours to make: report it.

## Counts and the intro

The intro's first sentence states the bank fact: the chapter's total questions from MHT-CET papers
of <years> (count the years from the dump). `whyItMatters` gives the page's count and what the shifts
ask. Count everything from the dump with a script.
