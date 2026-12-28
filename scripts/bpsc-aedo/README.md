# BPSC AEDO ingestion

Bihar Public Service Commission, Assistant Education Development Officer
(Advt. 87/2025), the written exam of 14-21 April 2026. Three objective papers,
each held in three phases on different days:

| paper | items | marks | time | marking |
|---|---|---|---|---|
| General Language (Part I General English Q1-30, Part II General Hindi Q31-100) | 100 | 100 | 2 h | +1, -1/3 |
| General Studies (Bihar + national GK, science, current affairs) | 100 | 100 | 2 h | +1, -1/3 |
| General Aptitude (reasoning, mental ability, numeracy, data) | 100 | 100 | 2 h | +1, -1/3 |

The marking is the booklet cover's instructions 1, 2 and 9.

## Sources

BPSC's own scanned booklets, 9 files (8 distinct papers), from
`https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/`
(file names in `config.ts` `PAPERS`), saved under
`C:\Vilas\PYQVault\PYQs\BPSC-AEDO\2026-04\`.

**The 20 April General Studies file is a duplicate.** `General-Studies-AEDO-20-04-2026.pdf`
is a second copy of the 17 April booklet: same code (18/SSVP/M-2026-02), series Q and
SS-602, with only the serial number and a handwritten date different, and all 70
stems we transcribed matched. The third General Studies phase is not among the saved
files (look for it on BPSC's page before adding a sitting), so the lane carries 8 papers. The booklet code names the PAPER, not the phase: all
three General Aptitude booklets print M-2026-03 and are three different papers.

**No answer key.** BPSC published none, and the exam was reported cancelled.
So every answer is ours: two blind derivation passes per paper
(`DERIVATION_BRIEF.md`), compared by `crosstab.ts`. Every disagreement, and every
answer either pass rated below HIGH, is ruled by hand in
`data/<paper>.adjudicated.json` (the CAPF method, `scripts/capf/README.md`).

## The booklet

A scan with no text layer. Each page is ONE language in two columns of
consecutive items.

- **General Studies and General Aptitude:** an English page (odd index) is
  followed by a Hindi page (even index) with the same items. English is the
  canonical `questions` row and Hindi a translation (`hi`, migrations 0118 +
  0171), the RAS pattern (`scripts/ras/`).
- **General Language:** Part I is English only and Part II Hindi only. Neither
  has a translation. A Part II row's stem and options are Hindi in the main
  fields (`lib.ts` `languageIssues` checks each item against
  `paper.languageOf`).

A rubber-stamped serial number runs down the middle of most pages. General
Aptitude carries many figure items (mirror images, paper folding, figure series).

## Pipeline

```
npx tsx scripts/bpsc-aedo/seed-exam.ts [--apply]        # exam row; paste its id into config.ts EXAM_ID
npx tsx scripts/bpsc-aedo/seed-subjects.ts [--apply]    # catalog.json -> subjects/chapters/subtopics
npx tsx scripts/bpsc-aedo/render.ts <paper>             # out/<paper>/pNN(-c1|-c2).png
# transcription agents, one band of pages each (TRANSCRIPTION_BRIEF.md) -> data/<paper>.band*.json
npx tsx scripts/bpsc-aedo/merge.ts <paper>              # -> data/<paper>.json, all gates
python scripts/bpsc-aedo/crop.py <paper>                # figure crops -> ...\BPSC-AEDO\figures\
npx tsx scripts/bpsc-aedo/dump-derive.ts <paper>        # blind packets for two derivation passes
npx tsx scripts/bpsc-aedo/crosstab.ts <paper> [--apply] # compare passes + adjudication -> answers
npx tsx scripts/bpsc-aedo/commit.ts <paper> [--apply]   # PRIVATE rows + Hindi translations
```

`catalog.json` holds 19 subjects: three Bihar subjects (filed first for any
Bihar item), the national subjects shared with RAS, four aptitude subjects, and
General English and General Hindi.

## Status (2026-12-28)

**All 8 papers PUBLIC: 800 rows.** General Studies and General Aptitude carry
their Hindi print as a translation; General Language Part II is Hindi in the
main fields. 31 figures. 29 items carry a notice above the solution, 25 of them
ride as grace in mocks (`src/lib/mocks/flawed.json`). Registry `bpsc-aedo`
(bilingual, `hasMocks`, question pages in wave 3). Eight mocks built as DRAFTS;
publish with the push: `npx tsx scripts/mocks/build.ts --paper=bpsc-aedo --apply --publish`.

Blind agreement between the two passes (no key exists, so this is agreement,
not accuracy):

| paper | agree | notices | grace |
|---|---|---|---|
| General Language 14 Apr | 98/100 | 3 | 3 |
| General Studies 14 Apr | 99/100 | 5 | 2 |
| General Aptitude 15 Apr | 96/100 | 6 | 5 |
| General Language 17 Apr | 99/100 | 0 | 0 |
| General Studies 17 Apr | 99/100 | 7 | 7 |
| General Aptitude 18 Apr | 100/100 | 2 | 2 |
| General Language 20 Apr | 97/100 | 2 | 2 |
| General Aptitude 21 Apr | 98/100 | 4 | 4 |

786/800 (98.3%). Rulings against BOTH passes: GS 14 Apr Q89 (the statue
unveiled in Jodhpur on 8 Dec 2024 is Sardar Patel's), GA 18 Apr Q71 (read as
printed in both languages), GS 17 Apr Q51 ("July 2005" is a misprint for July
2025, PLFS 5.2%).

**Hand rule for a bilingual item:** a Hindi/English number difference fails the
commit; a genuine print difference (a number word in one language, a repeated
phrase) gets a waiver in `data/<id>.waivers.json`. A notice is for something
the student must know (a misprint, two defensible answers), never for how the
answer was reached; the working that only calls an item defective is replaced
through `reasoning` in the adjudication.

