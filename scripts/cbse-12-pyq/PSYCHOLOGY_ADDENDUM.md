# Class 12 Psychology (037, paper 63): addendum

What differs for Psychology. Read after `TRANSCRIPTION_BRIEF.md`. Written
2026-12-28, when 2022-2026 were ingested (5 papers, 173 rows).

## 1. One paper code, no series or set

CBSE prints Psychology as a bare **63**: no `/series/set`. So the paper ids are
`2022-63` … `2026-63`, the source file is `cbse-12-pyq-<year>-63`, and
`cbseManifest` makes a one-paper group with `setNumber: null`
(`src/lib/questionPapers/manifest.ts`). Only the main examination was taken;
the compartment papers were left out.

## 2. Four patterns, read off the printed General Instructions

| pattern | year | questions / marks |
|---|---|---|
| `term2_psy` | 2022 (Term 2) | 12 / 35. A 1-3 ×2 · B 4-6 ×3 · C 7-10 ×4 · D 11-12 case study ×2. No MCQs |
| `psy70_2023` | 2023 | 36 / 70. A 1-18 MCQ · B 19-23 ×2 · C 24-27 ×3 · D 28-31 ×4 · E 32 ×6 · F 33-36 case ×2 |
| `psy70_2024` | 2024 | 34 / 70. A 1-15 MCQ · B 16-21 ×2 · C 22-24 ×3 · D 25-28 ×4 · E 29-30 ×6 · F 31-34 case (1, 2, 1, 2) |
| `psy70` | 2025-2026 | 33 / 70. A 1-14 MCQ · B 15-19 ×2 · C 20-23 ×3 · D 24-27 ×4 · E 28-29 ×6 · F 30-33 case (1, 2, 1, 2) |

`validate.ts` checks marks against the band but **not the paper's total**. The
paper build does (`question-papers/build.ts` refuses a paper whose marks miss
the printed total): every `(b)` side of an OR needs `_alternativeTo`, or both
sides are counted. 2025 and 2026 Q28 (b) missed it the first time.

## 3. Sources and keys

- Papers and marking schemes: CBSE's own PDFs, saved under
  `C:\Vilas\PYQVault\PYQs\CBSE\XII\Psychology\<year>\{qp,ms}`. 2024 is a scan
  (no text layer). The text layers drop lines with curly quotes, so every stem is
  read off the page image.
- The NCERT book (`ncert/lepy1*.pdf`, 7 chapters) gives the chapters and
  subtopics in `scripts/ncert/config.ts` (`PSYCHOLOGY_CHAPTERS`). Topics that left
  the book but still appear in older papers are subtopics marked
  "(earlier syllabus)".
- The scheme keys every MCQ. Where it keys two letters (2023 Q3, Q15; 2024 Q6;
  2026 Q3, Q5, Q9), the first letter is shipped, the second is named in the
  solution as also correct, and `_cbseVoided` records the scheme's text. 2024 Q12
  (pro-social behaviour, out of the book) keeps its key.

## 4. Pipeline

The Psychology subject row had to be inserted under CBSE Class 12 by hand before
`commit.ts` (it creates chapters and subtopics, never subjects). Then the usual
lane: `validate.ts` → `commit.ts --apply` → `flip-public.ts --paper <id> --apply`
→ `question-papers/build.ts --exam=cbse-12 --only=<id> --apply --publish` →
`question-papers/smoke.ts`. No figures.
