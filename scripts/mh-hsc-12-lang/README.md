# MH HSC Class 12: English, Hindi, Marathi and Computer Science board papers

The fourth HSC lane (2026-12-18/19), beside the textbook lane (`scripts/stateboard`), the science board papers (`scripts/mh-hsc-12-pyq`) and Geography (`scripts/mh-hsc-12-geo-pyq`). The board publishes no key for any of these papers, so every answer is ours. Transcribed and answered in the main session, no agents (owner).

| Subject | Sittings | Rows (PUBLIC / held) | Source |
|---|---|---|---|
| English | Feb + Jul 2024, Feb + Jun 2025, Feb + Jun 2026 | 264 / 0 | the board's own PDFs |
| Hindi | Feb + Jul 2024, Feb + Jun 2025, Feb 2026 | 178 / 0 | board archives 2024-25, AglaSem re-host for Feb 2026 |
| Marathi | Feb + Jul 2024, Feb + Jun 2025, Feb 2026 | 197 / 0 | same as Hindi |
| Computer Science | Paper I Mar 2023, 2024, 2026; Paper II Mar 2023, 2024, 2026 | 166 / 0 | AglaSem re-host only (board archives leave out the bifocal subjects) |

June 2026 Hindi and Marathi are not published anywhere yet. **CS Paper I March 2025 is left out:** AglaSem's copy (V-54) lacks the paper's fourth page (the rest of Q5(c) and the whole Q5 OR side), and so does Self Studies' (it prints page 3 twice); Target Publications and Shaalaa have typed copies only, which are not a source (checked 2026-12-19). Add it if a complete scan appears. **CS Paper II March 2023** (V-588) was added with the owner's OK, though it is outside the 2024-2026 window.

Every sitting is named by its COVER month ("2024 II 21" = February), never by the board's label (the board files June 2025 under "July 2025").

## Steps

1. Transcribe a paper section by section into `data/<id>.t<N>.json` (rows with `ref`, `format`, `chapter`, `subtopic`, `difficulty`, `stem`, optional `context`, `options` + `answer` for an MCQ, `solution`).
2. `npx tsx scripts/mh-hsc-12-lang/merge.ts <id>` writes `data/<id>.questions.json`. It refuses duplicate refs, an MCQ solution not opening `**(X)**`, em dashes, and (Hindi, Marathi) an answer that is mostly Latin letters.
3. `npx tsx scripts/mh-hsc-12-lang/commit.ts <id> [--apply]` writes the rows PRIVATE through `commitStaged`. The subject must already exist under the exam (insert it by psql first). Commit sittings in DATE order: a later repeat of an earlier question (same stem) is skipped by the content hash and its paper reuses the earlier row.
4. `npx tsx scripts/mh-hsc-12-lang/flip-public.ts <id> [--apply]` flips every answered row PUBLIC; an unanswered row stays PRIVATE.
5. To correct or fill answers on rows already in the bank: edit the t-file AND questions.json, then `npx tsx scripts/mh-hsc-12-lang/apply-solutions.ts <id> [--apply]`. It writes only the solution column of rows stored under that paper (a repeat lives under the earlier sitting, so edit it there), after the same style and language gates, and never blanks an answer.
6. After the push: `npm run papers:build -- --exam=mh-hsc-12 --apply --publish`. **A paper with any PRIVATE row is refused**, so a held row keeps its whole paper off /question-papers until it is answered.

Marks patterns live in `scripts/question-papers/mhPatterns.ts` (`hscEnglish`, `hscHindi`, `hscMarathi`, `hscComputerScience`). The CS paper prints its Q5 OR side as a whole second set; that is the `orOf` block option in `src/lib/questionPapers/mhPattern.ts` (adds no marks, must score what the other side scores, and links the two first heads as alternatives).

## Traps

1. Code and diagrams go in ``` fences. `parseTableBlocks` turns a fence into a code block in every renderer (browse, PDF, Word), so an ASCII tree or block diagram never parses as a table. `audit:text` still flags such diagrams (TABLE_NO_SEPARATOR, PANDOC_ARTIFACT, DOUBLE_HYPHEN): read each hit, then leave it.
2. An inheritance picture is written as arrow text ("A → B and A → C") with the reading rule in brackets; a merged-cell HTML table the student must reproduce gets a bracketed note on which cells span, since GFM cannot show it.
3. AglaSem scans: page 01 is their cover and the last pages are adverts. Pen ticks and student handwriting on the scans are ignored. Check every page is present before transcribing (the CS 2025 gap was found only at Q5).

## Textbook answers (Yuvakbharati Std XII)

Rows whose answer depends on the textbook (a poem's lines, a story's characters, a writer's works, the practical chapters' facts) are answered from Balbharati's 2026 Yuvakbharati Std XII PDFs, saved in `C:\Vilas\PYQVault\PYQs\MH_State_Board\12th\Yuvakbharati_2026\` (Marathi 1201040026, Hindi 1202040026, English 1203040026, from ebooks.ebalbharati.in). Only English has a text layer; read Hindi and Marathi from page images (book page N = PDF page N+12 in both).

The 24 rows held at ingestion (English 1, Hindi 9, Marathi 14) were answered from the book on 2026-12-19 and flipped PUBLIC. Never ship a fill-in that only "sounds right": the book overturned two drafted answers (आनंद सिंह served २९ years; sea light-producing organisms need पानी).

Still worth a check against the book (PUBLIC, not yet compared): English Feb 2024 B1(2) "will not", Feb 2025 Q2 A6 and Q5(B)(II), Feb 2026 Q2 A1(c), Q2 A5(2) and Q5(A)(II), Jun 2026 Q5(A)(II)(a); Marathi Feb 2025 Q4(अ)(3) (the four parts of a report) and Q5(अ)(3)(र) (a second कर्तरी option also fits).
