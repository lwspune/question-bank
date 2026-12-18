# MH HSC Class 12: English, Hindi, Marathi and Computer Science board papers

The fourth HSC lane (2026-12-18/19), beside the textbook lane (`scripts/stateboard`), the science board papers (`scripts/mh-hsc-12-pyq`) and Geography (`scripts/mh-hsc-12-geo-pyq`). The board publishes no key for any of these papers, so every answer is ours. Transcribed and answered in the main session, no agents (owner).

| Subject | Sittings | Rows (PUBLIC / held) | Source |
|---|---|---|---|
| English | Feb + Jul 2024, Feb + Jun 2025, Feb + Jun 2026 | 263 / 1 | the board's own PDFs |
| Hindi | Feb + Jul 2024, Feb + Jun 2025, Feb 2026 | 169 / 9 | board archives 2024-25, AglaSem re-host for Feb 2026 |
| Marathi | Feb + Jul 2024, Feb + Jun 2025, Feb 2026 | 183 / 14 | same as Hindi |
| Computer Science | Paper I Mar 2023, 2024, 2026; Paper II Mar 2024, 2026 | 139 / 0 | AglaSem re-host only (board archives leave out the bifocal subjects) |

June 2026 Hindi and Marathi are not published anywhere yet. **CS Paper I March 2025 is held:** AglaSem's copy (V-54) lacks the paper's fourth page (the rest of Q5(c) and the whole Q5 OR side). **CS Paper II March 2023** (AglaSem 33e4b424) is downloaded but waits for the owner's OK (it is outside the 2024-2026 window).

Every sitting is named by its COVER month ("2024 II 21" = February), never by the board's label (the board files June 2025 under "July 2025").

## Steps

1. Transcribe a paper section by section into `data/<id>.t<N>.json` (rows with `ref`, `format`, `chapter`, `subtopic`, `difficulty`, `stem`, optional `context`, `options` + `answer` for an MCQ, `solution`).
2. `npx tsx scripts/mh-hsc-12-lang/merge.ts <id>` writes `data/<id>.questions.json`. It refuses duplicate refs, an MCQ solution not opening `**(X)**`, em dashes, and (Hindi, Marathi) an answer that is mostly Latin letters.
3. `npx tsx scripts/mh-hsc-12-lang/commit.ts <id> [--apply]` writes the rows PRIVATE through `commitStaged`. The subject must already exist under the exam (insert it by psql first). Commit sittings in DATE order: a later repeat of an earlier question (same stem) is skipped by the content hash and its paper reuses the earlier row.
4. `npx tsx scripts/mh-hsc-12-lang/flip-public.ts <id> [--apply]` flips every answered row PUBLIC; an unanswered row stays PRIVATE.
5. After the push: `npm run papers:build -- --exam=mh-hsc-12 --apply --publish`. **A paper with any PRIVATE row is refused**, so a held row keeps its whole paper off /question-papers until it is answered.

Marks patterns live in `scripts/question-papers/mhPatterns.ts` (`hscEnglish`, `hscHindi`, `hscMarathi`, `hscComputerScience`). The CS paper prints its Q5 OR side as a whole second set; that is the `orOf` block option in `src/lib/questionPapers/mhPattern.ts` (adds no marks, must score what the other side scores, and links the two first heads as alternatives).

## Traps

1. Code and diagrams go in ``` fences. `parseTableBlocks` turns a fence into a code block in every renderer (browse, PDF, Word), so an ASCII tree or block diagram never parses as a table. `audit:text` still flags such diagrams (TABLE_NO_SEPARATOR, PANDOC_ARTIFACT, DOUBLE_HYPHEN): read each hit, then leave it.
2. An inheritance picture is written as arrow text ("A → B and A → C") with the reading rule in brackets; a merged-cell HTML table the student must reproduce gets a bracketed note on which cells span, since GFM cannot show it.
3. AglaSem scans: page 01 is their cover and the last pages are adverts. Pen ticks and student handwriting on the scans are ignored. Check every page is present before transcribing (the CS 2025 gap was found only at Q5).

## Held rows (answer against the Yuvakbharati Std XII textbooks, then flip)

Downloading the textbooks from ebalbharati.in waits for the owner's OK.

**English (1):** Feb 2025 Q5(B)(I), November 15th at Greenslade School (the novel). Also worth a check: Feb 2024 B1(2) "will not", Feb 2025 Q2 A6 and Q5(B)(II), Feb 2026 Q2 A1(c), Q2 A5(2) and Q5(A)(II), Jun 2026 Q5(A)(II)(a), and the other novel answers.

**Hindi (9):** Feb 2024 Q4(आ) पर्याय 2; Jul 2024 Q1(आ)(2) (रीत + suffix), Q2(इ) पर्याय 1 (चुनिंदा शेर, empty), Q4(आ) पर्याय 2; Feb 2025 Q1(इ)(3) (Kokhjaya mausi, empty), Q2(इ) पर्याय 2 (चुनिंदा शेर, empty), Q4(आ) पर्याय 2; Jun 2025 Q4(आ) पर्याय 2; Feb 2026 Q4(आ) पर्याय 2. PUBLIC but worth a look: the Kokhjaya translator was left out of Feb + Jul 2024 Q1(ई); Jul 2024 Q2(अ)(2)'s garbled instruction line was restored as the उपसर्ग task.

**Marathi (14):** every Q3(आ) साहित्यप्रकार row on the stories 'शोध' and 'गढी': Feb 2024 (य)(र); Jul 2024 (य)(र)(ल)(व); Feb 2025 (य)(व) (the (व) row repeats as Feb 2026 (व)); Jun 2025 (य)(र)(व); Feb 2026 (य)(र)(ल). PUBLIC but worth a look: Jun 2025 and Feb 2025 Q3(आ)(ल) were answered as meanings, but are likely Anu's lines in 'शोध'; Feb 2025 Q4(अ)(3) (the four parts of a report); Feb 2025 Q5(अ)(3)(र) (a second कर्तरी option also fits).
