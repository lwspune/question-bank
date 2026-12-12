# MP Board Class 10 papers (`mp-10`)

MPBSE's (Madhya Pradesh Board of Secondary Education) High School papers of
2023 (March), 2024 (February), 2025 (March) and 2026 (February/March):
Mathematics, Science and Social Science (the whole paper), one set of each
(the set the scan carries). The third Class 10 state board (owner,
2026-12-07), in the shape of `scripts/mpbse-12` with Class 10's subjects.

## Sources

- MPBSE posts no past papers. The papers are scans of the board's print (paper
  code and set on the cover, every question in Hindi and English) hosted by
  selfstudys.com (`/sitepdfs/<id>`), downloaded under the owner's standing OK
  for board-print scans and saved under our own names in
  `C:\Vilas\PYQVault\PYQs\MP_Board_10\PYQPs\` (`<year>_<Subject>_<code>_Set<X>.pdf`).
  2024 are photos of the printed booklet; 2023, 2025 and 2026 are flat scans.
  2026 Maths is the Standard paper.
- **English only** (owner): the English half is transcribed, no translation
  rows. The paper says the Hindi version is final where the two differ; such
  a difference is a **Note:** in the solution, or the row follows the Hindi
  (2024 Maths Q3(iv)).
- Every subject files onto CBSE 10's subjects and chapter names (MPBSE teaches
  the NCERT books), plus the dropped NCERT chapters shared with the Bihar lane
  and one MP chapter, **Madhya Pradesh in the Freedom Struggle** (1857 in MP,
  tribal leaders such as Khajya Nayak), all in `EXTRA_CHAPTERS` in `config.ts`.
- MPBSE prints a new paper code every year, so a paper id is
  `<year>-<code>-<set>` (`2024-T0659-C`); the page slug lowercases it.
- The outline map page of the Social Science papers is not in the scans, so
  the map question (Q23) is answered in words: where each place lies.

## Paper shape

75 marks, 3 hours, no sections printed, every question compulsory. The
objective questions come first and every part is its own row (ref `Q1i`,
printed `1(i)`): MCQs (Q1 only), fill in the blank, true/false, one word or
sentence, and a match question, which is ONE row worth all its parts, with
both columns as a pipe table. Then 2, 3 and 4 mark answers, each with an OR
(`Q6OR`, printed `6 (OR)`, `alternativeTo: "Q6"`). `mpManifest` counts every
non-OR row once and refuses a paper that misses 75.

| Paper | Questions | Objective | MCQs | 2 / 3 / 4 marks |
|---|---|---|---|---|
| 2024-2026, 2023 Maths and Social | 23 | Q1-Q5, 6 parts each | 6 | Q6-Q17 / Q18-Q20 / Q21-Q23 |
| 2023 Science | 22 | Q1-Q4: 8, 7, 8 (match), 7 parts | 8 | Q5-Q16 / Q17-Q19 / Q20-Q22 |

`MCQ_COUNT` in `config.ts` holds each paper's MCQ count.

## Answers

MPBSE publishes no key, so every answer is ours, written in the paper file
(`data/<id>.questions.json`). `derived/<id>.blind.json` keeps the blind MCQ
pass (`answers`) and a reader's pen ticks off the scan (`ticks`, a second
reading, never a key). A stored answer that differs from either needs an entry
in `data/<id>.settled.json`; `validate.ts` and `commit.ts` refuse otherwise.
Three ticks were settled against: 2025 Science Q1(i), 2024 Science Q1(iii) and
Q1(v). No grace.

Calls a reader may question (each says why in its solution):

- 2024 Social Q5(iv) "Who was the Bhai Bhonsle?": no such person is in the
  NCERT History book or any source found; the row carries a Note and no
  answer (owner to confirm, `scripts/visuals/NEEDS_OWNER.md`).
- 2024 Science Q1(iii): zinc (galvanising) over a tick for chromium; Q4(v): XX
  or XY.
- 2024 Maths Q3(iv) "slant secant line": True, following the Hindi.
- 2023 Social Q4(ii) "Haryana has the highest per capita income": False for
  India, with the textbook's three-state comparison beside it; Q10(OR)
  longest highway tunnel: Laerdal (Norway), with India's Atal Tunnel beside it.
- 2023 Maths Q5(iv) "A tangent is the secant": False.
- 2025 Social Q5(vi) most convenient transport: road; Q14 "ideal woman" is an
  opinion question. 2025 Science Q5(vi) "commercial unit of electric power":
  kWh, with a note that kWh is a unit of energy.
- "Ray diagram" misprints are a Note: 2025 Science Q19(OR), 2024 Science Q20
  and Q20(OR).

## Figures

A row's `figure` is `{ page, region: [left, top, right, bottom], mask? }`,
page fractions of the source. `crop.py <id> --sheet=<png>` cuts them into
`figures/<id>/<ref>.png` and writes a contact sheet; look at it every time.

## Running

DB writes run from the MAIN checkout (`.env.local` lives only there):

```sh
npx tsx scripts/mpbse-10/validate.ts <id>          # read-only, any checkout
npx tsx scripts/mpbse-10/seed-exam.ts --apply      # once: the exam row; paste the id into EXAM_ID_MP_10
npx tsx scripts/mpbse-10/commit.ts <id> --apply    # PRIVATE rows + figures
npx tsx scripts/mpbse-10/flip-public.ts --all --apply
npx tsx scripts/question-papers/build.ts --exam=mp-10 --apply --publish
```
