# Institute tests lane: ISI, CMI, CUSAT CAT, BITSAT

BITSAT has its own page: [BITSAT.md](BITSAT.md).

One lane for three entrance tests that print their own papers: ISI's B.Stat and B.Math test,
CMI's BSc entrance and CUSAT CAT. The pure core is `lib.ts` (spec `tests/inst-lib.test.ts`),
the paper list is `config.ts`.

## What is in the bank

| Exam | Papers | Key | Answers |
|---|---|---|---|
| ISI (`isi-bstat-bmath`) | UGA (30 MCQ) and UGB (8 or 9 proofs), 2017-2024, 16 papers | none published | ours, stamped `derived_model` |
| CMI (`cmi-entrance`) | Part A short answers, true/false sets, MSQ (2021); Part B proofs; 2012-2025, 15 papers (2022 twice) | CMI's published solutions | ours, solved blind, then compared with CMI's |
| CUSAT CAT (`cusat-cat`) | B.Tech paper, 225 MCQ per shift (Physics 75, Chemistry 60, Mathematics 90); 2024 (5 shifts) and 2025 (4 shifts) | CUSAT's key, printed on each paper's last page | ours, solved blind, then compared with CUSAT's |

ISI's site also serves 2015, 2016 and 2026 files: they are sample questions and a model paper,
not sittings, so they are left out. 2025 is not on ISI's site (404). The 2026 key in
`<SOURCE_ROOT>/keys` belongs to the 2026 sample, so it cannot check any sitting.

CMI 2010 and 2011 have no published solutions and are left out. CMI numbers Part A from 1 and
Part B from 41 (`no=A1`, `no=B1`; 2023-2025 follow the paper's own numbering). A NUM or MCQ/MSQ
row's CMI answer goes in `.key.json`; a SUBJ row needs none.

## Files per paper

`data/<exam>/<paper>.blocks.txt` is the transcription, one block per question:

```
@@ n | MCQ|MSQ|SUBJ | chapter | subtopic | E|M|H [| fig] [| ctx=ID] [| no=label]
stem
(A) option
...
==
solution, ending **Answer: (X)** for MCQ/MSQ
```

Beside it, all optional:

- `.key.json`: the institute's key, `{ "n": "B" }`; `"X"` = cancelled, `"A/C"` = both accepted.
- `.pass2.json`: the second, independent pass where no key exists. ISI's second pass is a
  computed check, `verify/isi-<year>-uga.py` (run `py -P -E`), one line per question.
- `.adjudication.json`: a settled disagreement, a notice, grace, a chapter move.
- `.figures.json`: `{ "n": { "page": p, "box": [l, t, r, b] } }`, page 1-based, box as
  fractions of the page. `"watermark": "none"` on a box that is a blue drawing, looked at.
  `"more": [{ "page": p, "box": [...] }]` stacks a second drawing below the first, for a
  question with words between its drawings (CMI 2014 B6).

Chapters must be in `CHAPTERS` (the JEE catalog plus Number Theory, Inequalities, Polynomials
and Plane Geometry); the planner refuses any other name.

## Steps for one paper

1. Transcribe and solve into `.blocks.txt`; `npx tsx scripts/inst/check.ts isi/2024-uga` until
   "no issues" (KaTeX, text rules, catalog, planner).
2. Second pass (or key), then `check.ts` again.
3. Figures: `py -P -E scripts/inst/figures.py isi/2024-uga`, then LOOK at
   `<SOURCE_ROOT>/figures/<paper>/sheet.png`: the drawing only, no words or option letters.
4. From the main checkout (production settings come from the environment, never a worktree file):
   `npm run db:backup`, then `seed.ts <id> --apply` before the exam's first paper,
   then `commit.ts <id>` (dry run) and `commit.ts <id> --apply`. Rows land PRIVATE.
5. After every paper of the exam is in: publish, then `npm run audit:text -- "ISI"`,
   `npm run audit:figures -- "ISI"` and `npm run ingest:touchpoints -- --exam=isi-bstat-bmath`.

## Decisions

- 2022 UGA Q29: as printed, the side lengths and areas do not fix x. Kept the intended reading
  (answer 14) with a notice; grace in mocks.
- CMI rows where the paper and CMI's solutions differ answer the paper as printed, with a
  notice (CORPUS.md lists them). A NUM row's settled answer is `"answer"` in the adjudication,
  not `correctKey` (that is MCQ/MSQ only).
- CUSAT CAT: a clearly wrong key keeps our answer (`correctKey` + notice); no correct option, two correct, or a misprint keeps the key's letter with a notice and grace. One mock per shift (`scripts/mocks/cusatSittings.ts`, MOCKS.md).
- Mocks: one per ISI UGA year (`scripts/mocks/isiSittings.ts`, `--paper=isi`, MOCKS.md), at +4 right,
  0 wrong, +1 blank: ISI prints no marking anywhere, so this is the reported scheme (owner, 2026-12-14).
