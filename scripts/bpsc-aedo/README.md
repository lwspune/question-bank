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

BPSC's own scanned booklets, 9 files, from
`https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/QuestionBooklets/`
(file names in `config.ts` `PAPERS`), saved under
`C:\Vilas\PYQVault\PYQs\BPSC-AEDO\2026-04\`.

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
