# NEST lane

NEST (National Entrance Screening Test) admits to the five-year integrated MSc at NISER
Bhubaneswar and UM-DAE CEBS Mumbai, sat after Class 12. Exam slug `nest` (senior, goal
"science", Hindi as a translation, mocks, mixed MCQ/MSQ).

**Scope (owner, 2026-12-13): 2018-2026, 15 papers, 1,078 questions.** 2007-2017 follow an older
pattern and are left out. Every paper is NEST's own, from nestexam.in/qnsans/ (`SOURCES.tsv` in
`C:/Vilas/PYQVault/PYQs/NEST/`). Page renders (`work/`) and figure crops (`figures/`) live there
too, never in the repo. Read by the main session alone (no agents, owner 2026-12-13).

| Papers | Source | Key (`keyMode`) | Shape |
|---|---|---|---|
| 2018 | TCS master sheet | `tick` | General 10 (+3/0) + 4 subjects x (10 MCQ +3/-1, 5 MSQ +4/0), 180 min |
| 2019, 2020 (S1, S2) | response sheets | `tick` | General 10 (+3/-1) + 4 x (10 MCQ +3/-1, 5 MSQ +4/0), 210 min |
| 2021-2023 (S1, S2) | response / master sheets | `tick` | 4 x (12 MCQ +2.5/-1, 5 MSQ +4/0), 210 min |
| 2024 (S1, S2) | typeset paper | `bold` | 4 x 20 MCQ +3/-1, 180 min |
| 2025, 2026 | typeset paper + final key | `first` | 4 x 20 MCQ +3/-1, 180 min |

`config.ts` `PAPERS` holds each paper's sections; `lib.ts` numbers a paper 1..N straight
through them. An MSQ scores only when the chosen set is exactly the key and never loses marks
(printed on every question), so the mock uses `msqScheme: "exact"`.

## How each key is read

- **`tick`**: a tick on the page marks each correct option. `pages.py tcs <paper>` (2018,
  2022-2023 master sheets) cuts one sheet per question and writes `tickkey.json`;
  `pages.py resp <paper> <subjects>` reads the 2019-2021 response sheets, one run per subject.
  Their quirks: 2019 numbers questions with a cipher-like id, so the subject runs are mapped by
  hand; one page can hold several questions; a comprehension passage can sit on the sheet BEFORE
  its first question (check the previous sheet whenever a stem says "the passage"). 2018 carries
  its ticks as pictures and shares passages across questions.
- **`bold`** (2024): the correct option is printed in bold on the English question
  (`boldkey.json`). **NEST printed no bold for 2024 Chemistry and Mathematics (Q21-Q60 of both
  sessions, 80 questions)**: those answers are our own solve, and commit stamps them
  `derived_model` so they never read as NEST's key.
- **`first`** (2025, 2026): NEST's final keys say "option A in all the questions" (2026:
  except Mathematics Q12, corrected to B). Stored in a fixed seeded order (`lib.ts`
  `storedOrder`), or every answer would be A.
- **2018 General and Biology** list the right option first in nearly every question, so
  `shuffleSubjects` stores them in a seeded order too. **Their solutions never name an option
  letter**, since the stored letters differ from the printed ones.

**The response sheets (2019-2021) carry a candidate's name and details on the cover. Never crop,
transcribe or publish anything from a cover page.**

## Agreement

Every question was solved by hand and compared with NEST's key: **986 of 991 keyed questions
agree** (7 dropped by NEST, 80 with no key). The key is printed on the page the question is read
from, so this is a check, not a blind measurement. The 5 differences (2019-s1 Q55, 2019-s2 Q70,
2020-s1 Q35 and Q39, 2020-s2 Q68) were each solved again: every one reads two ways or has a print
flaw, so NEST's key stands with a `defect` notice. No key was overridden.

## The loop, per paper

1. `python -P -E scripts/nest/pages.py map <paper>`, then the build step for its source
   (`build` / `tcs` / `resp`): `work/<paper>/q/NN.png`, one sheet per question (2024-2026: the
   English print stacked above the Hindi).
2. Read each sheet and write a batch (a JSON list, `lib.ts` `NestQuestion`): `n`, `subject`,
   `printed`, `type`, `text`, `context`, `options` A-D in PRINTED order, `key`, `solved`,
   `chapter` and `subtopic` (`taxonomy.ts`), `difficulty`, `solution` (no answer line, no option
   letters on a shuffled subject: lib adds `**Answer: (X)**`), `figure` / `optionFigures` +
   `crop` / `optionCrops` (page fractions read off `pages.py zoom`'s grid), `hi` (2024-2026) or
   `hiMissing`. `crop.blank` paints boxes white (a printed tick or answer inside a figure).
3. `python -P -E scripts/nest/merge.py <paper> <batch.json>` per batch.
4. `npx tsx scripts/nest/check.ts <paper>`: 0 issues.
5. `python -P -E scripts/nest/figures.py <paper>`, then LOOK at every crop
   (`figures/<paper>/sheet.png`). No paper carries a watermark (`watermark: "none"`).
6. A question NEST dropped: `key: "DROPPED"` with our `solved` answer; it is stored with
   NEST's note and graced in the mock (`scripts/mocks/nestSittings.ts`). A question that reads
   two ways or has a print flaw keeps NEST's key with a `defect`: commit writes it to
   `src/lib/mocks/flawed.json` (commit that file), and it rides as grace.
7. From the MAIN checkout (production settings never sit in a worktree):
   `npx tsx --env-file=.env.local <worktree>/scripts/nest/seed.ts <paper> --apply` (first paper
   only), then `commit.ts <paper>` (dry run), then `--apply`. `--resync` rewrites solutions,
   Hindi and pictures of a committed paper.
8. Flip the paper PUBLIC (psql), then
   `npx tsx --env-file=.env.local <worktree>/scripts/mocks/build.ts --paper=nest --apply`
   (drafts). Publish with `--publish` once the registry entry is live (after the push).

Rollback: `delete from questions where source_file = '<label>'` (e.g. `NEST 2019 Session 1`);
translations and options cascade.

**No dash in visible text** (" – " and "--" are refused, as everywhere): a colon, comma or full
stop. Hindi inside maths goes in `\text{}`.
