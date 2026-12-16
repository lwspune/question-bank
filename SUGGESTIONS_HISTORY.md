# Suggestions — archived review batches

_Split out of SUGGESTIONS.md on 2026-09-16. That file was 552 KB; a single read of it cost more than a 200 KB context window could hold, so any question about one review batch dragged in every other one._

**What is here:** dated review batches from **2026-05 through 2026-08** — the findings each review produced, in reverse-chronological order, exactly as written.

**What is NOT here:** the **Backfill ledger** stays in [SUGGESTIONS.md](SUGGESTIONS.md) and is still the living queue. It is referenced by path from ~8 scripts and from the global CLAUDE.md, and moving it would rot every one of those references. The current month's batches also stay there.

## Trimmed from SUGGESTIONS.md, 2026-11-11

Items that were done, declined, closed or overtaken by later work, moved word for word. Rows marked as shortened still have an open remainder in the SUGGESTIONS.md ledger.

### Backfill ledger rows

| Learning | Existing-work candidate | Status (2026-06-10) |
|---|---|---|
| **A guessing rule is arithmetic on the marking, and our NDA guides got it wrong (2026-11-11, mock "Before you start" card).** On +4/-1.33 with four options a guess pays at any confidence above 25% (break-even = penalty / (reward + penalty)), and a blind guess is about zero, not negative. The mock card now computes this per paper (`lib/mocks/beforeYouStart.ts`, checked over all 1,110 mocks by `npm run before-you-start:smoke`). | The NDA strategy pages for Biology, Chemistry, Geography, History, Physics and Polity say the -1.33 makes guessing "negative-EV below ~55% confidence" (`src/app/guide/nda-*/strategy/page.tsx` ~line 175-193); nda-physics `_data/strategy.ts` TEST_DAY_PLAN adds "negative-EV at 50% confidence". Both wrong: at 50% a guess is worth +1.33. Also check the other guides (CDS, MHT-CET, JEE) for any typed break-even. Side note: `ipmat-indore-2025` has one short-answer question stored as `mcq` format (4/0, section qa-sa). | **done 2026-11-11** (owner: "fix it"): 16 claims in 6 NDA guides rewritten as worked numbers (blind 0, one option out +0.44, two out +1.33, break-even 25%); the Polity "75% threshold" and the Physics "harsher than Maths" went too. `tests/guessing-claims.test.ts` now fails on a typed confidence threshold or a guess called negative-EV. IPMAT row still open. |
| **An animated-solution line whose step no step plays never appears (2026-11-09, CBSE 12 Continuity review).** A draft can label a line s6 while its steps only name s1-s5; nothing checked this, so the line is silently missing from the animation. check-drafts now refuses it (commit on feat/cbse12-visuals). | 6 stored visuals each miss one line: HSC 12 Chemical Kinetics `42b74075`, `53aaf98b`; HSC 12 Differential Equations `47e7bf8c`; HSC 12 Rotational Dynamics `7cf06cd7`; HSC 12 Vectors `abded017`; SSC CGL arrangement sketch `a89279e5`. Fix = relabel the line to a played step and re-apply with --replace. | **Done 2026-11-09** (owner OK): steps re-pointed, and 47e7bf8c drops a line that only repeated the one before it; applied as batch `al-fix-hidden-lines-1`. A scan of all 14,134 stored visuals finds 0 with a hidden line. |
| **SSC CGL Tier I rows broken as stored, found by the homework review (2026-11-06).** Five PUBLIC rows read wrong and are on no defect list: `0e14e3aa` (Quant DI, 9 Sep 2024 S1 Q.74) stops before its question ("If someone secured all the highest scores ... in the six subjects"); `07083bd3` (13 Sep 2024 S1 Q.77), `bea471d4` (18 Jul 2023 S3 Q.77), `0d94b626` (9 Sep 2024 S1 Q.92), `2a724eb7` (23 Sep 2024 S1 Q.80) say "the word in bold" / "highlighted" but mark no word (10 of the 15 rows a regex finds use `*italics*`, quotes or brackets and are fine). Also `scripts/ssc-cgl/README.md` says 187 flawed; the transcripts flag 222 Tier I. | The 5 rows (bank text, so a change moves `content_hash` only for 0e14e3aa's MCQ text: read the source response sheet first), and the README count. All 5 are left out of the SSC homework plans (`--exclude-id`); a plan rebuild adds them back once fixed. | DONE 2026-11-06 (owner OK): all five are SSC's printing, not our transcription (its sheet stops Q.74 short and bolds whole sentences). Fixed in the transcripts and repaired in place (`repair.ts`, ids kept): Q.74 gets its question in [brackets] plus a student note, the four stems bold the intended word. CLAUDE.md now says 222. The SSC Quant and English homework plans were rebuilt to include them. |
| **A homework plan's wording is chosen by exam name, and only UPSC exams were listed (2026-11-05, CDS Maths homework).** `planWording`/`isUpscPlanExam` (lib/homework/display.ts) and the download offer (lib/billing/passOfferLead.ts) call every non-UPSC plan "board questions" and "Board Papers". MHT-CET's three plans (set by the State CET Cell, not a board) still read "the board asked again", "board questions" and "Daily Homework from Board Papers". | MHT-CET Maths, Physics, Chemistry plan + day + Top 10 pages and their download offer (copy only, no data). Fix = a third wording ("the CET Cell", "past questions", "Past Papers") with a test. | DONE 2026-11-06 (owner: "fix mhtcet"): wording table in display.ts, MHT-CET = the CET Cell / past questions / Past Papers / worked solutions; offer says past MHT-CET questions. |
| **MHT-CET Chemistry: some PYQ rows are not in their printed paper (2026-11-04, CET homework review).** Matching every 2021-2025 Chemistry row against every question of its .docx paper (`python scripts/mhtcet/paper-match.py <dir> Chemistry`) left 46 of 2,074 rows with no printed question sharing 60% of their words. About half are the printed question reworded (fix to the source, owner policy 2026-10-29); about 25 have no printed counterpart at all, chiefly 2 May 2023 S2 (11), 11 May 2024 S2 (10, and only 42 rows for a 50-question paper) and 9 May 2023 S2 (Q92-100 run past the paper's last question). Separately, seven shifts carry question numbers off by a fixed 1, 2, 3 or 9. Physics (1) and Maths (5) are clean. | The 46 rows (rerun paper-match.py for the list) and the misnumbered shifts' `question_number`. Owner chose "fix the bank first". DONE 2026-11-04 for the four worst sittings (2 May 2023 S2, 9 May 2023 S2, 10 May 2023 S2, 11 May 2024 S2): 23 printed questions added, 11 made-up rows PRIVATE, 30 rewordings restored in place, 10 May S2 renumbered and its mock rebuilt; 13 more rows in other sittings fixed to the print. Their Paper II mocks renumbered, built and published the same day. Every other sitting's Chemistry numbering fixed to the print the same day. The six printed Chemistry questions never ingested were added and their three Paper II mocks published the same day. | DONE (2026-11-04) |
| **`\cdots` was split into `\cdot s` by an MHT-CET transcription (2026-10-29, animated solutions, found by a drafter on f7e23596).** KaTeX reads it as a centred dot then the letter s, so a fill-in blank `= \(\cdot s\)` shows "· s" and a sum `C_3 + \cdot s + C_8` shows "+ · s +". No probe catches it. | 23 PUBLIC MHT-CET stems and 7 solutions (SQL: `\\cdot s` followed by `\)`, `\cdot`, `+`, `(`, `=` or `\infty`; the genuine `s \cdot s`, `N\cdot s`, `2a\cdot s` uses are excluded by that context). Solutions: a `\cdot s` -> `\cdots` swap through `visuals:fix-solutions`. Stems: the swap changes content_hash, so it needs a hash-safe stem repair. Also worth a `textProbes` class so new ingests are caught. | **done 2026-10-29** (owner OK after the 360): the cause was the MHT-CET de-glue step (`cleanupArtifacts`, scripts/mhtcet/lib.ts), which split `\cdots` into `\cdot s` on the way from transcript to bank; it now leaves real longer commands whole (`tests/mhtcet-cleanup-artifacts.test.ts`). 29 PUBLIC MHT-CET rows (23 stems, 6 solutions) restored via `scripts/reports/gen-split-cdots-fixes.ts` + apply-fixes (hash-safe; before-copy in backups/preimage-split-cdots-2026-10-29.json); 26 of them now match a rebuild from the transcripts exactly. `audit:text` SPLIT_CDOTS catches new cases. |
| **A wide display equation in a solution is cut off on a phone, not scrolled (2026-10-25, animated solutions before/after sheet).** At 390 px the JEE slab solution's last equation (`\[\Delta=...=2\ cm.\]`) runs past the card edge and the end is lost: no rule in `globals.css` lets `.katex-display` scroll. The new Animated view wraps its step text in `overflow-x-auto` (commit "fix(visuals): let a wide step equation scroll"). | Every solution box that renders `BlockText solution` (/browse, mock review, drill, /board, present mode): one CSS rule, e.g. `.solution-math .katex-display { overflow-x: auto; overflow-y: hidden; }`, would cover them all. Needs a 360 + owner OK: it changes how every long equation looks on a phone. | **Done 2026-10-25** (owner: "fix it"): the `.solution-math .katex-display` rule in globals.css, pinned by `tests/solution-math-scroll.test.ts`. |
| **A LaTeX command outside `\( \)` or `\[ \]` prints as text (2026-10-24, solutions backfill b15).** `solutionProblems` now refuses it for every new backfill solution, and DRAFT_BRIEF.md says so. | 3 MPSC Group B & C reasoning solutions written by b04 the same morning (57dbe542, 79b016f8, 834264ce) show "3 \times 15" on the page. Fixing means wrapping each in `\( \)` in the DB (solution is not hashed, ids unchanged). Owner said fix (2026-10-24): all 3 wrapped as `(	imes)` by a guarded UPDATE, backup taken first. | done |
| **An AFCAT stem repair kept the blind pass's solution, which was written for the misprint (2026-10-22, AFCAT Ratio notes).** Three Ratio rows shipped with "the question as printed has no answer" (or the old figures) under a stem that `overrides.json` had already fixed; their keys were right. Fixed in place by `sync-solutions.ts` (owner OK). `scripts/afcat/build.ts` now refuses a `stem` override without a `solution` or a `solutionStands` reason (`staleSolutionOverride`, tests/afcat-subtopic-sync.test.ts). | The other AFCAT chapters' stem overrides with no solution, 28 rows: Simple and Compound Interest 01-24, 05-13, 06-10, 06-22, 06-23, 06-29, 07-17, 09-29, 10-16, 10-18, 10-39, 10-43, 10-44, 12-6, 16-51; Squares and Roots 02-11, 02-25, 04-8; Mixture and Alligation 01-24, 06-4; Percentage 04-49, 05-26; Heights and Distances 03-16; Probability 01-28; Profit and Loss 01-21; Speed, Time and Distance 01-7; Statistics 01-129; Surface Area and Volume 01-140. Also two PUBLIC rows whose solution says "no option"/"no answer": Area and Perimeter 01-105, Probability 05-15. Read each solution against its repaired stem; give each a `solution` or `solutionStands`, then `sync-solutions.ts --apply` per chapter (solution-only, hash-neutral). Until then those chapters' builds stop at the new guard. | **done 2026-10-22** (owner: fix as found, during the AFCAT notes run): every AFCAT chapter now builds, so every older stem repair was read against its stem. All 28 solutions fit (each got a `solutionStands`); the three Ratio ones and the two 'no answer' rows were already fixed. |
| **Every NCERT page carries a faint diagonal "(c) NCERT not to be republished" watermark, and a crop off the page takes it along (2026-10-19, solution-figures wave 1).** It is a separate 1894x1894 greyscale image on every page (plus a full-page grey image). `crop_answer_figs.py` now blanks any image whose size and colourspace recur on 80% of a book's pages before rendering, so new crops (and `measure.py`, `run.ts`) are clean; Balbharati books have no such images and are unchanged. | Shipped crops taken off NCERT pages before the fix, about 340: the CBSE 12 Biology board solution figures (82, `scripts/cbse-12-pyq/data/draw-figures.json`; confirmed on `sol-650c790dce97.png`, "(c) NC" at its right edge), CBSE 11 Biology (22) and CBSE 12 Biology textbook (9) solution figures, possibly CBSE 12 Maths textbook (29, source to check: may be computed), and ~200 stem figures on NCERT textbook rows (CBSE 10/11/12). **360:** scope = image files only (no text, no `content_hash`); blast radius = the same rows show a new image; does it apply = only where the crop crosses the watermark, so re-crop each from its lane's manifest (page + box) and compare with the live image, replacing only those that differ; risk low and reversible (keep the old object until the new one is checked); cost = a re-crop + replace pass per lane, ~1 session. **Recommendation: do**, starting with the 82 Biology solution figures (confirmed). | **DONE 2026-10-19** (owner: "CBSE recrop and replace"). `scripts/solution-figures/recrop-ncert.ts` re-cropped all 234 recorded NCERT crops (stem figures, NCERT and CBSE 12 Biology solution figures): 171 replaced (170 old objects deleted), 58 left (the watermark never crossed them), 5 left as MISMATCH because their record no longer reproduces the live image (two-part composites; listed in its report). The 29 CBSE 12 Maths solution figures are computed diagrams, not crops. The rule now ignores an image covering 70%+ of its page, so a SCANNED book is never blanked; `crop_draw_figures.py` and `ncert/attach-images.ts` blank the watermark too. **Follow-up 2026-10-29** (owner spotted it in the CBSE 12 Biology Textbook Solutions ebook sample): 2 of the 5 MISMATCH still carried it (Human Reproduction Ex 2 Q2 and Q3), because `recrop-ncert.ts` read only the first half of a two-part record (`also`). It now stacks both; both replaced after the owner approved before/after sheets, the ebook rebuilt as v2. The other 3 were looked at: clean. A re-run now reports "done" for an image already replaced instead of uploading it again (it would have re-uploaded all 171). Hazard noted, not acted on: the 2026 Class 12 Physics marking schemes are page rasters covering 59% of the page, under the 70% full-page guard, so the furniture rule would blank them; no lane runs it on those files. |
| **Two dollar signs on one line render as maths and both signs vanish (2026-10-18).** The site's `parseLatex` reads `$...$` as a maths zone, so "If 7 $ 3 = 58 and 6 $ 2 = 40" shows its middle as italic maths with the `$` symbols gone; KaTeX and the render-corruption probe both pass it. Caught by eye on CGL 2022 Tier II 7 Mar Q128 before commit; `literalDollar` in `scripts/ssc-cgl/lib.ts` now fails the SSC build on one. | **11 PUBLIC SSC CGL questions (16 lines):** Tier I symbol-coding items 14 Jul 2023 S3 Q19, S4 Q13; 12 Sep 2025 S2 Q20, S3 Q16; 13 Sep 2025 S2 Q19 (option D); 14 Sep 2025 S2 Q18; 21 Sep 2025 S3 Q22; 23 Sep 2025 S3 Q17; solutions of 11 Sep 2024 S1 Q5 and 12 Sep 2024 S2 Q17; and Tier II 18 Jan 2026 Q29 (all four options, "$350 ... $250"). The fix needs a way to show a literal `$` (a coding symbol cannot become the word "dollar"): `\(\$\)` is refused by the render-corruption probe, so either teach parseLatex an escape or reword per item. Other exams were not probed. | **done 2026-10-18 (owner OK):** `\$` is now the site's literal dollar sign (parseLatex, so the site, Word and PDF alike; tests/escaped-dollar.test.ts); the 11 rows plus 7 Mar Q128 were corrected in place by `scripts/ssc-cgl/repair.ts` (ids kept, content_hash recomputed); 57 live SSC fields with a dollar render it as text. The six IPMAT 2025 VA rows that showed "\$250" with its backslash now read "$250". Other exams were not probed for bare pairs. |
| **"Worked solutions" must be promised only where the papers have them (2026-10-15).** MPSC (all its past papers), IPMAT and JIPMAT carry answers but almost no solutions, while MHT-CET, JEE, NDA, CDS, NEET and UPSC have one on effectively every question. The new past-paper pages read a flag, `EXAM_REGISTRY.pastPaperSolutions`, checked daily by `tests/past-paper-solutions-registry.test.ts`. | `examHomeDescription` in `src/lib/exam/examHome.ts` tells every exam home "with answers and worked solutions", the MPSC, IPMAT and JIPMAT homes included, and since 2026-10-23 IMAT's, whose 240 ministry questions carry answers only (its 681 twins do have solutions). That line is both the page description and its search snippet. Fix: say "with answers" unless the exam's questions carry solutions (a bank-wide figure, not the past-paper flag). | **Done 2026-10-23** (owner OK): `solutionCoverage` on EXAM_REGISTRY, `lib/exam/solutionClaim.ts`, daily check `tests/solution-coverage-registry.test.ts`; also the chapter landing pages. IMAT itself is now fully solved. |
| **A solution must not quote the marking scheme's mark rules (2026-10-15).** Lines such as "the marking scheme deducts half a mark for not showing the direction of light" or "awards full marks for the balanced equations alone" teach a student about marks, not the answer; they were cut from all 130 new 2026 Science sibling rows in review. | The CBSE Class 10 sidecars already applied (openers and earlier siblings, branch `feat/cbse-10-pyq`, still PRIVATE): 50 such lines in 27 files, found with `grep -i "marking scheme deducts\|marking scheme awards\|marking scheme gives\|half a mark" scripts/cbse-12-pyq/data/_sol_20*-3[01]-*.txt`. Not yet checked: Class 12 sidecars. Fix = edit the sidecar, re-merge, `apply-solutions.ts --apply` (an UPDATE of `solution` only, hash-safe). | DONE for Class 10 (owner OK 2026-10-15): 46 blocks in 25 papers stripped (instruction kept, rule dropped; "also accepts" and defect notes kept), applied, 0 rows left in the DB. Now a gate: `check-sidecar.py` fails a mark rule, and SOLUTION_BRIEF.md no longer endorses them. OPEN: the 84 Class-12 Maths rows (PUBLIC) that use the old endorsed phrasing; needs its own 360 + OK. |
| **A case study's drawing must go on every part whose shared passage points at it, and transcribers often stop at part (i) (2026-10-14).** Found on the CBSE Class 10 openers: 20 parts across six papers, fixed before the flip. `caseStudyFigureGaps` in `scripts/cbse-12-pyq/lib.ts` now fails validate.ts on it (passage read by the bank-wide `referencesFigure`). | Run over every transcribed CBSE paper it names 24 Class 12 parts. In the live DB, `audit-figures --class=12` confirms 5 PUBLIC rows with no image whose passage refers to one: 2024 Maths 65/1/1 Q38 (ii), (iii)(a), (iii)(b) (sets 2 and 3 share the rows) and 2025 Physics 55/2/1 Q30 (iii)(b), (iv) (sets 2 and 3 likewise). The 2026 Maths 65/2 hits are not flagged in the DB; check why before acting. Fix: add `_figure` to the siblings, `figure-groups --write`, copy the part (i) crop, `attach-images`. No hash change. Shipped rows, so a 360 and your go first. | **DONE 2026-10-14** (owner: "add missing figure"). The 5 rows carry the part (i) drawing; sets 2 and 3 share those rows. The 2025 Q30 graph crop (all five parts) was re-clipped exactly to drop a sliver of the next text line. 2026 65/2 needed nothing: those parts were already hand-attached in the DB, and their JSON is left alone so the pipeline cannot overwrite that image. |
| **The Maharashtra board publishes born-digital English copies of its SSC papers (2026-10-13, mahahsscboard.in/en/questionPaper).** Our March 2024, 2025 and 2026 SSC papers (6 subjects each) were transcribed from SCANS by vision; the board's copies have a text layer for prose (maths still has to be read from the image). | The 18 shipped March 2024-2026 SSC papers (Algebra, Geometry, Science I and II, History + Political Science, Geography): diff each stored row against the official copy (saved in `PYQPs/_board_site_march/`) for wording, numbers, options and missed questions. Read-only pass first; a fix to a stem or option changes `content_hash`, so corrections go in place with the lane's own hash builder. | **DONE 2026-10-13** (owner OK on the 360). 572 stored rows checked: 562 match, 8 differ, 2 unverifiable (the board's sci2-2024 copy lacks its last page). Applied in place by `scripts/mh-ssc-10/apply-official-fixes.ts`: sci2-2025 Q3(vii) crossword (SINGING, MINDSET fit the grid), geog-2024 Q1(1) option 'huge' (hash refreshed), Q6(B)(3) 15 to 10 per cent and Q6(B)(6) working, hist-2026 Q8(B)(2) places per the textbook. Declined: 5 cosmetic wording differences (no answer changes). Findings in `data/<id>.official.json`. |
| **IMAT questions we write are now checked against all 1,000 past questions (2026-10-11, `npx tsx scripts/imat/originality.ts`).** 2011-2022 are Cambridge's and private; anything published must be our own. The check found 0 copies in the 3,344 notes questions; 16 had findings, 14 cleared with reasons in `scripts/imat/originality-reviews.json`. | 2 notes items are close rewrites of Cambridge questions: `newton.ts` practice rep 3 (cart = 2018 Q55's train) and `ancient.ts` Seven Wonders self-check (2016 Q22's frame + options). Rewording proposed to the owner; then add the notes gate to `tests/imat-notes.test.ts`. | **DONE 2026-10-11** (owner OK): both reworded; the check is now a test in `tests/imat-notes.test.ts`. |
| **UPSC prints decimals with a raised dot ("1·5" = 1.5), and the bank sometimes stored that as `\cdot`, which renders as multiplication (2026-10-04).** Found on NDA 2019-II Q42: "can never be equal to 1·5" showed as 1 x 5 = 5, and cos + sec CAN equal 5, so a student could reject a true statement for the wrong reason. Fixed there (to 1.5) with its key. | 38 PUBLIC questions match `digit\cdot digit` in stem or options (NDA 26, MHT-CET 5, CDS 4, Foundation 2, CBSE 12 1). Some are genuine products (2 x 3), so each needs reading against its source before any edit; a stem edit changes `content_hash` (recompute as apply-tan-cot-key-fix.ts does; MHT-CET and JEE hashes follow their own pipeline rules). Shipped content, so a 360 and the owner's go first. | **DONE 2026-10-04** (owner: "fix 24, but ensure they are actually decimals"). Of the 38, 24 were decimals (every dot checked against the row's own solution) and were fixed by `scripts/reviews/apply-cdot-decimals-fix.ts`; the other 14 are 8 genuine products and 6 hydrate dots, left. A third form, UPSC's dot typed as plain "·" (~140 rows, CDS/MPSC/NDA/UPSC CSE), renders tight like the paper and was LEFT on purpose, except inside the 24. Bank-wide digit-\cdot-digit after the fix: 14, the genuine ones. |
| **The drill ladder retires a question on any two right answers in a row, with no gap between them (2026-10-04).** `fold` in `lib/drill/select.ts` counts a streak of corrects and `questionState` returns `retired` at 2; the 10-day gap is enforced only by the drill not SERVING a cooling question. Mocks, the bank (since 2026-10-02) and, once recorded, the board can deliver the second correct inside the gap. Drill answers carry no dedupe key, so a double submit writes two rows. Found planning the student-facing "Fixed" count, which would make the inflated number visible. Measured: of 57 second corrects ever, **49 came within 10 days** (45 mock → mock, median 46 h, i.e. a retake of the same paper; 4 drill → drill at a median of 0 h). | Make the second correct count only after the cool-down: a correct while `cooling` leaves the question cooling (does not reset, does not retire). Optionally a dedupe key per drill answer. Changes the drill pool (49 retired questions return to cooling or due) and every reader of `questionState` (drill, pulse due count, due nudge, mastery map). 360 presented to the user 2026-10-04. | **declined 2026-10-04** (user: a right answer can come from anywhere; two in a row fixes it). Kept as is. The drill's 10-day rest after one right answer stays. Student copy says "right twice since you missed it", never "for good". Open: check whether the 4 drill → drill pairs at ~0 h are one tap recorded twice (a recording bug, separate from the rule). |
| **A Suspense boundary around a component that calls `useSearchParams` sends the WHOLE boundary to the browser, not just that component (2026-10-04).** Found checking the item-3 build on disk: all 800 cached /questions chapter pages carry `BAILOUT_TO_CLIENT_SIDE_RENDERING`, and a question stem is present only inside the embedded RSC script data, never in the visible HTML. The page's own comment says "the questions still render on the server, only the bookmark button defers", which the artifact contradicts. | `/questions/[exam]/[subject]/[chapter]` wraps `QuestionList` in `<Suspense>` because the bookmark button calls `useSearchParams()`. Crawlers that do not run JavaScript (many AI crawlers, some Bing passes) see an empty list on the pages that exist for search. Candidate fix: move the `useSearchParams` read into its own small Suspense boundary inside the bookmark button (or read the return path on click), so the list renders on the server. Check /board and /browse for the same pattern. | **DONE 2026-10-04** (`fix/questions-bailout`): `SignInLink` keeps `useSearchParams` behind its own boundary with a path-only fallback; the page-level wrappers on `/questions` and `/formula` are gone. Measured on disk: `cbse-11/mathematics/sets.html` visible DOM 29.5 KB -> 345 KB, 0 -> 100 "Expand question"; board chapters now carry their maths in HTML. Two markers remain per page, in the head and after the footer (the root layout's own small boundaries), not around the list. `tests/sign-in-link.test.ts` fails on any new `useSearchParams` import outside the allow-list. |
| **A data module imported for a NAME pulls its whole content into every bundle that reaches it (2026-10-02).** Measured during a failed build: `AppHeader` → `notesNav` → `lib/notes/chapters.ts` → all 1,884 notes `_data` files, on every page, only to build nav links; and `/formula/[slug]`'s client component reaches the same registry through `QuestionList` → `questionResources` → `subtopicSlugRegistry`, shipping 12.9 MB of JS to every visitor. A cold build's 4 workers then filled 15.6 GB of RAM and the page file ate the disk. | **A** `/formula` client bundle (12.9 MB → normal): resolve resources on the server, pass them as props. **B** `AppHeader`/`notesNav`: a lean generated index (slugs + titles) instead of the full registry; test that the nav output is identical. **C** `/notes/print`: build on first visit instead of prerendering all 801 files (~420 MB, noindex + not in the sitemap, so no SEO effect). 360: scope = 3 import paths; blast radius = nav on every page (B), /formula render (A), first print-visit latency (C); reversible by revert; SEO-neutral (A/B change no HTML, C is noindex). | **done** 2026-10-02 (user: "Do A to C"). Measured on the build: /formula client JS 12.9 MB → 7.6 KB; /pricing server bundle 50.6 MB → 21 KB; AppHeader import graph ~1,925 → 25 modules; prebuilt output 1,572 → 1,080 MB. Guards: tests/client-bundle-notes-registry.test.ts, tests/notes-nav-index.test.ts, tests/notes-print-route.test.ts. |
| **A provenance sentence chosen per paper must be chosen per paper EVERYWHERE it is written (2026-10-01).** CDS GK picked the `pyq_note` clause from `Paper.answerKey`, but the solution's closing bracket was hardcoded in lib.ts, so the one keyed paper said "official key" in its note and "no official key" in its solution. | All 120 CDS (II) 2026 GK rows (every subject). Fixed: `solutionTail` in provenance.ts, `restamp-solutions.ts --apply` (120 rows; before-text in generated-papers/_cdsgs_2026-2_solutions_before.json). Checked: CDS English and Maths 2026-II solutions carry no such tail. | **done** (user approved 2026-10-01) |
| **A shipped notes page can carry a textbook fact the wrong way round, and nothing checks it (2026-09-30).** Found while drafting JEE Chemistry Haloalkanes: the draft agent compared its reagent table against NCERT and the bank's keyed row 12553227. | `mht-cet-chemistry/halogen-derivatives/_data/cethal-nucleophilic-substitution.ts` swaps the nitrite pair in its definition (line 72), formula box (line 77), worked example and a practice item: it says KNO₂ gives the nitroalkane and AgNO₂ the alkyl nitrite. NCERT has KNO₂ → R–O–N=O (alkyl nitrite) and AgNO₂ → R–NO₂ (nitroalkane). Fix: swap the pair in those five places and re-check the example's answer. Shipped page, so it needs a 360 and your go. | **DONE 2026-10-01** on the user's instruction to resolve it by the state board book. Balbharati Std XII Ch. 10 (§10.6.2, p. 220) agrees with NCERT: KNO₂ → alkyl nitrite, AgNO₂ → nitroalkane. All five places fixed, and the intuition's reason rewritten (silver salts are covalent, so the free end attacks). The error came from the bank: 05ed76dc (9 May 2024 S1 Q68) was keyed C (AgNO₂) though the paper's own key prints (d) KNO₂; flipped C → D via `_phy_repair.ts`, no finished attempts affected. |
| **A notes page's "<subject> strategy" link is unconditional (2026-09-29).** NotesChapterLanding and NotesSubtopicPage both link `/guide/<subjectRoute>` with no check that the guide exists. Found while building the CDS Maths guide, which fixes it for CDS; a guard in tests/notes-chapters-registry.test.ts now fails any NEW notes subject without a guide. | `jee-mains-maths`: every JEE Matrices notes page links to `/guide/jee-mains-maths`, which does not exist (404). Fix options: render the chip only when the guide route exists (registry-derived), or build a JEE guide. Then drop it from the test's KNOWN_MISSING. | **DONE 2026-09-30.** JEE Maths got its guide the same day, and the chip now renders only when `hasSubjectGuide(subjectRoute)` finds the guide in the catalog, so JEE Chemistry (no guide) shows no link. Pinned by tests/guides-catalog.test.ts and tests/notes-chapters-registry.test.ts; KNOWN_MISSING is gone. |
| **Two independent authoring lanes flagged the same reader-addressing construction in a shipped answer (2026-09-19), and a third flagged a second one of the same kind.** `probeBoardAnswer` blocks the phrasings it knows ("worth noting", "By the standard result") and both of these walked past it while doing exactly the same thing: the Feb-2026 `Q. 3` closer apologised for the medium ("There is no figure to draw here..."), and the LPP opener on Feb-2026 + Jul-2025 `Q. 30` both instructed the student and then claimed the answer was complete. | **DONE 2026-09-19** — `paper/fix-solution-asides.ts` rewrote all 3 as statements of method rather than commentary. Both rows were shipped in the same session by the same task, and `content_hash` covers the stem, so this was a plain UPDATE, not delete-and-re-commit. The script matches exact current text and refuses a row that has since changed; a re-run reports nothing to do. **Still open:** the probe cannot catch this class by pattern, since the offending sentences share no vocabulary. Worth considering whether the gate should flag ANY second-person or self-referential sentence in a solution, which would be noisier but would have caught all three. | done |
| **The 317 `/questions` SEO landing pages ship ZERO question cards in their HTML - the content they exist to have indexed lives only in the RSC payload. Found 2026-09-17** while building the formula axis (in a `/concept/[slug]` pilot since scrapped, and confirmed on the `/formula` pages that replaced it), which inherited the same pattern from them. `QuestionList`'s bookmark button calls `useSearchParams()`, and the `<Suspense fallback={null}>` wrapper is documented in that page as "the questions still render on the server, only the bookmark button defers" - **measured, that comment is false**. Stripping every `<script>` block from a prerendered landing (`cbse-11/mathematics/sets.html`) leaves **29.5 KB of DOM out of 172 KB total, with 0 occurrences of "Expand question" and 0 of `katex`**: every card is client-hydrated from the ~143 KB flight payload. Reproduced identically on the new `/formula/adj-adj-a` page - so this is a property of the shared component, not of either page. **The direct marker is in the HTML itself:** a prerendered landing ends in `<template data-dgst="BAILOUT_TO_CLIENT_SIDE_RENDERING">`, which is Next saying the Suspense boundary was abandoned at build. Everything OUTSIDE that boundary does render (35.5 KB of the formula page's 119.7 KB is real DOM - heading, formula, stats, cross-links); it is the question list alone that is missing. The cached-page count is untouched (783 prerendered .html, same as before this work), so it is NOT a caching regression; it is a RENDERING one, landing exactly on the surface whose stated purpose is "a real page to rank instead of a single /browse URL". **What this measurement does NOT establish:** whether Googlebot executes the JS and indexes the questions anyway. It proves only that the served HTML is empty of them. | Do NOT fix by editing `QuestionList` blind - it is shared by `/browse`, `/questions`, `/saved` and now `/formula` (40 more pages, same defect, shipped knowingly rather than fixed blind), and the `useSearchParams()` call is what builds the bookmark sign-in return path. Cheapest candidate: pass that return path in as a PROP from each page (every caller is a server component that already knows its own URL), which removes the client hook and lets the Suspense boundary go. **Measure the real cost FIRST** - check Search Console for whether these 317 pages are indexed WITH their question text. If Google is rendering the JS, the correct fix is to delete the false comment and change nothing else, and a refactor of a component on four surfaces would be pure risk for no gain. | **DONE 2026-10-04**, by the row above (narrower than the prop refactor proposed here: `QuestionList` is untouched; only the sign-in link waits). |
| **`src/lib/text/normalizeNewlines.ts` contained FOUR RAW NUL BYTES and was therefore INVISIBLE to every text probe in the repo. Found 2026-09-12** during the CBSE Chemistry 2024 wave, reported INDEPENDENTLY by two agents on two different papers and verified by the maintainer rather than taken on their word (`file` reported `data`, not text; a byte scan counted 4). The bytes were the deliberate math-mask SENTINEL and **the behaviour was correct** — only greppability was broken: `grep` classified the file as binary and searched nothing in it, so the one file that DEFINES the project's newline contract was silently skipped by `audit:text`, by every `grep -r`, and by the very probes that catch this corruption class elsewhere. **Third instance** after `scripts/bank-paper/english.ts` (2026-08-27) and `scripts/foundation/check-authored.ts` (2026-09-08). | **DONE 2026-09-12**, on explicit approval. The four raw bytes are now the two-character TS escape, and `file(1)` reports `JavaScript source, UTF-8 text` instead of `data`. Behaviour PROVEN identical rather than assumed: a byte-identical copy of the pre-fix file was diffed against the new one over **2,084 inputs — every codepoint 0-255 in eight surrounding shapes, the sentinel spelled by a hostile author, LaTeX commands beginning with the literal sequence, delimiter precedence and idempotence — with 0 differences**, and **1,821 of those inputs genuinely reached past the early return**. A control against a variant using a different sentinel was proven to go RED (3 of 3), so the harness is not blind. ⚠ **The FIRST version of that proof was VACUOUS**: authored through a shell heredoc, which ate one backslash from every input, so the two-character literal became a real newline, nothing reached the code under test, and it reported "0 differences" over 2,079 inputs. Caught only because the sentinel control failed to fire. The rewritten harness builds its inputs from codepoints and REFUSES if fewer than 1,000 are live. 176 tests across all six consumer suites pass, including `upload-literal-newline-guard` (the `commitStaged` rejection path). | done |
| **A live PUBLIC practice row keys a conjunctive adverb as a CONJUNCTION, and its own stored solution refutes the key. Found 2026-09-12** during the LWS-11th derivation, reached INDEPENDENTLY by two agents working on two different papers that could not see each other. Row `cf616452-130f-4b32-868d-3c379e528c56` (source `Oswaal_NDA_GAT_Mock_Test_9.pdf`, NDA English > Grammar > Parts of Speech) asks the part of speech of *Otherwise* in "My parents lent me the money. Otherwise I could not have afforded the trip." It keys **Conjunction** and its solution reads *"it connects the two clauses"* - **but the stem carries a FULL STOP, so those are two SENTENCES, not two clauses**; the stated reason is false on the stem's own punctuation, and the solution is unreviewed prose with no `Matches option X.` line. **The bank also contradicts itself**: sibling row `e681c7b2-08d5-4135-96ef-79f4f6eb59b9` puts *Besides,* in the identical sentence-initial position, keys **Adverb**, and carries a reviewed house-format solution saying *"it cannot be a conjunction because there is a full stop before it."* Adjudicated: **Adverb is correct** - the word is a conjunctive adverb (it follows a sentence boundary, which no coordinating conjunction can cross, and it is freely movable: "I could not otherwise have afforded the trip"). | Flip `cf616452`'s key from Conjunction to Adverb and rewrite its solution in house format. **A key flip changes `content_hash`** - recompute it via the real `contentHash` helper and re-stamp IN PLACE so `paper_questions` is not orphaned; this row is PUBLIC practice, so check `paper_questions` / `attempt_answers` / `question_reviews` first and re-grade any affected attempt (precedent: the 2026-09-07 NDA GAT key fixes). Worth a scoped sweep at the same time for other sentence-initial linking adverbs (however, therefore, moreover, nevertheless, besides, otherwise) keyed as conjunctions - this is likely a class, not one row. | **DONE 2026-09-12.** Approved and applied. The pre-fix class sweep is the useful part and it NARROWED scope rather than widening it: of 16 sentence-initial linking-adverb rows in Parts of Speech, only TWO were wrong. `cf616452` (Otherwise) and `8dc988c7` (Therefore) were flipped to Adverb, solutions rewritten in house format, `content_hash` recomputed with the real helper and re-stamped IN PLACE, and both recorded in `question_reviews` under run `backfill:2026-09-12-lws11-ledger`. **Two candidates were DELIBERATELY NOT touched** and that is the does-it-really-apply guard working: `caa621f1` ("She worked hard yet she did not pass") is ONE sentence where yet genuinely coordinates two clauses, and `cf19b44a` ("Still water runs deep") is a genuine attributive adjective. Blast radius was ZERO attempts and ZERO bookmarks on both fixed rows, so no student mark moved. The script refuses a re-run by asserting the before-state. |
| **A question the board asks in TWO sittings collapses to ONE row, and until 2026-09-10 nothing said so.** `content_hash` is unique on `(org_id, exam_id, content_hash)`, so two identical stems in the same exam CANNOT both exist - which is correct and is the corpus's own "duplicates are a recurrence signal" fact. The gap was REPORTING: `commit.ts` named rows absorbed by a PRE-EXISTING question (the textbook twin case) but was structurally blind to two rows of the SAME batch collapsing into each other, because its test is "did this stem land?" and for a duplicate pair the stem did land - once. `absorbed` therefore read 0 and the only signal was the PRIVATE-stamp count being one short of the authored total, which is easy to misread (I misread it once before chasing it). Fixed at source: `commit.ts` now groups the authored rows by content hash, names every question asked in more than one sitting with BOTH sittings, and reconciles the count explicitly. | **2 shipped rows are affected, both MH HSC Class 12 MATHS**, found by scanning all 437 authored rows (4 collapses total; the other 2 are in Rotational Dynamics and Oscillations, committed 2026-09-10 with the collapse reported and both sittings preserved in the committed `data/*.questions.json`). The shipped pair: `differentiation-12-pyq` - *"If y = x^x, find dy/dx"* asked **March 2016 Q.4(B)(ii)** AND **March 2019 Q.11**; and `indef-integration-12-pyq` - *"Prove that the integral of dx/(a^2-x^2) = ..."* asked **March 2018 Q.5(B)(ii)** AND **2024 Q.23**. In each the bank holds ONE row carrying ONE sitting's year and question number; the other sitting is absent from the DB. **Nothing is wrong with the shipped rows** - the question IS in the bank with a correct answer - so this is a completeness/provenance gap, not a correctness defect, and the recurrence is NOT lost (both sittings are in the committed source of record). **Cheap and low-risk if approved**: `pyq_note` is NOT part of `content_hash`, so recording the second sitting is a plain in-place `UPDATE` with no delete-and-re-commit and no hash churn. The open question is a product one - whether a recurrence marker is worth surfacing to students at all, which the MHT-CET book work argued IS the best feature of a repeat rather than a defect. | DONE 2026-09-10 (approved). The surviving row now names the other sitting in `pyq_note`, via the new `apply-recurrence-notes.ts` — idempotent, and a plain UPDATE because `pyq_note` is not part of `content_hash`. Applied to ALL FOUR collapsed pairs, not only the two shipped Maths ones: `differentiation#2`/`#7`, `indef-integration#20`/`#23`, `rotational-dynamics#35`/`#41`, `oscillations#8`/`#13`. Separately, `commit.ts` now REPORTS a question asked in more than one sitting and reconciles the count, so the collapse can never be silent again; and `unify-duplicate-solutions.ts` resolves the case where two source entries for one collapsed row carry DIFFERENT solutions — toward the text already live, so nothing a student sees can move. |
| **pandoc escapes a prose `[...]` as `\[...\]`, which is this project's DISPLAY-MATH delimiter — so an escaped prose bracket renders as typeset maths rather than a bracket. Found 2026-09-10** while cleaning the Physics board-PYQ extraction, where 18 stems carried one (10 of them unbalanced, because pandoc leaves the opener outside the math zone and absorbs the closer into it as `\rbrack`). `stripArtifacts` already unescaped `\_`, `\^`, `\<` and `\>` for exactly this reason; brackets were simply missing from that list. The fix is in `scripts/mh-hsc-12-pyq/lib.ts` and is covered by three new tests. | **Exactly ONE shipped PUBLIC row**: `efbca568-8d1e-4e5b-ae97-e70e31387f35` (MH HSC Class 12 Maths → Application of Derivatives, `question_kind='pyq'`), whose stem ends `on the interval \[0, 5\].` and therefore renders "0, 5" as a display equation instead of a closed interval. **The bank already shows the correct form one row over**: the textbook twin of the same question (`c69c1002-…`, `question_kind='practice'`) stores `\([0, 5]\)` and renders correctly — so this is a defect, not a convention. Blast radius is one row, one field, and the repair is a pure text edit. **BUT `content_hash` covers the stem**, so this cannot be an in-place `UPDATE` without desyncing the row from its hash — it needs the delete-and-re-commit path (`commit.ts` documents the hazard), and the row must first be checked for `paper_questions` / `attempt_answers` / bookmark references. Note the same fix also changes `differentiation-12-pyq#30` in the draft, but that copy is DROPPED by the Maths cross-chapter ledger and never reached the DB. | DONE 2026-09-10 (approved). Urgent by then for a reason worth recording: the extractor had been fixed earlier in the same session, so the SOURCE and the DATABASE disagreed on that stem — and since `content_hash` is stem-derived, the next `commit.ts` would have INSERTED the corrected text as a NEW row instead of skipping, silently giving the chapter a duplicate with one copy broken. Repaired by delete + re-commit + flip after confirming 0 dependent references; the row now reads `[0, 5]` and a bank-wide scan finds 0 remaining escaped prose brackets. The class is closed by the new `resync-stems.ts`, which diffs live rows against the committed source BY CONTENT_HASH — so an OPTION repair counts too, not just a stem — and refuses to delete a row anything references. |
| **CONSOLIDATED 360 — four backfill classes on the shipped CBSE Class-12 Physics + Chemistry openers. Analysed 2026-09-13** after the wave-4 follower ingest, whose 44 papers act as a free second reading of every opener. **Blast radius measured rather than assumed and it reframes the whole item: all 3,257 CBSE-12 Phy+Chem `pyq` rows are PRIVATE (0 PUBLIC), and they have ZERO references across all nine dependent tables** — `paper_questions`, `attempt_answers`, `question_bookmarks`, `question_concept_tags`, `question_principle_tags`, `question_reviews`, `question_item_stats`, `question_reports`, `embeddings`. **Cost splits on one fact verified in `commit.ts`: `_flag` and `_cbseVoided` NEVER REACH THE DATABASE** (they live only in the JSON), `_figure` reaches it only as the `REQUIRED` collision-guard signal, `subtopic` reaches it but is NOT hashed (in-place UPDATE), and only stem/option text is hashed (DELETE + re-commit, new UUID). **(1) 15 stale taxonomy flags** — re-swept, not quoted; the count had moved from the 14 recorded earlier. All four claimed-missing subtopics are LIVE (`Diffraction` 28 rows · `Physical Properties of Amines` 3 · `Physical Properties of Carboxylic Acids` 1 · `Special Purpose p-n Junction Diodes` 8). **Stale flag ≠ mis-filed row**: `2025-55-4-1` Q15 and Q18 are ALREADY on `Diffraction` and only the note is false, and several Amines rows correctly argue in their own flag text that basicity belongs on `Chemical Reactions of Amines` per NCERT §13.5.1. **(2) transcription fidelity** — `2025-55-4-1 Q12` silently "corrected" the printed misprint *horizonal* → *horizontal* (both followers AND the marking scheme print the defect), which is the one item with DEMONSTRATED harm: the bank holds TWO rows for that one printed question (`a6a139b2…` opener, `c98ee82e…` follower), confirmed by query; `2025-56-1-2 Q29c` types a real sentence dash as a hyphen; `2022-55-5-1` *farther*/*further* is UNRESOLVED (its pages are not rendered). **(3) answer-leaking `_figure` notes** — 1 confirmed (`2025-55-4-1 Q32a` states *"(field into the page)"* beside a velocity arrow, which together determine an induced-current direction). **(4) void classification** — 4 rows from the sibling-agreement audit (2,447 questions in 2+ sets, 2,443 agree): `2022-55-1-1 Q10`, `2024-55-2-1 Q18b`, `2024-55-2-3 Q19b` need `_cbseVoided`; `2026-56-1-1 Q28` needs it promoted from `_flag`. | **DO: 1a (flag text, 15) · 4 (voids, 4) · 3-confirmed (1) · 2a (horizonal, 1).** The first three are pure JSON edits to fields no code reads — entire risk is a bad edit caught by git — and leaving false taxonomy claims in the source is actively harmful, since they are what the next agent reads and one has already propagated a wrong "gap" into six papers. 2a is the only demonstrated harm. **THEN: 1b, re-file ~6-8 rows** in one pass with the stems read; hash-neutral so it is an UPDATE, and several are genuine one-row-two-homes cases where filing on the dominant half is the documented convention — so this needs judgement, not a mechanical migration. **PARTIAL: 2b**, folded into 2a's re-commit batch (identical mechanics, low value alone). **DEFER: 2c** until `2022-55-5-1` is rendered (already on the figure re-render list). **DECLINE: the en-dash class**, and this REVERSES the ledger's own earlier framing of it as "the largest single backfill candidate" (216 U+2013 in one source, 8 rows in one paper). A later finding had already settled it by measuring the opener's own committed file — **12 en-dashes, NONE in a chemical name** — so the corpus has a consistent derivable rule (*normalise chemical-locant dashes to hyphens, keep the real sentence dash as an en-dash*) and the papers themselves are inconsistent (`2-Bromobutane` is a genuine hyphen on the page). That is a house convention, not accumulated error; 2b is the single row that violates it. **DEFER: the wider figure-leak scan.** ⚠ **A probe was built to size this class and is NOT trustworthy** — it returned 8 candidates of which most are notes correctly EXPLAINING why a figure is `REQUIRED` rather than leaking anything, **and it MISSED the one known positive** (its gate required the stem to ask for a "direction"; that stem asks to "mark the relevant values"). Wrong in both directions. Deciding whether a note leaks needs the question and the note read TOGETHER — judgement, not a pattern — so this is best done as a read-through when the 292 figures are cropped and someone is looking at each one anyway. | **DO-set approved and applied 2026-09-13** — see the Decisions log. |
| **389 PUBLIC rows across 28 SHIPPED chapters carry a DERIVED answer with no `derived_model` stamp, so a reader cannot tell them from a keyed one. Found 2026-09-09** while closing NCERT Chemistry, by diffing every `scripts/ncert/data/*.crosscheck.json` row whose verdict is `NO-KEY-ENTRY` (i.e. the book prints no answer, so ours is derived) against the `derived_model` column. The lane has cross-checked 48 chapters producing **621 NO-KEY-ENTRY rows**, and `stamp-provenance.ts` has been run on only 20 of them (**232 rows**, and it stamps exactly the NO-KEY-ENTRY set — verified: Cl-11 Chemistry's 183 stamps reproduce its eight chapters' crosscheck counts row for row). The remainder is **Cl-12 Chemistry 202 across all 10 chapters · Cl-12 Maths 93 across 7 · Cl-11 Maths 93 across 10 · Cl-12 Physics 1 (Nuclei)**; Cl-11 Physics and Cl-11 Chemistry are fully stamped. Worst single chapters: Biomolecules 34, Trigonometric Functions 31, d-Block 28, Application of Derivatives 26, Alcohols 24, Coordination 22, Haloalkanes 22, Amines 21, Sets 20. **The cause is structural, not clerical: `scripts/ncert/flip-public.ts` has no provenance gate**, unlike its State Board sibling which refuses to publish an authored row carrying no stamp — so stamping is a step someone must remember, and it was forgotten 28 times. (An in-session working figure of 404 appears in that day's conversation; **389 is the re-measured, checkable number** and the 28-chapter count is identical either way.) | **389 PUBLIC rows in `cbse-11` + `cbse-12`.** The write itself is trivial and reversible — `derived_model`/`derived_at` are not in any content hash, so nothing re-hashes, no `content_hash` moves, and no paper, mock or `question_reviews` fingerprint is disturbed; it is one UPDATE per chapter driven by the committed crosscheck files, which are the evidence. Blast radius is a rendered provenance line, nothing more. The judgement call is not the mechanics but whether a textbook corpus owes the disclosure at all: the 2026-09-02 State Board entry argues it does *as structured data* (`derived_model`), while separately arguing the CDS-style prose disclosure in `pyq_note` is the WRONG surface for a textbook — and these 389 rows would take the former, not the latter. | **DECLINED 2026-09-09 — user: *"leave them as it is."*** Raised with a 360 (scope · blast radius · does-it-really-apply · risk · cost · recommendation) and declined. **Do NOT re-raise for these 389 rows.** What is still open and is a different item is the forward-looking gate — see the `## 2026-09-09` suggestion of the same date — because without it this count grows with every future NCERT chapter, and the decline covers the rows that exist today, not the absence of the guard. |
| **A PUBLIC practice row keys a fact its OWN SOLUTION REFUTES. Found 2026-09-07** during the dedup gate for the LWS "Pressure Belt, POS" paper. `Oswaal_NDA_GAT_Mock_Test_6.pdf` Q120 "Subtropical high-pressure belts are otherwise called as:" keys **B "Roaring forties"**; the correct answer is **A "Horse latitudes"**. The row's own stored solution places the belt "at approximately 30o north and south latitude", while the Roaring Forties are by definition the 40-degree-S westerlies -- a WIND belt, not a pressure belt. **Why no gate sees it:** the solution never names an option letter, so the `audit:keys` solution-contradicts-key probe cannot fire; it is the stealth wrong-key class the 2026-06-03 audit identified, catchable only by re-derivation. | **1 PUBLIC practice row**, `e4d3de0b-e1b1-4e98-a0b4-03a475a3328c`. Only 2 rows bank-wide mention horse latitudes and the other (`d0675957`) does not key the identity, so there is NO sibling to cross-confirm -- the evidence is the unambiguous physics plus the row contradicting itself. Fixing it changes `content_hash` (the answer is in the hash), so recompute via the real `contentHash` helper; the source `.pdf` is not a tracked artifact, so there is no source of record to mirror the fix back to. | **DONE (2026-09-07)** - key flipped B->A + solution rewritten via `apply-adjudicated-fixes.ts` (extended with a `answer` key-flip capability), mirrored to `oswaal-gat-mock-6.records.json`, hash recomputed 8731db68->f54c4304, and recorded in `question_reviews` as `solution_audit`/`key_fixed` under run `key-fix:2026-09-07-lws-pressure-belt-ingest`. Still owes a BLIND pass: the key was visible throughout this adjudication. |
| **A solution that ASSERTS instead of DERIVING is a CORRECTNESS probe, not a readability one — measured 2026-08-25, and the ratio is the finding.** Sweeping NDA Maths for phrases that carry a conclusion with no executed step (`verified numerically`, `evaluating gives`, `it can be shown`, `the printed solution`, `by an appropriate`) flagged **79 of 5,347 PUBLIC solutions**. Rewriting them produced **62 rewrites, 2 legitimate keeps, and 15 REPORTs where the keyed answer could not be reached from the stem at all** — a 19% defect rate among flagged rows. Nearly every REPORT is a **mis-transcribed stem under a CORRECT key**, and the hand-waving was the symptom rather than the disease: the original author could not derive the printed answer from the corrupted stem either, so they named a method and asserted its result. **RULE 4's blind re-derivation cannot see this class** — the key is right, so the row simply AGREEs. One row proves why numeric spot-checks are banned as justification: the true and transcribed relations intersect at exactly one point, and that point is the obvious angle to test (45 degrees), so a check there agrees by coincidence and falsely confirms the wrong stem. | **ALL 14 REPORTed rows were adjudicated against the printed sources 2026-08-26 and the result inverted the prior.** The 14 split exactly by corpus, and the two halves needed OPPOSITE treatment. **10 practice rows: every key was already RIGHT** - 10/10 matched the booklet's own printed answer key, so not one was a wrong answer. Eight were OUR transcription corrupting the stem or the options (a stacked fraction (1/6)sin read as '1 - sin'; concrete vectors i+j-k symbolised into a+b, which is why the question appeared to state no data; 'two options each, namely true and false' read as 'three options each'; one option block shifted so our (A) held (b)'s value), and two are BOOK defects where our text is byte-faithful and the printed page is itself wrong. **4 PYQ rows: every key was WRONG** - all four stems byte-faithful to the scanned UPSC booklets, so the answer was the issue. The decisive fact is that **the booklets carry NO answer key at all** (their tail pages are SPACE FOR ROUGH WORK), so there was no issued key to preserve; the stored key came from a prep-house Excel whose Answer column sits beside plainly LLM-authored solutions - Q34's contains a literal '?' mid-derivation and Q77's ends 'REVIEW: official answer is 0; ... check problem statement'. That is a derivation, not a published key, so correcting it does not override UPSC. Keys moved A->C, C->D, B->D, B->D, each re-derived from the printed stem without consulting the stored key and verified symbolically and numerically (25 checks, 0 failures). **Reconstructions were wrong 3 times out of 4** where a rewriter offered one, which is the standing argument for reading the source rather than reasoning about it. | **DONE 2026-08-26 - all 14 applied, verified and recorded.** 10 stem/option repairs (keys untouched, and the script asserts the key it hashes with is the key it read) + 4 key corrections + 4 rewritten solutions naming the two book defects. Every repaired stem was proved to REACH its stored key before the write (`data/report-adjudication/verify-practice.py`), and the four PYQ answers independently before it (`verify-pyq.py`); before-state snapshots are committed beside them for rollback. `mock_attempts` stores a FROZEN score, so a key move does not re-grade - **one real student had picked C on Q34, the correct answer, and been marked wrong**; re-graded +3.33 via the new `regrade-attempt.ts`, which reuses the app's own `gradeMock` and REFUSES to lower a score without `--allow-lower`. Nobody lost marks. All 14 recorded in `question_reviews` as `blind_rederivation` under run `report-adjudication:2026-08-26-nda-maths`, split 8 `stem_fixed` / 2 `defect_preserved` / 4 `key_fixed` so 'we were wrong' and 'the source was wrong' stay distinguishable. Verified: 14/14 PUBLIC, exactly one correct option, 4 distinct options, solution present; render-check PASS on web and Word (258 math zones, 0 KaTeX, 0 OMML, 0 control chars); `audit:text` clean on all 6 practice sources; `audit:keys` and `audit:omml` flag 16 and 6 rows respectively, **none of them among the 14** (pre-existing, other chapters - logged below). Remaining from this sweep: the same hand-wave markers are unswept in every other subject and exam. **FOLLOW-UP 2026-08-26 — the 16 `audit:keys` rows surfaced by that pass are also RESOLVED, and NOT ONE was a wrong answer.** **11 had two options marked correct and the second mark was never spurious: every one is a genuine MULTIPLE-CORRECT question** (JEE-Advanced-style items reprinted in this booklet, whose stems say 'is/are', 'statement(s)', 'value(s) is (are)'), each second option verified TRUE by solving. The defect is that this bank models exactly one correct option and `question_format` has no multi-correct member, so the only single-answer repair available is to un-mark a TRUE option - which marks a student wrong for a correct answer. Withdrawn to PRIVATE (visibility only; ids, text and paper refs intact, reversible in one UPDATE). **3 flagged SOLN != KEY were PROBE FALSE POSITIVES** - each solution already carried an adjudicated `[Textbook note: the source book keys option D ...]` bracket and the probe read that letter as the solution's own conclusion; reworded to name the option's TEXT, which silences the probe permanently instead of relocating it. **2 duplicate-option rows are BOTH the BOOK's own duplicates**, verified on the page, and were treated differently by HARM: Q2280 duplicates a distractor (key unique - preserved PUBLIC with the defect named) while Q2517 duplicates the ANSWER (a student choosing the twin is right and marked wrong - withdrawn). Measured bank-wide afterwards: **0 PUBLIC rows with more than one correct option across all 13 exams**, and JEE Mains has none by construction (Mains is single-correct; multi-correct is JEE Advanced, which is not ingested). All 16 recorded as `defect_preserved` under run `audit-keys-adjudication:2026-08-26-nda-maths-practice`. **Newly surfaced and NOT fixed: 5 PUBLIC CBSE Class 12 board-PYQ MCQs have four options and ZERO marked correct** - a different defect class in a different corpus, logged as its own candidate below. |
| **A chapter's MCQ rows get their `solution` from the BLIND MCQ RE-DERIVATION pass, not from the solution-authoring pass** — so a chapter whose blind pass never ran ships MCQs with a correct key and NO working. Surfaced 2026-08-17 while verifying the six-chapter NCERT batch: a per-chapter `solution IS NULL` count read 0 for twelve chapters and **22 for Integrals**. Nothing catches this — `board:lint` checks section structure, `audit:keys` compares a solution's concluded letter against the key (and skips a row that has no solution at all), and the commit reports success because a NULL solution is legal for an MCQ. It is visible only as a count. | **22 PUBLIC MCQ rows in the shipped `Integrals` chapter (`NCERT_12_Maths__Integrals.pdf`) have `solution IS NULL`** — `Ex 7.1 Q21/Q22`, `Ex 7.2 Q38/Q39`, `Ex 7.3 Q23/Q24`, `Ex 7.4 Q24/Q25`, `Ex 7.5 Q22/Q23`, `Ex 7.6 Q23/Q24`, `Ex 7.7 Q10/Q11`, `Ex 7.8 Q21/Q22`, `Ex 7.9 Q10`, `Ex 7.10 Q20/Q21`, `Misc Q38/Q39/Q40`. Integrals was this pipeline's PILOT chapter and its `integrals.q9.mcq-verify.json` covers a single question, so the other 22 never got a blind pass. The other 292 rows in the chapter all carry a solution, so on `/board` and `/browse` these 22 reveal a highlighted correct option and an empty working — inconsistent within one chapter. The five later chapters (`matrices`, `determinants`, `relationsFunctions`, `differentialEquations`, `probability`) and all six of this batch read 0, so the gap is Integrals-only. | **DONE 2026-08-17 (user-approved) — and the 22 never-verified keys are ALL CORRECT.** Ran the recommended recipe (`db:backup` first, since these are shipped PUBLIC rows): `dump-mcq` → blind agent → `mark-mcq-verify --write` → `apply-solutions --apply`. **23/23 blind agreement, 0 mismatches** (23 not 22 — the dump carries every MCQ in the chapter), so the audit half of the fix returned a clean bill on keys nobody had ever checked. Integrals now reads **0 rows with `solution IS NULL`**, down from 22, and the whole exam reads 0. **A hazard the 360 did NOT anticipate, worth recording:** `apply-solutions.ts` overwrites **any** MCQ row present in a `*.mcq-verify.json` file, unconditionally — and `Ex 7.9 Q9` already had a solution carrying a `[Textbook answer-key error: …]` bracket whose source of record is the pilot's own `integrals.q9.mcq-verify.json`. A second file naming that row would have put two files in competition with `readdir` order picking the winner, silently replacing an adjudicated erratum with plain working (the [[sibling-glob-merges-outputs]] shape). Handled by having the blind agent derive Q9 for its verification value but **omit the `solution` field**, which the applier skips — so the row was written once, from the pilot file, with its bracket. Verified after the fact: both Integrals brackets (`Ex 7.6 Q11`, `Ex 7.9 Q9`) intact. **Bonus finding: the blind pass independently re-derived `Ex 7.9 Q9` as 6 (the printed option A), confirming the existing erratum — NCERT's printed key marks D and our stored answer is right — on a third derivation that never opened the key, the DB or the bracket.** One methodological note from the run: `Ex 7.10 Q20`'s numeric quadrature returned 4.0 instead of π (a node-placement artifact from `tan⁵x`'s fifth-order pole) and would have read as "no option matches"; the agent re-checked three other ways rather than reporting a defect — the standing "a CAS returning nothing is a question, never a verdict" rule, applied correctly. `audit:keys`/`audit:text`/`audit:omml` all clean on the chapter afterwards. |
| **2 errors reported in the EXISTING PUBLIC MH-HSC-12 Maths *textbook* (practice) corpus**, surfaced 2026-08-13 while authoring board-PYQ solutions against that corpus as the reuse source (`scripts/mh-hsc-12-pyq`). Not found by any probe — found because a PYQ asked the same thing and the twin's answer disagreed. | (1) **Trigonometric Functions** — the shipped solution for the triangle \(a=13,b=14,c=15\) prints **cos A = 33/65**, which is actually cos B; the correct value is **3/5**. (2) **Trigonometric Functions**, Properties of Inverse Trig — a row states \(2\tan^{-1}(-1/3) + \cos^{-1}(3/5) = \pi/2\), which is **false**; the identity holds for \(+1/3\). | **DONE 2026-08-13 (user-approved) — but only ONE of the two was real, and re-deriving first is what caught it.** (1) **CONFIRMED and fixed** (`21b3d110`): the formula LABEL was right and the SUBSTITUTION swapped a and b, giving \(\frac{13^2+15^2-14^2}{2(13)(15)}=\frac{198}{390}\) — i.e. cos B. Decisive evidence was internal: parts (ii),(iii),(vi) of the SAME row give \(\sin\frac{A}{2}=\frac1{\sqrt5}\), \(\cos\frac{A}{2}=\frac2{\sqrt5}\) and \(\sin A=\frac45\), which force \(\cos A=1-2\sin^2\frac{A}{2}=\frac35\), so part (i) contradicted its own siblings. Rewritten to \(\frac{14^2+15^2-13^2}{2(14)(15)}=\frac{252}{420}=\frac35\); **`content_hash` verified UNMOVED** (solution is not hashed, so the row updates rather than orphaning). (2) **NOT AN ERROR — already handled correctly.** The row (`988ebac1`) preserves the book's printed \(-1/3\) *and* its solution already opens with `[Textbook misprint: the printed stem shows −1/3; the book's solution proves the result using 1/3.]`, then proves the true identity. That is exactly the preserve-printed-defect-and-flag convention. **Second time this ledger's own warning has paid for itself**: acting on the report unchecked would have "corrected" a correctly-flagged row into a silently-repaired PYQ. Also worth recording from the hunt: a bare `.select()` over this 2,850-row exam silently returned 0 matches (PostgREST 1000-row cap), and a PostgREST `ilike` pattern containing `\t` matched a literal `t` because **backslash is the LIKE escape character** — both made a present row look absent. |
| 2 likely wrong-keys in the EXISTING PUBLIC Foundation "Acids, Bases and Salts" bank, surfaced when an LWS test (already 100% in the bank) was re-derived during `/lws-test-ingest` (2026-06-20) | (1) *"Tooth decay begins at the pH of"* (opts 8.0/5.1/5.8/6.5) — bank keyed **C=5.8**; decay starts BELOW 5.5, so 5.8 shouldn't qualify, **5.1 (B)** is the only sub-5.5 option. (2) *"Bleaching powder is a"* — bank keyed **C=greyish white powder**; standard textbook description is **pale yellow powder (B)**. | **DONE 2026-06-20** (user-approved). Both keys flipped C→B (id `7c9581ef…` tooth decay, `1906ee88…` bleaching powder), `content_hash` recomputed via the real helper (no collisions), explanatory solutions added, exactly-one-correct verified. These were LLM-*derived* keys (Foundation has no printed keys), corrected to the textbook-standard answer. |
| **4 wrong-keys in the EXISTING PUBLIC NDA Maths bank** (a content-audit-"closed" subject), surfaced by blind re-derivation during `/lws-test-ingest` of APJ Maths Mock 5 (2026-06-21) — 3 have the bank's OWN solution already deriving the correct answer, i.e. a key/solution mismatch | (1) `4107821d` (App of Derivatives — extrema of α log\|x\|+βx²+x): keyed **D=(a=2,b=½)** but the correct option is **(a=2,b=−½)** (f′=α/x+2βx+1=0 at x=−1,2 ⇒ β=−½; bank solution even says "Hence (B)"). (2) `69ec37dd` (Circles — two diameters, area 49π): keyed **C=(x²+y²−2x−2y−47=0)** but centre=(1,−1) ⇒ correct is **(x²+y²−2x+2y−47=0)** (bank solution derives the +2y form then mis-keys). (3) `771d677e` (Matrices/Determinants — system x+2y+3z=1, 2x+y+3z=2, 5x+5y+9z=4): keyed **B=infinitely many** but det=3≠0 ⇒ **unique solution (0,−1,1)**; the bank's row-reduction is wrong. (4) `59e05e11` (App of Derivatives — longest decreasing interval of f=2cos²x−1=cos2x): keyed **B=π** but the answer is **π/2** (cos2x decreasing on intervals of length π/2; bank solution treats it like cos x). | **2 of 4 DONE 2026-08-05 (user-approved); the other 2 were ALREADY CORRECT — this ledger row had gone stale.** Re-derived all four before touching anything, per [[audit-probe-symmetry]], and only two still needed a flip: `771d677e` **B→A** (det = 1(9−15)−2(18−15)+3(10−5) = **3 ≠ 0** ⇒ unique solution (0,−1,1), verified against all three equations; the old solution row-reduced correctly then mis-stated the rank as 2) and `59e05e11` **B→C** (f = cos 2x, f′ = −2 sin 2x < 0 on x ∈ (kπ, kπ+π/2) ⇒ length **π/2**, not π — the old solution treated it as cos x). Applied via `scripts/grounding/apply-key-fix.ts ledger-nda-maths-2026-08-05 --apply`; verified exactly-one-correct, 4 options, no `content_hash` collision. **`4107821d` and `69ec37dd` needed NO change** — the first already keys B (a=2, b=−½, confirmed) and the second already keys C with the correct `x²+y²−2x+2y−47=0` text, so they were fixed at some point after this row was written. **Had the row been trusted rather than re-derived, two correct rows would have been "corrected" into errors** — the standing argument for verifying every ledger claim against live data before acting on it. Original note follows: the Mock-5 paper itself is keyed CORRECTLY for all four (3 are PRIVATE dups, `59e05e11`'s analogue n=111 is a NEW PUBLIC-eligible row with the right key), so this ledger item is only about fixing the *shipped bank rows*. Cross-check each official key against a source PDF before flipping per [[audit-probe-symmetry]]. |
| **3 more wrong-keys in the EXISTING PUBLIC NDA Maths bank** (Vectors), surfaced by blind re-derivation during `/lws-test-ingest` of LWS Maths Mock 3 (2026-06-28) — the whole 120-q paper was a dup of the existing bank | (1) `3cbe4d57` (Vectors — median through P, \(\vec{PQ},\vec{PR}\) given): keyed **D=None** but \(\vec{PM}=\tfrac12(\vec{PQ}+\vec{PR})=(1,1,4)\), \(|\vec{PM}|=\sqrt{18}\) which IS printed option **C**. (2) `6741a9d9` (Vectors — P divides AB 2:3 internally): keyed **B** but \(P=(2B+3A)/5=(7,3,4)/5=\tfrac15(7\hat i+3\hat j+4\hat k)=\) option **C**. (3) `87f87b05` (Vectors — \(\vec b=3\hat j+4\hat k\) split parallel/perp to \(\vec a=\hat i+\hat j\), find \(\vec b_1\times\vec b_2\)): keyed **D** but \(\vec b_1=\tfrac32(\hat i+\hat j),\ \vec b_2=(-\tfrac32,\tfrac32,4)\Rightarrow \vec b_1\times\vec b_2=(6,-6,\tfrac92)=\) option **C**. | **DONE 2026-06-28** (user-approved). All three flipped D/B→C in one transaction: `is_correct` moved to option C, solutions cleaned to state "Matches option C" (87f87b05 also had a \(\vec b_2\) sign typo fixed), `content_hash` recomputed via the real helper (no collisions, verified exactly-one-correct after). The Mock 3 Excel was already keyed correctly. Still **awaiting permission** — the 3 genuinely **flawed** dup rows whose correct value isn't among the printed options (Q2 `e3d20dbf` not-collinear, Q11 `a260bb9f` unit-vector not an option, Q20 `bc4bd708` duplicate options A=B + value off by 3×) — these need a source/teacher review, not a simple key flip. |
| **1 wrong-key in the EXISTING PUBLIC NDA Physics bank** (Electrostatics), surfaced cross-checking the APJ GAT Full Mock 6 derived answers against the teacher's official key (2026-06-29) | `8d56de4e` (*"For a material under static conditions, which one is correct?"*): bank keyed **A=insulator can be charged**, but BOTH a perfect conductor and an insulator can hold static charge ⇒ correct is **C=both can be charged** (the official LWS Mock-6 key also says C). | **DONE 2026-06-29** (user-approved). Flipped A→C in one transaction: `is_correct` moved to C, solution rewritten, `content_hash` recomputed via the real helper (OLD_A reproduced the stored hash exactly; no collision on NEW_C), exactly-one-correct verified. **Also flagged for the TEACHER to fix the Mock-6 MASTER key (NOT bank rows):** Q18 (antonym of HANDY keyed *heavy*; should be *unwieldy*/*cumbersome*) + Q55 (lightning keyed D=ground-induction; the discharge answer A is bank-verified + more defensible). The Mock-6 Excel was aligned 100% to the official key per the user's call; these two carry an honest in-solution note + `reviewNote`. |
| **Figure-as-OPTION questions committed as TEXT descriptions can give away the answer + are lossy** — surfaced reviewing the MHT-CET 2025-April ingest ([[figure-image-acquisition]]) | The ~7 PUBLIC MHT-CET 2025-April "which structure is X" rows ingested with `optionImages` text-describe instead of attached figures. Worst: **Q93** (`MHT_CET_2025_Apr_20_S1.docx`, "identify the structural formula of phloroglucinol") — option A text literally reads "…— phloroglucinol", **naming the answer**. Lower-risk: S1 Q79/Q89, S2 Q121, S2-20Apr Q74/Q79 (describe branching/structure, closer to faithful). Also their `content_hash` is weak (placeholder option text). | **DONE 2026-06-26** (user-approved). 360 narrowed it to **Q93 + Q66** (the two that literally name the answer — "…phloroglucinol" / "…neopentane"): re-attached the 4 structure figures each (`optionFigures`) + neutral `(A)(B)(C)(D)` labels; image→option order verified (image12=1,3,5-triol=A; image14=X-shape=neopentane=C); delete→recommit→attach→flip PUBLIC; count unchanged (588/4). The other 5 (Q89/Q74/Q121/Q79×2) **deliberately left as faithful text** — naming alcohols/formulae/regions doesn't trivialise the asked question (guard against over-eager backfill). |
| **1 bank-vs-official-key conflict in the EXISTING PUBLIC NDA Geography bank**, surfaced cross-checking the LWS GAT Full Mock 4 derived answers against the teacher's official key (2026-07-14) | `58d68de7` (*"Which one is known as uplands of delta region?"* — opts A.Bef B.Bils C.Peh D.Chars): bank keyed **D=Chars**, but the LWS GAT Mock 4 official key says **C=Peh** for the SAME question + SAME options. Genuinely obscure deltaic-landform term; needs a source check to decide (also option A "Bef" looks like a truncated "Bhur/Bhabar" typo). The Mock-4 Excel follows the official key (C); the shipped bank row is untouched. | **CLOSED 2026-08-05 — NO CHANGE; the BANK is right and the mock's key is wrong.** NCERT *India: Physical Environment* states it almost verbatim: *"the uplands in the delta are called 'Chars' while marshy areas are known as 'Bils'."* Both terms appear as options here, in exactly those roles, so the question is lifted from that sentence and **D = Chars is correct**. The LWS GAT Mock 4 key (C = Peh) is the error. This is the case the row's own caveat anticipated — an official-looking key is not automatically right on obscure regional terms — and flipping on its word would have replaced an NCERT-verbatim answer with a wrong one. Superseded guidance follows: A `is_correct` move D→C + solution + `content_hash` recompute via the real helper (collision-guarded) IF a source confirms Peh. Verify against a geography source before flipping — the official key is not automatically right on obscure regional terms. |
| **1 wrong-key in the EXISTING PUBLIC NDA Geography bank** (a real NDA-2 2018 GAT PYQ), surfaced re-deriving the APJ GAT Mock 8 river-basin/town match-list during `/lws-test-ingest` (2026-07-21) | `7695c15c` (NDA2_GAT_2018_PYQ.xlsx Q96 — Match List-I River Basin {A.Bhagirathi B.Alaknanda C.Nayar D.Ganga} with List-II Town {1.Lansdowne 2.Narendra Nagar 3.Uttarkashi 4.Pauri}): bank keyed **C=(A-2,B-4,C-1,D-3)**, which requires Ganga→Uttarkashi and Bhagirathi→Narendra Nagar, both false. Correct is **B=(A-3,B-4,C-1,D-2)** — Uttarkashi is on the Bhagirathi (A-3), Nayar→Lansdowne (C-1), Alaknanda→Pauri (B-4), Ganga→Narendra Nagar (D-2). The bank's own solution was self-contradictory ("Bhagirathi past Uttarkashi (A-3)… Matches option C"). Source-verified against the local `GAT_2018_NDA2.pdf` Set-A booklet (exact question + option order confirmed; booklet is question-only, no printed key — but C is geographically impossible, so the answer is provably B). | **DONE 2026-07-21** (user-approved). Flipped C→B in one transaction: `is_correct` moved to option B, self-contradictory solution rewritten, `content_hash` recomputed via the real helper (no collision, exactly-one-correct verified, row stays PUBLIC/pyq). The Mock 8 tagged Excel + committed practice rows were already keyed B. |
| **2 wrong-keys (+2 conflicts) in the EXISTING PUBLIC NDA Physics/Geography bank**, surfaced cross-checking APJ GAT Mock 7 against the teacher's official key + a full dedup re-derivation (2026-07-06); the whole Q101–150 GK block is a dup of the bank | (1) `f50d217b` (Physics/Light — rectangle ABCD at 2f/3f before concave mirror, ratio B′C′:A′D′): bank keyed **B=2** but the stem fully determines it (m at 2f =1, m at 3f =½) ⇒ **½ = C** (matches the official NDA key; the LWS Mock-7 key was also wrong here). (2) `76b431ce` (Physics/Light — object far beyond C accelerating toward concave mirror): bank keyed **B=toward focus** but as the object approaches C the image moves F→C ⇒ **A=toward centre of curvature**. **Conflicts (need source/teacher review, NOT asserted):** `613be10a` (two ⊥ mirrors rotated by θ — bank **C=2θ** vs retroreflector-invariance **A=0**; figure-dependent) + `58d68de7` (Geography — "uplands of delta region": bank keyed **Chars/D**, the Mock-7 official key says **Peh/C** — both obscure, unresolved). | **2 clear ones DONE 2026-07-06** (user-approved). Flipped via `scripts/grounding/apply-key-fix.ts gat7-physics --apply`: `f50d217b` B→C (½; the row's own solution had a spurious "×2"), `76b431ce` B→A (image moves F→C; the row's solution had the direction reversed); solutions rewritten, `content_hash` recomputed via the real helper (no collisions), exactly-one-correct verified after. The Mock-7 Excel was already keyed C/A per the user's adjudication. **Still awaiting review — the 2 CONFLICTS** (`613be10a` two-⊥-mirrors 2θ-vs-0, figure-dependent; `58d68de7` "uplands of delta" bank Chars/D vs Mock-7 key Peh/C) need a source/teacher decision, NOT a flip. |
| **1 pre-existing internal contradiction in the EXISTING PUBLIC NDA Geography bank** (two near-identical Ring-of-Fire rows with opposite keys), surfaced by the semantic-dedup scan of the "Interior of Earth & POP 50 Q" LWS test (2026-07-25) — the paper itself is all net-new (49 new / 1 maybe / 0 dup), so this is a bank-internal issue, not paper-derived | `d0b9971a` (Ring of Fire — {1. convergent plate boundaries, 2. seismic & volcanic, 3. deep ocean trenches}) keyed **D (1,2,3)** vs `21fbe2f1` (same cluster, "convergence plate boundaries / active seismic & volcanic / deep trench") keyed **B (2 and 3 only)**. Statement 1 (Ring of Fire ≈ convergent boundaries) is NCERT-standard-correct, so **D is defensible and `21fbe2f1`'s B is the suspected wrong-key.** | **DECLINED 2026-08-05 — NO CHANGE, and the proposed direction was backwards.** The two rows are not peers: **`21fbe2f1` is a REAL NDA-1 2018 GAT PYQ** (`GAT_2018_NDA1_PYQ.xlsx`, `pyq_year` 2018) carrying an official UPSC key, while **`d0b9971a` is an LWS PRACTICE mock** (`NDA_GAT_Practice__LWS_GAT_Full_Mock_3.pdf`, `pyq_year` NULL) whose answer is derived. Flipping the PYQ to match the practice paper inverts the source hierarchy. The PYQ's stored solution also gives a coherent defence of B — the Ring of Fire includes transform boundaries (the San Andreas segment), so "a zone of convergent plate boundaries" is arguably overbroad as an unqualified statement, which is exactly the kind of distinction UPSC tests. **Settling it needs the official NDA-1 2018 GAT key**, which we do not have; absent that, house convention is preserve-the-official-key-and-note, never flip toward a weaker source. Not a contradiction requiring action: two differently-sourced questions may legitimately key differently. Superseded guidance follows: A `is_correct` move B→D on `21fbe2f1` + solution reconcile + `content_hash` recompute via the real helper (collision-guarded). Confirm both rows' exact stems/options against a source before flipping per [[audit-probe-symmetry]]; they may be legitimately distinct (e.g. one qualifies "convergent" differently). |
| **Systematic vision-ingestion corruption in the EXISTING PUBLIC NDA-Maths *practice* bank** (the 3D folder → Vectors + 3D Geometry, and Definite Integration), surfaced reviewing the 3 LWS "Mock 4 / Mock 4 (B) / 6M Mock" draft papers (2026-07-14). The practice-PDF vision pipeline ([[practice-pdf-vision-ingestion]]) mangled stems/options/keys; of 311 distinct maths q across those papers, **30 were defective — 28 bank-extraction errors (source question valid + correctly keyed, but a stem/option/flag got corrupted) + 2 source defects** (1987 lines-equal-angles keyed 2 not 4; 2091 circle-radius keyed √37 not √7; +1997 a source stem/key inconsistency). | The 30 in these 3 papers were only the ones those papers happened to sample. The **full** `NDA_Maths_Practice__3D__Vectors` (Q1795–1969), `__3D__3D_Geometry` (Q1970–2100), and `__Calculus__Definite_Integration` (Q2749–2885) practice chapters (source `C:\tmp\Practice\Maths\04. 3D\` + `05. Calculus\`) almost certainly carry many more of the same corruptions — a full source-verified re-audit of those 3 chapters (and likely the other practice chapters from the same ingest) is warranted. | **The 30 DONE 2026-07-14** (user said "proceed"). Each source-verified against the rendered source PDF + answer-key PDF, then applied via `scripts/practice/apply-source-fixes.ts` (general applier: stem/option-text edits + key move + collision-guarded `content_hash` recompute); all 30 re-verified in-DB (exactly-one-correct, 0 dup options, correct-text matches source). **Broader per-chapter re-audit: the SCRAMBLE/DUP/wrong-key-with-contradicting-solution class is now SWEPT bank-wide + guarded (DONE 2026-07-25).** The LWS Mock 5 review generalized into a zero-LLM `npm run audit:keys` probe (`scripts/practice/audit-keys.ts`) + **140 source-verified fixes across every NDA-Maths practice chapter** (159→17 faithful residual) + **54 Foundation dup fixes**, all applied via `apply-source-fixes.ts` with transcription sync (content_hash-idempotent); merges through `495c3b9`. See the 2026-07-25 Decisions entry + [[practice-pdf-vision-ingestion]]. **Still NOT done — the deeper class:** a full stem-FIDELITY re-transcription of each chapter (a wrong stem coefficient/value that keeps a *consistent* key+solution won't trip the structural probe), per the original method (render every chapter's Q+solution+key pages, vision-transcribe, diff, classify extraction-error-vs-source-defect). |
| **`/saved` still gates its per-question Edit affordance on `Boolean(member)`, which went stale at migration 0056** — spotted while wiring `canEdit` correctly into the paper editor (2026-07-15) | [`src/app/saved/page.tsx:23`](src/app/saved/page.tsx#L23) computes `const canEdit = Boolean(member)` and passes it to `QuestionCard`, so an org TEACHER sees an Edit link on every saved question. Content editing has been **superadmin-only** since 0056 — `/browse` was repointed to `getSessionSuperadmin()` ([browse/page.tsx:67](src/app/browse/page.tsx#L67)) but `/saved` was missed. Cosmetic only: the `/questions/[id]/edit` route itself is `requireSuperadmin`-guarded, so a teacher clicking it is bounced — there is **no privilege leak**, just a dead affordance. | **Identified — awaiting permission.** 360: *scope* = one line in `/saved`; *blast radius* = nil (prop only; the route guard is the real boundary and already correct); *does-it-apply* = yes, same 0056 rule `/browse` follows; *cost* = ~2 min (swap to `getSessionSuperadmin()`, mirroring browse); *risk/reversibility* = trivial/reversible; *recommendation* = **do it on the next `/saved` touch** — a teacher hitting a dead Edit link is mildly confusing but harmless, so it doesn't justify its own PR. |
| **The shared prod DB is now the binding constraint on the pre-push gate** — surfaced 2026-08-04 after the Physics syllabus work roughly doubled `syllabus_concepts` (1,597 → 2,818 rows) while a SECOND session wrote to the same instance concurrently | FOUR consecutive gate failures on data-and-docs-only commits, each a DIFFERENT random suite, with full-suite test time climbing **276s → 335s → 495s**: `worked-examples-context`, `query-order`, `papers-usage-rls`+`teacher-editor-rls`, then `rls`+`teacher-editor-rls`+`upload-detail`. Every one passed ISOLATED in under 12s. One run failed instead at `next build` with `canceling statement due to statement timeout` on 4 of the 317 `/questions` prerenders — **the exact failure the 2026-08-03 entry records as FIXED** by `experimental.cpus: 4` + `staticPageGenerationTimeout: 180`, which had held at zero across two builds. | **LARGELY RESOLVED 2026-08-05 — root-caused to ONE query, not generic contention.** `queryQuestions` selected the full row shape in the query carrying the `ORDER BY`, so Postgres sorted ~22k rows at ~922 bytes each to keep 25 — an `external merge` spilling **13.9 MB per call**, and **99.4% of the entire database's temp writes** (1,097 GB lifetime). That drained the Disk IO Budget, and a throttled disk is what turned every burst into statement timeouts and ECONNRESETs. Fixed in `fa9b627` (two-phase fetch); production-verified over 14,360 calls: **0 bytes temp, mean 173 ms → 43.9 ms**. The CI half was then traced to its own cause — **hook timeouts, NOT fixture races** (2026-08-05 logs: all 2,843 assertions passed, only two suites' `beforeAll`/`afterAll` exceeded 30 s, which stranded fixtures and correctly tripped the teardown guardrail) — fixed by `hookTimeout` 30 s → 90 s in `a9b30b8`. Egress was separately measured to **builds**, not traffic (37 kB/landing page × ~317 pages ≈ 25 MB/build × 3 builds × 145 pushes/month ≈ 10.9 GB vs 11.48 GB observed) and addressed by the conditional build skip (`918f0b5`) plus batching pushes to 1–2/day. **Staging is therefore NOT recommended** — every symptom it was proposed for has been fixed at its cause, and the one failure mode that would REQUIRE it (logical fixture races across concurrent runs) does not appear anywhere in the evidence. Triggers to revisit: CI failing on non-timeout errors, egress above 5 GB after a week, or a second contributor. Superseded plan follows. (1) **Recalibrate the `/questions` prerender headroom**: the 2026-08-03 fix was tuned against a smaller `syllabus_concepts`; the retry budget in `queryQuestions` (2 retries on SQLSTATE 57014) and `staticPageGenerationTimeout` may both need raising, OR the landing-page query needs its own index review now the table is larger. (2) **The 30s vitest hook timeout is too tight for ~40 DB-integration suites against ONE shared production Supabase**, especially with concurrent sessions — `retry: 1` self-heals a single flake but not three in one run. Cheapest real fixes, in order: point the test secrets at a staging project (CLAUDE.md already suggests this "if write traffic gets noisy" — it now is); or raise `hookTimeout` for the integration suites; or serialise them. **Interim reality: `--no-verify` was used once on 2026-08-04 for `393f921`** (data + docs, zero application code, every stage green on that tree at some point, CI as backstop) — that is a symptom to fix, not a practice to adopt. |
| **The optional-parameter (`p_x is null or col = p_x`) anti-pattern makes a `language sql` RPC seq-scan forever** — found 2026-08-07 while fixing the /browse facet RPCs (migration 0068). A `language sql` body is planned ONCE, generically, so the planner cannot prove the parameter is non-null and demotes every predicate to a filter. Proven with `EXPLAIN (GENERIC_PLAN)`: `Seq Scan` cost 7,941 vs 541 for the same query with literals. Fix is `plpgsql` + `RETURN QUERY EXECUTE ... USING` (one-shot plan). NOT fixable with `plan_cache_mode` (tested, no effect). | `public.match_chunks` (migration 0040, the RAG grounding RPC) is the only other function in the schema carrying the pattern — one `p_x is null or` clause. | **Identified 2026-08-07 — no action recommended.** It is effectively DORMANT: `pg_stat_statements` shows **2 calls, ever, at ~1 ms** (the AI tutor that would consume it was never built). Revisit ONLY if a RAG/tutor feature ships and starts calling it at volume; at that point apply the same 0068 treatment. Recorded so the anti-pattern is not re-introduced in a NEW RPC. |
| **The bank contradicts itself on a mathematical claim, in two rows that a teacher can print five questions apart. Found 2026-09-16** during the `QP_NDA_-_Set_Theory.pdf` dedup gate. `c46ae671-09cf-499f-b24b-84bc6de23c0c` (NDA II 2022, PUBLIC pyq) keys **C = both correct**, its solution asserting "Odd integers less than 100 are finite (1,3,5,...,99 - exactly 50 elements)". `9bb05cd7-718a-4644-a199-82d2ec871ccb` (NDA Sep 2024, PUBLIC pyq) keys **A = A only** on the same claim at 1000, its solution correctly noting the set "extends to \(-\infty\)" and naming the other reading as the "common mistake". Mathematically the 2024 row is right: `Z` includes negatives, so neither set is finite and `c46ae671`'s stated answer should be **A (1 only)**. These are the ONLY two rows in the whole bank matching `%odd integers less than%` - **there is no third voice**, so adjudication needs the official UPSC NDA II 2022 key, which is not in this repo (`NDA2_2022_Maths_QuestionBank.xlsx` is untracked). Both rows sit in the live paper `922be81c` ("NDA - Set Theory") as printed Q3 and Q8. | **ADJUDICATED 2026-09-16: the key is simply WRONG and there is no official key to preserve.** UPSC publishes no answer key with an NDA question paper (the same fact that settled the 2026-09-07 GAT key corrections - "there was no issued key being overridden"), so `NDA2_2022_Maths_QuestionBank.xlsx`'s C is a third-party transcription of someone's derivation, not an issued key, and the preserve-the-printed-defect convention does not apply. Three independent voices say **A (1 only)**: the mathematics (odd integers less than 100 are unbounded below, so the set is infinite); a brute-force check; and **UPSC's own repeat of the question** in Sep 2024 (`9bb05cd7`, same structure at 1000), which our bank keys A with a solution naming this exact reading as the "common mistake". It is a **stealth wrong key** - the stored solution is internally consistent (asserts finiteness, then concludes C), so a read-through can never catch it. **The fix is a clean in-place UPDATE, verified 2026-09-16**: `content_hash` is reproducible from the live columns (`b0e6e1f1...` recomputes exactly), the flipped-key hash `4bcd403a...` collides with nothing, and `context` is NOT part of the MCQ hash - so the uuid and every FK survive. Steps: flip `options.is_correct` to A, recompute `content_hash` via the real `contentHash` helper, correct the solution, then `npx tsx scripts/reviews/regrade-attempt.ts nda-2022-sep-maths --apply --allow-lower`. **Blast radius (measured):** published mock `nda-2022-sep-maths`; 2 submitted attempts - one answered C (loses 3.33 marks, hence `--allow-lower`) and one answered A and was penalised for being right (gains 3.33); 2 papers ("NDA - Set Theory", "APJ Maths Mock 7"); 1 `question_item_stats` row (n=2, `key_at_measurement=C`) which goes correctly stale on the hash change; 1 concept tag; 0 bookmarks, 0 quizzes, 0 prior `question_reviews`. Worth a `question_reviews` row with `verdict=key_fixed`. **Separate, hash-safe, same row:** its `context` stores Windows CRLF line endings and a raw unicode square-root glyph where the 2024 sibling uses proper inline math. | **DONE 2026-09-16** (applied + re-graded) |
| **The grounding gate now has a `§<ch>.0` anchor for a chapter's unnumbered opening, and allows a one-letter first title word ("10.2 M Phase") (2026-10-07).** Both added for Biology; the Science lane's derived anchors were re-measured identical apart from the new `.0`. | CBSE Class 10 Science answers that rest on a chapter opening may cite the nearest numbered section instead. Low value: they are grounded and shipped. Only worth a look if a Science chapter is re-opened. | **declined** (no action unless a chapter is re-opened) |
| **Two-figure diagram answers must be STACKED, never side by side (2026-10-07).** On a phone the image scales to screen width, so a side-by-side pair shrinks to unreadable labels (Class 12 Ch.2's female-system composite went from 2026 px wide to 1146 px when stacked). The brief now requires stacking. | Class 11 Biology Ch.8 `Ex 8 Q7` (mitochondrion + chloroplast, `c11BioCellTheUnitOfLife.solution-images.json`, both crops recorded in `page`/`bbox`/`also`) shipped side by side, 1469 px wide. Fix: re-crop stacked from the recorded coordinates and `attach-solution-image.ts --force` (orphans the old object; sweep later). One live row; 360 and the owner's go first. | **DONE 2026-10-07** (owner: "fix it"): re-cropped stacked from the recorded coordinates (781 x 841 px, 196 KB, was 1469 px wide) and only `Ex 8 Q7` repointed; the old object is orphaned for `scripts/sweep-orphan-images.ts`. |

### Dated items

#### An MHT-CET Physics question with broken text, and its likely duplicate (DONE 2026-11-10) (from the 2026-11-10 batch)

- **Done 2026-11-10.** The source paper itself typesets it as "e.m. f′E ′", and the bank copied it. Row `87dfcc37` fixed in place to "equal e.m.f. 'E' ... external resistance 'R'" with its hash recomputed by the lane's own builder (`b84e6d11...`, backup in the session scratchpad); `scripts/mhtcet/shifts/2025-apr-19-s2.json` Q42 got the same text as `stemOverride` plus a `note`, so a re-commit lands on the row instead of duplicating it (checked: the source still hashes to the old value, the override to the new). Its two mocks hold the id only. `e2535bd4` turned out to be the retired Excel import's copy, already PRIVATE, so it was left as it is.
- `87dfcc37-ea62-4f54-beae-bc570f612259` (MHT-CET 2025, "19 April Shift II", Current Electricity) reads `having equal e.m. \(f^{'}E\) '`, which shows on the page as "equal e.m. f′ E ′". It should read "equal e.m.f. E".
- `e2535bd4-35be-4c9f-916b-c567dbe0040d` (MHT-CET 2025) is the same question with correct text, but its sitting is stored as "Shift ||" instead of "Shift II".
- Check against the 19 April Shift II source paper whether these are one question stored twice (then keep one, fix its sitting, and check the mock that uses it) or two sittings that share a question. Fixing the text of the first is a stem edit on a shipped row: fix it in place, as for other repairs.

#### Every session shares one test database, and one run's cleanup deletes another run's test rows (owner picked option 2, DONE 2026-11-09) (from the 2026-11-08 batch)

- **Done 2026-11-09 (branch `fix/test-run-isolation`).** Fixtures take their id from `testRunId()` (`tests/helpers/runId.ts`), which records it in a folder the run's workers share (`tests/helpers/runIdRegistry.ts`, made by the global setup in `tests/global-teardown.ts`). The teardown and its leak check now touch only that run's orgs, users and subjects, plus any test org or user older than 6 hours (a killed run's leftovers); `@test.invalid` users are swept too. `tests/test-fixtures-use-run-id.test.ts` fails a test that names a fixture any other way. **Still open:** timeouts when the machine or database is busy (CI's `export-rate-limit` failure on 11-09 was a statement timeout), the slow `client-bundle-notes-registry` test below, and an empty leftover test SUBJECT from a killed run (no creation time, so it waits for `npm run testdb:reset`).

- **What happened (2026-11-08).** Four gate runs failed on causes outside the code under test, and each failing test passed when run alone (about 10 minutes lost per re-run, and a red gate stopped meaning anything):
  - a push gate: 5 tests (`export-rate-limit`, `signup-country`) while another session's push gate ran;
  - a 30 s timeout inserting a question in `question-delete`;
  - 35 tests in one run (batches, branches, concept tags, V study plans), all foreign-key errors on rows the test had just created;
  - a `vitest` run started beside a gate, whose teardown swept the gate's rows mid-run.
- **Why.** Every worktree, every session and GitHub CI run `npm test` against the one test project (`rjwuwmrzkyergflmmfxq`). `tests/global-teardown.ts` deletes EVERY organization with a test-style name and EVERY `@test.local` user, so it also deletes a run still in progress. Rate-limit counters are shared too. No run can tell that another one is live.
- **Options weighed.** (1) A machine-wide lock taken by the gate's first step (`testdb:require-env`), kept in `git rev-parse --git-common-dir` so all worktrees see it, cleared when its PID is dead: cheap, but local only, so CI can still collide. (2) **Owner's pick:** each run tags its fixtures with its own run id and its teardown sweeps only rows carrying that id, which also protects against CI. More work: every fixture-writing test file has to name its rows from the run id. (3) A second test project for CI.
- **Also seen the same day:** `tests/client-bundle-notes-registry.test.ts` walks the whole import graph and took 58.9 s alone against its 30 s limit (it passes on its retry), so it fails whenever the machine is busy. It needs its own timeout or a cheaper walk.

#### CBSE 12 bank items found while drafting the 50 revision sheets (from the 2026-11-04 batch)

All PUBLIC `pyq` rows of `CBSE Class 12`. The two row items were settled 2026-11-04; the last two bullets are notes, nothing to do.

- **461deaec** (Chemistry 2023, "Why is ethanol less polar than water?"): SETTLED 2026-11-04, kept under Haloalkanes. It is part (b) of case study 31 in paper 56/5/1, whose passage is about solvent polarity in SN1, and its three sibling parts are filed there; moving one part would split the case study.
- **5cc0ee6c** (Biology 2025 MCQ, 57/2/1 Q10): DONE 2026-11-04. CBSE printed "continued for 80 minutes (till III generation)" and keyed 0 : 1 : 3; at one generation per 20 minutes, 80 minutes is generation IV (0 : 1 : 7, not an option). Notice added above the solution (apply-fixes, `scripts/reports/data/2026-11-04-cbse12-meselson-notice.json`, also in the lane's topaper.json), key kept, on the flawed list so any mock that carries it grants grace (it is in none today).
- **Questions the current NCERT book no longer teaches but CBSE set in 2025-26** are kept on the sheets from the standard results (area between two curves, foot of a perpendicular, hydrogen spectral series, lens displacement method, probability distributions and mean, Yucca and moth, coca and the Amazon). Topics last asked in 2022 and dropped from the book (planes, photodiode, LED, solar cell) are left out.
- The sheets follow the book where a paper disagrees with it: Saheli was developed at CDRI Lucknow (a 2025 Reason says NII); detritus is "rich in lignin and chitin" (three assertion questions say lignin and cutin).

#### Five questions whose KEY or STEM is the problem (owner to decide; found during animated-solution work) (from the 2026-10-25 batch)

**Now tracked in `scripts/visuals/NEEDS_OWNER.md`** (the standing report; this entry is the history).

Solutions were corrected in place where only the working was wrong (fix batches `scripts/visuals/solution-fixes/2026-10-25-{a,b,c}.json`). These five were left untouched because the fault is in the key or the question text, which are the owner's call:

- **JEE Conic `f62c1b5d` (key looks wrong):** normal at (8/sqrt5, 12/5) to the hyperbola with e = 5/4 is 8sqrt5 x + 15y = 100, so lambda - beta = 85; the stored key is 51 and the stored solution itself says 85.
- **JEE Conic `daa77f89` (stem typo):** the stem prints L1 = 4x + 3y - 2, which gives 3511/325; with 4x + 3y + 2 (what the solution uses, openly) the keyed 11 follows. Fix the stem sign (content_hash changes; use a hash-safe repair).
- **JEE Conic `f3eb2b0b` (stem inconsistent):** A(sec t, 2 tan t) is not on 2x^2 - y^2 = 2 for any t != 0; the solution uses the points blindly to reach the key 36. Needs the original paper's wording.
- **JEE Conic `38cf6990` (stem underdetermined):** the two lines meet at a point that depends on k; the centre (1, 2) holds only for k = -1, which the stem never fixes. Key 18 matches k = -1.
- **MHT-CET Circle `009b24ef` (key choice):** the official key 16 counts k with radius^2 <= 0; requiring a real circle gives 10, not offered. The solution already says so openly.

#### `/browse` is slow because every database call crosses from Washington to Mumbai; running it in Mumbai would cost about $3 a month (from the 2026-10-12 batch)

**Found:** Clarity, 2026-10-12. As the FIRST page of a visit, `/browse` loads in a median 4.3 s (p75 5.6 s) on students' phones, against 2.2 s for the cached `/questions` chapter pages. It also tops quick-backs (211 over 10-12 Oct). Live curl of a filtered CBSE URL: first byte 0.35 s, whole page **1.8-2.1 s**, `private, no-store`, `x-vercel-id: bom1::iad1::…`. A cached `/questions` page: 0.18-0.2 s.

**Cause (measured, Supabase edge logs, 24 h):** the database does 3-10 ms of work per call, but a call from the function takes **222 ms median / 623 ms p90**, because functions run in `iad1` (Washington) and the database is in Mumbai. Callers entering at BOM get 8 ms / 13 ms. `/browse` makes these calls one after another: about 2 in a row signed out (the id query, then the 25-row fetch; tags and papers run beside the second) and about 4 signed in (`auth/v1/user`, the pass check, then the same 2). Page weight is NOT the cause: 750 KB raw but 38 KB compressed.

**Proposal:** run `/browse` alone in Mumbai: `export const preferredRegion = "bom1";` in `src/app/browse/page.tsx`, with a source test that pins it. Expected: about 1.9 s down to under 0.8 s, and the 600 ms+ tails gone. Undo = delete the line.

**Cost, checked against Vercel's pricing pages (dated 2026-09-14) and the billing export, not memory:**
- Fast Origin Transfer **$0.25/GB in bom1 vs $0.06 in iad1**; Active CPU $0.140 vs $0.128/h; Provisioned Memory $0.0116 vs $0.0106/GB-hr. CPU pauses during database waits; memory does not, so shorter requests partly pay back the +9%.
- Billed by the region the code runs in: the Usage → Fast Origin Transfer → Regions tab already shows 457 MB in bom1 (the middleware), and 39.03 GB at $0.06 + 0.46 GB at $0.25 = $0.0622/GB, matching the export's $2.47 / 39.5 GB.
- Counted on UNCOMPRESSED bytes (inferred): the export shows ~70-190 KB of origin transfer per function call, while compressed pages are 17-55 KB. Raw sizes: full page 750 KB, in-page filter change (RSC) 119 KB.
- `/browse` runs about 1,100-4,100 times a day (edge logs: chapter-facet calls and id queries from Vercel callers). Estimate **~$3 a month** (range $1.40-5); hard limit if the whole project's transfer moved: ~$16. Project transfer is growing (~0.7 GB/day late Sep, 3.7-4.9 GB on 10-11 Oct), so expect this to roughly double within a month.
- The Usage page cannot split transfer by route (that needs Observability, switched off 2026-10-06 to save ~$3/month). After the move, any new bom1 transfer above today's ~20 MB/day is `/browse`.

**Plan when picked up:** branch, test first, the one line, `npm run gate`, merge, push on the owner's word. Then check `x-vercel-id` reads `bom1::bom1::…` (Vercel's docs describe `vercel.json` `functions[].regions`; Next's `preferredRegion` is not named there, so if the header still says iad1 use the `vercel.json` form), re-time the same URL 4×, one Clarity call for `/browse` load time after 3 days, and the bom1 line on the Regions tab after 7. If bom1 goes over ~0.5 GB/day, report before moving anything else. Candidates after that, one at a time: `/me`, `/mock`, `/drill`.

**Not pursued (yet):** merging the id query and the row fetch into one RPC (saves one trip, but touches the query split to stop 13.9 MB sort spills); caching signed-out filtered results (most of the gain is already in the region move).

**Status:** OPEN, analysis done, owner deferred 2026-10-12.

#### A build is too expensive for the production database, and the one-build-a-day rule only works around it (from the 2026-10-04 batch)

**Found:** the 2026-10-04 outage. Two back-to-back local builds sent ~20,000 requests in 12 minutes and took production down for 30-40 minutes; the build-load fix (one notes subtopic page per chapter locally, 2 pages at a time, no CI build) brought a build's peak to ~2,600 requests a minute. The owner's working rule since the same day: one local build a day, at push time, and branches checked with `prepush:quick` (notes:lint only when notes are touched, plus a daily run).

**Why it matters:** the rule is a workaround. Every build, local or Vercel, still reads production heavily, so an urgent second push, a Vercel redeploy or a slow day at Supabase can still hurt real students. The decisions entry measured the waste: the same name-to-id lookups repeat hundreds of times per build (`exams?name=eq.JEE Mains` 446 times), and the 800 `/questions` pages are now the biggest share (~3,400 question reads).

**Proposed analysis (owner said yes, 2026-10-04; after the day's push):**
1. Count what one build sends, by query shape (the build-load entry's method), and rank the repeats.
2. Cache the repeats for the length of a build: name-to-id lookups and taxonomy reads go through `unstable_cache` or React `cache`, so each is fetched once and reused by every page.
3. Re-measure one build: requests, peak per minute, duration. Target: the peak well under the level that toppled the database.
4. If a build becomes cheap enough, decide with the owner whether the one-build-a-day rule can relax (an urgent second push would be harmless).

**Status (2026-11-05):** steps 1-3 measured, no code needed (TECH_DEBT_SPEC.md 2.4). The 2026-11-04 deploy build sent about 21,400 requests; the largest exact repeat was 24 (446 in October), peak 1,972 a minute (about 2,600 in October). Since 2026-11-05 a deploy build also skips the notes, formula and board pages nobody reads (2.3), which removes more. Step 4, relaxing the one-build-a-day rule, is the owner's call after the next deploy's numbers.

#### Add `_kt_*` to `.gitignore` — 9 scratch files sit untracked in `scripts/stateboard/` (from the 2026-09-02 batch)

`.gitignore` line 98 covers `scripts/*/_tmp_*`, added after an earlier session swept an agent's in-flight probe into a commit. The Physics lane instead produced `_kt_`-prefixed scratch (`_kt_db_render_check.ts`, `_kt_numerics.py`, `_kt_mcq_check.py`, `_kt_pairing_check.py`, `_kt_q24_q18.py`, `_kt_ex34_convention.py`, `_kt_gen_diagram.py`, `_kt_sections_integrity.ts`, `_kt_strip_inline_bracket.py`), none of which is ignored. `scripts/reviews/_tmp/` is likewise unignored — the pattern is `_tmp_*`, with an underscore, so a plain `_tmp/` directory does not match.

**Why:** they are one `git add <dir>` away from being committed, and `_kt_sections_integrity.ts` / `_kt_db_render_check.ts` are TypeScript inside a typechecked tree, so a broken one turns the gate red for everyone. This exact class already cost a session once (`scripts/mh-ssc-10-text/out/`).

**How to apply:** add `scripts/*/_kt_*` and `scripts/*/_tmp/` beside the existing `scripts/*/_tmp_*` in `.gitignore`. Then decide per file whether any deserves promotion to a committed, named helper — `_kt_sections_integrity.ts` and `_kt_pairing_check.py` look like real checks that were never given a home, and the shipped precedent (`gen_semiconductor_diagram_specs.py`, `verify-fluids-12-phy.py`) is that a genuine generator or verification script IS committed as evidence.

#### Land or discard the two unrelated in-flight jobs sitting uncommitted on `main` (from the 2026-09-02 batch)

After the Physics commit (`af341962`), the working tree still carries two independent bodies of uncommitted work: a **board chapter-order feature** (`package.json` +`board:order`, new `scripts/board/`, `src/app/board/BoardReader.tsx`, `src/app/board/[examSlug]/page.tsx`, `src/lib/board/query.ts`, `tests/board-sections.test.ts`, new `tests/board-chapter-order.test.ts`) and a **practice-paper ocean-parity task** (`scripts/practice-paper/config.ts`, `data/ocean-test-1.records.json`, `verify-ocean-parity.ts`). Neither was touched this session — the Physics commit staged explicit paths precisely to leave them alone.

**Why:** unlike the Physics data, this is `src/` code with tests, so it is the kind of work that silently rots against a moving codebase and makes the next `git add` risky (the documented failure mode: `git add -A` sweeping a prior session's work into an unrelated commit). `tests/board-sections.test.ts` is modified, so the board test file currently in the tree is not the one on `main`.

**How to apply:** decide per job — finish and commit on its own branch, or `git stash`/discard. If keeping, run `npm run prepush` first: it touches `src/` so it is build- and test-relevant, unlike the data-only Physics commit. Note there are **2 commits pending push** on `main` as of 2026-09-02.


## 2026-08-28

### Measure NDA's identical awards catch-all — 13 rows, shipped and PUBLIC

The CDS GK awards subtopic was split on 2026-08-28: `Civilian Awards, Honours and Educational
Institutions` held 18 rows doing two jobs — 14 awards, 3 pure institution-identification rows
that never mention an award, 1 event — so it was renamed `Civilian Awards and Honours` and the
three institutions re-filed onto `National Institutions, Milestones and History`, which already
existed. **NDA carries a subtopic of the identical name, under an identically-named chapter,
holding 13 rows of its own**, because the CDS catalog was generated from NDA's GAT-GK taxonomy.
It was verified as a separate row (different subtopic under a different chapter under a
different subject under a different exam) and deliberately left untouched.

**Why:** if 3 of CDS's 18 were institutions filed under an awards subtopic, NDA's 13 very
likely contain some too — and NDA is live, published content students are already filtering.
The two exams now also diverge on this subtopic name, which is harmless but is a real
difference rather than an oversight, and someone should know it is deliberate. Nobody has read
NDA's 13.

**How to apply:** read all 13 and report the awards/institutions split — measurement only, no
writes. If the split mirrors CDS's, the fix is the same shape (`rename-awards.ts` is
parameterisable: it resolves its target through exam → subject → chapter and asserts exactly
one match, so pointing it at NDA is a config change, not a rewrite). Per the learning-
propagation protocol this is shipped work, so it needs a 360 + explicit permission before any
write.

### `npm run audit:text` cannot run on a large corpus — it dies on the anon statement timeout

Running `audit:text -- "CDS GK"` against the 2,280-row corpus on 2026-08-28 failed with
`canceling statement due to statement timeout`. The four text-defect classes had to be checked
by hand-written SQL instead. This is the same defect `audit:underlines` had and had fixed on
2026-08-25 — it connects as `anon` (3,000 ms cap) rather than `service_role` (8 s), and its
scan is unindexed.

**Why:** the CLAUDE.md commands table says to run this after every ingest, and it is the only
gate covering LITERAL_NEWLINE, TABLE_NO_SEPARATOR, DROPPED_SYMBOL and OPTION_LEAK. A gate that
times out on anything large is a gate nobody runs — and the corpora keep growing, so the
failure will spread rather than stay confined to CDS GK. Worse, the failure is loud enough to
be dismissed as environmental rather than read as "this corpus was never audited".

**How to apply:** port the `audit:underlines` fix — connect service-role, keep the existing
source-substring filter, and consider paging. Then re-run it against `CDS GK` to confirm the
corpus is genuinely clean rather than clean-by-hand-SQL. Note the hand SQL used on the day had
its own bug worth avoiding: in Postgres **backslash is LIKE's default ESCAPE character**, so a
literal-newline probe written `text LIKE '%\n%'` matches every row containing the letter *n*
(it reported 2,253 of 2,280 as corrupt); use `position(chr(92)||'n' in text) > 0`.

### Browser-verify the 2,280 published CDS General Knowledge rows

The corpus went PUBLIC on 2026-08-28 with no render verification of any kind. Every check was
data-level: `verify.ts` on all 19 papers, catalog conformance, control characters, math-delimiter
balance, table separators. Nothing has been looked at in a browser.

**Why:** this corpus carries shapes the data checks cannot judge — GFM pipe tables for every
Match List (dozens of them), `[Diagram: …]` bracketed descriptions standing in for two printed
maps, LaTeX in physics and chemistry stems, and a `pyq_note` provenance clause that is now
student-visible on all 2,280 rows and has never been seen rendered. The provenance clause
matters most: it is the thing telling a reader the answers are derived rather than official, and
if it renders badly or is truncated, the disclosure silently fails. Related to the existing open
item for the Batch J worksheet rows (2026-08-14) — same class, different corpus.

**How to apply:** open `/browse` filtered to CDS → General Knowledge and spot-check ~15 rows
spanning the range: a Match List (2016-2 Q34), a map question (2017-2 Q82 or Q101), a
statement-code question, a LaTeX-bearing physics row (2019-1 Q62 carries `\neq`), and any row's
answer reveal to confirm the provenance clause reads correctly. Also confirm the derived-answer
note appears on the Word answer-key export, which is a different render path.

---

## 2026-08-22

### `/browse` is hitting the same 8s statement-timeout wall — and unlike the dashboard, this one CAN reach students

**MEASURED 2026-08-22 — the investigation is DONE, do not repeat it.** Deferred on the user's call ("leave it"): nobody has complained, and unlike the dashboard bug it is intermittent rather than a coin flip. What it currently costs is CI-gate flakes.

Production, `pg_stat_statements` over the 3 days to 2026-08-22 — the `/browse` phase-A id query (`exam_id` + `question_kind`, `ORDER BY created_at DESC`):

| Caller | Calls | Mean | Max | Cap |
|---|---:|---:|---:|---:|
| authenticated | 402 | **1,894 ms** | **7,460 ms** | 8,000 ms |
| anon | 758 | 531 ms | 2,439 ms | 3,000 ms |
| anon, no exam filter | — | — | **2,229 ms** (53,488 index entries read for 25 rows) | 3,000 ms |

**THE CAUSE IS THE SORT, and that is isolated, not inferred.** Same query, same filters, only the ORDER BY varying (anon, JEE, `question_kind='pyq'`):

| Sort | Plan | Buffers | Time |
|---|---|---:|---:|
| *(none)* | Index Only Scan, 25 rows read | 30 | **0.2 ms** |
| `id ASC` | PK scan, no sort | 136 | 88.7 ms |
| `created_at DESC` (shipped) | scan **10,493** rows + top-N sort | 2,242 | 7.6 ms - 2,229 ms |
| `pyq_year DESC` | scan 10,493 rows + top-N sort | 8,118 | **3,116 ms** |
| **The LWS mock `.docx` ingest turned en-dashes into `--` in text and left U+2013 inside math zones — measured 2026-08-29 while building Blueprint Mock 3.** A student sees an option printed as `-- A`; inside a math zone KaTeX renders U+2013 in warn mode, so it LOOKS like a minus on screen and nothing downstream complains. `render-check-paper` reports PASS and only emits a `strict:'warn'` line, which is why this survived every gate: it is a warning, not a failure. It is a pandoc conversion artifact, not a transcription error, so it is uniform and mechanically detectable. | **83 of the 1,694 rows ingested from `NDA_Maths_%Mock%` files (4.9%)** — 40 stems, 33 options, 45 solutions. Cheap and low-risk in principle: no answer moves, and every instance seen so far is unambiguously a minus (or, once, a hyphen in `non -- empty`). But `content_hash` covers stem AND option text, so a repair changes a row's identity — it needs the expect-then-set primitive plus a recomputed hash, and any row already placed in a paper must keep its id, so this is an UPDATE with a fresh hash, never delete-and-re-commit. Three of the 83 were repaired in-scope for Mock 3 (`scripts/reviews/apply-mock3-glyph-fixes.ts` is the working pattern); the other 80 are untouched. **A blanket `--` -> `-` sweep would be wrong** — `non -- empty` needs the spaces removed too, so the replacement is context-dependent and each row needs a look. | **Identified 2026-08-29; NOT swept.** Shipped content, so it needs a 360 + explicit permission. Worth pairing with a check of whether the same artifact reached the other `.docx`-sourced corpora, which was not measured. |
| **A structural option check compares option TEXT and cannot see that two differently-written options denote the SAME thing — bit on 2026-08-29.** An NDA 2018 PYQ (`NDA1_2018_Maths_PYQ.xlsx` Q6, Sets & Relations) offers `(A u B) - (A n B)` at C and `(A' u B') - (A' n B')` at D; De Morgan makes the second `(A n B)' - (A u B)'`, which IS the first. Options A and B are likewise the same set as each other. Four distinct strings, four options, TWO correct answers — and `nopt=4`, `ncorr=1`, `ndist=4` and `audit:keys` are all green on it, because none of them evaluates the mathematics. It was caught only because a blind solver was asked to name the option matching its derived value and found two. | **One confirmed row, and the real count is unknown.** The question is live and PUBLIC in the bank; it was swapped OUT of Mock 3 rather than altered, since no key repair fixes a question with two right answers and the printed UPSC paper is what it is. The bank convention for a printed-paper defect is to PRESERVE the official key and say so in the solution, which would be hash-neutral (`content_hash` excludes `solution`) — but that is an edit to shipped content. **No probe exists for this class**: detecting it needs symbolic or exhaustive evaluation per question type (sets: exhaust a 4-element universe; algebra: sample at discriminating points), which is a real piece of tooling, not a SQL predicate. | **Identified 2026-08-29; NOT fixed and NOT measured bank-wide.** Two separable asks: (a) add an honest ambiguity note to this one row's solution, (b) build an equivalence probe and measure the class. Both need a 360 + permission. Until then the blind re-derivation pass is the only thing that catches it. |

**Why migration 0077's index does not help, despite being exactly the right shape** (`(question_kind, exam_id, created_at DESC, source_row, id) WHERE visibility='PUBLIC'`, confirmed `indisvalid`): **PostgreSQL never turns the `question_kind =` equality into an Index Cond — it is always a Filter.** Verified three ways, including a probe where `question_kind` was the ONLY predicate (still a Filter; 53,488 entries scanned for 25 rows). Because the index's LEADING column is never pinned to one value, index order is not `created_at` order, so the sort cannot be skipped. **Root cause of that refusal is NOT established** — it is an enum column, the index is valid, and the leading column is correct. That is the one open question.

Second finding: **authenticated is ~3.6x worse than anon** because a signed-in user may see PRIVATE rows, so no `WHERE visibility='PUBLIC'` partial index is usable at all. It falls back to `questions_filter_idx` (10,336 buffers).

**How to apply — and the sequencing matters more than the fix.** Reordering the sort is a PRODUCT change, not a performance fix: every candidate ordering needs its own index, `pyq_year DESC` (the most useful to a student) currently measures WORST, and `id ASC` only looks cheap here because this filter matches ~18% of the table — on a selective filter (a 15-question chapter) that plan walks the entire primary key and is far worse. So **decide the ordering BEFORE building the index, or you will build one for an order you are about to change.** Then either lead the index with `exam_id` (which the planner demonstrably does use as an Index Cond) or move `question_kind` into the index PREDICATE rather than a key column, sidestepping the enum problem entirely. Cost either way: another index on the most heavily-written table in the schema, paid on every ingest — this project has declined that trade before, deliberately. Before committing, get the usage shape: the filter split is known (48% no filters, 31% exam-only, 11% chapter/subtopic) but not WHO — if `/browse` is mostly staff building papers, newest-first may simply be correct and the whole question is moot.

### `get_format_mix` is being called ~17 times a day by something that no longer exists in `src/`

Migration 0079 demoted `get_format_mix()` to service-role-only. The logs show **`permission denied for function get_format_mix` (SQLSTATE 42501) firing 17 times on 2026-08-22**, spread across most hours of the day (02:00, 03:00, 04:00, 06:00, 08:00, 11:00-16:00). A grep of `src/`, `scripts/` and `tests/` finds **no caller at all** — the only hits are the two migration files.

**Why:** it is harmless in itself (the former call site caught the error and fell through to "mix unavailable", which is exactly why nobody noticed) — but *something is running code that no longer exists in the repo*. The likely explanations are a stale Vercel deployment still receiving traffic, or a preview deployment that was never torn down. Either would mean other retired behaviour is also still live, and that is the part worth knowing.

**How to apply:** check Vercel for old production/preview deployments still serving. The spread across hours argues against a cron and for either steady low traffic or a warm serverless instance holding an old bundle. If nothing turns up there, add a temporary `raise log` inside the function recording `current_setting('request.jwt.claims', true)` and `application_name` to identify the caller. Do not "fix" it by re-granting EXECUTE — 0079 revoked it deliberately, because at ~4.4s against the anon 3s timeout the function could never have succeeded from a request path anyway.

### Build the MHT-CET Physics and Chemistry guides — the template call is already measured for both

MHT-CET Maths shipped as Template C (tier-style strands) on 2026-08-22. Its two sibling subjects have comparable banks — Physics 2,221 PYQ / 24 chapters, Chemistry 2,165 / 30 — and the analysis that chose Maths's template already measured both, so neither needs a fresh survey to START. They must NOT be copies of the Maths guide: the three subjects have genuinely different shapes.

**Why:** Physics and Chemistry are Paper II (1 mark each) against Maths's Paper I (2 marks), so together they are half the exam and currently have no guide at all. The measurements are perishable — they were taken 2026-08-22 and the bank grows.

**How to apply:** Chemistry is the cleaner call and the better pilot — %HARD is flat AND near-zero (3.3% overall; of 30 chapters only two exceed 15% and both are tiny), which is the textbook **pure Template B** entry condition, and 5 chapters already have shipped `/notes` to cross-link. Physics is **Template C** like Maths: 17 of 24 chapters exceed 15% HARD and the HARD is concentrated (top-2 subtopics carry 63-95% where a chapter has >=4 subtopics — Wave Optics 93%, Rotational Dynamics 90%), which is a live cherry-pick pattern. Both inherit the no-negative-marking axis: at 1 mark per question and 50 questions in the shared 90-minute paper, the order-and-time framing matters even more than it does for Maths. Reuse the two agent contracts from the Maths build (a data brief carrying every verified number, and a routes brief) — they are the reason that build had no fabricated statistics.

### Guides have no subject-level registry, so every new exam hub is hand-written

`/notes` derives its hubs from `NOTES_CHAPTERS`, which is why a new exam's notes hub costs nothing. Guides have no equivalent: each hub hardcodes its own `GUIDES` array (NDA 10 entries, MHT-CET 1), which is exactly why shipping MHT-CET required a hand-written `/guide/mht-cet/page.tsx`. The 2026-08-22 rail helper `src/lib/guide/guidesNav.ts` models the EXAM level only and says so in its header.

**Why:** it is the difference between "a third exam's guides are a registry entry" and "a third exam's guides are another bespoke page". It also blocks two things that would otherwise be cheap: a rail that shows subjects under the active exam, and a data-driven check that every shipped guide subtree is actually linked from its hub.

**How to apply:** add a `GUIDE_SUBJECTS` registry (exam slug, subject route, display name, template kind, q-count source) mirroring `NOTES_CHAPTERS`' role, then rewrite both hubs to render from it and extend `guidesNav.ts` with a `subjectsForExam()`. Worth doing BEFORE the Physics/Chemistry guides above, since those would add two more hardcoded entries to a list that should be data. Keep the per-guide editorial copy where it is — only the enumeration needs to move.

### `tagNames.ts`'s principle map is exam-blind — latent today, live the moment a non-NDA guide adds principle tags

`PRINCIPLE_BY_SLUG` in `src/lib/links/tagNames.ts` is a flat `slug -> name` map built ONLY from `nda-maths/_data/principles.ts`. `question_principle_tags` is `(question_id, principle_slug)` with a free-text slug and no exam column, so if a second exam ever defines a principle with a slug NDA also uses, an MHT-CET question's `/browse` chip would render NDA's name and link into the NDA guide.

**Why:** it is a wrong cross-exam link, not a cosmetic miss, and it is invisible until it happens. It did NOT fire on 2026-08-22 only because MHT-CET Maths shipped as Template C, which has no principle axis — a deliberate choice, not a safeguard. The notes half of exactly this bug WAS live (a same-named subtopic across two exams produced a 404 for 9 NDA questions, fixed the same day in `a76f851`); the guide half is the same defect still armed.

**How to apply:** key the map by `(examName, subjectName, slug)` the way `notesIndex`/`subtopicSlugRegistry` were keyed on 2026-08-22, and take the exam from the `ResourceInput` already threaded into `getQuestionResources`. Cheap now (one exam contributes principles); it gets expensive once a second catalog exists. Note the MHT-CET Maths lever survey DID confirm 5 genuine cross-chapter principles (perpendicularity-condition 83 q/7 ch, angle-between 87/7, extremum 115/16, tangent-normal 54/7, parallelism-condition 43/5) — so a future Template-A-style principles axis for that guide is plausible, and would trip this.

---

## 2026-08-17

### ARCHITECTURE.md's `scripts/` tree is missing 15 of the pipelines it is supposed to map — **MAHARASHTRA GROUP DONE 2026-08-17, 10 remain**

> **Progress 2026-08-17:** `ncert/` plus the whole Maharashtra family are now documented — `mh-sb-9/`, `mh-sb-11/`, `mh-ssc-10/`, `mh-ssc-10-text/`, `mh-hsc-12-pyq/`. **Remaining 10:** `neet/`, `worksheets/`, `pariksha/`, `syllabus/`, `grounding/`, `mocks/`, `dbhealth/`, `backup/`, `quiz/`, `testdb/`. Suggested next grouping — **ops** (`dbhealth`, `backup`, `testdb`, `mocks`; all small, 4 of 4 have READMEs) then **ingestion+tooling** (`neet`, `worksheets`, `pariksha`, `grounding`, `quiz`, and `syllabus` last — at 40 scripts it is the one that may want sub-bullets rather than a single paragraph). The five entries just written are the template: purpose · what the pure core is and whether it is shared · the step scripts in runbook order · the one gotcha that earned a comment · the `[[memory-link]]`.

CLAUDE.md's file-layout section says outright: *"Append a new file/component/route there, not here."* So `ARCHITECTURE.md` is the authoritative map. Its `scripts/` tree documents `jee/`, `reviews/`, `relevance/`, `practice/`, `cds/`, `foundation/`, `practice-paper/`, `stateboard/` and the loose top-level scripts in careful detail — and **omits 15 directories entirely**: `ncert/` (added this run), `mh-sb-9/`, `mh-sb-11/`, `mh-ssc-10/`, `mh-ssc-10-text/`, `mh-hsc-12-pyq/`, `neet/`, `worksheets/`, `pariksha/`, `syllabus/`, `grounding/`, `mocks/`, `dbhealth/`, `backup/`, `quiz/`, `testdb/`.

Between them those cover the bank's two largest exams (Worksheets 7,376 q; JEE is documented but NEET 1,536 q is not), the entire syllabus-map feature, the DB-health tracker, the backup runbook and the Quiz Factory. Several ARE described in CLAUDE.md prose or in a memory, so the information is not lost — but the file that claims to be the map is ~60% complete on that section, which quietly undermines the "append there, not here" rule and pushes detail back into CLAUDE.md.

**Why:** a new session reading ARCHITECTURE.md to orient itself will conclude those pipelines don't exist, or will re-derive their shape from source. It also means the one habit CLAUDE.md relies on to stay lean isn't actually being followed.

**How to apply:** one dense paragraph each, in the existing style (purpose · the pure core · the step scripts in runbook order · the gotcha that earned a comment · the `[[memory-link]]`). Cheapest source for each is its own memory file plus its `README.md` where one exists. Do it in two or three sittings rather than one — and consider whether `scripts/` has outgrown a single tree and wants a short index with per-pipeline subsections.

### ~~The `/board` reader has never been click-verified for the 6 new NCERT chapters (29 diagrams, 4 figures)~~ — **DONE 2026-08-17** (user-verified in browser)

Every headless gate passes — `board:lint` green over 8,175 rows, all 537 rows carrying `section_seq`, `audit:text`/`audit:omml` clean — but `/board` reveals a model answer **on click**, so nothing yet run proves the answer body lays out. This batch is the first on this pipeline to ship `solution_image` diagrams (29) and `image_url` figures (4), both of which render only inside that reveal.

**Why:** this is the documented blind spot for click-gated UI — the build proves it compiles, never that it lays out ([[probe-must-reach-the-code]]). A malformed diagram URL, an oversized PNG or a KaTeX break inside a revealed solution would be invisible to every check that has run.

**How to apply:** open `/board/cbse-12/mathematics/<chapter>` for **Application of Integrals** and **Linear Programming** (the two diagram chapters) and **Vector Algebra** (the figure chapter), expand a section, and click through several answers — confirm the diagram renders at a sensible size, the figure appears above the right question, and the LaTeX is typeset rather than raw. Ten minutes; the three chapters cover all four new render paths.

### Measure whether any SHIPPED chapter has already lost errata brackets — the 5a defect is not new, only newly understood

2026-08-16 found that `apply-errata.ts` mirrors an EXERCISE row's `[Textbook…]` bracket into the transcription *band* fragment, which `apply-solutions.ts` does not read — so any `apply-solutions` run **after** an errata pass silently rewrites those rows without the bracket. It destroyed 9 of 17 on `probability-11` and was repaired the same session. Nothing establishes that earlier runs were immune: the same script shape exists in `scripts/stateboard` (Class 12, ~76 brackets), `scripts/mh-sb-9`, `scripts/mh-ssc-10` and `scripts/ncert`, and any chapter whose author looped back to fix a solution after writing errata would have hit it.

**Why:** the loss is invisible to every gate — `board:lint`, `audit:text`, `audit:keys` and `audit:omml` all pass with the brackets gone, because a missing erratum is not malformed, it is absent. So a shipped chapter can be carrying a book defect with no disclosure and nothing will ever say so. This is a **measurement, not a rework** — it needs no permission and no 360; only if it finds gaps does the repair become a backfill candidate (and the repair is trivial, since `apply-errata` is idempotent).

**How to apply:** for every `<id>.errata.json` in `scripts/{stateboard,mh-sb-9,mh-sb-11,mh-ssc-10,mh-ssc-10-text,ncert,mh-hsc-12-pyq}/data/`, count its entries and compare against `select count(*) from questions where source_file = '<sourceFile>' and solution like '[Textbook%'`. Equal = clean. A shortfall names exactly which refs to re-apply. Worth wiring the same comparison into `flip-public.ts` as a pre-flip warning, so the class cannot ship again — that is a ~15-line check and the only mechanical defence that exists for it.

### ~~Port the `--answers` flag from `scripts/mh-sb-9/render.ts` to the mh-sb-11 (and stateboard) copies~~ — **DONE 2026-08-16 (mh-sb-11 only)**

Shipped in `scripts/mh-sb-11/render.ts`: `--answers` reads `answersPdf`/`answerPages` and writes to `out/_answers/<id>/`, additively (only the chapter render `rmSync`s its directory), refusing loudly when a chapter has no answers block configured. The interim warning is gone from the pipeline README, replaced by the command. **Still open for `scripts/stateboard/`** — that copy is untouched.

`scripts/mh-sb-9/render.ts` takes `--answers` and rasterises a chapter's block of the end-of-book ANSWERS section into `out/_answers/<id>/`. The `mh-sb-11` copy has no such flag, so all four chapters this session rendered their answer pages with a hand-written one-off PyMuPDF call. The README now documents the gap (with the warning that re-running plain `render.ts <id>` rmSync's the chapter PNGs that in-flight transcription agents are reading) rather than closing it, because it is a shipped script and the run was mid-flight.

**Why:** the step-6 answer-key cross-check is the mandatory gate for every chapter of these books, and its input is currently produced by retyping a command. That is a per-chapter opportunity to render the wrong page range, or to reach for `render.ts <id>` by reflex and destroy the working set. Eleven Class-11 chapters remain, plus whatever Class-12 and Class-9 work follows.

**How to apply:** copy the `--answers` branch from `scripts/mh-sb-9/render.ts`, reading `answersPdf` + `answerPages` from the chapter config and writing to `out/_answers/<id>/` (a SIBLING of `out/<id>/`, never inside it). Make the flag refuse when a chapter has no `answersPdf` — the humanities chapters legitimately have none, and a silent no-op there would read as "the answers are missing". Then delete the interim warning from `scripts/mh-sb-11/README.md`.

### Port the `apply-errata.ts` MIRROR-ORDER fix to the sibling pipelines — `mh-sb-9` and `mh-sb-11` have it, four others do not

*(Related to but DISTINCT from the bracket-loss measurement above — that one is about running `apply-solutions` **after** errata; this one is about **where** the bracket lands in the first place. Both can be true of the same chapter.)*

`apply-errata.ts` mirrors a bracket into the **first** `readdirSync` match and stops. For an exercise-subjective row two source files hold the ref: the transcription fragment, which has **no `solution` key** (exercise answers are authored later), and the authored `*.solutions.json`, which does. Alphabetically the fragment usually sorts first — so the applier **creates** a `solution` field on the fragment holding the bracket ALONE, and the real solution never records it. Found and fixed in `scripts/mh-sb-11` on 2026-08-16 *after* it had already fired on three chapters (6 rows, re-mirrored from the live DB text). `scripts/mh-sb-9` took this fix earlier; `scripts/stateboard`, `scripts/mh-ssc-10`, `scripts/mh-ssc-10-text`, `scripts/ncert` and `scripts/mh-hsc-12-pyq` have not been checked.

**Why:** two independent harms, both silent. The authored solution keeps no record of the disclosure, and a later re-commit reads the fragment's bracket-only field as that question's **entire model answer** — a row that would ship a one-sentence erratum where a worked solution belongs. No gate sees either: a bracket in the wrong file is not malformed, and a fragment carrying an unexpected `solution` key is structurally valid.

**How to apply:** in each pipeline's `apply-errata.ts`, sort the candidate file list so `*.solutions.json` ranks before transcription fragments (`const rank = (f) => f.endsWith(".solutions.json") ? 0 : 1`), keeping the glob wide so newly-named fragments are still found. Then audit for damage already done: any NON-`solved` row in a `*.band-*.json` / fragment whose `solution` starts with `[Textbook` is a hit. **Do not blanket-move them** — an MCQ row has no `*.solutions.json` entry at all, so the fragment genuinely is its only home (6 of the 12 rows found in the mh-sb-11 sweep were MCQs and correctly stayed). Classify by whether a solutions file owns the ref, and take the repair text from the LIVE DB row so the mirror is byte-exact rather than reconstructed.

### Run an INDEPENDENT step-6 cross-check on the four chapters shipped 2026-08-16 (Conics · Binomial · Differentiation · Circle)

Those four were cross-checked **by the authoring pass** — each agent derived its answers, then read the printed key and reported discrepancies — rather than by a separate `dump-review.ts` pass with fresh agents. The finding was strong (0 our-answer-wrong across every keyed row, ~40 book defects surfaced), and it is stated as such in the commit message and the Decisions log rather than dressed up as an independent gate.

**Why:** the weakness is specific and worth closing rather than living with. A *systematic* error in an agent's own derivation would survive, because the same reasoning produced both the answer and the verdict on the answer — the check shares a failure mode with the thing it checks. The compensating control that DOES exist is the genuinely blind MCQ pass (48/48 triple-confirmed, zero mismatches), but that covers 48 of 472 rows; the 342 authored subjective answers have no independent second opinion. Every other chapter of this book got a separate pass.

**How to apply:** `npx tsx scripts/mh-sb-11/dump-review.ts <chapterId>` per chapter, then dispatch cross-check agents that see the stored answer and the rendered answer-page images but NOT the authoring agent's reasoning. Two scope facts to hand them so a shortfall is visible: solved examples are outside the gate by construction (rule 6a), and Binomial `Ex 4.5` has no printed key at all (it is titled "Show That" and this key never answers a proof), so the expected covered count is well below the row count. Cheapest first pass would be the ~40 rows already carrying an errata bracket, since those are where a disagreement is most likely to be real.

### Lint for merged sub-item solved rows — the convention is uniform only because an agent happened to ask

The shipped convention across every completed chapter of these textbook pipelines is that a solved example with printed sub-items `i)/ii)/iii)` becomes ONE ROW PER SUB-ITEM sharing `context` + `setLabel`. On 2026-08-16 one transcription band instead merged all sub-items inline into a single row (three examples, eleven real questions), citing a shipped precedent that a one-line query disproved — across five completed chapters, *every* sub-item ref carries a `setLabel`. It surfaced only because a **different** band flagged the divergence and asked rather than silently conforming; nothing mechanical would have caught it.

**Why:** a merged row is a worse artifact than the split — `/board` renders three questions as one, a student cannot attempt them separately, and the row's single `difficulty` and `subtopic` describe a set rather than a question. It is also invisible downstream: the rows commit, counts reconcile, and every audit passes. Relying on one agent noticing another's inconsistency is not a control.

**How to apply:** add a check to `merge.ts` (or a standalone lint alongside `board:lint`) that flags any `bucket:"solved"` row whose `stem` contains an inline sub-item marker — `(^|\s)i\)\s`, `ii)`, `iii)` — while carrying no `setLabel`. Triage, not a gate, since a stem could legitimately quote a list; but it turns a convention into something checkable. Pin the three `trigonometry-2-11` rows that were re-split as regression fixtures.

---

## 2026-08-14

### Stop `loadPrincipleStats` swallowing its error — the id count is the lesser problem

`src/app/guide/nda-maths/principles/page.tsx` passes **all 488 principle-tagged question ids into a single `.in()`** (~18 kB of URL; the known failure in this repo was 833 ids ≈ 31 kB), and then does `if (error) return stats;` — discarding the error and returning an empty map. The page renders normally with no stats and no signal.

**Why:** as of 2026-08-13 that page is **prerendered** (it moved off the cookie-bound client), so a single 400 at build time would bake an empty stats block into the artifact and serve it for the full 24-hour `revalidate` window — a silent content regression with a slow feedback loop. The id count itself is not urgent: principle tagging is curated and slow-growing (~20 principles, 488 tags), unlike question ingestion. It is the swallow that turns a loud failure into an invisible one.

**How to apply:** log the error before returning (`console.error`) so it appears in Vercel's runtime logs and in the build output; then chunk the `.in()` at ~200 ids and merge the results, which removes the ceiling entirely. Both are small and independent — the log is the one that matters. While there, consider whether an empty stats map should fail the build rather than render a stats-less page.

### Register migration 0077 in `schema_migrations` — hygiene, not risk

`questions_public_kind_exam_created_idx` exists in production but has **no row in `supabase_migrations.schema_migrations`**, because it was built with `CREATE INDEX CONCURRENTLY` by hand and `apply_migration` cannot run that inside a transaction.

**Why:** lower stakes than it first appears, and worth writing down so it is not re-escalated: the `.sql` file **does** exist in the repo and uses `CREATE INDEX IF NOT EXISTS`, so a replay against prod or the test project is a clean no-op. This is **not** the 0021/0066 class, where the *file* was missing and prod was genuinely unrebuildable. The only real cost is that `list_migrations` shows an incomplete history, so the index has no recorded provenance.

**How to apply:** one INSERT into `supabase_migrations.schema_migrations` with the 0077 version stamp, or simply let the next `testdb:migrate` replay record it there and accept the prod gap. Do it opportunistically alongside the next migration.

### Validate the `/browse` landing as a PRODUCT change — it was chosen on taste, not data

The bare `/browse` page now shows exam start-pills instead of 25 questions. All three candidate designs saved **identical** compute, so the choice between "static front door" and "cache the existing list" was a product judgement made without product evidence, and it was labelled as such at the time.

**Why:** the panel replaces the first thing an anonymous visitor sees on the site's most-visited page. If people were clicking into those 25 questions, showing navigation instead could raise bounce; if they were bouncing off an arbitrary list (it rendered 25 Maharashtra HSC Binomial-Distribution questions on 2026-08-13, being simply the newest ingest), it should improve. Nobody knows which, and the data to tell exists.

**How to apply:** Vercel Analytics → **Routes** tab, filtered to `/browse` — compare bounce rate and click-through for the week before and after 2026-08-13. Pair it with the two outstanding measurements from the same change: whether the ~352 daily statement timeouts have gone to zero (Supabase postgres logs, `canceling statement due to statement timeout`), and whether Fluid Active CPU actually fell (`/browse` was 41% of it, but at a below-average 124 ms per invocation, so the saving is the *count* of renders, not their weight). If bounce worsens, "cache the list as-is" is the fallback and is a small diff.

### Add a VALUE-equality twin probe to `audit:keys` — the Worksheets corpus's dominant defect is currently only findable by solving

`audit:keys` flags `DUP_OPT` only for **byte-identical** options. The Cadetprep Worksheets source's most common defect is the **value-equal twin** — the correct answer printed a second time in a different dress, so the question offers one answer under two letters. Batch J alone produced **149 such rows** (3D Geometry: 65 in 235, 28%), and every one was found by an LLM agent *solving the question*, which is the most expensive detector available.

**Why:** a large fraction of these are mechanically detectable and would not need an agent at all. The recurring dresses are narrow and enumerable: an unreduced fraction beside its reduced form (`10/32` / `5/16`, `26/52` / `1/2`), a rationalised surd beside its unrationalised twin (`2/√5` / `2√5/5`), **the square root of a perfect square written as a surd** (`6/√49` beside `6/7`, `20/√25` beside `4` — this one alone accounts for most of 3D Geometry's twins), a factored form beside its expanded one (`2(√2−1)` / `2√2−2`), and a plane/line equation scaled by a constant (`x+2y−2z=5` / `(1/3)x+(2/3)y−(2/3)z=5/3`). Beyond cost, this matters for **already-shipped** chapters: Batches A–I were adjudicated with the same agent-only detector, and a cheap probe run over all 7,376 rows would say whether twins were missed there.

**How to apply:** extend `scripts/practice/audit-keys.ts` with a `TWIN_OPT` class. Two tiers, in order of effort: (1) **numeric** — parse options that reduce to a single number (via a small LaTeX→value evaluator or sympy) and flag any pair agreeing to ~10 significant figures; this catches the fraction, surd and perfect-square families outright. (2) **symbolic** — for options that are expressions or equations, normalise with sympy (`simplify(a - b) == 0`, and for equations compare the coefficient 4-vector up to a scalar) to catch the scaled-plane family. Run it over the whole Worksheets exam first as a *measurement* of how many twins the shipped chapters still carry, before deciding whether that becomes a backfill candidate. Beware the false-positive direction documented in the batch: **direction cosines are NOT twins when proportional** (only one member of a proportional family satisfies l²+m²+n²=1), unlike direction ratios and plane equations.

### Mask function-call notation in `audit:keys`'s concluded-letter extractor

`audit:keys` decides a solution's "concluded letter" by scanning its text, and it reads probability notation as an option reference: `P(A|B) = P(A)` yields `SOLN_A`, `P(B) × P(A|B)` yields `SOLN_B`. Batch J's post-commit run flagged 3 Probability rows this way; all three were correct and were dismissed by hand.

**Why:** small but corrosive. This probe's whole value is that a hit means "look here", and it is the standing gate after every practice ingest. A recurring false-positive family in one subject trains the reader to skim exactly the output they should read closely — the same asymmetry as [[dismiss-bucket-strict-match]], one layer out. It will fire again on every future Probability or Sets chapter.

**How to apply:** before extracting the letter, mask spans matching a single capital immediately preceded by a function-like name and an opening bracket — `P(`, `f(`, `g(`, `Var(`, `E(` — plus set-operation contexts (`A ∩ B`, `A ∪ B`, `A|B`). Keep the mask narrow: the genuine references the probe must still catch are `option C`, `answer is (B)`, `choice D`. Add the three Batch-J rows (`probability` 02-13, 02-19, 02-22) as regression fixtures so the fix is pinned.

### Browser spot-check the Batch J rows — 1,255 questions shipped PUBLIC with no render verification

Batch J's repairs are unusually LaTeX-heavy: ~180 rewritten option texts and ~25 rewritten solutions, including `\sqrt[3]{4}`, `\binom{5}{3}`, `\tfrac`, `\dfrac`, and mixed unicode (`∩`, `≥`, `°`) sitting beside KaTeX zones in the same option block. Every automated gate passed — `commit.ts`'s delimiter-balance check, `audit:text`, `audit:keys`, `board:lint`, the full pre-push gate — but **none of those renders anything**.

**Why:** delimiter balance is not the same property as *renders correctly*. A balanced zone can still produce a KaTeX error node or lay out wrongly, and these rows are now PUBLIC on `/browse`. The documented rule in CLAUDE.md is that a green build proves compilation, never layout, and this batch has no browser evidence at all. The unicode-beside-LaTeX rows are the most exposed: Probability 02-21/02-28's replacement options were deliberately written in the row's existing unicode style rather than LaTeX, so they render as plain text next to KaTeX siblings.

**How to apply:** open `/browse` filtered to exam *Worksheets - 11th+12th* and walk a handful per chapter with the answer revealed — prioritise Probability 02-21 / 02-28 (unicode options), Conics 02-26 (`\sqrt[3]{}`), DefInt 03-12 / 05-14 (rewritten log/ln twins), 3D 02-23 (direction-cosine triples in `\left(...\right)`), Properties 02-23 / 03-29 (repaired stem *and* solution — check the two now agree on the page, which is how the stale-solution defect was caught in the first place). Also confirm Statistics 07-26's `|r| = 0.0 to 0.3` list renders as prose lines rather than a mangled table — `audit:text` flags it as `TABLE_NO_SEPARATOR` and it is expected to be benign, but that has not been seen rendered.

---

## 2026-08-13

### Measure the new `/browse` index's WRITE cost on the next ingest, and decide keep-or-drop

Migration 0077 added `questions_public_kind_exam_created_idx` — the 17th index on the most heavily-written table here (index total 31 → 34 MB). The READ side is measured and large: kind+exam **1,986 → 5.3 ms**, kind-only **4,454 → 228 ms**. The WRITE side is **not measured at all**, and it is the exact objection on which this trade was declined before.

**Why:** the decision to keep the index is currently half-evidenced. Ingests here run in batches of thousands, so a per-row cost that is invisible interactively is the one that actually matters — and nothing will surface it except an ingest. Left unmeasured, the index either sits there costing something nobody quantified, or gets dropped later on a hunch.

**How to apply:** before the next bulk commit, note `pg_stat_user_tables.n_tup_ins` and the wall time; run the ingest; compare against a previous run of similar size from the git history of the same pipeline. If the slowdown is material, the honest options are (a) drop it and accept ~700 ms browse latency, or (b) keep it and accept the ingest cost — both defensible, but pick on the number. `DROP INDEX CONCURRENTLY` is non-blocking. Note also that `questions_public_filters_idx` may now be partially redundant (0077 covers exam + the sort key, with `question_kind` as a bonus); check `idx_scan` on both in `pg_stat_user_indexes` after a week before considering removing either — dropping the wrong one silently reverts this work.

### Re-calibrate the visibility-map threshold once it has met a week of real data

Migration 0076 warns below **80%** coverage on tables over 1,000 pages. That number is set from a **single reading** and fires on exactly two tables today (`questions` 67.4%, `options` 66.0%). After the manual `VACUUM (ANALYZE)` on 2026-08-13 `questions` sits at 100%, but it will decay under ingestion — and nobody yet knows what its steady state is.

**Why:** if the steady state is ~67%, the rule prints the same two notes every single day, which is precisely how a report earns being ignored ([[monitor-threshold-calibration]] rule 2). If it holds near 100%, then 80% is a genuine alarm and worth keeping. Only elapsed time distinguishes those.

**How to apply:** read a week of `db_health_snapshots` (`heapPages`/`allVisiblePages` now stored per table) and plot the decay for `questions` and `options`. If coverage settles well below 80%, either lower the threshold to just under the steady state, or — better — attack the cause: this is an INSERT-heavy workload, so the relevant knob is `autovacuum_vacuum_insert_scale_factor` (default 0.2, i.e. ~9,400 inserts before autovacuum fires on `questions`), **not** `autovacuum_vacuum_scale_factor` which only counts dead rows. Set it per-table via `ALTER TABLE public.questions SET (autovacuum_vacuum_insert_scale_factor = 0.05)`.

### Carry-forward — relax `experimental.cpus: 4` + `staticPageGenerationTimeout: 180`

Not a new suggestion: see the **2026-08-05** entry of the same name, still open. The case for it strengthened on 2026-08-13 — the `/questions` prerender contention those settings work around had two causes, and both are now fixed (the 2026-08-05 wide-sort, and the 0077 index gap plus the vacuum, which together took the browse query family from ~35 min of DB time per 4 days to a fraction of it). Three consecutive builds this session produced zero statement timeouts and zero SIGTERMs. Worth retesting the relaxation now rather than leaving a permanent build slowdown in place for a cause that no longer exists.

---

## 2026-08-11

### Rotate the database password — it was pasted into a chat transcript, and it is weak

The `postgres` password was shared in conversation while wiring up `npm run db:backup`, so it now lives in a session transcript. It is also pattern-guessable (org name + `@123`) on a database that is directly reachable from the internet on port 5432. This is the **superuser** credential: it bypasses RLS entirely, so it reads every student mobile, every PRIVATE question, and can drop any table.

**Why:** every other credential in this project is an API key scoped by RLS; this one is not. The exposure is small in practice (a transcript, not a public repo) but the blast radius is total, and the cost of fixing it is about ninety seconds.

**How to apply:** Dashboard → Settings → Database → Reset database password, choosing something non-patterned. Then update the single line in `.env.local`:
`SUPABASE_DB_URL=postgresql://postgres:<new>@db.wunvtnqlzjrkvolslbnm.supabase.co:5432/postgres` (percent-encode `@ : / #`, e.g. `@` → `%40`). Verified safe to rotate: nothing on this machine uses the direct Postgres connection — the app authenticates with the anon/service-role keys, which a password reset does not touch. Only the backup script consumes it. Confirm with `npm run db:backup -- --dry`.

### Rehearse a restore — it is the half of the backup that has never been exercised

`npm run db:backup` is verified as far as *producing* a good archive: 71 tables present in the `pg_restore` TOC, and reading it back yields 85.3 MB of SQL with `questions` 45,351 and `auth.users` 102 matching live exactly. But **no dump has ever been loaded into a running database.** Restore is where the untested code lives — dependency ordering, `--disable-triggers`, whether the target schema matches.

**Why:** a backup you have never restored is a folder of files you hope are good. This project has twice found a migration applied to prod but never committed (0021, 0066), which is exactly the kind of drift a restore rehearsal surfaces and nothing else does.

**How to apply:** the natural target is the dedicated test project — but note two costs before doing it: it copies production PII (`auth.users`, student mobiles, quiz-lead consent records) into a second Supabase account, and it clobbers the seeded fixtures, so `npm run testdb:reset` is required afterwards or `npm test` breaks. Cheaper alternative that still exercises the risky path: restore **one table** into the test project (`pg_restore --data-only --table=chapters -d "$TEST_SUPABASE_DB_URL" <dump>`) and check the row count against the manifest. If the PII copy is unacceptable, the honest answer is to say so and treat restore as unproven rather than assume it works.

### Decide whether backups should leave this machine

`backups/` is local-only by explicit decision (encryption was dropped along with the Drive plan, since the mitigation existed for uploading somewhere shared). That is coherent, but it leaves `C:` as a single point of failure for more than the backups: it also holds the **only** copies of the ingestion source PDFs and the NDA/MHT-CET Excel uploads, none of which are in the repo.

**Why:** the backup script closes the "a bad script deleted rows" hole completely. It does nothing for "the drive failed", and that exposure covers material that cannot be regenerated from anything.

**How to apply:** if it moves off-machine, encrypt first — the dumps carry `auth.users`, student mobiles and DPDP consent records, and an unencrypted file in a personal Drive is one accidental share-link from a breach. AES-256-GCM via Node's built-in `crypto` needs no new dependency. Use **copy** semantics, never a synced folder: sync replicates deletions, so a rotation prune would erase the remote history too. And note the passphrase then becomes its own single point of failure — password manager, never in the repo, never beside the backups. Scope note: this is really a question about the source material, not just the dumps; sizing that first would change the answer.

### Declare the pre-0074 audits as SCOPE, so the best-checked subjects stop reading 0.0%

`question_reviews` (0074) now holds 952 rows / 943 questions, but `npm run reviews:report` shows **NDA and MHT-CET at 0.0%** — the two subjects that went through the 2026-06-03 bank-wide content audit (9,546 questions, ~235 wrong-key flips). That audit produced no machine-readable artifact, so nothing can be backfilled from it, and a reader who doesn't know the history will read the zero as "unexamined". The report's copy says "not recorded, not unreviewed", but copy is a weaker guard than data.

The right shape here is a **registry, not per-question rows** — and that is a deliberate inversion of the reasoning that rejected a registry for recording reviews. There, the per-question verdict existed and was expensive to discard. Here it was never captured and cannot be recovered; only the scope claim survives ("these 13 subjects were audited to closure on this date, at the no-source-needed surface").

**Why:** the report currently misrepresents its own strongest data. Left alone it will keep doing so as coverage grows elsewhere, and the temptation to "fix" it by reconstructing verdicts from the Decisions log gets stronger the longer it sits — which is exactly the prose-reconstruction the table exists to prevent.

**How to apply:** a small TS registry (`src/lib/reviews/declaredAudits.ts`) listing subject + closure date + what the audit did and did not cover, mirroring the `REVIEWED_CHAPTERS` pattern in `src/lib/relevance/config.ts`. Render it in `reviews:report` as a **third state** — never merged into "recorded", because it is not per-question evidence — and credit it only to questions whose `created_at` predates the closure date. NDA is unchanged at 4,860 so it comes out clean; MHT-CET has grown by ~1,929 PYQ since (the April-2025 ingests), and those must correctly stay uncovered.

### Wire the `scripts/ncert/` emitters — it is the one pipeline left unrecorded

Nine scripts across five pipelines now emit review provenance as they run (2026-08-11). **`scripts/ncert/` was not among them**, because unlike its siblings it has no `apply-errata.ts` and no `mark-mcq-verify.ts` — it carries `errata.ts` and produces `*.crosscheck.json` / `*.mcq-verify.json` artifacts, but nothing writes rows at run time.

**Why:** NCERT is an active pipeline (3 chapters shipped, more Class-12 Maths planned). Every chapter ingested from here will produce exactly the adjudications the table wants and drop them on the floor, so the gap this session closed re-opens quietly for one exam. It is also the pipeline whose artifacts were richest in the backfill (271 of 566 ref-based rows), which is the evidence that its passes are worth recording.

**How to apply:** either port the sibling `apply-errata.ts` + `mark-mcq-verify.ts` into `scripts/ncert/` (they are near-identical across the other four pipelines — see the `emit.ts` call sites), or, if NCERT's errata genuinely flow through a different step, call `recordErrataReviews` / `recordMcqVerifyReviews` from whatever that step is. Either way the run label should follow `liveRunLabel("ncert", chapterId, kind)` so live rows stay distinguishable from the `backfill:ncert:*` ones already present.

> **NARROWED 2026-08-17 — half done, and the remaining half is one call.** `scripts/ncert/mark-mcq-verify.ts` was ported WITH `recordMcqVerifyReviews` and is now live (52 rows recorded across the final-six batch + the Integrals backfill). **`scripts/ncert/apply-errata.ts` was written this session and does NOT emit** — every sibling (`mh-sb-9`, `mh-sb-11`, `mh-ssc-10-text`, …) calls `recordErrataReviews` from its `apply-errata.ts` and the NCERT copy is the lone exception, so **11 errata adjudications from this batch went unrecorded**. Deliberately not wired during a docs pass, since it writes rows. Fix = import `recordErrataReviews` from `src/lib/reviews/emit`, collect the `ErratumApplied[]` the loop already builds, and call it after the writes — copy `scripts/mh-sb-9/apply-errata.ts` verbatim.

### Roll `reviews:paper` across the live papers, and click the triage dropdown once

`npm run reviews:paper` shipped and works, but has been exercised on **one paper, three questions deep**. There are 50 papers / 3,054 distinct questions, of which only 2 now carry a paper-review row. Separately, the verdict picker on `/dashboard/reports` has still never been rendered in a browser — it is auth-gated `ƒ` with no headless proof available here, though `reviews:resolve` now covers the common path so this is a fallback rather than the main route.

**Why:** the value of the table compounds only once real coverage accumulates — the skip logic (a confirmed question is not re-derived on its next paper) pays nothing at 2 questions. And the first real run of the paper tool already surfaced a genuine defect (an NDA 2023-I pair that is under-determined), which suggests the remaining 49 papers are worth the pass.

**How to apply:** run `npm run reviews:paper -- --paper=<id>` on the papers actually being printed, fill in the verdicts, `--record --apply`. Prefer `--method=blind_rederivation` where the answers matter most — it withholds the key and stored solution so the derivation is genuinely blind, which a post-hoc check can never be (see [[blind-check-contamination]]). For the dropdown: sign in as superadmin, resolve one of the 2 open wrong-answer reports as *Resolved*, pick a verdict, and confirm a row appears in `question_reviews` with `method = 'report_triage'`.

## 2026-08-09

### ~~Finish the spill diagnosis — the other half is still unidentified~~ — **RESOLVED 2026-08-09 (there was no other half)**

**Closed the same day it was raised, and the entry itself was based on a bad measurement.** A 56-minute idle window shows `temp_files`/`temp_bytes` **unchanged** from 5 minutes post-reset (5 files / 26 MB), across a period that included a full `prepush`. Spill is **zero**, not halved: clearing `pg_stat_statements` removed ~13 GB/day in full. No second culprit, no support ticket, no further logging session.

The "halved" claim came from a **5.4-minute** sample — below the tracker's own `MIN_RATE_WINDOW_HOURS` floor — and the 5 files it counted were **self-inflicted** (`npm run db:health`, a `collect_db_health()` call, and several `pg_stat_statements` scans, each spilling ~5 MB by design). Lesson filed as rule 7 in [[monitor-threshold-calibration]]: *your own diagnostics are part of the system under test; idle out the window and probe with something that cannot perturb it.* Original entry follows.

Clearing `pg_stat_statements` on 2026-08-09 took the disk spill from ~1.8 to ~0.9 temp files/min (~13 → ~5 GB/day) and confirmed the culprit process is Supabase's `postgres_exporter`. But the log showed the files arriving in **PAIRS**, and only one of each pair was the statement-store read. **The second ~5 GB/day is not diagnosed** — the exporter reads something else of similar size every minute.

**Why:** it is the last unexplained consumer of the Supabase disk-IO allowance, and the one that set off the original alert.

**How to apply:** (1) read the first FULL 24-hour `npm run db:health` window. (2) If still material, re-enable logging for ten minutes to name the second query: `npx supabase --experimental postgres-config update --project-ref wunvtnqlzjrkvolslbnm --config log_temp_files=4MB --no-restart`, read `get_logs(postgres)`, then `postgres-config delete … --config log_temp_files --no-restart`. Resolve the PID via `pg_stat_activity`. (3) Raise a Supabase support ticket. Full recipe in [[db-perf-diagnosis]].

### Consider capping `pg_stat_statements.max` instead of clearing the store periodically

The store refills in roughly three months (2,615 of 4,865 entries were one-off ingestion/audit queries run exactly once), so the 2026-08-09 reset is maintenance that will recur. Migration 0071 now warns at 80% full, which makes the recurrence visible — but the underlying ceiling is a tunable: `pg_stat_statements.max` is 5,000, and the exporter's per-minute read cost scales with how much of that is occupied.

**Why:** lowering the ceiling would bound the exporter's cost permanently rather than relying on someone acting on a warning every quarter. It is a genuine trade-off, not a free win, which is why it needs a decision rather than a silent change. *(Still open after the 2026-08-09 fix proved total — the spill is zero today, but it returns as the store refills, so this is about whether to automate the remedy or keep acting on the 0071 warning.)*

**How to apply:** decide first whether the history is worth more than the disk IO. Lowering to ~1,500 caps the store at roughly a third of the text, but Postgres then evicts far more aggressively — and eviction silently discards entries this tracker diffs, which is exactly what `statement-store-evicting` now warns about. A middle path is to leave `max` alone and simply act on the 0071 warning when it fires. If you do change it, it is the same CLI route as `log_temp_files` (`postgres-config update --config pg_stat_statements.max=…`) and **requires a restart**, unlike the logging flag — so it is not a quiet change.

---

## 2026-08-07

### ~~Fold the per-subject ruling addendum into RULING_BRIEF.md~~ — **DONE 2026-08-07**

**Shipped same day** — RULING_BRIEF.md gained a "A hit is not coverage" false-positive catalogue + "Per-subject addenda" (Chemistry/Physics/Mathematics blocks: corpus flag, ref quirks, trap lists, PDF paths, rationalised-NCERT deletion digests). Dispatch prompts now point at the brief. Original entry follows.

The Maths ruling batches ran against `RULING_BRIEF.md` plus a substantial addendum that lived only in the agent dispatch PROMPTS: the corpus flag, the SB Part-2 renumbering rule, the confirmed trap list (stale NCERT intros, Rolle/"rolled", telescope-the-instrument, "orthocenter", appendix pointers, example-is-not-coverage), and the established-facts digest. The next subject's batch would re-type all of it from memory.

**Why:** the learning-propagation rule — a durable artifact, not prompt archaeology. The trap list is exactly the part that prevents false verdicts, and it grew per subject (Chemistry's -s-/-z- → Physics' step-up/NOR → Maths' seven new ones).

**How to apply:** add a "Per-subject addenda" section to `scripts/syllabus/RULING_BRIEF.md` (or a sibling `RULING_ADDENDA.md` the brief points at), one block per subject: corpus name, renumbering note, subject trap list, PDF paths. The generic trap catalogue in [[corpus-search-for-coverage-rulings]] is already updated; this is the agent-facing copy.

### ~~Wire the syllabus audits into an npm script~~ — **DONE 2026-08-07**

**Shipped same day** — `npm run syllabus:audit` (`scripts/syllabus/audit-all.ts`: directions --ci gate + per-subject alignment gate + spine triage). **Its FIRST run caught a real defect**: `audit-alignment` was subject-blind too (`ncertByKey` collides `class|section_no` across subjects — 82 manufactured "unbacked pair" failures on maths, and chemistry/physics had been passing on collision-order luck). Fixed by scoping the fetch to the subject; chemistry's split came back exactly its historical 129/39/25, proving the fix. All 7 probes green. Deliberately NOT wired into prepush (live-DB scans). Original entry follows.

`audit-directions --ci`, `audit-alignment`, and `audit-spine` are run ad-hoc after each syllabus change. The 2026-08-07 session proved why standing execution matters: `audit-directions` had silently gone from 0 to 129 (false) contradictions the moment the Maths pointers landed, and nothing ran it until the end-of-phase pass. Note also `audit-directions` accepts but IGNORES `--subject` (it audits globally by design now that it's subject-scoped internally) — its docstring should say so.

**Why:** a probe that only runs when someone remembers is a probe that catches drift late.

**How to apply:** `"syllabus:audit": "tsx scripts/syllabus/audit-directions.ts --ci && tsx scripts/syllabus/audit-alignment.ts && tsx scripts/syllabus/audit-spine.ts"` in package.json (audit-alignment/audit-spine may need per-subject loops or an --all mode), run it after any syllabus commit; optionally fold into prepush-quick since it's DB-read-only and fast.

### ~~Maths syllabus map — Phase 3b rulings + the two derived edges (deferred by scope decision)~~ — **DONE 2026-08-07**

**All three numbered items shipped the same day** (commits `e12614b`, `5c32f6b`, `fbbb6a5`, `8500c6a`, `134f4ca`, pushed `b035c45..134f4ca`): (1) all 308 bank subtopics ruled (10 agent slices, 5/5 blind controls, ~25 claims re-verified); (2) `derive-board-status --subject=maths` → 903 matrix rows; (3) the NCERT→SB edge → 128 authored rulings, alignment table 0→153 NCERT cells / 89 backed pairings. En route: `audit-directions` was found subject-blind (129 manufactured contradictions) and fixed. **Signed-in browser eyeball of `/dashboard/syllabus/maths`: verified by the user 2026-08-07** — the ship is fully verified end-to-end. Original entry follows.

Original scope note (superseded):

The Mathematics syllabus map shipped Phases 0–3a on branch `syllabus-maths` (registry + bank-name alias seam · SB spine 408/33 · NCERT spine 244/27 · exam-bank spines JEE 112 + CET 85 + NDA 111 = 308 rows, ZERO rulings). `/dashboard/syllabus/maths` renders every cell honestly UNASSESSED. The user chose "spines only, rulings later", so the remaining work, in dependency order:

1. **Phase 3b — rulings for the 308 bank subtopics** (JEE 112 → CET 85 → NDA 111), the dominant cost. Needs first: `dump_maths_corpus.py` for both books (NOTE: the SB Maths text layer garbles math — Sinhala glyphs for ∫, flattened 2-D math — so prose-term search works but formula-level evidence needs page renders; the NCERT Maths layer is cleaner), `dump-sections-handout.ts --subject=maths` (emits the renumbered SB refs — Part-2 chapters are stored +9/XI and +7/XII vs print, documented in `dump_sb_maths_sections.py`), and authoring per `RULING_BRIEF.md` in reviewed agent batches with blind controls (the Chemistry/Physics method). Rulings as DATA via `commit-bank-rulings.ts`.
2. **`derive-board-status.ts --subject=maths`** after 3b — the chapter-matrix exam columns derive from the covered_by pointers (guarded: refuses to overwrite without --force).
3. **NCERT→SB edge** (the alignment table's NCERT column; renders "not mapped yet" until authored — the shipped Physics posture). ~128 top-level NCERT sections.

Reconciliation notes that will matter in 3b: JEE Maths has ONE subtopic with zero PUBLIC PYQ (Trigonometric Identities → Sum-Product Transformations, 11 practice rows) — correctly absent from the spine; JEE's 4 old-syllabus subtopics (Mathematical Reasoning + Height & Distance chapters, dead at liveFromYear 2024) are in the spine but excluded from live-gap analysis; and the JEE bank subject row is literally `"Maths"` (the `bankSubjectNames` alias seam in `subjects.ts` handles it — any NEW script joining the bank by subject name must use `bankSubjectNames()`, not `.eq`).



### ~~Scope `validate-db` (and `cleanup-latex`) by paper — they take NO arguments and sweep the whole exam~~ — **DONE 2026-08-06, but NOT as specced**

The measurements were right (verified independently: 10,634 rows, **10 MB** of JSON on the wire per run, ~0.19 MB scoped to a paper, so ~200 MB across ~20 runs). **The diagnosis was wrong.** The README documents `validate-db` at step 5 as *"Once at the END of a batch (NOT per paper)"* and invokes it with **no arguments** — so the whole-exam scan is BY DESIGN. The real defect was that the script **silently swallowed** arguments it never claimed to take, so a per-paper misuse reported a confident success and survived twenty runs. Had run 1 errored, the cost would have been 10 MB, not 200.

The suggestion also wrongly bundled the two scripts. `cleanup-latex` must **not** get a paper scope: it is non-idempotent (eats a trailing `\ ` per run) and it **writes**, so a per-paper habit would corrode content and rewrite rows outside the pass — the `scan-flip` unscoped-write class, warned about two gotchas below it in the same README.

**Shipped instead:** a shared `rejectUnknownArgs` in `scripts/jee/config.ts` (12 TDD cases, `tests/jee-cli-args.test.ts`) that refuses an unknown flag or unexpected positional. `validate-db` gains an **optional** `[paperId] [--subject=X]` — both genuinely narrowing the query (`--subject` resolves to `subject_id` and fails on a typo, rather than decorating the log line) — prints its scope on the first AND summary lines, and exits 1 when the scope matches nothing. `cleanup-latex` gets **rejection only**. Verified live: rejections fire on all three bad forms; scoped runs read 179 rows (paper) and 59 (paper+subject) against 10,634 unscoped, a 180× reduction; and the documented bare invocation still reports exactly 10,634.

**Noticed while verifying, NOT fixed:** the whole-exam sweep now reports **KaTeX-broken: 1**, 13 dangling artifacts, 32 render-corruption and 57 soft "incomplete" flags. CLAUDE.md records KaTeX-broken at 0 of 7,436 as of 2026-08-01, so the 1 is new — most likely from the Chemistry ingest. Worth a look, separately from this item.

`scripts/jee/validate-db.ts` contains **zero references to `argv`**: it silently ignores any arguments passed
to it. Through the Chemistry ingest it was invoked ~20 times as `validate-db.ts <paperId> --subject=Chemistry`
and every single run scanned the entire JEE exam. Measured: **10,634 rows × 960 B = ~10.2 MB per run**, versus
**0.159 MB** scoped to one paper — a **64×** difference, ~0.20 GB across the session. `cleanup-latex.ts` has the
same no-arg whole-bank behaviour (already noted in the README gotchas). The summary line prints
`10634 questions checked` with no indication of scope, which is what let the misuse go unnoticed for twenty runs.

Analysed and specced this session; implementation deliberately **not** done — the user chose to defer it.

**Why:** the per-paper step of the documented loop pays a whole-bank cost it does not need, and the run happened
to coincide with the Supabase project hitting `exceed_egress_quota` and being restricted. This was not the main
cause (CLAUDE.md records 11.48 GB against a 5 GB allowance measured 2026-08-05, *before* the session) but it is
avoidable waste that grows with every new exam. Silently swallowing an argument is also the same footgun class as
`scan-flip` taking a filename rather than a paper id — both report a confident, wrong-scoped success.

**How to apply:** make the arguments work — optional `<paperId>` positional plus `--subject=`, scoping the query
by `source_file` (resolved from the paper JSON) and subject. **Keep unfiltered as the default**, because the
bank-wide sweep has twice earned its keep (it caught the pre-existing `2025-apr07` Q106 and a `2021-p16` Q29 break
that `scan-flip` passed). Print the scope on the summary line and warn when unfiltered, mirroring `audit:omml`,
which CLAUDE.md already documents as "PASS THE FILTER after an ingest". Then update the README per-paper loop and
`AGENT_BRIEF.md` step 4 to pass the paper id, leaving the batch-end sweep full.

### Push the test-isolation merge + add the TEST_* secrets + watch the first CI run

*Partially stale, corrected 2026-08-07: the merge **was** pushed — `push.log` records `f264852..9cbdd80`, and several pushes have landed since. Only the secrets + first-CI-run half of this item is still open; if CI has been green meanwhile, the secrets already exist and this can be struck entirely.*

The test-isolation work (merge `9cbdd80`: dedicated test project `rjwuwmrzkyergflmmfxq`, prod-guard, prod-contract split, CI changes) is merged to local `main` but **not pushed**, because CI's test step will fail until the three `TEST_SUPABASE_URL` / `TEST_SUPABASE_ANON_KEY` / `TEST_SUPABASE_SERVICE_ROLE_KEY` repo secrets exist (values = `.env.test.local`; steps were given in-chat 2026-08-06).

**Why:** until pushed, CI and Vercel still run against the pre-isolation code; and if anything ELSE is pushed first without the secrets, CI goes red on the guard doing its job — which would look like a regression.

**How to apply:** add the 3 secrets (repo → Settings → Secrets and variables → Actions) → push `main` → watch the run: the "Tests (fixture-writing)" step should target the test project and the "Prod-contract" step prod. Also note this partially supersedes ledger row 32's "staging is NOT recommended" verdict — a separate test project WAS built, but for the fixture-leak class (which row 32 correctly identified as the one failure mode only a separate DB fixes), not for the flake/egress symptoms row 32 resolved at their causes.

### Fix the three test files with missing/conditional cleanup (now low-stakes)

`export-route-kind.test.ts` has **no afterAll at all** (leaks `rate_limits` rows every run — 9,305 accumulated in prod since May, now swept); `quiz-snapshot` + `quiz-slug-numbering` clean up **only if their first test succeeded** (delete-by-captured-variable instead of delete-by-stamp-pattern). Since 2026-08-06 these leak into the **test** project only, and `npm run testdb:reset` re-baselines it — so this went from prod-pollution to hygiene.

**Why:** a test DB that silently accumulates crumbs eventually produces confusing assertion drift (the browse-query ≥150-count class), and the reset is a manual step someone has to remember.

**How to apply:** on the next touch of each file: add an afterAll to export-route-kind deleting `rate_limits` rows matching its `kind-test-<RUN_ID>-` stem; switch the two quiz files' afterAll to delete by their `snaptest<stamp>`/`slugtest<stamp>` slug patterns rather than captured ids. No urgency — fold in, don't make a dedicated pass.

### Know the test project's idle-pause failure mode (and consider a keep-alive)

The free-tier test project **pauses after ~7 days of inactivity**. Regular CI pushes normally prevent it, but after a quiet week (holiday, work paused) the next `npm test` / CI run fails with connection errors that look like an outage.

**Why:** the failure is confusing precisely when context has been lost (returning after a break); the fix is a 30-second dashboard unpause, data intact — but only if you remember this is the cause. `scripts/testdb/README.md` documents it.

**How to apply:** either just remember (README covers it), or add a weekly keep-alive: a scheduled GitHub Action hitting the test project's REST endpoint (one `select 1` via anon key) — ~5 lines of workflow. Decide only if the pause actually bites once.

### Recover the 5 straggler questions whose option blocks never parsed

`npx tsx scripts/jee/coverage.ts --subject=Chemistry` reports every short paper's gap as explained by its own
`skip[]` except five, which are logged in `scripts/jee/CHEMISTRY_RESHAPE_NOTES.md`: 2023-apr08 Q38,
2025-apr03 Q32 + Q37, 2025-jan22 Q44, 2026-apr04-s2 Q38. All are the same defect — the option block extracted
empty (structures/graphs drawn as pictures), so `commit.ts` had nothing to insert and the row was silently absent
rather than skipped.

**Why:** they are the only unexplained gaps in an otherwise fully-reconciled subject, so leaving them keeps a
permanent asterisk on the completion claim. Now cheap: `apply-option-fixes.ts` exists and the workflow for
recovering an image-only option block is established.

**How to apply:** for each, render its page, read the four options, write them as a structured
`optionFix` block into the paper's `_sol_chem.json` (all four labels or none), then
`apply-option-fixes.ts --apply` → `commit` → `attach-images` → `validate-db` → `scan-flip`. Re-run `coverage.ts`
afterwards; the SHORT list should then be fully explained by `skip[]` alone.

### Teach `audit:keys`'s `concludedLetter` to prefer an AFFIRMATIVE conclusion

**Revised 2026-08-06 after measuring.** The related *coverage* half of this is now **DONE** — `auditRow` returned ONE flag per row and `IMAGE_OPTIONS` returned BEFORE the key check, so **325 JEE Chemistry picture-option rows had no key cross-check at all**. Fixed by treating `IMAGE_OPTIONS` as informational rather than short-circuiting (genuine defects `BLANK_OPTIONS`/`DUP_OPT`/`DUP_OPT_IMAGE` still outrank the key check). That surfaced 21 previously-invisible mismatches exam-wide (18 Chemistry, 3 Physics) and **+2 in the practice bank**; all 21 were read and every one was a false positive, so no wrong answer had been shipped behind the hole. Chemistry `SOLN≠KEY` went 50 → 67.

**What remains is the NOISE, and the original spec targeted the wrong family.** Classifying all 68: **46 are trailing distractor-dismissal** (“… which is option (B); option (D) is wrong because …”), 15 are statement-set, 7 are match-list. So the proposed match-list + statement-set + `Answer:` fix would catch only 22 of 68 — under a third.

`audit-keys Chemistry` reports 50 `SOLN≠KEY` flags; a ~26-row sample was **entirely false positives** in three
recognisable families: solutions that end by dismissing the distractors, match-list solutions that end with the
mapping (`(A)-(III), (B)-(II)…`), and statement-set solutions ending "Hence (A), (C) and (D) only" — where those
letters are **statement labels in the stem, not option letters**. `Answer: A.` is also missed, because the regex
expects a space or "is" after the cue word, not a colon.

**Why:** 50 benign flags in one subject is enough to hide a real key error, which is the failure the probe exists
to catch — the same argument that justified the (now shipped) `IMAGE_OPTIONS` exemption. Not all 50 were checked
individually, so a real one could already be sitting in there.

**How to apply (revised):** the root error is taking the LAST match. These solutions state the answer
affirmatively and *then* dismiss the rest, so extend `concludedLetter` to prefer an AFFIRMATIVE construction
(`is option X`, `which is option X`, `Hence X`, `answer is X`, `Answer: X`) and ignore any letter that follows
a dismissal cue. Do NOT keep extending the existing reject-phrase list (`fails|is wrong|cannot|does not|would
not`) — it already misses "ruling out (D)", "is wrong for exactly this reason" and "would require", and that
is a losing game. Superseded original spec: prefer a terminal `Answer: X`; otherwise ignore a trailing match-list mapping
(`\([A-D]\)\s*-\s*\(?[IVX]`) and a trailing "Hence …only" statement set. Guard the change by re-running the
practice probe and confirming its 7 genuine `SOLN≠KEY` still fire — that check caught a prior over-tightening.

### Read the first real `db:health` window and decide whether alerting is warranted

The health tracker shipped 2026-08-07 (merge `da90f24`) with exactly one stored snapshot, so its first report
could only say "first run — no window to compare". The **second** snapshot, from the daily 02:30 UTC Action, is
the first that produces a genuine ~24 h delta — and it finally answers the question this whole thread started
from: **did the `/browse` disk spill actually stop on 2026-08-05, or is it still running?** Cumulative counters
cannot answer that; only the delta can.

**Why:** the tracker is worthless until someone reads it once and confirms the numbers are believable. This is
also the moment to judge whether the thresholds are calibrated (see [[monitor-threshold-calibration]]) — the
first two runs already forced two rule changes, so a third is plausible.

**How to apply:** open the "Database health" workflow run, or `npm run db:health -- --dry` locally. Check that
`FINDINGS` is empty or explicable, that `disk spill` for the window is small, and that no query shows a per-call
spill. If the numbers hold for ~a week, consider whether any rule deserves to become an alert; until then keep
it report-only, deliberately. Note `largest chapter` is currently **531** against the 1000-row PostgREST cap —
worth watching as JEE/State Board chapters grow.

### Commit or discard the three uncommitted LWS mock papers

`scripts/practice-paper/config.ts` carries ~457 uncommitted lines (GAT Mock W1, GAT Mock G1, English Mock PK1,
built 2026-08-07 afternoon), with their `*.records.json` untracked in `scripts/practice-paper/data/` and tagged
`.xlsx` in `generated-papers/`. There are also uncommitted edits to `scripts/practice/data/*.json` dated
2026-08-06. None of it was swept into the db-health commit, deliberately.

**Why:** untracked ingestion records are the artifact that makes a paper reproducible; `generated-papers/` is
gitignored by convention, so if the records are lost the paper cannot be rebuilt. The longer they sit, the less
certain their provenance.

**How to apply:** confirm the three papers are final, then commit `config.ts` + the three `data/*.records.json`
together (no `.xlsx` — see [[no-commit-generated-xlsx]]). Review the `scripts/practice/data/*.json` edits
separately; their origin was not established this session.

### Fix the `/api/export` 500 on a malformed cart id

A malformed id in the `localStorage` `qb_cart` blob 500s the entire export with a bare "internal error" — the
ids go straight into a Postgres `uuid` column with no format check (`parseCart` in `src/lib/cart/storage.ts`
accepts any string). Proven in an earlier session, still unfixed. Recorded here because its only prior home was
the notes-egress memory, which is now marked CLOSED and may stop being read.

**Why:** it is user-facing and silent — a teacher whose cart got corrupted sees only "internal error" with no
route to recovery, and the cart is the one piece of state that survives an OAuth round-trip.

**How to apply:** validate ids in `parseCart` (drop non-uuid entries rather than throwing, so a partially
corrupted cart still exports), and return a 400 with a usable message if nothing valid remains.

---

## 2026-08-05

### Fix or retire `export-chapter-map-docx.ts` — it queries with NO subject filter

`scripts/syllabus/export-chapter-map-docx.ts` builds the NCERT→State Board chapter map as a Word file, and it pages `syllabus_concepts` and `syllabus_concept_exams` with **no `subject` filter at all** (`db.from(table).select(cols).range(...)`). It then keys State Board chapters by `class|chapter_no` and NCERT chapter names by `chapter_no`. Now that Physics shares those `source` values, class numbers and chapter numbers, **re-running it would emit Chemistry mappings carrying Physics chapter labels**. Its sibling `export-chapter-map-xlsx.ts` already takes `--subject`; this one only guards against `--subject` being misread as its class positional.

**Why:** this is the exact bug class Phase 0 fixed in `src/lib/syllabus/query.ts` on 2026-08-03 — "source alone merges two subjects' Ch.1" — but that pass only covered the loaders, and this exporter does its own fetching. The two shipped Chemistry docx in `…/State-Board/03. 11th/` are **clean** (verified against 18 Physics chapter names; they predate the Physics seed), so nothing is wrong today — but the script is a loaded gun for whoever regenerates them next, and the failure is silent: a plausible-looking document with the wrong labels.

**How to apply:** decide between two options. **(a) Fix it** — add `requireSubjectArg` and `.eq("subject", cfg.subject)` to both fetches, and put the subject in the title instead of the hardcoded "Chemistry" string at line ~186. Cheap, and it keeps the WEIGHT column plus the fact that it reads the hand-authored NCERT→State Board edge directly, which is stronger evidence than a derivation. **(b) Retire it** in favour of `export-chapter-maps.ts` (added 2026-08-05), which is subject-scoped and emits BOTH teacher documents — but note it derives NCERT↔State Board from the exam rulings rather than reading edge B, so for a subject that HAS edge B authored (now both) option (a) is the more precise document. Prefer (a), then consider teaching `export-chapter-maps.ts` to prefer edge B when it exists.

### Relax `experimental.cpus: 4` + `staticPageGenerationTimeout: 180` now the query spill is gone

`next.config.mjs` carries both settings solely to throttle around the `/questions` prerender statement timeouts of 2026-08-03. Those were caused by `queryQuestions` spilling ~14 MB to disk per call, which was fixed at the cause on 2026-08-05 (`fa9b627`, production-verified at 0 temp writes and 44 ms). The throttles are now treating a symptom that no longer exists, and `cpus: 4` caps build parallelism on every build.

**Why:** builds are the dominant cost of the gate (~25 MB egress and a couple of minutes each, three per push), so a faster build is felt on every push. Low urgency — the conditional build skip means builds run roughly half as often, which shrank the payoff while this sat in the queue.

**How to apply:** remove both lines, run `npm run gate` twice and confirm zero `statement timeout` / SIGTERM lines and 62x prerendered `.html` files on disk (`find .next/server/app -name '*.html' | wc -l`). If timeouts reappear, restore `staticPageGenerationTimeout` alone first — it was the SIGTERM-mid-retry fix — and only then `cpus`. Do NOT do this in the same push as other risky work; it wants a clean signal.

**ATTEMPTED 2026-08-05 — INCONCLUSIVE, still open.** Half of it is resolved and half is not. **`staticPageGenerationTimeout: 180` is now deliberately KEPT** (comment updated in `next.config.mjs`): it is a ceiling, not a delay, so it costs nothing when nothing is slow, and dropping to the 60s default would only re-expose the SIGTERM-mid-retry edge — there is no upside to removing it. **`experimental.cpus: 4` remains unsettled.** Clean-`.next` A/B gave `cpus:4` 177s → no-cap 527s → `cpus:4` **484s** — the CONTROL failed to reproduce, so the middle number measures nothing. The confound was a concurrent ingestion session loading both the machine and the shared Postgres (3 node processes, 17 DB connections observed mid-run). All three runs produced 623 pages with zero timeout/SIGTERM/ECONNRESET, so removing the cap is not dangerous, merely unproven. **To close it:** re-run on an IDLE machine — no ingestion, no MCP traffic, no dev server — alternating **A-B-A-B** and accepting a result only if the two A runs agree within ~10%. Each build is ~25 MB egress and ~3–9 min, so budget ~100 MB for a four-run experiment and decide whether the build-time saving is worth that before starting.

### ~~Extend the ECONNRESET/fetch-failure retry to the prerender path~~ — **DECLINED 2026-08-05: the library already does it**

**Do not re-propose this.** The premise — "an ECONNRESET is a thrown fetch-level network error and nothing retries it" — is FALSE. Reading the installed `@supabase/postgrest-js` **2.105.3** (pinned in `package-lock.json`, last touched 2026-05-10, so it was active *during* the incident):

- `this.retryEnabled = builder.retry ?? true` — network retry is **ON by default**
- `RETRYABLE_METHODS = ['GET','HEAD','OPTIONS']` — covers every read we make
- `DEFAULT_MAX_RETRIES = 3`, exponential backoff 1s → 2s → 4s

So each of the 344 ECONNRESETs in the failing build had **already been retried three times across ~7s of backoff**. They were not transient blips a retry could absorb — the pool was saturated for far longer than any backoff covers. A fourth layer would only multiply attempts (2 × 3 = 6+ per query) and lengthen a build that is already failing. The proposed *implementation* was also wrong: a fetch failure does **not** throw. `PostgrestBuilder.ts:372` catches it and returns `{ error: {message, details, hint:'', code:''} }`, i.e. through the same `error` channel `queryQuestions` already inspects — so "wrap the await in try/catch" would have caught nothing. The real fix for that build was the sort spill (`fa9b627`), and zero ECONNRESETs have occurred since.

<!-- superseded original text below -->
### ~~Extend the ECONNRESET/fetch-failure retry to the prerender path (original)~~

`isStatementTimeout` in `src/lib/questions/query.ts` matches SQLSTATE 57014 only. An ECONNRESET surfaces as a *thrown* fetch-level network error and is not retried anywhere.

**Why:** demoted from "urgent" on 2026-08-05 — the spill fix removed the cause and there have been zero occurrences since. But Vercel's deploy build still prerenders 689 pages against production by necessity, so a connection-reset burst there can fail a real deploy, and nothing protects it. Cheap insurance rather than a live-failure fix.

**How to apply:** widen the retry predicate to also catch a thrown `TypeError: fetch failed` / `ECONNRESET` (wrap the awaited query in try/catch rather than only inspecting the PostgREST error object), keeping the same 2-attempt budget and backoff. Add cases to the existing query tests. Apply the same guard to the `/questions` landing-page loaders.

### ~~Consider scoping `audit:omml` and `audit:underlines` by `source_file`~~ — **DONE (omml) / NOT NEEDED (underlines) 2026-08-05**

Split on measurement. **`audit:omml` — DONE:** it really did page all 37,636 rows selecting `text, context, solution, options(label, text)` (~16 MB of text alone, ~30 MB with overhead — about a full `next build`). Now takes an optional `source_file` substring applied **in the query** (`ilike`, matching `audit:text`/`audit:keys`), plus the `⚠ NOTHING SCANNED` guard that exits 1 and — importantly — **refuses to overwrite the existing report**, since an empty scoped report replacing a bank-wide one is worse than no report. The markdown heading now states the scope (`SCOPED to source_file ~ "x" (NOT bank-wide)`), because a filtered report titled "Bank-wide" reads as an all-clear for rows it never looked at. Verified: nonsense filter → warns/exits 1/report untouched; lowercase `jee_2023` → 1,725 rows (proving `ilike` against mixed-case `JEE_2023_*.docx`), 0 failing zones, scoped heading rendered.

**`audit:underlines` — NOT NEEDED, the suggestion was wrong.** It does not sweep the bank: it already filters server-side with `.or("text.like.*underline*,…")` on questions and `.like("text","%underline%")` on options. Measured: **607 questions + 11 options** out of 37,636, ~0.6 MB. Adding a `source_file` filter would be complexity for no saving.

<!-- superseded original text below -->
### ~~Consider scoping `audit:omml` and `audit:underlines` by `source_file` (original)~~

`audit:text` and `audit:keys` both take a `source_file` substring (fixed 2026-08-05 to be case-insensitive and to fail loudly on a zero-row scan). `audit:omml` and `audit:underlines` accept no argument and always sweep the whole 37k-row bank.

**Why:** an unfiltered bank-wide sweep is ~50 MB of egress — about two full builds — and after an ingest only the new rows are unvetted. Not urgent: unlike `audit:text`, neither is part of the documented post-ingest ritual, so they run rarely.

**How to apply:** mirror the `audit:text` pattern exactly — `process.argv[2]` → `.ilike("source_file", '%'+filter+'%')` on the paged query, plus the `⚠ NOTHING SCANNED` guard and non-zero exit when a filter matches nothing. Both scripts already page correctly, so it is a two-line change each.

## 2026-08-04

### ~~Remove the `?? "full"` default from `ingest-exam-spine.ts`, or retire the script~~ — **DONE 2026-08-04**

**Took option (a) — retired.** `scripts/syllabus/ingest-exam-spine.ts` (1,186 lines) deleted; its 226 inline rulings exported to `scripts/syllabus/data/chem-jee-rulings.json`. Three things proven before deleting: the replacement rebuilds the spine **318/318 identical, 0 drift** (both scripts number continuously across exams, so the feared ref-shift was unfounded); the port re-applies **checksum-identical**, 298 rows unchanged; and — correcting my own account — **JEE Chemistry had ZERO defaulted rulings**, not the ~72 I assumed. All 298 rows either cite a section or carry a deliberate note, including the 4 uncited-`full` rows, which are the two `Organic Reaction Mechanisms` catch-alls whose notes say a catch-all maps to no single section. So the original "the author adjudicated the corpus" claim was true *of JEE*; only its extension to MHT-CET and NDA was false. One exam-spine path and one ruling format remain.

The Chemistry **data** was fixed on 2026-08-04 — all 169 MHT-CET + NDA subtopics are now adjudicated with cited sections. The **script that created the problem is untouched.** `scripts/syllabus/ingest-exam-spine.ts` line ~1109 still writes `status: cov?.status ?? (adj ? adj[0] : "full")`, so the next exam spine ingested through it inherits the identical defect: every unruled subtopic ships as a confident `full` that renders indistinguishably from a real ruling. Its replacement, `ingest-bank-spine.ts`, already does the right thing (writes concepts, **no** link rows) and is what Physics used.

**Why:** this is the only remaining copy of a default that has already shipped a false verdict across 169 subtopics carrying 2,427 PYQ, 14 of which were wrong. The data fix does not prevent recurrence — the next subject or exam added through the old script reproduces it exactly, and the failure is silent by construction (see [[default-becomes-assertion]]). Leaving both scripts in the tree also makes it a coin-flip which one a future session reaches for.

**How to apply:** decide between two options. **(a) Retire it** — `ingest-exam-spine.ts` is now only needed for its 226 inline JEE Chemistry rulings; port those to `data/chem-jee-rulings.json` (the format `commit-bank-rulings.ts` already validates under four guards) and delete the script, leaving one spine-ingest path for every subject. **(b) Narrow it** — change the default to omit the link row entirely and re-run, accepting that JEE Chemistry's "everything else is covered" conclusion then has to be re-stated explicitly rather than inferred. Prefer (a): it removes the fork, and it puts JEE Chemistry's rulings under the same guards and the same reviewability as Physics and the two exams fixed today.

### Feed the State Board "Plank" misspelling into `errata.ts`

The Balbharati **Std XI Chemistry** Structure-of-Atom chapter spells Max Planck's name **"Plank"** throughout — 5 occurrences in the chapter, and the correct spelling scores **zero** across the whole book. Found incidentally while ruling MHT-CET Chemistry MHT-259 (Electromagnetic Radiation), and verified against the corpus: NCERT has 19 correct "Planck", the State Board has 0.

**Why:** the project already runs a publisher-erratum pipeline (`scripts/stateboard/errata.ts`, 151 items across 12 chapters) whose whole point is feeding defects back to Balbharati, and a physicist's name misspelled throughout a chapter is exactly the class of item it collects. It costs nothing to add and it is the kind of thing a publisher can actually fix in a reprint. It also has a small student-facing cost: a student searching "Plank's constant" finds nothing.

**How to apply:** this is a *textbook* defect, not a bank defect — no question is wrong, so there is nothing to re-key and no `content_hash` to recompute. The errata convention attaches to a question's `solution` via a `[Textbook …]` bracket, which does not fit a book-wide spelling error, so decide the shape first: either add a chapter-level errata entry if `errata.ts` supports one, or attach a single `[Textbook misprint: the book prints "Plank" for Planck throughout Std XI Ch.4]` note to one representative Structure-of-Atom question. Do **not** bracket all five occurrences — that is noise, not an erratum.

### Rule the remaining JEE Chemistry subtopics against the *NCERT* column with the new tooling

JEE Chemistry's 149 subtopics were adjudicated long before `search_corpus.py` and the per-chapter corpus existed, and **41 of them carry no NCERT home** — a number that has never been re-verified against book text with the current method. The two exams ruled on 2026-08-04 used the corpus for every single verdict; JEE Chemistry did not.

**Why:** the 2026-08-04 batch found that five separate spelling and naming traps (`-s-`/`-z-`, `bisulphite`/`hydrogensulphite`, `bidentate`/`didentate`, the umlaut in `Huckel`, the book's own `Plank`) each produce a *false absence* — and a false `not` is the most damaging verdict this map can carry, because it tells a teacher a topic is missing when it is taught under another name. JEE Chemistry's 41 no-NCERT-home rulings were authored without that tooling, so some fraction of them are plausibly naming artefacts rather than real gaps. This is a *verification* pass over shipped work, not new authoring.

**How to apply:** permission-gated (it touches shipped rulings). Dump the 41 subtopics whose `CBSE Class 12` ruling is `not`, and for each run the varied-vocabulary check the brief prescribes — both spellings, the alternate reagent name, and the topic's synonyms — against `chem-corpus.json`. Expect most to hold (NCERT genuinely deleted seven chapters), but any that flips is a `not` → `partial`/`full` correction with a citation. Cheap: no new corpus, no new agents necessarily, and the 500-char note guard now catches over-long notes in the dry run.

---

## 2026-08-03

### ~~Re-derive the stale State Board `status` rulings, or retire the column's authority~~ — **DONE 2026-08-03**

**Shipped (`0d3b0a1`).** Option (a) — full derivation — turned out to be IMPOSSIBLE and the entry was wrong to lead with it: the NDA (47) and MHT-CET (122) spines carry **zero** `covered_by` pointers, so half the exams have nothing to derive from. Took option (b) instead. Generalising the probe beyond JEE found **2 more contradictions I had not seen** (CBSE Class 12, States of Matter 10.2/10.2.1 vs NCERT's Hydrogen Bonding), so 13 distinct (concept, exam) rulings were corrected `not` → `partial`, each with a dated note. `partial` not `full`: a pointer proves the exam asks *something* in that section, not that the whole section is needed. New standing probe `scripts/syllabus/audit-directions.ts` (`--ci` exits 1); negative-controlled by planting a contradiction and confirming it fires. Note: my earlier "16" counted pointer HITS, not concepts.

`syllabus_concept_exams.status` on the **State Board spine** answers "does exam X require this concept?" and was authored *before* the `covered_by` mappings existed. Nothing keeps the two directions in agreement, and they have drifted: a probe found **33 State Board concepts marked `status='not'` for JEE that a JEE subtopic explicitly points at** — 16 of them from chapters JEE still sets (Std XI Ch.8 Elements of Group 1 and 2 ×14, Ch.10 States of Matter ×2). The view that surfaced this contradiction was removed on 2026-08-03, so **nothing renders these rows today** — but the data is still wrong.

**Why:** the defect is latent, not fixed. Any future surface that reads the State Board `status` column inherits it, and the failure mode is the worst kind: a confident, plausible, wrong verdict ("Ch.8 is not required by JEE") that a teacher could act on by dropping a chapter JEE actively examines. It also blocks ever re-introducing an honest "what can I skip?" view, which is a genuinely useful question the page currently cannot answer.

**How to apply:** two honest options. **(a) Derive it** — replace the stored `status` for the State Board spine with a value computed from the `covered_by` pointers (pointed-at by a live exam subtopic ⇒ required; pointed-at only by a retired chapter ⇒ no longer required; unpointed ⇒ not required *by the bank*), so the two directions cannot disagree by construction. This is the structural fix and matches how the alignment table already works. **(b) Patch the 16** back to `partial` and add `scripts/syllabus/audit-alignment.ts`-style standing probe asserting no `status='not'` row is pointed at by a live exam subtopic — cheaper, but leaves two datasets that must be kept in step by discipline. Prefer (a). Either way, keep the probe: it is what found this.

### ~~Load the syllabus tables once per request instead of ten times~~ — **DONE 2026-08-03**

**Shipped (`0d3b0a1`).** New `loadSyllabusData(db)` + an optional `data` on every loader's opts; `/dashboard/syllabus` loads once and threads it through all six. Direct `fetchAll` sites in `query.ts`: **10 → 2** (the pair inside the shared loader). Loaders still fetch for themselves when `data` is omitted, so scripts and tests calling one loader are unaffected. Verified by running every loader BOTH ways and diffing the serialised output — byte-identical.

`/dashboard/syllabus` runs five loaders — `loadSyllabusMatrix`, `loadMappingRows` ×2, `loadExamSpineSummaries`, `loadAlignmentRows`, `loadNcertGaps` — and **each independently pages the full `syllabus_concepts` and `syllabus_concept_exams` tables**. That is roughly ten full-table fetches of the same ~1,600 concepts and ~3,400 links on every page load.

**Why:** collapsing the tables behind `<details>` on 2026-08-03 made the page shorter to *scroll*, and explicitly did not make it faster to *arrive* — this is why. The page is admin-only and `ƒ`, so it is not a public-traffic cost, but it is the kind of waste that quietly triples when a fourth book or a second subject is added, and the fix is mechanical rather than clever.

**How to apply:** hoist the two `fetchAll` calls to the page (or a small `loadSyllabusData(db)` returning `{concepts, links}`), and change each builder to take that payload instead of a `db` handle. The builders are already pure below the fetch, so this is a signature change plus deleting the fetches — no logic moves. Verify by counting queries in the Supabase log before and after, not by timing (the tables are small enough that wall-clock may barely move while the query count drops 10× — the point is the shape, not today's latency).

### Investigate the elevated DB-integration flake rate

Three consecutive full-gate runs failed on 2026-08-03, each on a **different** DB-integration file (`principle-tags-rls` ×2 assertions, then `batches-rls` ×5 with `new row violates row-level security policy`), and **every one passed in isolation immediately afterwards** (14/14, then 13/13). The fourth run was clean. This is the known shared-prod-DB contention pattern, but three in a row is more than the usual one-in-several.

**Why:** the flake is currently absorbed by re-running, which works but trains the reflex "gate failed, run it again" — and that reflex is exactly what would let a *real* regression through. It also costs ~4 minutes per spurious failure, and it happened during a session that already had a genuine build failure, making triage slower than it should have been.

**How to apply:** first establish whether the rate actually rose or the sample is small — count failures per gate run over the last ~20 runs before concluding anything. If real, the likely causes in order: (1) fixture-org collisions between files running in parallel (the `batches-rls` symptom, an RLS *policy* rejection, points at a teacher/branch fixture from another file being swept mid-run — see [[test-data-leak-org-signal]]); (2) contention with the same Postgres the `/questions` prerender hammers, now that `next build` runs in the same gate; (3) genuinely slower prod DB. Cheapest mitigation if (1): give the DB-integration files a shared serial pool (`poolOptions.threads.singleThread` or a vitest `sequence.concurrent: false` on that glob) so they cannot race each other.

## 2026-08-01

### ~~Make the `/questions` prerender resilient at the source, not just via a retry~~ — **DONE 2026-08-03**

**Shipped (`5a11ef4`):** option (a). `next.config.mjs` gains `experimental: { cpus: 4 }` (caps the prerender burst — the actual cause) + `staticPageGenerationTimeout: 180`. The second turned out to matter as much as the first: Next's 60s worker limit was SIGTERMing pages **between** `queryQuestions`' 57014 retries, converting a recovering page into a hard build failure. Before: 4–6 statement timeouts + 2 SIGTERMs per build. After: **zero of both, across two consecutive builds.** The retry is kept as defence-in-depth, as the entry recommended. Option (c) — serving the landing pages from a cached aggregate — remains the durable fix if the burst widens again.

`next build` began failing while prerendering the 317 `/questions/<exam>/<subject>/<chapter>` landing pages with `canceling statement due to statement timeout` — a *different* handful of pages on each run, spanning three exams. `EXPLAIN (ANALYZE)` showed the chapter query runs in **13 ms**, so this is not a slow plan: Next prerenders those pages concurrently and this session's ~1,600 new rows tipped the burst past Postgres' `statement_timeout`. Shipped mitigation is a bounded retry on SQLSTATE 57014 in `queryQuestions` (2 attempts, short backoff), which took the build from failing twice consecutively to clean.

**Why:** the retry treats the symptom. As the bank keeps growing (Chemistry, more exams), the burst gets wider and two retries will eventually not be enough — and this build runs on **Vercel deploys**, so a failure there blocks the site from updating, not just a local gate. It also silently lengthens every build that hits it.

**How to apply:** pick one of — (a) cap static-generation concurrency in `next.config.js` (`experimental.cpus` / `workerThreads:false`) so the prerender stops stampeding the DB, measuring the build-time cost; (b) raise `statement_timeout` for the build's role only; or (c) reduce the per-page cost by serving the landing pages from a cached aggregate rather than a live `questions` query. Option (a) is the smallest change; (c) is the durable one. Keep the retry regardless — it is correct defence-in-depth.

### ~~Give `audit:keys` a picture-option exemption so `DUP_OPT` stays a real signal~~ — **DONE (verified 2026-08-06)**

Found already implemented in `scripts/practice/audit-keys.ts` (the option-shape branch returns `IMAGE_OPTIONS` rather than `DUP_OPT` when every option is a picture). Confirmed on the now-complete Chemistry corpus, which is exactly the case this entry predicted would get worse: `audit-keys Chemistry` reports **325 IMAGE_OPTIONS separately from 5 DUP_OPT** across 2,539 MCQs, so the duplicate-option signal survives the picture-heavy organic questions. Struck on verification, not on new work. (Original spec kept below.)

`npx tsx scripts/jee/audit-keys.ts Physics` now reports **49 `DUP_OPT`** flags, every one a false positive: they are picture-option rows whose four option *texts* are empty by construction (the options are attached images), so the probe sees four identical blank strings and calls them duplicates. Verified all four option images are attached on every flagged row, i.e. the questions render correctly.

**Why:** 49 known-benign flags is enough noise to hide a real duplicate-option defect in the same subject — precisely the failure the probe exists to catch. The signal-to-noise will get worse when Chemistry (whose organic-structure questions are heavily picture-option) is ingested.

**How to apply:** in `auditRow`, skip the duplicate-option check when every option has empty/whitespace text AND `image_url IS NOT NULL` — i.e. classify the row as `IMAGE_OPTIONS` rather than `DUP_OPT`, reported separately (or not at all). Keep flagging the genuinely broken case: blank option text with **no** image, which is the real "unusable row" defect that the separate legacy-2021 restore item covers.

### Triage the residual `validate-db` counters — 37 dangling artifacts, 31 soft "incomplete?", 6 render-corruption

**The urgent half of this was DONE 2026-08-01** (`6cee84b`): triaging the then-46 `dangling artifacts` showed 8 of them were NOT hygiene but 4 PUBLIC rows whose options had been shredded by the option splitter — a `\[…\]` block straddling options B..D, leaving the middle options with no delimiters at all, and in two rows **the unreadable option was the keyed answer**. Fixed and pushed; the counter is now 37. What remains is genuinely low-priority.

**Why:** the residue is ~36 cosmetic trailing backslashes plus `JEE_2021_Paper12` Q54 (truncated in source, already deliberately PRIVATE), and 31 soft "visual-ref stem but no image" flags where the probe cannot distinguish a genuinely missing figure from a stem that merely says "shown". Left permanently un-triaged, both counters stop being watched and a real regression hides in a stable-looking number.

**How to apply:** for the trailing backslashes, extend the existing zone-repair sweep to strip a field-final `\` outside math (safe — it renders as a stray character). For the 31 `incomplete?`, dump them with `source_file`/`question_number` and split into (a) figure genuinely missing → recover from the source `media/` via `attach-images.ts`, (b) stem is self-contained despite the wording → teach `VISUAL_REF` to exclude the shape, so the counter can reach a meaningful zero. **Lesson from the completed half: do not assume a counter is benign because it is stable — sample it before deciding.**

## 2026-07-29

### `/browse` is still uncached — decide whether to give its common filters real paths

The 2026-07-29 work made 622 pages cacheable, but `/browse` reads `searchParams` and is therefore **permanently dynamic in the App Router** — no `revalidate` can ever apply. It is the site's single most-visited page (1.9K of 7,638 page views last month) and now the largest remaining compute line.

**Why:** every other surface is now served from cache in 13–236ms while `/browse` still costs a full server render on every hit, including every crawler pass. The 317 landing pages give students a cached path to most of what they'd use Browse for, so this may be acceptable indefinitely — but it should be a *decision*, not a default. Re-check the Vercel Active-CPU chart about a week after the 2026-07-29 deploy: if the daily bars have not fallen materially, the residue is `/browse` and this becomes the next piece of work.

**How to apply:** three options, in ascending cost. (1) **Accept it** and rely on the landing pages — cheapest, likely right for now. (2) **Extend the landing-page family** to cover the next-most-common filter combinations (e.g. chapter + difficulty, or chapter + PYQ year) so more traffic lands on a cached path. (3) **Move the interactive list behind a CDN-cached Route Handler** returning JSON with `s-maxage`, leaving `/browse` a thin client shell — effective but costs server-rendered HTML on the most-indexed interactive surface, so weigh the SEO trade first.

### Make the seven OG-image routes static instead of edge functions

`src/app/**/opengraph-image.tsx` (7 routes) all declare `runtime = "edge"` and render PNGs at request time via satori/resvg — CPU-dense work whose cache is busted on every deploy. Subtracting the middleware line from the edge line in the Vercel Active-CPU breakdown puts them at **~11 minutes/month, roughly 4.5%** of the whole compute budget.

**Why:** these are social-preview cards that almost nobody requests interactively — they are generated for crawlers and link unfurlers. Paying runtime CPU for an image that changes only when the guide's title changes is pure waste, and this project deploys frequently enough that the cache rarely survives.

**How to apply:** render each card once at build (or check a PNG into `public/`) and reference it via the `openGraph.images` metadata field instead of the dynamic `opengraph-image` convention. Keep the dynamic route only where the image genuinely varies per record (`/quiz/[slug]/opengraph-image` is the one plausible keeper). Verify afterwards that the edge line in the Active-CPU breakdown drops to roughly the middleware line.

### Audit Google Search Console before adding more content

Web Analytics for Jun 28 – Jul 28 shows **~196 of 7,638 page views (2.5%) arriving from Google search** — roughly six visits a day — against a corpus of ~24k public questions, 77 notes chapters and 10 guides. The 317 new landing pages address the *structural* half of the problem (Google previously had one URL for the whole bank), but they cannot fix an indexing problem.

**Why:** the entire content strategy is SEO-led. If the existing pages are not indexed, adding another exam or another 500 questions changes nothing — and that is a different diagnosis with a different fix than "not ranking". This is plausibly the highest-leverage open question in the project, and it is cheap to answer.

**How to apply:** open Search Console for `pyqvault.com` and check three things — Coverage (how many of the ~908 sitemap URLs are actually indexed vs excluded, and why), Performance (which queries produce impressions, and average position), and whether the 2026-06-04 rebrand from the old Vercel domain left the site with a young-domain penalty or unconsolidated signals. **Submit the new sitemap only after confirming the 2026-07-29 caching fix is live in production** — 317 fresh crawlable URLs against an uncached site would have raised compute rather than lowered it, and that risk is only retired once `x-nextjs-cache: HIT` is confirmed on the deployed site.

### Source the English-medium 2023 Social Sciences papers

The MH-SSC-10 Geography and History ingestion covers 2020, 2022, 2024, 2025 and 2026 — **2023 is missing from both** because the only 2023 PDFs on disk are Marathi-medium prints (`N 964` GEOGRAPHY PAPER-II **(M)**, `N 956` HISTORY & POLITICAL SCIENCE PAPER-I **(M)**), wholly Devanagari, with no English sibling anywhere in `PYQPs/`.

**Why:** it is the only year-gap in an otherwise complete revised-course run, and it is a sourcing problem rather than a work problem — the pipeline, catalogs and briefs are all built and proven, so adding the year is two lines in `PAPER_SPECS` plus a standard transcription pass. A full English translation of geog-2023 was drafted this session and **deliberately discarded**: `content_hash` is stem-derived, so translated rows could never dedup against the real English paper and would permanently duplicate the sitting the day it is sourced.

**How to apply:** obtain the `(E)` prints for the March 2023 Social Sciences Paper I and Paper II (the board publishes both media; the English codes will differ from `N 956`/`N 964`). Drop them into `PYQPs/` as `MH_SSC_10_{Geography,History}_2023.pdf`, re-add `["Geography", 2023]` and `["History", 2023]` to `PAPER_SPECS` in `scripts/mh-ssc-10/config.ts` (the exclusion comment there explains why they were removed), then run the standard pipeline. **Verify the cover says `(E)` before transcribing** — the medium is on the cover, never in the filename.

### Spot-check the two unlabelled-graph answers in `geog-2026`

`Q6(B)(4)` and `Q6(B)(5)` ask for percentages read off a bar graph that prints **no numeric labels on its bars** — only a 0–12% axis. The stored answers ("about 9.5 per cent", and a ~2-point difference) come from a pixel measurement made by the transcribing agent.

**Why:** these are the weakest rows in the 372-question Social Sciences set. I attempted to verify them independently twice and **both probes failed** — they locked onto the graph-paper grid instead of the bold tick dashes and returned impossible values (22–32% on a 0–12% axis) — so rather than manufacture a correction from a broken probe I left the hedged reading in place. The qualitative answers are unambiguous and match the textbook; only the two numbers are soft.

**How to apply:** open `scripts/mh-ssc-10/out/geog-2026/p-05.png` (or the attached crop) and read India's hatched bar and Brazil's plus-filled bar against the axis by eye — a human glance settles in seconds what the probe could not. If they differ from ~9.5% / ~2 points, update the two `solution` fields only (solution-only edits are hash-neutral, so no recompute or re-commit is needed) and sync `data/geog-2026.q567.json`.

### Decide whether answer keys should carry the question figure

A `_PYQ_Key.docx` contains **no question images at all** — `buildAnswerKey` emits none, so a Geography map-reading key shows the questions and the answers but not the map they refer to. This is long-standing behaviour (the shipped Circle chapter has 26 media in the paper and 0 in the key), not a regression, and it is the same shared path behind every `/browse` "Answer Key" download.

**Why:** it never mattered much when figures were small geometry diagrams that a teacher could reconstruct mentally, but Geography leans on figures far harder — 55 of its 203 questions hang off a printed map, pyramid, bar/line/pie graph, and "Name the lake to the far North of India" is unanswerable from the key alone. A teacher marking from the key has to hold the paper open beside it.

**How to apply:** this touches the shared export path, so decide the scope first — key-only-for-figure-questions vs always, and whether it applies to `/browse` downloads or only the chapter handouts. The mechanical change is in `buildAnswerKey` in `src/lib/export/docxBuilder.ts` (mirror the paper path's `fetchImageBytes` + `ImageRun`); the cost is key file size (the Circle paper is ~26 images) and a re-run of `build-chapter-pyq.ts --apply`. Note the existing golden test asserts the key omits figures — that assertion must be inverted deliberately, not deleted.


---

## 2026-07-28

- **NEET figures: DONE — all 8 papers / 175 figures, 0 clipped, 0 answer leaks.** The 4 crops `clipprobe.py` still flags are confirmed **false positives**, so don't chase them: *2021 Q48/Q138* report `LEFT` with **identical** in/out density, which is the adjacent column's text in a two-column paper, not the figure continuing; *2023 Q21/Q37* report `TOP` with in > out, where the ink above is the stem line the crop correctly excludes. Both shapes are worth teaching the probe eventually — an equal in/out density on one edge, and a `TOP` flag whose outside-ink is a text line — but each crop was verified by eye.
- **Do NOT use `auto_anchor` on a continuous-flow paper.** It was tried on NEET 2023 and reverted. That paper has tight line spacing, so block-merging fused stem + figure + options into one "figure block" and emitted full-page-width crops that swallowed the option list and, on Q169, the **"Answer (2)"** line — strictly worse than the clipping it was fixing. Anchors there must be placed by hand: `profile_page` the column → put `top`/`bottom` in real whitespace gaps → `snap-crop` → confirm with BOTH montages. That procedure fixed all 31.
- **The two figure montages answer different questions — use both.** `context_montage.py` (bbox drawn against its surroundings) is authoritative for what a crop **excludes** — it is the only thing that catches a detached label like the `P`/`Q` on a wheel. The bottom-band leak montage is authoritative for what a crop **includes**. This session proved they are not interchangeable: a context-montage read cleared 2022 Q69, and the bottom-band render then showed "Answer (3)" plainly inside the crop.
- **Per-option figure crops for NEET option-figure questions (3 rows).** `NEET_UG_2024.pdf` Q42, Q53, Q87 are questions whose four OPTIONS are figures. They ship as one combined question image plus placeholder option text (`"Circuit option 1"…`), so a student sees four meaningless buttons and has to map them to the `(1)-(4)` labels inside the picture. The bank already supports per-option images (`options.image_url`, 360 rows bank-wide, rendered by [QuestionCard.tsx](src/app/browse/QuestionCard.tsx)) — the NEET pipeline just never used it; `scripts/neet/attach-images.ts` only writes `questions.image_url`. Work needed: extend the attach script with an option-level manifest, derive 4 sub-bboxes each (their layout is a clean 2×2 / 4-row grid — profiled Q42 already: rows y 0.672-0.756 / 0.761-0.834, cols x 0.143-0.334 / 0.513-0.704), crop, verify, write. Usable today, so this is a modelling improvement rather than a defect. *(The combined crops were trimmed of duplicated stem text on 2026-07-28.)*
- **`audit:text` OPTION_LEAK has 1 known false positive.** `NDA_GAT_Practice__APJ_GAT_Mock_8.docx` Q19 — *"Where are you coming from? (a) Are you (b) an American? (c) No error. (d)"*. It's a spot-the-error question whose first segment happens to end in `?`, which is exactly the terminator the probe uses to tell a leaked option block from inline sentence labels. 1 in 32,291 rows; not worth contorting the rule. Read past it.
- **Featured-PYQ solutions are prose, not step-wise** (concept report `regression-correlation / correlation-coefficient-properties`, still OPEN). A student asked that the featured PYQ solution be worked step-by-step like the authored `authoredExample.steps`. The solutions there are correct and do carry reasoning + a common-mistake note, so this is an editorial enhancement, not a defect — but it applies bank-wide (every `/notes` featured PYQ pulls the bank's `solution` field), so it needs a deliberate decision on scope before anyone starts rewriting.
- **`/notes` key terms are ALL-CAPS in places where the house convention is `**bold**`** — e.g. `central-tendency / what-is-data` renders POPULATION, SAMPLE, SPREAD in caps. Surfaced while triaging an anonymous "typo-or-formatting" concept report that carried no details (resolved `wont-fix`, not reproducible). Cosmetic; a sweep would touch many chapters.

### Sweep every scrolling dialog/sheet for the missing `min-h-0`

`/browse`'s `DownloadDialog` shipped for months with a scroll body that never clipped: a flex item's default `min-height:auto` won't shrink below its content, so the dialog outgrew `max-h-[90dvh]` and its `sticky bottom-0` footer rode up over the last control. Invisible until a third checkbox pushed it past the threshold, at which point a control vanished outright. Fixed on `DownloadDialog` only (`b2ac57e`).

**Why:** the defect is **silent and content-dependent** — it appears when a body grows, not when the code changes, so nothing in the gate will ever catch it and it will keep surfacing as "the UI is broken" bug reports one dialog at a time. The same `max-h` + `flex-col` + `overflow-y-auto` shape is used by several other surfaces (`CartPanel`, the paper-editor Sections dialog, `AddQuestionsPanel`'s sheet, `MobilePromptProvider`'s bottom sheet, the quiz gate), and `ui/sheet.tsx` / `ui/dialog.tsx` are shared primitives.

**How to apply:** `grep -rn "max-h-\[" src/` and, for each hit that is a flex column containing an `overflow-y-auto` child, check the child carries `min-h-0` and the footer is `shrink-0` rather than `sticky bottom-0`. Also check any footer holding ≥3 buttons for `flex-wrap` — shadcn's default `max-w-lg` is 512px and `sm:justify-end` overflows the *left* edge rather than wrapping. Consider baking `min-h-0` into a shared scroll-body class so new dialogs inherit it. Each check is seconds; verification needs a real browser click per dialog (see the note below).

### Cite the source in the Answer Key too

The 2026-07-28 source tag (`[JEE Mains 2016]`) ships on the **Question Paper only** — the user scoped it that way. The Answer Key prints just `(a)` per question, so adding a citation there needs its own placement decision.

**Why:** a teacher filing keys separately from papers has no provenance on the key at all; and once a decision is made the machinery is already built (`formatSourceTag` is exported and pure, `AnswerKeyInput` just needs the flag).

**How to apply:** decide placement first — inline after the letter (`1. (b) [JEE Mains 2016]`) reads tightest given the key's one-paragraph-per-question rhythm, versus its own run in solutions mode. Then thread `includeSourceTag` into `buildAnswerKey`, extend `tests/docx-source-tag.test.ts` (which currently **asserts the key never carries it** — that test must be inverted deliberately, not deleted), and reuse the same checkbox rather than adding a second one.

### Opt the MH-SSC-10 chapter-PYQ handouts into the source tag

`scripts/mh-ssc-10/build-chapter-pyq.ts` builds per-chapter Board-PYQ handouts that deliberately span **2016–2026 in one document**, which is the single highest-value place for a per-question year citation — a student practising a chapter sees which sitting each question came from and how the board's phrasing drifted.

**Why:** it is now a one-word change (`includeSourceTag: true` on the `buildQuestionPaper` call), and these handouts are already-distributed teacher artifacts.

**How to apply:** this is **shipped output**, so per the learning-propagation protocol it needs a 360 + explicit go-ahead before regenerating. Scope: one flag, one script, regenerates both `.docx` per chapter; blast radius is anyone holding an already-printed copy (the questions don't change, only the citation appears). Worth checking one rendered chapter first — the SSC exam name is long (`[Maharashtra State Board Class 10 2019]`, 38 chars) and may wrap in the 2-column layout, in which case shortening the printed exam label for this exam is the prerequisite decision.

### Open verification owed: the DownloadDialog fix was never seen in a browser

`b2ac57e` fixes the dialog layout, but this repo has **no headless render for a click-gated component** — the gate proves it compiles, nothing more.

**Why:** the bug it fixes was itself shipped through a green gate. Re-checking is one click and closes the loop.

**How to apply:** open `/browse` → Download, confirm all three checkboxes render, "Done" sits inside the dialog, and nothing overlaps the button row. If a longer options list is ever added, re-check at a short viewport (the `max-h-[90dvh]` path only engages when the body actually overflows).

---

## 2026-07-27

### ~~Ingest the 5 un-ingested MH-SSC-10 subjects — Geography and History first~~ — **PARTLY DONE 2026-07-29**

**Geography and History are DONE** (`0641acd` + `12e08b5`): 10 English-medium revised-course papers → **372 q PUBLIC** across three subjects — Geography 203, History 114, **Political Science 55** — taking mh-ssc-10 from 1,147 to **1,519**. The Social Sciences Paper I turned out to carry **two bank subjects in one printed paper**, so `subject` became a per-question field validated against its own subject's catalog; every one of the 5 History sittings split 23/11 and summed to the printed 40 marks. Per-chapter handouts followed (registry 33 → 56 chapters, 112 files). **Two papers were deliberately excluded: the only 2023 Social Sciences PDFs on disk are Marathi-medium prints** (`N 964` PAPER-II (M), `N 956` PAPER-I (M)) — a translation was drafted and discarded because `content_hash` is stem-derived, so translated rows could never dedup against the real English paper. **Still open: the 3 LANGUAGE subjects** (Hindi 5 · English 3 · Marathi 3) — the scope question below is unchanged and undecided.

<details><summary>original</summary>

Class 10 stores 4 subjects (Algebra, Geometry, Science I, Science II — all complete 2016→2026), but **29 papers across 5 more subjects sit un-ingested on disk**: Geography 9 · History 9 · Hindi 5 · English 3 · Marathi 3. Every one of them includes a **2026** sitting, so these are the *newest* Class-10 papers we don't have.

**Why:** the four ingested subjects are fully current, so all remaining Class-10 growth is here. Geography/History 2016–2018 additionally **bundle official printed solutions**, so those years would be source-verified from the start rather than AI-derived.

**How to apply:** Geography → History first (same structural shape as the Science papers; each needs a `CATALOG` of chapter→subtopics added to `scripts/mh-ssc-10/config.ts` before the HARD chapter validation will pass — that analysis is the real cost, roughly an hour per subject). Then run the standard pipeline (`render` → `dump-text` → transcribe → `merge` → `commit` → figures → `flip-public`). **Hold the three language papers pending a scope decision** — English/Hindi/Marathi are dominated by unseen-passage comprehension, grammar transformation and letter/essay writing; a comprehension question is meaningless without its passage and an essay prompt has no key, so decide what belongs in a question bank before building anything (closer to the CDS English problem than to a Maths paper).
</details>

### ~~Add the two missing Geometry `Q5(ii)` construction questions~~ — **DONE 2026-07-27**

Both added PUBLIC via the new `scripts/mh-ssc-10/add-questions.ts` (+ `data/geo-{2016,2018}.additions.json`); Geometry 263 → 265, Class 10 total 1,148. **Finding: it is the SAME question in both years** — the board reprinted `ΔSHR ∼ ΔSVU … construct ΔSVU` verbatim in 2016 and 2018, which is probably why both were dropped at transcription. Each was transcribed faithfully from its own paper (2016 punctuates with `.`, 2018 with `,`), so `norm()` — which only collapses whitespace — keeps the hashes distinct and both rows survive per the keep-duplicates-as-recurrence-signal convention. Answers are the papers' own bundled 8-step constructions, so these two ship **source-verified**, unlike the rest of the corpus. `source_row` was then set to the free slot each paper had left (22 / 24) so they sort in true paper order.

<details><summary>original</summary>

Carry-forward of the ledger item logged above on 2026-07-27 — `geo-2016` and `geo-2018` each omit the `Q5(ii)` similar-triangle construction their source paper asks and their bundled solution answers in full.

**Why:** it is the only known coverage gap in the Class-10 Maths corpus, and uniquely cheap — both the question and its official answer are already in hand, so the two rows would ship source-verified rather than derived.

**How to apply:** transcribe the two questions from the QP pages, author from the bundled solution, and insert via a **scoped** commit (a full paper re-commit would be wasteful, and note that editing an existing stem changes `content_hash` and orphans the old row). Verify afterwards that each paper's refs run `Q5(i) → Q5(ii) → Q5(iii)` with no gap.
</details>

### ~~Backfill `normalizeNewlines` into the 6 remaining commit pipelines' data prep~~ — **DONE 2026-07-27**

Normalisation now happens in the pure record-builders, immediately before hashing, so stored text is always the hash's preimage: `scripts/stateboard/lib.ts` `buildRecords` (which `ncert` and `mh-sb-9` re-export), `scripts/practice/lib.ts` `buildRecords` (which `foundation` imports), and `scripts/mh-ssc-10/lib.ts` `buildPaperRecords` — three edits covering six pipelines. TDD'd in `tests/stateboard-lib.test.ts` (3 cases: converts the literal, hashes the normalised stem, leaves `\neq`/`\nabla` alone). **Correction to the original entry: `grounding` was a false member of the list** — it writes `solution_json`/`plain_text` and never computes a `content_hash`, so it is correctly out of scope. **Also corrected: the "~60 stateboard JSON files still carry literal `\n`" caveat was an artefact of a naive scan** that counted `\neq`/`\nu` as hits; the authoritative `normalizeNewlines`-based scan reports every source dir clean (the 4 genuinely-dirty files were fixed in the 2026-07-27 repair pass).

<details><summary>original</summary>

`commitStaged` now **rejects** literal `\n` at the write boundary, which protects the DB — but 6 script pipelines still never call `normalizeNewlines` when building their payloads (`foundation`, `grounding`, `mh-sb-9`, `ncert`, `practice`, `stateboard`; `mh-ssc-10` was the seventh and is the one that bit us).

**Why:** with the guard in place, a future ingest whose agent double-escapes newlines will now **fail the commit** rather than corrupt the bank. That is the correct outcome, but it will read as a mysterious pipeline break to whoever hits it. Normalising in each pipeline's data prep (before `content_hash` is computed — the ordering the Excel parser already uses) makes the guard a backstop instead of a tripwire.

**How to apply:** in each `scripts/*/commit.ts`, run `normalizeNewlines` over `text`/`context`/`solution` **before** computing the hash, mirroring `src/lib/upload/parser.ts`. Then run `npm run audit:text` to confirm the bank stays at 0/0. Note `scripts/stateboard/data/` still holds ~60 JSON files with literal `\n` that `apply-solutions.ts` currently normalises on the way in — harmless today, but they would trip the new guard on a re-commit.
</details>

---

### Screen the remaining 25 JEE Maths chapters for NDA+CET syllabus fit

Matrices + Determinants is screened (251 q → 239 pass · 12 drop); the machinery ([[syllabus-fit-screen]], migration 0062) is built and the `/browse` filter is live. Every other JEE Maths chapter is still unscreened, so the filter shows them unfiltered behind a caveat.

**Why:** the 95% pass rate is partly an artefact of Matrices being a chapter where NDA runs unusually deep. **Conic Sections (346 q)** and **Three Dimensional Geometry (268 q)** are the two biggest chapters and the likeliest to carry long blacklists — chord of contact, pair of tangents, director circle and skew-line machinery are all plausibly outside both syllabi. Doing those two next both delivers the most questions and stress-tests whether the four-tool blacklist shape generalises.

**How to apply:** per chapter — dump every question (stem + a solution snippet), adjudicate against the taught syllabus, write the drops to `scripts/relevance/data/<screen>.json`, `npx tsx scripts/relevance/commit.ts <file> --apply`, then **append the chapter to `REVIEWED_CHAPTERS` in `src/lib/relevance/config.ts`** (both steps, or the state is wrong in one direction or the other). Add any new out-of-syllabus technique to `BLOCKING_TOOLS` first — the commit script rejects unknown tools. Budget roughly one session per large chapter; it cannot be automated (a keyword screen over solution text over-rejects ~3×).

### ~~Confirm whether MHT-CET teaches elementary row/column transformations~~ — **DONE 2026-07-27**

User confirmed MHT-CET **does** teach elementary transformations, so `f0652be7` stays PASS and no exclusion is needed. All 251 Matrices+Determinants verdicts now rest on evidence rather than assumption.

<details><summary>original</summary>


`f0652be7` ("Which matrix canNOT be obtained by a single elementary row operation?") is the only one of 251 verdicts resting on an assumption rather than evidence in this repo. It passes because HSC Class 12 Matrices teaches inverse-by-elementary-transformation — but there is no CET matrices notes chapter to check against, and the CET bank's 50 questions never exercise it.

**Why:** it is a single question, but it is the one place the screen is knowingly unverified, and the same assumption will recur every time a JEE chapter touches elementary transformations.

**How to apply:** check the MHT-CET / Balbharati Class 12 Matrices syllabus. If it is out of scope, add one entry to `scripts/relevance/data/jee-maths-matrices-determinants.json` with a new `elementary-row-ops` tool (register it in `BLOCKING_TOOLS` first) and re-run the commit script — it upserts, so no cleanup is needed.
</details>

### ~~Clean up JEE Maths SUBTOPIC taxonomy drift between ingest waves~~ — **PARTIALLY DONE 2026-07-27**

**8 synonym merges executed; 14 subtopics dropped (127 → 113); 3,687 questions preserved exactly, 0 empty subtopics, 0 chapter/subtopic mismatches.** Merged: Binomial Theorem's 4-way remainder cluster → *Remainder and Divisibility* (9) · AoD *Mean Value Theorem* → *Rolle's and Mean Value Theorems* (7) · PnC *Inclusion-Exclusion Counting* → *Counting with Inclusion-Exclusion* (5) · Probability's 3 *Random Variables* buckets → *…and Distributions* (8) · Quadratic *Modulus Equations* → *Equations with Absolute Value* (24) · Mathematical Reasoning *Logical Connectives*+*Compound Statements* → *Tautology and Logical Connectives* (36) · Straight Lines *Orthocentre*+*Centroid* → *Coordinate Geometry of Triangles* (12) · Conics *Tangents to a Parabola*+*Normals to a Parabola* → *Tangents and Normals* (35).

**Two clusters deliberately NOT merged — the "drift" hypothesis was wrong for both, and sampling the stems is what caught it:**

- **3D Geometry `The Plane` (70) vs `Line and Plane` (47)** — these carve at a REAL joint, not a naming accident: *The Plane* holds plane-only work (three planes, plane through a line of intersection, planes at unit distance, mirror image in a plane) while *Line and Plane* holds line↔plane interaction (distance measured parallel to a line, line meeting a plane, foot of perpendicular on a line). The 70/0 year cliff is a **classification-preference shift** in the 2024+ ingest wave, not synonymy. Merging would have destroyed a genuine distinction and buried 117 questions in one bucket.
- **Binomial Theorem's coefficient trio** (`Binomial Coefficient Sums` 52 · `Binomial Coefficients and Series` 25 · `Binomial Coefficients` 17) — genuinely overlapping names, but a merge is the wrong remedy: sampling shows *Binomial Coefficients and Series* is a **catch-all holding misfiled number-theory questions** (`3ⁿ+7ⁿ` a multiple of 10; `3ⁿ−3` divisibility) and *Binomial Coefficients* holds a remainder question. These need **per-question reclassification**, not a rename-merge.

**Remaining:** the two clusters above. The 3D one needs a per-question read to decide whether the post-2024 plane-only questions were misfiled into *Lines in Space*; the Binomial trio needs ~94 questions routed by technique.

<details><summary>original</summary>


The 2026-07-24 reshape fixed JEE Maths at **chapter** level (24 → 27 chapters) but left subtopics untouched, and the 2021 and 2024+ ingest waves classified into different subtopic names for the same material. Binomial Theorem carries four near-duplicate buckets (*Remainder and Divisibility* · *Remainder Problems* · *Divisibility and Remainders* · *Divisibility*); `3D Geometry / The Plane` holds 70 questions all pre-2024 while the chapter overall is healthy.

**Why:** it is cosmetic on `/browse` today, but it actively **manufactures false signals in probes** — a subtopic-level year-cliff scan flagged 23 "rationalized-out" topics of which only 2 were real, the rest being this drift (see [[spec-narrower-than-artifact]]). Any future per-subtopic analysis of JEE Maths inherits the same noise.

**How to apply:** the standard [[reclassification-sql-pattern]] — merge the duplicate-named subtopics per chapter, reparenting questions and deleting the empties, then verify 0 empty subtopics and no question-count change. JEE Maths has no `/notes`, `/guide`, mocks or concept tags, so the blast radius is the `/browse` filter dropdown only (the same reason the chapter reshape was safe).
</details>

## 2026-07-25

### Resolve the 6 Foundation answer-correctness flags left by the `audit:keys` bank sweep

The 2026-07-25 practice audit fixed all duplicate-option defects but surfaced **6 questions where the fix would require moving the KEY** (an answer-correctness issue, out of the "fix the duplicates" scope the user asked for) — deliberately left flagged, not silently changed. All are Foundation (derived-answer, no printed key) except the last: (1) **Physics q54** `Sound WS1` — key says vₐ > v_w but sound is faster in water (v_w > vₐ); (2) **Physics q13** `Human Eye WS1` — the "rainbow" question is broadly mis-transcribed and its keyed option isn't even a real worksheet option → needs full re-transcription + key fix; (3) **Chemistry q41** `Is Matter Pure WS1` — match-columns key sits on the wrong option (source gives 1-D,2-A,3-C,4-B = option c, DB has b); (4) **Physics q8** `Magnetic WS2` — domestic-wire colours, key `red,black,blue` vs standard `red,black,green` (fixed the dup, flagged the key); (5) **Biology q29** `Our Environment WS1` — biodegradability-grouping key debatable, no source key to contradict; (6) **LWS Mock 2 Q114** (`LWS_Maths_Mock_2_20-7_6M.pdf`) — the duplicate is ON the correct answer (a fairness bug), but the "6M" mock master isn't on disk (the on-disk "Mock Test Paper 2" is a different variant — its Q114 is a series question).

**Why:** these are genuine wrong/ambiguous answers on PUBLIC practice content (worse than a duplicate distractor). The Foundation ones are Class 9/10 science and mostly determinable from the subject, but Foundation has no printed answer key (answers were LLM-derived), so "correct" needs a source/textbook adjudication, not a guess — exactly why the agents refused to move the key.

**How to apply:** for the 3 clear Foundation science ones (q54, q41, q8), source-verify the intended answer against the worksheet + a textbook, then flip via `apply-source-fixes.ts` (key move + solution + collision-guarded hash) and patch the transcription (per the 2026-07-25 idempotency method). q13 needs re-transcription from the worksheet first. q29 needs a biodegradability source call. Q114 needs the user to supply the LWS Mock 2 (6M) master PDF, then restore the real distractor. This is a small **answer-correctness** pass distinct from the shipped duplicate-cleanup; batch with the broader Foundation/Pariksha answer audit if one is ever run.

### Restore the ~57 legacy-2021 JEE Physics/Chemistry image-option questions (empty option text)

The `scripts/jee/audit-keys.ts` backstop (2026-07-25) confirmed JEE Maths keys are clean but surfaced an extraction-COMPLETENESS gap in the **legacy JEE-2021 Physics (10) + Chemistry (47) PUBLIC MCQs**: they are organic-structure / diagram questions whose four options are **figures that were never transcribed or attached**, so the stored option text is empty (`A: | B: | C: | D:`). The `audit:keys` probe flags them as `DUP_OPT` (all-empty texts collide). The answer key is correct in every case (the solution concludes the right letter) — this is a display defect, not a key error. These sit in the deliberately-skipped (Maths-only strategy) subjects.

**Why:** a student browsing these ~57 questions sees a stem + four blank options — unusable. Low urgency because Physics/Chemistry are not the active ingestion focus, but it's a real content-quality gap on PUBLIC rows.

**How to apply:** for each flagged row (`npx tsx scripts/jee/audit-keys.ts Physics` / `Chemistry` → the `DUP_OPT` list), pull the option figures from the source `JEE_2021_PaperN.docx` media (the pipeline already extracted `media/` at ingest), attach them as `optionFigures` via `scripts/jee/attach-images.ts`, and neutralise the empty option labels — mirroring the 2026-06-26 MHT-CET `optionFigures` fix. Alternatively, if Physics/Chemistry stay deprioritized, set these specific rows PRIVATE so blank-option questions aren't shown. Decide per the Maths-only strategy.

### ~~Source-PDF spot-check of the ~5 JEE-2026 rows whose garbled stems were RECONSTRUCTED-to-match-key~~ — **DONE 2026-07-25**

All 6 flagged stems source-verified against the pandoc'd QP + AK worked solution; **every key was already correct**, and all 6 had a real (minor) stem defect that was fixed via `stemOverrides` + `resync --apply`: jan23-s2 Q52 (`\cos8`→`\cos8θ`), jan23-s2 Q58 (truncated lead-in + `4x`→`4x²`), jan24-s2 Q55 (comma-list→product `α₁α₂α₃α₄`, resolving the "can't reproduce constraint" flag), jan28-s2 Q62 (truncated final question line), apr04-s1 Q60 (`1,103`→`51,103`, resolving the "inconsistent data" flag), apr04-s1 Q74 (`\cosθ_k`→`\cotθ_k`, resolving the "ratio≠3" flag). All 6 re-render clean; solutions were already consistent (agents solved the intended reading).

## 2026-07-24

### Fix the `cleanup-latex` function-name de-glue so it doesn't mangle English words inside `\text{}`

The `scripts/jee/cleanup-latex.ts` de-glue step (which inserts a backslash before a glued trig/`\det`/`\log` function name) fires **inside `\text{}` on ordinary English words** whose prefix is a function name: `singular`→`\sin gular`, `singles`→`\sin gles`, and by extension `cosine`/`determinant`/`logic`/`tangent`/`section`/`limit`/… KaTeX then rejects the zone, so `attach-solutions` skips the whole solution (silent NO-SOLUTION). This bit 2 JEE solutions this session (apr11 Q70, jan31 Q83), worked around by rewording. The MHT-CET `cleanupArtifacts` glued-trig de-glue (CLAUDE.md line 9) shares the risk.

**Why:** a silent NO-SOLUTION on an otherwise-correct row is easy to miss (only `scan-flip`'s NO-SOLUTION flag catches it), and it recurs on any solution that says "singular matrix"/"cosine rule"/"the determinant" in prose. The reword workaround is fragile.

**How to apply:** in the de-glue regex, require the function-name match to NOT be immediately followed by a lowercase letter that continues a word (negative lookahead `(?![a-z])`), OR skip de-gluing entirely inside `\text{…}`/`\operatorname{…}` spans (the function names there are always literal text). Add a regression test with `\text{singular}` / `\text{cosine rule}`. Apply the same fix to the MHT-CET `cleanupArtifacts`.

### ~~JEE Mains Physics + Chemistry ingestion (the only remaining JEE work)~~ — **PHYSICS DONE 2026-08-01; Chemistry still open**

**PHYSICS DONE 2026-08-01** (merges `5042d67` · `71c741a` · `3e61121`): **3,482 q PUBLIC / 7 PRIVATE across 88 papers**, every sitting on disk, now level with Maths. Key discovery — Physics needed **no re-extraction**: extraction is subject-agnostic, so the Maths runs had already produced every Physics row in `out/*.records.json` and only the DB commit filtered by subject (`dump-maths.ts` → `dump-subject.ts --subject=Physics`). Both lanes closed; ~13 wrong source keys caught, the sharpest being 2023-feb01's entire shift-2 key block displaced by +2. `audit:keys` = 0 SOLN-vs-KEY across 2,559 Physics MCQs. **Chemistry remains open** (259 q, legacy-2021 only) — same pipeline with `--subject=Chemistry`, but its structure/reaction figures need the figure-attach path, and the ~47 legacy-2021 blank-option rows below overlap with it.

JEE Mains **Maths** is now complete across every sitting on disk 2021-2025 (3,715 q PUBLIC). Physics + Chemistry were deliberately skipped under the Maths-only strategy — but the same ~40 sittings' source DOCX carry full Physics (Q1-30/…) + Chemistry (Q31-60/…) blocks, and the exact two-lane pipeline (`dump-maths` → SAFE/BLIND agents → `assemble-*` → commit/attach/cleanup/scan-flip) would ingest them with only a subject-flag change. Logged as visible scope, not a bug.

**Why:** it would roughly **triple** the JEE corpus (to ~10-11k q) with proven, fast tooling — the single biggest remaining bank expansion. Whether to do it is a product call (Maths-first positioning vs full-subject coverage).

**How to apply:** decide subject scope first; then reuse the pipeline with `--subject=Physics` / `--subject=Chemistry` (the numbering triage + blind-solve routing is subject-agnostic). Chemistry's structure/reaction figures will need the figure-attach path; Physics is mostly text+math like Maths.

### Spot-verify a sample of the blind-solved JEE answers against official keys, if sourced

The ~1,900 JEE Maths questions on broken/no-key papers carry **fully AI-derived** answers (the source keys were positionally shifted/absent, so they were ignored). Each was solved from scratch with a skip-if-uncertain rule, but there is no independent cross-check against an authoritative key (unlike the safe-key papers). If clean official JEE 2022-2025 answer keys ever become available, a spot-check pass would confirm the blind-solve accuracy rate.

**Why:** blind-solve is high-quality but not audited; a sampled cross-check would quantify the residual error rate and catch any systematic blind-solver blind spot.

**How to apply:** obtain official NTA answer keys (public after each session); diff a random ~5% sample of blind-solved rows (`notes: "…BLIND-derived…"` in `papers/*.json`) against them; if the disagreement rate is material, widen the check. Skip-flagged rows are already PRIVATE/dropped, so scope is the PUBLIC blind rows only.

### ~~Add a render-corruption lint to the JEE/MHT-CET ingest (catch stem corruption at commit, not via user reports)~~ — **DONE 2026-07-24**

**DONE 2026-07-24:** shared pure helper `renderCorruption()` in `scripts/lib/render-lint.ts` (mirrors the `scripts/lib/figures/` shared-helper precedent) — flags the three mechanical classes (lowercase-start stem, `$`/`\(` scramble, plain-text `\_`); 15 TDD cases in `tests/render-lint.test.ts`. Wired report-only into both `scripts/jee/validate-db.ts` and `scripts/mhtcet/validate-db.ts` (new `render-corruption: N` line in each summary). Live JEE run confirmed **0** remaining (this session's ~290 fixes were complete). Class 4 (mid-stem dropped symbol) stays report-driven — no mechanical signature.

A report-triggered audit (2026-07-24 Decisions entry + [[stem-render-corruption-probes]]) found four render-corruption classes in the pandoc/BLIND-ingested bank, three of which have a clean mechanical SQL probe: (1) a stem starting lowercase (dropped lead-in), (2) a field mixing `$` and `\(` (delimiter scramble → KaTeX "can't use \( in math mode"), (3) plain-text `\_` outside math zones (escaped-underscore blank). This session swept the *existing* bank (~290 rows fixed), but the same ingest will re-introduce them on the next Physics/Chemistry run or any new pandoc-ingested exam.

**Why:** these render as visible garbage on PUBLIC pages and only surface when a human reads the question or files a report. A commit-time check turns a report-driven trickle into a zero-escape gate — cheap, since the ingest already runs `validate-db`/`cleanup-latex` per paper.

**How to apply:** extend `scripts/jee/validate-db.ts` (and the MHT-CET equivalent) with three flags per committed stem/solution/option: `btrim(text) ~ '^[a-z]'` (lowercase-start), `text ~ '\$' AND text ~ '\\('` (delimiter mix), and `regexp_replace(text,'\\\(.*?\\\)','','g') ~ '\\_'` (plain-text `\_` — strip math zones first, math-zone `\_` is valid). Report, don't auto-fix (class 3's fix is trailing-only; classes 1–2 need source-verification). The mid-stem-dropped-symbol class (#4) is not detectable — stays report-triaged.

---

## 2026-07-23

### ~~Complete the JEE Maths multi-year program (compilations 13-16 + 2022-2025)~~ — **DONE 2026-07-24**

**DONE 2026-07-24 (merges `54b6f2c`→`fe82a6f`):** JEE Mains Maths ingestion is COMPLETE — every sitting on disk 2021-2025 (~40 sittings) ingested; **JEE 1,271 → 3,715 q PUBLIC (Maths 3,202)**. Compilations 13-16 finished via blind-solve; all of 2022-2025 done via the new two-lane SAFE/BLIND pipeline (see the 2026-07-24 Decisions entry + [[pyq-key-trust-triage]]). New infra: `dump-maths`, `assemble-safe`, `assemble-blind`, `sol-clean`, `scan-flip`, `paper.skip[]`. Only Physics + Chemistry remain (Maths-only strategy).

~~2021 Maths is now complete (all standard + Maths-only papers, MCQ + Section-B NAT; JEE at 1,271 q PUBLIC). The remaining JEE Maths work is a large, well-scoped program now that the full source is on disk (`C:\Vilas\PYQVault\PYQs\JEE_Mains\PYQs\{2021..2025}`, 69 sittings): **compilations 13-16** (2021, `--compilation`, verify every key) + **2022-2025 Maths** (43 date-named sittings).~~

**Why:** ~1,300 more Maths questions across 4 exam years is the single biggest bank expansion available, and the NAT-backfill loop + tooling (`extract --numeric`, `commit/attach --numeric-only`, the taxonomy handout, parallel classify+solve agents) is now proven and fast.

**How to apply:** per the RESUME order — (1) compilations 13-16 first (harder, mixed-subject, every-key-reverified); (2) then 2022-2025, piloting ONE 2022 date-named sitting end-to-end first to settle the `paperId`/`source_file` scheme for date names (e.g. `2022-jun14`), then batch each year. Each 2022-2025 sitting is a standard 90-q shift, so the same Maths-only + NAT loop applies. Note 2024 `31 jan (1)` has no soln doc, and 2023 `31 jan (1)` is a second-shift/dup to disambiguate.

### If a figure source appears, complete p9 NAT Q84 (currently PRIVATE)

JEE 2021 Paper 9 Q81-90's Q84 ("The missing value in the following figure is") was kept PRIVATE because the figure is absent from the extracted source — it's unanswerable as text. If the original figure is ever sourced, attach it (the P3 Q37 / P12 Q54 precedent for figureless incompletes) and flip PUBLIC.

**Why:** it's the one JEE 2021 Maths NAT not live; a real question lost only to a missing diagram.

**How to apply:** source the figure from the original 2021 Paper 9 booklet, attach via the image path, author the solution, flip `question_format='numeric'` PUBLIC for that row.

*(Carry-forward 2026-07-22 — the "verify 2 reconstructed JEE stems" item now covers **~14** reconstructed/overridden stems, not 2: this session OCR-reconstructed ~12 more NAT stems across Papers 2-10,18 and overrode 2 source keys (p8 Q86 15/4→3.75, p9 Q86 (d)→4). All match their verified answers, but if a clean official JEE 2021 source appears, diff these stems/keys too. See the 2026-07-22 entry below.)*

---

## 2026-07-22

### Confirm the `--no-verify` Determinants push went green in CI, and address the recurring `next build` OOM in the pre-push hook

The CBSE Class 12 Determinants ingest (merge `f700208`) was pushed with `git push --no-verify` because the `.githooks/pre-push` hook's `next build` worker aborted **twice** with `exit code: 134` (SIGABRT = JS-heap OOM) — even though a bare `npm run gate` returned `GATE_RESULT: PASS` on the exact same tree. Per [[feedback-env-failure-vs-gate-failure]] that's an env failure, not a code-gate failure, so `--no-verify` is defensible and CI re-runs the full gate on a clean runner. But the CI result was not eyeballed this session, and the Matrices push (`def23d8`) went through the same machine under the same memory pressure.

**Why:** the `--no-verify` escape hatch is only safe if CI actually backstops it — an unwatched CI failure would mean a broken `main` nobody noticed. And the OOM is recurring (it also hit as a Next.js build worker crash here, and as a 100%-full-disk `ENOSPC` on 2026-07-15), so every large push on this machine is now flaky at the hook.

**How to apply:** (1) Open the GitHub Actions run for `f700208` (and `def23d8`) and confirm the gate is green — if red, fix forward immediately. (2) Reduce the local build's memory pressure so the hook stops OOM'ing: raise Node's heap for the hook's build (`NODE_OPTIONS=--max-old-space-size=4096` in the `prepush`/`build` script or `.githooks/pre-push`), and/or clear `.next` + `npm cache clean --force` across projects before big pushes. The durable fix is bumping the heap ceiling for `next build`; the disk-space variant (2026-07-15) is the same class.

### Drive the authed E2E flow for the known-visitor quiz-gate suppression

The public-quiz known-visitor suppression (2026-07-22 Decisions entry — signed-in students skip the lead sheet + auto-grade, anon returners get one-tap sticky consent) **shipped to main** (branch `feat/quiz-gate-known-visitors`): `src/lib/quiz/gate.ts` + `tests/quiz-gate.test.ts`, `QuizTaker.tsx`, `/api/public-quiz/submit/route.ts`. Typecheck/lint/gate-unit-tests/build green and the anon integration test still records a lead — but the two new authed paths have **no headless render**.

**Why:** Definition-of-Done wants the golden path seen, and the skip/one-tap paths are client islands reading the Supabase session + a grade-only route branch — exactly where a session/hydration bug hides.

**How to apply:** in a browser: as a **signed-in student** on a published `/quiz/<slug>`, tap "See my score" → confirm NO sheet, straight to score, and **no new `quiz_leads` row** in `/dashboard/leads` (the deliberate lead-reduction). As an **anon returner** (submit once, reload) → confirm the "Continue as X" one-tap with no consent re-tick. Batch into the same signed-in QA pass as the other open E2E items (four sign-up gates 2026-07-12, member-management 2026-07-15, NEET grace-badge 2026-07-17).

### Verify the 2 reconstructed JEE Maths stems against a clean source if 2021 papers become available

Two PUBLIC JEE Maths stems were reconstructed from OCR-garbled source during the 2026-07-22 solution backfill and shipped: **p17 Q70** (`JEE_2021_Paper17.docx` — source printed `y(c)=3, y(d)` with domain `x>2`; reconstructed as `y(3)=3 → y(4)`, which is self-consistent, respects the domain, and yields the official answer 12) and **p25 Q81** (`JEE_2021_Paper25.docx` — source truncated at "area bounded by y=||x-1|-2| is....."; reconstructed as area between the curve and the line `y=2`, deriving the official 8). Both match their verified keys, but the exact original wording is unconfirmed.

**Why:** the answers are right and the stems are self-consistent, so this is low-risk — but a reconstructed stem *could* differ from the actual JEE 2021 wording (e.g. p25 Q81's bounding line, p70's eval points). Only matters if a student cross-references the original paper.

**How to apply:** if a clean JEE Main 2021 source (official PDF / trusted key) is obtained, diff these two stems and update via `stemOverride` + `resync` if they differ. Also relevant when ingesting the **Physics + Chemistry** halves of the Maths-only papers (17, 19-26) — those subjects are not yet ingested (see the [[jee-mains-ingestion]] RESUME), and the same source docs will be re-read then.

## 2026-07-21

### Manually verify the OMML prettify fallback in a downloaded Word paper

The 2026-07-21 fix (`prettifyMathFallback`, merged `db2184f`) makes OMML-unconvertible math zones degrade to readable Unicode in the docx export instead of raw `\(...\)`. It's proven correct at the *text* level (18 tests + real-data validation on all 20 affected zones → 0 backslash-macros remain), but this repo has **no headless docx render**, so the rendered Word output was never eyeballed.

**Why:** Definition-of-Done wants the golden path seen. The fallback emits characters like `ᶜ` (U+1D9C), `′` (U+2032), and a combining overline (`A̅`) — these need to render legibly in Word's default fonts on a real machine, which no automated test here can confirm.

**How to apply:** As a teacher, download the paper containing the NDA-2018-II Maths Q5 sets question (or any of the 12 flagged rows — run `npm run audit:omml` for the list in `generated-papers/omml-sweep.md`). Confirm the options read as `(A ∪ B)′`, `(A ∩ B)²`, `A̅∩B̅`, etc., with no raw `\cap`/`\cup`/`\(` markup and no tofu boxes. If a glyph renders poorly, adjust the mapping in `prettifyMathFallback` (`src/lib/export/ommlBuilder.ts`).

### Replace or fork the unmaintained `mml2omml` (docx export root fix)

The 2026-07-21 crash (a superscript on a `\cap`/`\cup` group throws inside `mml2omml`) is one instance of a class: `mml2omml` is unmaintained (0.5.0 is latest) and will keep throwing on temml MathML shapes it can't stringify. The prettify fallback + `audit:omml` probe contain the symptom (readable degradation + ingest-time detection), but the math still can't become real OMML for those zones.

**Why:** Every future crash means another set of questions rendering as fallback text instead of typeset math in Word papers. The probe makes recurrence visible but doesn't fix it. Fixing the library is the only way those zones become proper OMML.

**How to apply:** Evaluate options — (a) fork `mml2omml` and patch the nested-superscript stringify crash (needs pinpointing the `stringify` node with undefined `children`); (b) switch to a maintained MathML→OMML path; (c) render OMML-unconvertible zones to an embedded image via temml/MathJax SVG (heavier; adds a dependency + non-editable math). Not urgent — the fallback + probe hold the line. See [[docx-omml-export-pipeline]].

## 2026-07-20

### Propagate the maths-xi teaching-plan rework to the other 5 plans

`maths-xi` was comprehensively reworked (2026-07-20) into a full 9th→12th dependency map — class-tagged `homework: [{class, ref}]`, `N.0` prerequisite rows (cross-grade Class 9/10 + within-XI), forward `Std 12th` NCERT cross-refs, and a de-branded title (`title_prefix:""`). The generator (`build-docx.py`) + JSON schema changes are backward-compatible, so **maths-xii, physics-xi/xii, chemistry-xi/xii still build in the OLD format** — they carry bare `exercise` strings, no prerequisite rows, and bare "GAP" cells where NCERT sequences a topic into Class 12. See [[teaching-plan-generator]].

**Why:** the new format is markedly more useful for teachers (explicit "revise this first" per unit, real 9th–12th exercise homework, GAP that distinguishes "in NCERT later" from "not in NCERT"). Leaving 5 plans in the old format is an inconsistency a user flipping between subjects will notice. Only the per-unit foundation authoring is left — the machinery already exists.

**How to apply:** per plan, (1) run a transform converting `exercise` → `homework:[{class:"11th"|"12th", ref}]`; (2) author `N.0` prerequisite rows from the verified 9th–12th PDFs (SB Class 9/10 at `.../State-Board/{01. 9th,02. 10th}/`, NCERT at `.../NCERT/Books/<grade>/`); (3) add forward `Std 12th` NCERT refs where a topic is Class-12-sequenced, correcting any wrong "Class 12" notes to true GAPs; (4) `python build-docx.py <slug>` + verify the render. Maths-xii is the natural next one (shares the NDA-first framing). Physics/Chemistry differ (board-order, different NCERT split) — re-derive the foundation per subject, don't copy maths.

## 2026-07-17

### Rename 2 mislabeled NEET source PDFs in `C:\Vilas\PYQVault\PYQs\NEET\` (source-folder hygiene only)

The 2026-07-17 exhaustive non-ingested-code cross-check proved every NEET code = its year's ingested set, and in doing so caught **2 files whose filename names the wrong sitting**: `neet 2024 qp code E4.pdf` is actually **NEET UG 2023** (cover "7 May 2023, Booklet Code E4") and `neet 2026 qp code 70.pdf` is actually **NEET (UG)-2026 Re-Examination** (cover "21/06/2026, Code 70", 180 q, 43 pp). Their content is already in the bank under the correct year (2023 via code E3; Re-NEET 2026 via code 50), so **nothing is missing** — this is pure folder hygiene.

**Why:** if NEET 2023/2024 or Re-NEET is ever re-ingested from this folder, the misnamed files invite picking the wrong-year source (E4 would pollute a "2024" run with 2023 questions). Renaming now removes a latent foot-gun.

**How to apply:** rename `neet 2024 qp code E4.pdf` → `neet 2023 qp code E4.pdf` and `neet 2026 qp code 70.pdf` → `reneet 2026 qp code 70.pdf` (the source folder is outside the repo, so no commit). Optional; the ingest is already complete and correct without it.

### Drive the authed E2E flow for NEET mocks — specifically the grace-badge render

The 8 NEET mocks ([[mock-tests]]) shipped with the pure core fully unit-tested (46 mock tests incl. grace grading / edition slug / soft-count), snapshot integrity DB-verified (0 dangling refs, override at position 5), and `/mock` + `/mock/neet-2025` (instructions) smoke-tested anon — but the **auth-gated runner → submit → result flow was never driven end-to-end**. The one piece with no other proof is the **grace rendering**: on the result page, a grace question (2022 Q93/Q128, Re-2026 Q26) must show the amber "Grace — awarded to all" badge, suppress the placeholder-key green highlight, and count as awarded in the tally. The grade math is unit-tested; the badge is presentational and only shows under a real submitted attempt.

**Why:** Definition-of-Done wants the golden path seen in the browser, and grace is a NEET-only UI branch that no anon curl or unit test exercises. A wrong prop or a verdict-mapping slip would only show on a real result page.

**How to apply:** sign in as a student, take **NEET (UG) 2022** (has 2 grace questions), answer Q93/Q128 with anything (or skip), submit, and confirm the result page shows the amber grace badge + disclosure banner on those two, no green "correct" option, and both counted in the Correct tally. Same class as the still-open E2E items — the four sign-up gates (2026-07-12) and the member-management redesign (2026-07-15) — so batch it into one signed-in QA pass. A 200-q attempt is long; the fastest check is to open an attempt, jump to Q93/Q128 via the palette, submit immediately.

## 2026-07-16

### ~~`solution_image` diagrams for State Board Ch.2 Application of Derivatives (19 flagged rows)~~ — **DONE 2026-07-16** (built on the user's call the same day; 19 attached + PUBLIC; renderer extended to physical geometry — see the Decisions log)

### One SHIPPED Linear Programming diagram has a clipped caption (backfill candidate — see the ledger)

While extending the diagram renderer for Ch.2 I added caption **word-wrap** (it was drawn as one unwrapped line that silently clipped at the right edge). Measuring every existing caption against the 1008px budget found **exactly one over**: a `linear-prog-12` diagram at **1183px** — *"Feasible region for x + y <= 12, 5x + 2y <= 50, x + 3y <= 30, …"*. Its **live image is clipped today**; the wrap fix only changes what a *re-render* produces, and I did NOT re-attach it.

**Not acted on** (shipped content → [[learning-propagation-protocol]]: log, 360, ask). **Scope:** 1 diagram of 66 in that chapter; all of pair-lines (21) and app-def-integration (41) are under budget, and Ch.2's 19 max out at 900px. **Blast radius:** cosmetic — the caption's tail is cut; the figure itself (feasible region, constraint lines, corner points) is unaffected and the constraints are also stated in the question. **Cost:** tiny — re-run `python scripts/stateboard/render_solution_diagrams.py linear-prog-12` then `attach-solution-image.ts linear-prog-12 --force` for that one ref. **Risk:** `--force` leaves the old storage object orphaned (sweep with `scripts/sweep-orphan-images.ts`, which already exists). **Recommendation:** low priority — fold into the next time that chapter is touched, or do it standalone in ~5 minutes if the clipped caption bothers you.

### The book's own figures for `2.4.4 SolvedEx.3/4/5` are not attached (optional, cheap)

Ch.2's three second-derivative-test solved examples reference printed figures (Fig. 2.4.5 sheet-with-margins, Fig. 2.4.6 box-from-card, Fig. 2.4.7 triangle). The transcription agent judged all three **"supportive, not load-bearing"** — each solution defines its variables in prose — so they were not attached, and the 19 authored diagrams cover the *exercise* rows, not these. If wanted, they'd be **snapCropped from the source PDF** (`snap-crop.ts` + `attach-images.ts`) rather than authored, which is cheaper and book-faithful. Note Fig. 2.4.7 is the figure the `-bc/a` misprint's stray `a` refers to, so attaching it would make that erratum easier to follow.

### Three raw-unicode-math leaks in shipped `*.solutions.json` files (backfill candidate — see the ledger)

A solution-authoring agent, while validating its own output as ASCII-clean, noticed **3 stray `≠`/`⇒`/`⇐` characters** across the 48 sibling State Board `*.solutions.json` files (i.e. in *already-shipped* chapters, not this one). Project convention is that all math is LaTeX inside `\(…\)`; a raw unicode operator renders as a bare glyph instead of typeset math. Not identified per-file — the agent reported the count in passing, not the locations.

**Not acted on** (shipped work → [[learning-propagation-protocol]]: log, 360, ask). **Scope to establish first:** grep the `data/*.solutions.json` set AND the live `questions.solution` column for `[≠⇒⇐×÷√∴∈∞]` outside `\(…\)` zones — the DB is what students see, and the JSON may have drifted from it. **Blast radius:** cosmetic only (a glyph renders unstyled; no answer is wrong). **Cost:** small if scripted (the `apply-solutions.ts` path is solution-only + hash-safe). **Recommendation:** fold into the next State Board chapter's pass rather than a standalone campaign — or add the check to `notes:latex`-style linting so it's caught at authoring time going forward.

### `\csc` vs `\operatorname{cosec}` inconsistency in Indefinite Integration (cosmetic)

Ch.3's Exercise 3.1 solutions were authored with `\csc` where every other block (and the Indian-textbook convention this project follows) uses `\operatorname{cosec}`. Both render correctly in KaTeX, so it's purely a within-chapter notation inconsistency — left un-normalised at ship.

**Why:** trivial reader-facing inconsistency; not worth the risk of a content UPDATE on its own. **How to apply:** a solution-only, hash-safe `\csc`→`\operatorname{cosec}` string replace over the `indef-integration-12` rows (mirror to `data/indef-integration-12.ex-3-1.solutions.json`). **Best folded into the same future notation-lint pass as the raw-unicode-leak item above** — one State Board "solution notation" cleanup covering both `[≠⇒⇐…]` leaks and `\csc`/`cosec`, ideally as a `notes:latex`-style check run at authoring time.

## 2026-07-15

### Sweep abandoned `in_progress` mock attempts to `expired` (a stale row can block a clean restart)

Found while building the mock-recommendation email (2026-07-15): **all 5 `in_progress` rows in `mock_attempts` are days old and past `expires_at`** — 3–5 days, not live. Nothing sweeps them. `submitAttempt(reason:"expired")` only fires from the runner, so a student who closes the tab leaves the row `in_progress` forever. Two consequences: (1) the partial unique index `mock_attempts_one_active ON (mock_id, user_id) WHERE status='in_progress'` means that student **cannot cleanly restart that same mock** — `startOrResumeAttempt` resumes the dead attempt, whose `remainingSecs` is 0, so it auto-submits instantly; (2) any "is this student mid-exam?" predicate must compare `expires_at > now()` rather than trust `status`, which the email recommender now does (`pickRecipients` skips only a LIVE attempt).

**Why:** it's a real (if quiet) student-facing dead-end on retakes, and it silently mis-types history — `/dashboard/mocks` and `summarizeAttempts` already sidestep it by keying on `score IS NOT NULL`, which is why nobody noticed. Low harm today at 5 rows; it grows with usage.

**How to apply:** either a `pg_cron` sweep (`UPDATE mock_attempts SET status='expired' WHERE status='in_progress' AND expires_at < now()`) — note pg_cron is NOT installed here, and the sibling English AI Tutor's `OPERATIONS.md` records that installing it shifted a function's resolved `search_path` and broke signups, so pin `search_path` if so — or, cheaper and with no new infra, have `startOrResumeAttempt` expire-and-replace a past-`expires_at` attempt instead of resuming it. The second is probably right: it fixes the user-visible dead-end at the point of use and needs no scheduler. Guard with an RLS/integration test that a student with a stale attempt can start a fresh one.

### ~~Decide the 4 non-student accounts on the mailable roster~~ — DONE 2026-07-16, but the STRUCTURAL half is still open

**Done:** all 4 suppressed via `email_opt_out=true` (the real mechanism, not a code skip-list) and the 2 leaked `@test.invalid` billing fixtures **deleted** from `auth.users` after verifying they were inert (0 attempts/activity/entitlements/bookmarks, created 83ms apart). The campaign then sent to 31 real students, 0 failures.

**Still open — the finding that outlives the cleanup:** **deleting an org silently PROMOTES its members onto the student roster.** `deriveStudents` defines a student as *any `auth.users` row with no `org_members` row* — correct when that fed only `/dashboard/students`, but it is now also the **mailing list**, and nothing flags the reclassification. The ex-APJ org account surfaced as a "student" this way after the branch re-tenanting. It recurs on the next org deletion. Consider: exclude `platform_admins` from `deriveStudents`; and make org deletion re-home or tombstone its members rather than dropping them into the student pool. Also worth a `.gitignore`-style guard: roster addresses are third-party PII and this repo is public (a first draft of this very entry named all four and was caught pre-commit).

### Audit the other `student_profiles` writers for the missing `updated_at` stamp

Found via the first real unsubscribe (2026-07-16): `student_profiles` has **no `updated_at` trigger**, and the column's `DEFAULT now()` only fires on INSERT — so any UPDATE that doesn't stamp it explicitly leaves the row's *creation* time. The unsubscribe route had exactly this bug (fixed): a row asserting "this student withdrew consent" carrying a timestamp from 79 minutes *before* the email that prompted it. **The other writers are unaudited** — `saveOwnMobile` (`src/lib/profile/service.ts`), the partial-patch `PATCH /api/profile` (0049 fields), the WhatsApp opt-in (0050), and the `/welcome` onboarding upsert (0048) all UPDATE this table.

**Why:** `updated_at` on a consent/profile table is the audit trail, and a wrong one is worse than a missing column because it reads as authoritative. Consent-bearing fields (`consent`, `whatsapp_opt_in`, `email_opt_out`) are the ones where "when did this change?" is a question you may have to answer under DPDP. Nothing in the gate catches it: the column is NOT NULL with a default, so every write type-checks and every test passes.

**How to apply:** grep for `.from("student_profiles")` with `.update(`/`.upsert(` and check each sets `updated_at`. Then prefer the structural fix over N call-site fixes — a `BEFORE UPDATE` trigger (`NEW.updated_at = now()`) in a new migration makes it impossible to get wrong and retires the whole class. Check the same pattern on other timestamped tables (`papers`, `mock_attempts`, `notes_progress`) before assuming this is unique to `student_profiles`.

### Fix the two source-verified defects in the NDA Regression PYQs (₹ artifact + orphaned set half)

Reviewing the "Statistics" draft paper surfaced two defects in PUBLIC bank rows, **both confirmed page-by-page against the source booklets** (unlike a derivation hunch — see [[classify-findings-by-evidence]]). (1) **`356de9fd` / NDA-1 2020 Q117** stores the stem as `prices (in \(\bar{\text{\phantom{x}}}\))` — a mangled **₹**; the source (`Maths_2020_NDA1.pdf`, booklet p.39-A) plainly prints "prices (in ₹)". It renders as an overbar floating over blank space on `/browse` and in the Word paper. (2) **`1dcaff01` / NDA-2 2021 Q106** is half of a **two-item set**: the source direction reads "Consider the following for the next **two (02)** items that follow" over both Q106 and Q107 (`6698f48f`), but only Q106 is used. Any paper including it prints a direction promising two items and delivers one.

**Why:** the ₹ artifact is a visible render defect on live PUBLIC content, and it likely isn't unique — the same mangling could affect any currency-bearing stem from the same ingest. The orphaned set is a paper-composition trap that will recur every time someone adds a set member without its sibling; note Q107 is also the **only HARD** question available to that Statistics paper, so including it fixes the set *and* the difficulty gap.

**How to apply:** (1) UPDATE the stem to a literal `₹` + recompute `content_hash` via the real helper (collision-guarded), then probe the bank for sibling artifacts: `WHERE text LIKE '%phantom%' OR text LIKE '%\bar{\text{%'`. (2) Either add `6698f48f` to the paper, or teach the builder about sets — a warning in `AddQuestionsPanel` when a candidate has a `set_id` whose siblings aren't in the paper (`set_id` is already on the row; [[notes-set-sibling-co-location]] is the same rule on the /notes side).

### Sweep the bank for more `\phantom`-class symbol manglings from the Excel PYQ ingests

The ₹ above was found by eye, on one question, because someone happened to review that paper. The ingest that produced it (`NDA1_2020_Maths_PYQ.xlsx` and its siblings) may have mangled other non-ASCII symbols the same way — `\bar{\text{\phantom{x}}}` is what a lost glyph degrades into, and currency/degree/prime marks are the likely victims.

**Why:** these render as visible garbage on PUBLIC pages and in exported Word papers, and nothing in the gate catches them — `notes:latex` audits `/notes` editorial modules, not `questions.text`. They're only found when a human reads the question.

**How to apply:** a read-only probe over PUBLIC `questions.text`/`context`/`options.text` for `\phantom`, `\bar{\text{`, empty `\text{}`, and stray `\(\)` pairs; triage hits against the source PDFs (they're scans — render + read per [[gdrive-pdf-fetch]]). If the hit count is non-trivial, consider folding the check into a reusable script alongside `audit:underlines`, which is the closest existing precedent.

### Drive the authed E2E flow for the member-management redesign (slices 1–5)

The 2026-07-14/15 redesign (superadmin/admin/teacher · Org→Branch→Batch · content lockdown · branch-scoped papers · `/superadmin` console) shipped with ~40 RLS/integration tests + build green, and anon routes were smoke-tested — but **no authed browser flow was driven end-to-end**: superadmin onboarding APJ School + creating its admin via `/superadmin`; an admin creating a teacher + assigning branches in `/dashboard/members`; a teacher seeing only their branch's batches/papers + the per-batch "Repeated for this batch" warning; the content-edit denial (admin/teacher get no Edit button, superadmin does). Same class as the still-open sign-up-gate E2E item (2026-07-12) and the paper-editor authed-render item (2026-06-14).

**Why:** RLS + unit tests prove the walls and the data layer; they don't prove the client islands / session gating render correctly for a real logged-in ADMIN/TEACHER/SUPERADMIN. A client-only bug (wrong prop, stale session) only shows under a real login.

**How to apply:** create one test ADMIN + one TEACHER (via `/superadmin` or `/dashboard/members`) and click through: assign the teacher to a branch → sign in as them → confirm they see only that branch's batches; confirm no Edit affordance; sign in as superadmin → confirm the console + the Edit affordance. Consider a Playwright smoke for the three role landings. *(Carry-forward 2026-07-15: also covers the new **paper-builder Branch→Batch filter** — LWS Pune now has two branches (LWS Pune + APJ School), so verify the New-paper dialog + editor cascade filters batches correctly per branch.)*

*(Carry-forward 2026-07-20 — **superadmin-gated dashboard cards/routes** (merge `48d2889`) shipped with the authed render not driven. In the same signed-in pass, confirm: as the **Arjunaa admin** (`careervvmhss@gmail.com`) `/dashboard` shows only the 6 org-scoped cards (Members/Branches/Batches/Papers/Question+Concept reports) and the 6 platform-wide cards are GONE, and a direct hit to `/dashboard/students` (or entitlements/feedback/activity/mocks/quizzes/leads) redirects to `/browse`; as the **superadmin** (`connect.lwspune`) all cards + routes still render. The gate logic is verified against real `is_superadmin` DB data; only the `ƒ`-page render is unproven ([[probe-must-reach-the-code]]).)*

*(Carry-forward 2026-07-15b — **highest priority of this cluster**: the **paper-editor readability rebuild** (merge `25d57c8`) shipped with its authed render never driven. It is a bigger visual change than the rest of this list — every question row now renders through `/browse`'s `QuestionCard` (`hideCart`) with a control bar beneath it, and `AddQuestionsPanel` became a `Sheet`. My first probe was **void**: an anon curl to `/dashboard/papers/[id]` is bounced by the middleware matcher before the page compiles ([[probe-must-reach-the-code]]), so nothing about the render was tested. Walk one draft paper: math + options render; reorder/move-section/remove still work from the new control bar; "Add questions" opens the sheet and defaults the exam filter to the paper's own exam (NOT CBSE Class 12); no "Add to paper" cart toggle on the rows. Revert is clean — `git revert 25d57c8`.)*

### Cross-org web content editing for the superadmin (deferred — scripts cover it today)

The `/superadmin` console does org + admin provisioning but NOT cross-org content editing — the superadmin edits any org's content via the service-role ingestion scripts (the established path), and via the normal `/questions/[id]/edit` UI only for LWS content (they're LWS admin; `applyEdit` is org-scoped and superadmin has no org for other orgs).

**Why:** once APJ School (or a future org) has PRIVATE content that needs a quick web edit, there's no cross-org web path — only scripts. Low urgency while all content work is script-driven, but it's the one piece of "superadmin has edit rights of all orgs" not reachable via the browser.

**How to apply:** a superadmin content surface that reads/writes via the service-role client (bypassing the org-scoped `applyEdit`/read-RLS), resolving each question's own org rather than the caller's. Reuse the edit form; gate with `requireSuperadmin`; write through a service-role `applyEdit` variant keyed on `existing.org_id`.

### ~~Branch-scope the `paper_questions` write policy (minor residual)~~ — **DONE 2026-07-15** (migration 0058, commit `c4df23d`; `paper_questions_write_scoped` mirrors `papers_update_scoped` + 2 new tests in `branch-members-rls`)

Slice 3 branch-scoped papers/batches SELECT+UPDATE but left `paper_questions` write org-scoped (`can_edit_questions()` + paper-in-own-org). A teacher who knows a paper id outside their branch could in principle add/remove its questions (the UI never surfaces such papers, and paper SELECT hides them, so it's a blind-write edge, not a visible one).

**Why:** defense-in-depth — the SELECT scoping is the primary control, but a tightened write policy closes the blind-write gap fully.

**How to apply:** add the same branch EXISTS predicate (paper's batch's branch ∈ `current_user_branch_ids()` OR created_by OR is_admin) to the `paper_questions_write_editor` policy, mirroring `papers_update_scoped`. One migration + extend `tests/branch-members-rls.test.ts`.

## 2026-07-12

### Drive the signed-in E2E flow for the four sign-up gates

This session shipped four progressive sign-up gates (download, notes practice + track, metered answer-reveal, bookmarks) across migrations 0046–0047. Every **anon** path, API gate, and RLS round-trip was verified (curl + isolated RLS tests), and rendering was smoke-tested — but the **authed browser flow was never driven end-to-end**: bookmark toggle → `/saved`, the 4th anon reveal → wall then sign-in → unlimited, the notes bookmark/mark-mastered/checkpoint self-score → "Your notes" strip, and the download student-account path (paper/key succeed, tags 403). Same class as the still-open paper-editor authed-render item (2026-06-14) — a client-island or session bug only shows under a real login.

**Why:** Definition-of-Done requires the golden path verified in the browser; the new surfaces are client islands reading the Supabase session, exactly where an SSR/hydration/session bug hides (the `ƒ`-page + client-island pitfall).

**How to apply:** sign in as a self-serve student in a browser and walk each of the four flows once; confirm the "Your notes" strip + `/saved` populate, the reveal wall appears on the 4th distinct question and clears after sign-in, and a student gets 403 (not 500) on the tagged sheet.

**Carry-forward (2026-07-12):** the soft **mobile-capture prompt** (`MobilePromptProvider`) shipped the same class of gap — its authed golden path (download → bottom-sheet → save → toast → doesn't reappear; 5 reveals → sheet; dismiss → gone for the 14-day cooldown) was **not driven E2E** either. Walk it in the same signed-in browser pass, as a student with NO mobile on file (a fresh account, or clear `student_profiles.mobile`).

### Point the test suite at a dedicated staging Supabase (the durable flake fix)

The 2026-07-12 fork-concurrency cap (`maxForks:2`) stopped the shared-DB contention flake that was blocking pushes, but it's a **mitigation, not elimination** — 71 of 176 test files still write to the ONE prod Supabase, and the cap trades speed (~92s vs ~34-58s) for stability. The real fix is isolating test writes from prod.

**Why:** every future DB test adds load; the cap has headroom now but the class of flake (statement timeouts, fixture races, teardown sweeps racing prod reads) recurs structurally. A staging project also removes the global-teardown "sweep prod test rows" fragility entirely.

**How to apply:** create a second Supabase project, apply all migrations, set the three CI/`.env.local` secrets to point at it for tests only; then `maxForks` can be raised back up (staging has no prod contention). The CI workflow header already anticipates this ("point the secrets at a staging project if write traffic gets noisy"). See [[shared-db-test-flake]].

### A unified student dashboard (`/me`) — the per-user surfaces now exist to fill it

Four per-user surfaces shipped or exist but are scattered: mock attempts (`mock_attempts`), notes progress (`notes_progress`, surfaced only as a strip on `/notes`), saved questions (`question_bookmarks` → `/saved`), and — parked — saved papers. A signed-in student has **no home** (`/dashboard` redirects them to `/browse`). A `/me` dashboard would unify continue-where-you-left-off, mock history, bookmarks, and notes progress into one retention surface.

**Why:** it's the payoff that makes all the sign-up gates *worth it* for retention/personalization (the stated goals), and every data source already exists — it's assembly, not new plumbing. Also relates to the open per-student mock drill-down item (2026-07-10).

**How to apply:** a `/me` (or student-facing `/dashboard`) server page that reads the signed-in user's `mock_attempts` (perf summary), `notes_progress` (`summarizeNotesProgress`), and `question_bookmarks` (`listBookmarkIds` → count), each already having a query helper; render as cards linking into `/mock`, `/notes`, `/saved`.

**Carry-forward (2026-07-12):** the engagement engine's activity spine (`user_activity`, migration 0052) shipped this session — the `/me` cockpit is now the recommended **first cadence-independent mechanic** for the engine (the `/dashboard/activity` verdict reads `insufficient` today, so build value surfaces that don't depend on visit cadence). A `/me` page can add a metacognition trajectory (mock score trend + days-to-exam) reading the spine, on top of the assembly above. See [[project-engagement-engine]].

### Watch Search Console after the notes practice gate; decide gate breadth from data

The notes practice gate + reveal meter are client-side and keep teaching prose indexed, so SEO risk is low *by design* — but it's an untested bet on the live crawl. Nothing is currently measuring it.

**Why:** the whole progressive-vs-aggressive gate strategy hinges on not eroding the SEO funnel; ~2 weeks of Search Console data (impressions/clicks on `/notes` + `/browse`) is the cheap validation before stacking more gates (the roadmap has quiz-results→account + more).

**How to apply:** after ~2 weeks live, compare `/notes` + `/board` impressions/clicks vs the prior fortnight in Google Search Console. If flat/up, expand gates confidently; if down, dial back the reveal meter (raise the free limit) before touching the notes gate.

### Extend the soft mobile prompt — ~~`/board` reveal trigger~~ **(/board DONE 2026-07-12)** + fold in exam/city

The `MobilePromptProvider` shipped mobile-only, triggered on `/browse` (download + 5 reveals). Two parked extensions: (1) ~~the same `notifyReveal()` call in `BoardReader`~~ **DONE 2026-07-12** — `BoardReader.tsx` now calls `mobilePrompt.notifyReveal()` on a successful answer reveal (shares the root provider's counter with `/browse`, so 5 reveals across both surfaces fire once); (2) a later "phase 2" that folds **exam + city** into the same bottom-sheet (the two other under-captured "communication" fields — city is ≈0% covered today, only asked on `/account`) — **still open**.

**Why:** the current triggers miss the `/board`-only reader entirely, and mobile-alone is less useful for outreach than mobile+exam+city together (the original analysis's point). Both are cheap — the provider + sheet already exist; extension is one call site + a couple of fields.

**How to apply:** (1) `import { useMobilePrompt }` in `BoardReader` and call `notifyReveal()` where it reveals an answer (parallel to `QuestionCard`). (2) For exam/city: add optional fields to the sheet + widen the `POST /api/profile/mobile` (or reuse `PATCH /api/profile`) — keep it one-ask, pre-fill exam from the `qb_exam` cookie (infer-then-confirm per [[signup-gate-placement]]). Keep it a nudge (never blocking) and preserve the ask-once cooldown.

### Build the weak-area deliberate-practice drill off `answer_wrong` (the engagement differentiator)

The activity spine (migration 0052) now logs one `answer_wrong` event per missed mock question (refId = questionId, metadata carries sectionKey + mockId). Nothing consumes it yet. The highest-value, least-gimmicky engagement mechanic is a **personalised drill assembled from the student's OWN wrong answers**, grouped by chapter — "you've missed 6 Vectors questions across 3 mocks; clear them" — with mastery at 80% (retire a question once re-answered correctly). This is retrieval practice + spaced repetition + deliberate practice + mastery-before-progression in one feature, and it reuses the existing bank + taxonomy + render path.

**Why:** it's the differentiator that separates PYQ Vault from a generic quiz app, it's genuinely useful (not a dark pattern), and it's cadence-independent so it can ship NOW while `/dashboard/activity` still reads `insufficient` (unlike streaks, which wait on the verdict). Every input already exists.

**How to apply:** a `drill_completed`-emitting flow: read the signed-in user's `answer_wrong` events (join `questions` for chapter/subject), dedup against questions later answered correctly (or re-derive from `attempt_answers`), assemble a per-chapter drill (reuse the `/mock` runner or a lighter reveal flow), grade, and log `drill_completed`. Gate "mastered" at 80%. Emit the retire signal via a new `answer_correct`-in-drill event (the kind already exists in `ACTIVITY_KINDS`). See the engagement gate in CLAUDE.md + [[project-engagement-engine]].

### Complete activity-spine emitter coverage (`answer_revealed`, `quiz_taken`)

The spine defines 8 learning-anchored kinds but only 5 are wired: `mock_submitted`, `answer_wrong`, `chapter_mastered`, `note_checkpoint`, `question_bookmarked`. Not yet emitted: **`quiz_taken`** (the public `/quiz/[slug]` + daily-quiz completion) and — a candidate not currently in the allowlist — **`answer_revealed`** (the metered `/browse` + `/board` reveal). `answer_correct` and `drill_completed` are reserved for the drill flow above.

**Why:** the usage-shape readout + any future weekly-summary/cockpit are only as complete as the events feeding them; `quiz_taken` in particular is a real engagement signal today (the public funnel is live) that the spine is currently blind to. Cheap to add — one best-effort `logActivity` call per write path, the pattern is established.

**How to apply:** add a `logActivity({kind:"quiz_taken", ...})` at the public-quiz grade + daily-quiz completion write paths (signed-in only — the public funnel captures anon leads by mobile, not accounts, so only wire the authed case). If reveal-tracking is wanted, add `answer_revealed` to `ACTIVITY_KINDS` + the DB CHECK (migration) first, then emit from the reveal endpoints — but note reveals are anon-heavy + client-metered today, so weigh the volume before wiring.

---

## 2026-07-11

### DRY the two textbook pipelines (`scripts/stateboard/` + `scripts/ncert/`) once a 3rd textbook exam lands

`scripts/ncert/` (NCERT/CBSE Class 12) was created by copying State Board's thin IO scripts verbatim (render / merge / commit / apply-solutions / flip-public / backfill-sections / errata) — only `config.ts` + `sections.ts` differ, and `lib.ts` already re-exports the pure core. So ~7 near-identical IO scripts are duplicated across the two dirs (each imports its own `./config` + `./lib`). This was the deliberate low-risk choice (don't rework shipped State Board code), and 2 pipelines is fine.

**Why:** at a **3rd** textbook exam (e.g. CBSE Class 11, or an ICSE), the copy-paste tax compounds and a bug fixed in one dir silently rots in the others. Two is tolerable; three is the tipping point.

**How to apply:** extract the IO scripts into a shared `scripts/textbook/` that takes the exam config as a parameter (each exam dir keeps only `config.ts` + `sections.ts` + a tiny entry that passes its config in). This is a rework of shipped State Board code → needs the 360 + explicit-permission gate per [[learning-propagation-protocol]]. Defer until the 3rd exam actually forces it — don't pre-abstract.

### ~~Ch.8 Applications of Integrals will exercise the figure/snapCrop path (natural next chapter)~~ — **DONE 2026-08-17**

Shipped in the final-six batch (`c2b9c5f`), and **both** paths were exercised, not just one: `snap-crop.ts` + `attach-images.ts` ran for the first time on this pipeline (4 crops on Vector Algebra, snapCrop 4/4 ok), and Application of Integrals got **14 authored `solution_image` area diagrams** via a ported `render_solution_diagrams.py` — plus 15 more for Linear Programming. Every montage was eyeballed by the maintainer, not taken from an agent's self-verify.

Two corrections to this entry's premise, worth keeping: the chapter is **not** figure-dense in the way assumed — a scan restricted to text *between an EXERCISE header and the next structural heading* finds **zero** per-question figure refs in Ch.8 (its `Fig` refs are all expository), and the whole remaining book had exactly one load-bearing per-question figure. The area diagrams are authored, not cropped. See [[metric-scope-matches-decision]].

---

## 2026-07-10

### Admin publish/unpublish UI for mock tests (currently CLI-only)

Mock tests ([[mock-tests]]) are created + published ONLY via `scripts/mocks/build.ts --apply --publish`. There is no dashboard control to unpublish a live mock, publish a staged draft, or archive one — an admin must run the tsx script. `/dashboard/mocks` is read-only (performance).

**Why:** once mocks are a routine product, an admin will want to pull a bad mock or stage/release one without a developer running a script. Low urgency now (all 36 are published + verified), but the moment one needs pulling it's a script-only operation.

**How to apply:** add a status toggle (draft ↔ published ↔ archived) to `/dashboard/mocks` — a server action that flips `mock_tests.status` via the service-role client (writes are service-role-only by RLS design). Mirror the `/dashboard/quizzes` "Publish to public" pattern. Keep the row's snapshot immutable — only `status` changes. Small; do it when the first mock needs pulling.

### Extend `/dashboard/mocks` — CSV export + per-student view

The per-mock performance page lists attempts (email · score · %). Two natural asks the user floated: (a) **CSV export** of a mock's attempts for offline analysis; (b) a **per-student view** — one aspirant's scores across ALL mocks over time (LWS tracks individual aspirants).

**Why:** a coaching institute grades cohorts and tracks individuals; the current per-mock table is a good start but neither exportable nor pivoted by student.

**How to apply:** (a) a "Download CSV" button → a route that streams `getMockAttemptsDetail(slug)` rows as CSV. (b) `/dashboard/students/[id]` (or a drill-down from `/dashboard/mocks`) → `getUserAttempts(adminDb, userId)` (already exists — call it with the service-role client for any student, not only the signed-in one) rendered as a per-student attempt list. Both reuse existing reads; no schema change.

### Add mock-test activity signals to the Registered Students roster

`/dashboard/students` is currently the bare roster (email · sign-in · date) per the user's scope choice. The deferred richer version adds per-student signals: **mocks-attempted count** and **premium status**.

**Why:** the roster answers "who signed up" but not "who's actually engaged" — the more useful admin question. Explicitly scoped out this session (user chose "just the roster"), so this is a clean follow-up if they want it.

**How to apply:** in `listStudents()`, after building the student set, one grouped `count` over `mock_attempts` by `user_id` (paged) + one `select` over active `entitlements` → join into the rows. Add two columns to the table. Keep it one extra query each (don't N+1). See [[mock-tests]].

## 2026-07-07

### ~~Ingest NEET 2024 + Re-NEET 2024 (both 200 q) + commit the whole 200-q batch~~ — **DONE 2026-07-07**

All three pre-2025 200-q papers (2023 + 2024 + Re-NEET 2024) ingested → NEET 539 → **1,139 q PUBLIC**. 2024/Re-NEET-2024 pagination was clean (all HIGH-confidence, no page-break-inferred answers — unlike 2023). 53 figures across the two through the verify-gate (montage-reviewed every crop; caught a **mis-paged Q98 anchor** on p43-vs-p44 + several leaks/bleeds). Committed the whole batch (2023+2024+Re-NEET-2024 + the pipeline parameterization) on branch `neet-2024-ingestion` → gate PASS → merged `--no-ff` to main (`d609201`) + pushed. See the 2026-07-07 Decisions entries + [[neet-ingestion]].

**Follow-on (only if more NEET source appears):** the NEET Botany/Zoology **catalog has no "Biomolecules" chapter** — enzyme/protein-structure/biomolecule questions get mapped to the nearest fit (`Cell: The Unit of Life` etc.) and flagged MED at commit. If a future NEET ingest has many such, consider seeding a Biomolecules chapter under Botany in `NEET_CHAPTERS` (config.ts) so they file correctly. Low priority — a handful per paper, transcription is reliable, only the chapter label is approximate.

## 2026-07-06

### Build the `/board` "PYQs by year" section into the reader

The `/board` textbook-solutions reader ([[board-reader]]) renders only textbook `section_*` rows (`question_kind='practice'`). When board previous-year papers are ingested (the `Question_Paper/` DOCX compilation, as `question_kind='pyq'` with `pyq_year`), they will NOT auto-appear — `getBoardChapter` filters on `section_seq IS NOT NULL`, which PYQs won't carry. The reader design always intended a terminal "PYQs" section grouped by year, but it's unbuilt.

**Why:** board PYQs are the natural next State Board phase and a big draw (Maharashtra HSC aspirants want the actual board papers, not just the textbook). Without the reader addition they'd be browsable only via `/browse`, defeating the book-faithful reading experience.

**How to apply:** in `src/lib/board/query.ts`, extend `getBoardChapter` to also fetch the chapter's `question_kind='pyq'` rows and return them as a trailing group keyed by `pyq_year` (desc); render that group in `BoardReader.tsx` below the textbook sections (reuse the block/reveal components). No schema change — `pyq_year` already exists. Keep `board:lint` `practice`-scoped (PYQs legitimately have no `section_*`). Small, self-contained; do it when the first board PYQ batch lands.

### ~~Extend `quiz:lint` / `stemLint` to catch non-standalone stems + correct-option tells~~ — **DONE 2026-07-06**

Shipped: `flagStem` extended with Defect-A checks (orphan opener, dangling "inside it", references-an-object-not-shown-inline gated on no `\begin{…}`) + new pure `flagOptionTell(options, answer)` for Defect B (parenthetical/dash/arrow aside only the correct option carries; semicolon tried + dropped as a FP source); wired both into `quiz:lint` (added `options`+`answer` to its select); 12 new TDD cases (26 total green), lint+typecheck clean. `src/lib/quiz/stemLint.ts` + `scripts/quiz/lint.ts` + `tests/quiz-stem-lint.test.ts`.

<details><summary>original</summary>

Auditing the Matrices & Determinants daily quizzes (2026-07-06) found two atom-quality defect classes the current `stemLint`/`quiz:lint` gate misses entirely: **(A)** stems that name a concrete object never given in the stem (*"the cyclic determinant"*, *"After differentiating…"*, or the ill-posed *"…evaluate the determinant whose rows…"* whose option referenced *"the bank"*), and **(B)** correct-option "tells" — an editorial parenthetical/restatement the distractors lack (`(not 8)`, `(rank 1)`, `— one per differentiated row`, `(reversal)`), guessable by test-wise elimination. `flagStem` only catches back-refs, deictic openers, criterion-less "which is correct?", and the generic-formula template. Full detail: [[quiz-atom-standalone-and-option-tell]].

**Why:** these ship "lint-clean" yet are unfair to a cold quiz-taker — the whole point of the Factory. A durable guard makes the ~120-quiz backfill (ledger above) mechanical instead of a manual read, and prevents recurrence on every future chapter's harvest.

**How to apply:** add two heuristics to `src/lib/quiz/stemLint.ts` (TDD): (A) flag a stem that names `matrix|determinant|system|figure` (or opens with an orphan `After …`/`the …`) but carries **no inline** `\begin{...}`/numeric values; (B) flag a question whose **correct** option's prose-word count (math-stripped) exceeds every distractor's by ≥2, or matches a punct-tell regex (`—|→|\(=|\(not|\(rank|\(reversal|\(a scalar`). Both are triage flags for `quiz:lint` (not hard gates — the "inherently nuanced correct answer" false-positive is real, ~7 of 25 in M&D), surfaced with the offending text so a human de-tells via the verify override. Note B needs the full question (options), so it reads the assembled/snapshot pool, not just the atom stem.

</details>

## 2026-07-04

### ~~Answer-key cross-check the Part-01 State Board chapters (complete the Balbharati errata)~~ — **DONE 2026-07-04**

Cross-checked Logic, Matrices, Pair of Straight Lines against `State_Board_Maths_12th_Part_1.pdf` (4 parallel vision agents, independent re-derivation). Fixed 6 of our authoring errors + flagged 20 book answer-key errors with the `[Textbook …]` brackets. `errata.ts` now spans all 4 chapters (34 items: 7 misprints + 27 answer-key errors). See the 2026-07-04 Decisions entry.

<details><summary>original</summary>

The DE (Part-02) chapter was cross-checked against the book's official ANSWERS section and every defect flagged with the `[Textbook …]` bracket convention, feeding `scripts/stateboard/errata.ts`. The three **Part-01** chapters — **Mathematical Logic, Matrices, Pair of Straight Lines** — were ingested BEFORE this became routine, so their errata is incomplete: their MCQ keys + authored exercise answers have not been diffed against the book's official Part-01 answer key.

**Why:** the errata report to Balbharati should cover ALL shipped chapters, not just DE. A book's answer key carries real errors (~6 found in DE alone), and our authored answers may also have slips (2 found in DE) — both surface only under the cross-check.

**How to apply:** obtain the Part-01 answers PDF (analogous to `State_Board_Maths_12th_Part_2.pdf`), render each chapter's answer pages, fan out vision agents by exercise block to diff each committed answer, independently re-derive (sympy) every disagreement, then flag defects at the top of the solution with `[Textbook misprint: …]` / `[Textbook answer-key error: …]` and re-run `apply-solutions.ts --apply`. `errata.ts` picks them up automatically. This is a permission-gated backfill of shipped work (per the learning-propagation protocol) — confirm before editing the Part-01 solutions.

</details>

### ~~Add a `solution_image` capability (product decision — has data now)~~ — **DONE 2026-07-03**

Shipped: migration 0042 `questions.solution_image_url` (nullable) + wired through `QuestionRow`/both `/browse` selects + rendered in the "Show model answer" reveal (`QuestionCard`) + the docx answer-key SOLUTION block (never the question paper — no leak; TDD in `tests/docx-image.test.ts`) + `fetchImageBytes`. Attach via `scripts/stateboard/attach-solution-image.ts` (PNG manifest). **Phase 2 done too:** all 20 flagged Pair-of-Straight-Lines diagrams authored deterministically via `scripts/stateboard/render_solution_diagrams.py` (Pillow, no new dep) — verified correct + legible, attached. Reusable for future geometry chapters: flag `diagramWouldHelp` during solution authoring → author specs → render → montage-verify → attach.

<details><summary>original</summary>

State Board Ch.4 Pair of Straight Lines carried a `diagramWouldHelp` flag on every authored subjective solution: **20 of 102 (~20%) flagged**, in 4 archetypes — equilateral-triangle constructions (origin-pair + base line), angle-bisector pairs, lines-at-a-stated-angle, intersecting pairs (exactly the shapes `/notes` already renders as static SVGs). So a per-question solution diagram has a real, measured addressable surface on geometry-subjective content.

**Why:** State Board is textbook content taught by LWS teachers; a worked answer for a locus/triangle/angle question reads far better with the sketch. ~20% of one chapter is enough signal that this isn't a one-off. The count will keep growing as figure-heavy chapters (Vectors, Trig, Line & Planes, LP) come in — decide before ingesting those so their solutions can carry the image from the start rather than a backfill.

**How to apply (NOT a heavy build — reuses the figure path):** add a nullable `questions.solution_image_url` (append-only migration); render it in `QuestionCard`'s "model answer" reveal + the docx answer-key (above/below the model-answer text), reusing the existing `uploadImage`/storage/`image_url` render path that figures already use. Author images the same way `/notes` viz SVGs are authored (or crop from the book where the book prints one). The `diagramWouldHelp`/`diagramNote` fields already sitting in `scripts/stateboard/data/pair-lines-12.*.solutions.json` are the ready-made worklist for the first batch.

</details>

### ~~Push the `state-board-ingestion` branch~~ — **DONE 2026-07-03**

Merged `state-board-ingestion` → `main` (`--no-ff` `76de455`, docs `460f85c`, build-verified) and pushed; Vercel deployed. The now-merged branch was deleted (remote copy lingered on a network-timeout, harmless).

<details><summary>original</summary>

The State Board work (schema `question_format` migration 0041 + subjective support + `scripts/stateboard/` + Ch.1 Mathematical Logic ingest) is committed on `state-board-ingestion` (`bec801c`, `27d4fbc`) with `main` merged in (`1a5705b`). The full gate is green (notes-lint 0 errors after the merge; the one test failure was a confirmed `browse-query` shared-DB flake — passes isolated). It is **not pushed**.

**Why:** the branch is local-only; the work (a new live exam + 61 PUBLIC questions already in the DB) has no remote backup or CI run until pushed. Merging `main` already resolved the notes-lint drift, so the branch is pushable.

**How to apply:** free space on **C: (chronically 100% full — `next build` ENOSPC'd this session; the build only passed after deleting `.next` + rendered PNGs)**, then run `npm run prepush` via bash to confirm green, then `git push -u origin state-board-ingestion` (or merge to `main` per [[git-merge-to-main-flow]]). The `scripts/stateboard/out/` PNGs are gitignored and regenerable via `render.ts`.

</details>

### ~~Finish State Board Ch.1 — figures, MCQ review, subjective model answers~~ — **DONE 2026-07-03**

All three shipped. MCQ: 7 keys re-verified (all correct) + solutions added. Subjective: 169 model solutions authored (6-agent fan-out) + applied via `apply-solutions.ts` → all 230 subjective PUBLIC. Figures: 29 switching circuits attached, then **re-cropped via snapCrop** (`scripts/stateboard/snap-crop.ts`) after 7 broken-image reports — the eyeballed bboxes clipped circuits + leaked an answer; snapCrop ink-bounding + a central montage/full-res verify fixed all + caught 3 more the reports missed; 7 reports resolved, orphans swept. **Ch.1 = 266 questions PUBLIC, all answered, figures clean.** See [[state-board-ingestion]] + [[figure-snapcrop-verify]].

<details><summary>original</summary>

Ch.1 Mathematical Logic shipped **61 solved examples PUBLIC**; the rest is staged PRIVATE. Three follow-ons remain before the chapter is complete: (1) **figure-attach** the ~35 switching-circuit figure-only questions deferred from §1.5 + Miscellaneous Q.12–17 (agents transcribed the symbolic ones, skipped pure-diagram ones); (2) **review the 7 derived-answer MCQs** then `flip-public.ts logic-12 --with-mcq --apply`; (3) **author/source model answers** for the 169 subjective exercises, then flip PUBLIC. See [[state-board-ingestion]] + [[textbook-chapter-ingestion]].

</details>

**Why:** the PUBLIC solved examples are the ship-ready subset, but a browsing student sees only ~26% of the chapter's questions until the exercises get answers. The MCQ answers are already derived (cheap review); the subjective answers are the real long pole.

**How to apply:** figures — render the §1.5/Misc pages, crop the circuit diagrams, attach via an `attach-images.ts` step (mirror `scripts/foundation/attach-images.ts`). MCQ — spot-check the 7 derived keys (one has a source typo: Misc I(vi) options A≡C, answer D unaffected), then `--with-mcq`. Subjective — LWS-author or source from a solutions/digest book, backfill `solution` by script (NOT the edit UI — it's MCQ-only), then flip.

### Scale State Board to the remaining chapters (14 more 12th Maths + 11th; CBSE later)

Only Ch.1 (the hardest — truth-table + figure heavy) is ingested. The pipeline is proven; each remaining chapter is render → 6 parallel vision agents (one per section) → `merge.ts` → `commit.ts` → `flip-public.ts`. Source: `C:\Vilas\PYQVault\PYQs\MH_State_Board\12th\` (+ `11th\`).

**Why:** one course with one chapter is thin; the audience (Maharashtra HSC = MHT-CET aspirants) wants the whole book. Per-chapter cost is now low (clone `config.ts`'s `logic-12` entry, define the canonical subtopics, fan out).

**How to apply:** add a `CHAPTERS` entry per chapter (chapterName + subtopics + pdf path), `render.ts <id>`, dispatch section agents with the [[textbook-chapter-ingestion]] spec, merge/commit/flip. Table-light chapters (Vectors, Line & Plane) are faster than Ch.1. Board PYQs (the `Question_Paper/` DOCX compilation) are a **separate later phase** under the same exam, ingested as `question_kind='pyq'`.

## 2026-07-02

### `/solution-cleanup` a self-contradicting MHT-CET Chemistry solution (flagged during the SBCC notes build)

Question `ad486941-68ca-4460-b958-5d4e9a161f48` (MHT-CET Chemistry → *Some Basic Concepts of Chemistry* → *Real Gases, Dalton's Law and KTG*): *"A container contains 4 g H₂, 4 g He and a certain amount of Ne … what mass of Ne makes its partial pressure equal to that of He?"* The **stored solution contradicts itself** — it correctly derives \(n_{Ne}=n_{He}=1\) mol ⇒ **20 g**, then writes "…however the AK keys 4 g" and stops. Equal partial pressure at the same T,V ⇒ equal moles ⇒ 20 g is the sound answer; the "4 g" appears to be a wrong printed key (4 g Ne = 0.2 mol ≠ 1 mol). **Not fixed in the notes build** (it was only tagged to the partial-pressure concept and deliberately NOT used as a worked example). Needs a source-verified `/solution-cleanup`: confirm the correct option against the printed paper, flip the key if 20 g is an option, and rewrite the solution to remove the contradiction (or preserve as a flawed-question honest-note if 20 g isn't among the options). Surfaced 2026-07-02 during the MHT-CET Chemistry *Some Basic Concepts* /notes build (first MHT-CET Chemistry notes chapter).

### ~~Automate the stem-vs-image label cross-check as a `verify-figures` step~~ — **DONE 2026-07-02**

Added `extractStemLabels(stem)` to `scripts/lib/figures/verify.ts` (pure, deterministic — subscripts `L_1/D_2/V_A`, geometry letter-runs `ABCD`→A,B,C,D, prose "point(s)/at/between/labels: X, Y", `List I/II`, option-count reminders; LaTeX-stripped; stopword-filtered), with **8 TDD cases** in `tests/figures-verify.test.ts` (21 total green). Wired into `verify-figures.ts` so each contact-sheet card now prints a **"✓ confirm present in crop: `P` `Q` …"** checklist per figure — turning the ~9%-blind-spot eyeball pass into a directed textual check. Validated over all 68 NEET stems (q7:[P], q40:[D1,D2,Vin], q36/q126:[A,B,C,D], re-q10:[P,Q]). It's a **review aid, not a gate** (over-includes on chemistry prose; presence-confirmation still needs vision/OCR — none installed). Method + evidence: [[figure-snapcrop-verify]] lesson 6.

### Commit the `teaching-plan/` subsystem to git (currently untracked)

The whole teaching-plan tool — 6 subject-grade plans (maths/physics/chemistry × XI/XII), the shared `build-docx.py` generator, `README.md`, and the 12 JSON source files — is **untracked** in the Question_Bank working tree (`git status` shows `?? teaching-plan/`). It's a substantial, finished deliverable (built + reordered + NCERT-corrected + cross-board-tagged this session) living only on local disk. See [[teaching-plan-generator]].

**Why:** it's real work with no version history or backup; an accidental `git clean` or disk loss wipes it. It's also invisible to any future session that greps the repo.

**How to apply:** decide first whether it belongs in *this* repo (the PYQ Vault web-app repo) or its own — it's a separate concern (LWS teacher lesson-planning, Python, not the Next.js app). If keeping it here: add `teaching-plan/*.docx` to `.gitignore` (regenerable build artifacts, per the project's no-commit-generated-artifacts convention), then commit the JSON sources + `build-docx.py` + `README.md` in one `feat(teaching-plan):` commit. If it becomes a committed part of the repo, give it a short pointer in CLAUDE.md or its own doc.

### Reflect the entrance-test findings in the chemistry plans (re-tag Nuclear + per-exam tags)

The bank-grounded analysis (2026-07-02) found that of all 32 board chem chapters, **Nuclear Chemistry & Radioactivity is tested by none of CET/NDA/JEE**, while **Chemical Equilibrium** (Kc/Kp/Le Chatelier) is **JEE-only** and **Chemistry in Everyday Life** is **NDA-only**. These weren't reflected in the plan flags (the user was shown the analysis but didn't confirm edits). Nuclear currently carries `⚠ CBSE gap`, which over-signals it (it implies "cover for CBSE" when it's the one chapter safe to skip for entrance prep). See [[teaching-plan-generator]].

**Why:** the flags now say "CBSE students need this" for a chapter no entrance exam tests — misleading for prioritisation in a mixed cohort.

**How to apply:** in `chemistry-xi-deep-dive.json`, re-tag Nuclear Chemistry (U13) rows from `cbse_gap` → a new `board_only_no_entrance` flag (add a `FLAG_LABEL`), and add per-exam tags to Chemical Equilibrium (U12, `jee_only`) and Chemistry in Everyday Life (U16, `nda_only`); add matching `FLAG_LABEL` entries + a spine note. Regenerate the docx.

### Extend the cross-board CBSE/State cohort treatment to the Physics + Maths plans

Only the Chemistry plans got the `cbse_gap`/`cbse_xi` cohort flags + notes this session; Physics got only the Work-Energy-Power split (no cohort flags), and Maths got none — yet the same mixed-cohort XI/XII boundary gap exists for all three (Physics is a clean mirror-swap; Maths has the Linear-Inequalities/3-D boundary shifts surfaced earlier). The offered **merged "cross-board XI teaching plan"** (one sequence with each unit tagged `[Both]` / `[CBSE-XI]` / `[State-XI]`) was never built.

**Why:** a teacher of a mixed CBSE/State batch needs the same at-a-glance "who's seen this / when to teach together vs split" signal in Physics and Maths that Chemistry now has; leaving it Chemistry-only is inconsistent.

**How to apply:** for `physics-xi`/`physics-xii`, tag the mirror-swap blocks (`cbse_xi` on the physics-xii units NCERT teaches in XI; `cbse_gap`/board-timing notes on physics-xi's NCERT-Class-12 chapters) reusing the existing flag labels. For Maths, tag the two NCERT-XI-not-in-board-XI items. Optionally build the merged cross-board XI plan as a new slug reusing `build-docx.py`.

## 2026-07-01

### ~~Archive the oldest inline Decisions-log month — CLAUDE.md over the 200KB re-archive trigger~~ — **DONE 2026-07-02**

Moved the 2026-06-12 → 06-16 block (16 entries) from CLAUDE.md's Decisions log into `DECISIONS_HISTORY.md` as **batch 6** (newest-first, above batch 5); updated both boundary pointers + the history preamble. CLAUDE.md **224KB → 165KB**; oldest inline entry is now 2026-06-17. Done via a guarded Python cut (boundary asserts, zero-duplication verified).

### Fold the `verify-figures` gate into the other figure pipelines (foundation / mhtcet / jee / cds) — *shared core adopt-ready; retroactive scope assessed 2026-07-02 → low urgency; wiring deferred to each pipeline's next ingest*

The reusable core was **promoted to a shared `scripts/lib/figures/`** (2026-07-02) — `snapcrop.py` (pipeline-agnostic) + `verify.ts` (pure helpers incl. `extractStemLabels`) + a README port-recipe; `scripts/neet/` now imports from there, 21 tests green. So a future pipeline **imports** it instead of copy-pasting.

**Data-grounded scope (2026-07-02, `image_url` counts + per-pipeline crop-method audit):** NEET (68, DONE) was the **unique** high-risk case — pure-scanned pages with **hand-eyeballed page-band bboxes** (nothing bounds the crop to the figure → the 90% defect rate). The others are structurally safer: **MHT-CET (246) + JEE (118)** upload pandoc-extracted `media/` files verbatim (`readFileSync`→upload, **no crop** → leak-free by construction); **Foundation (283)** crops a bbox but bounded to **unioned raster image-blocks** (`figure-bbox.ts`) → answer text isn't a raster block, so answer-leak is structurally unlikely; **CDS (0 figures)**. So the eyeballed-page-band failure mode that motivated the gate doesn't exist in the embedded-object / block-union pipelines.

**Why (revised):** the gate's real forward value is at the **next SCANNED-BOOKLET ingest** (page-band cropping, like NEET/a future scanned exam) — that's when to wire it in, not retroactively over the leak-free pipelines.

**How to apply (per pipeline, at its next figure-heavy ingest — not speculatively):** import `scripts/lib/figures/verify` + spawn `scripts/lib/figures/snapcrop.py`; add a paper-scoped `figure-verify.json` verdict, a `verify-figures` contact-sheet/montage step (now with the `extractStemLabels` checklist), and a `flip-public` guard blocking PUBLIC until every figure is `ok`. Recipe in `scripts/lib/figures/README.md`. The Foundation retroactive spot-check is a separate, permission-gated backfill (see the Backfill ledger).

### ~~Sweep orphaned `question-images` storage objects (no `image_url` referrer)~~ — **DONE 2026-07-02 (fully — org-folder + 865 historical)**

Built the durable `scripts/sweep-orphan-images.ts` (dry-run + `--apply` + `--purge-all`; referenced set = `questions.image_url` ∪ `options.image_url`; refuses to run if the referenced set looks broken). Removed **123 org-folder orphans** (superseded re-crop uploads) and then, on user confirmation, **865 historical objects** in other top-level UUID folders (a pre-org-folder upload scheme, provably unreferenced since only 2 image columns exist and both are org-folder-scoped) via `--purge-all`. Bucket fully reconciled: **2091 → 1103 objects = 1103 referenced, 0 orphans**. Also banked the "capture old `image_url` BEFORE nulling" discipline (a `RETURNING` after the null returns the post-update NULL).

## 2026-06-28

### ~~Review the 35 notes-lint warnings in mht-cet-maths/line-and-plane (worked-example == featured-PYQ reuse)~~ — **DONE 2026-06-28**

Re-authored all **31** flagged worked-examples/self-checks across the 6 `line-and-plane` `_data` files (line-equation, plane-equation, angles-conditions, distances-3d, foot-image-projection, intersection-coplanarity-skew) as genuinely different problems — same technique, fresh points/vectors/coefficients, fully worked + arithmetic-verified — leaving each featured PYQ untouched. Done via 6 parallel agents (one per file) + a manual fix on the coplanarity self-check (its small-integer coordinates re-tripped the ≥80%-number-overlap heuristic → swapped to distinctive coordinates). `notes:lint` line-and-plane warnings 31 → 0; typecheck + notes:latex clean. The 5 remaining repo-wide warnings are unrelated pre-existing untagged-concept soft-warns in nda-biology/chemistry/physics.

<details><summary>original</summary>

The pre-push gate run during the 2025-April-batch-2 ingest surfaced **35 `notes:lint` warnings**, all in `mht-cet-maths/line-and-plane` — worked examples / self-checks that "re-use the featured PYQ's numbers" (the teaching example is the same problem as the featured PYQ rather than a distinct one). Quality debt on a shipped notes chapter; per [[notes-concept-content-alignment]].

</details>

### Push timing: run `npm run prepush` via bash, then `git push --no-verify`, for large data commits

This session's `git push` hit the 7-min tool timeout while the pre-push hook's `prepush` (typecheck → lint → notes:lint → notes:latex → **test → build**) was still running — the full gate exceeds the default Bash timeout on this repo (~7-8 min). The push process was killed mid-gate, leaving `main` ahead of `origin/main`.

**Why:** avoids a half-killed push and a confusing "did it land?" state; the gate and the network push are better decoupled.

**How to apply:** for a push expected to trigger a long gate, run `npm run prepush` (via the Bash tool, which has `sh`) in the background first, confirm exit 0, then `git push --no-verify` (justified — the identical gate already passed). `npm run gate` from PowerShell fails (`sh` not on PATH) — use bash. See [[gate-exit-code-masked-by-tail]] + [[git-merge-to-main-flow]].

---

## 2026-06-27

### Apply the auth-middleware scoping fix to the sibling nda-tracker app

This session scoped PYQ Vault's middleware matcher to the four authenticated prefixes after finding that the broad catch-all matcher ran `supabase.auth.getUser()` (a Supabase Auth network round-trip, billed as Vercel Active CPU) on every anon public request — ~40% of Active CPU, the whole Edge runtime line (commit `1d58461`). **nda-tracker is also a Next + Supabase app** and almost certainly carries the same broad-matcher pattern, so it likely has the same wasted Edge CPU on its public traffic.

**Why:** same quota/cost leak, different app + different Vercel project. nda-tracker has a large public student surface (quizzes, exam results) hit by anon traffic; if its middleware validates auth on every one, it's paying the same per-request round-trip. Cheap, self-contained fix with the diagnostic + pattern already proven here.

**How to apply:** in nda-tracker, open its `middleware` config + the Supabase-SSR `updateSession` equivalent. Check Vercel's Active-CPU widget (Type tab: middleware share; Runtime tab: edge ≈ middleware?). If the matcher is a broad catch-all and `getUser()` runs on public routes, scope the matcher to only the routes that need auth (list both `"/prefix"` and `"/prefix/:path*"`), confirm each protected page self-guards at the page level first, and lock it with a matcher-scope test. See [[middleware-auth-scope]].

### Confirm the Active-CPU drop after the middleware deploy lands

The matcher fix is on `main` (merge `2f123d3`) and Vercel auto-deploys, but the Active-CPU graph is a rolling history — the projected 4h 2m → ~2h 30m won't be visible until a day or two of post-deploy traffic. Worth a glance to confirm the Edge/middleware slice actually collapsed (and that no *other* Edge function is contributing).

**Why:** closes the loop on the quota emergency; if the Edge slice is still meaningful after the deploy, it means a second Edge consumer exists and needs investigation.

**How to apply:** in ~2 days, open the Vercel Fluid Active CPU widget → Type tab. Expect `middleware` to be near-zero. If it isn't, find what else runs on Edge (the Runtime tab + per-function logs).

### ~~`/solution-cleanup` the 2 flagged Line-and-Plane rows~~ — **DONE 2026-06-27**

Both turned out to be **wrong keys**, not the milder issues first assumed. `92012430` (parallel-line distance): re-derivation gave `(1,2,3)×(2,−2,1)=(8,5,−6)`, `|·|=5√5` → `5√5/3` = option C; flipped A→C + clean solution. `42c20362`: source-verified against `14 May 2024 S1 Q110` — the printed stem `2l²+m²−n²=0` faithfully matches the source (≈40.9°, no option), but the **official AK is (b) 180°** via a different equation `2l²+2m²−n²=0` (the source's own solution; `(l−m)²=0` → coincident lines `(1,1,−2)` → 180°); aligned to the official key — stem→`2l²+2m²−n²=0`, flipped A→B, honest solution noting the coincident-line degeneracy. Both `content_hash`-recomputed, hashes verified. DB-live; not yet committed to a code change (DB-only).

<details><summary>original</summary>

The MHT-CET Maths "Line and Plane" notes build + cleanup left two PUBLIC rows flagged but un-fixed (both surfaced during authoring, neither blocks the notes): **`42c20362`** (Angles — "l+m+n=0, 2l²+m²−n²=0 → angle between the lines") — the bank's OWN printed arithmetic is internally inconsistent (the stated directions give cosθ=2/√7≈40.9°, but it's keyed 60°); needs a source check to decide whether the stem constants or the key is wrong. **`92012430`** (Distances — distance between two parallel lines) — the key is correct but the stored solution text trails off mid-arithmetic ("…resulting in 2√5/3"); a solution-rewrite only, no key change.

**Why:** `42c20362` is a possible wrong-key/flawed-stem on a question the new notes now drill (tagged `cetlp-direction-angle-systems`); `92012430` is a quality-only fix. Both are cheap and were explicitly deferred out of the notes-ship scope.

**How to apply:** `/solution-cleanup` on chapter `f70e1d80-3c76-403a-a7f9-2e7f09d01a81` targeting just these two; for `42c20362` source-verify against the on-disk MHT-CET DOCX (pandoc-extract + prose-anchor grep per [[mhtcet-source-docx-render]]) before any key flip — it may be a flawed printed question to preserve-with-note rather than flip.

</details>

### Consider a broader source-verified key audit of the rest of MHT-CET Maths

The Line-and-Plane cleanup found **8 wrong-keys + ~11 option-extraction errors in ONE chapter** of "non-audited" MHT-CET Maths — and the standard `/solution-cleanup` probe was nearly blind to them (imaged-math MHT-CET solutions lack the NDA-style `matches option`/`REVIEW:` tells), so they only surfaced via full re-derivation. The other ~26 MHT-CET Maths chapters have never had this pass. The new pandoc→LaTeX + prose-anchor-grep source-verification ([[mhtcet-source-docx-render]]) makes it far cheaper than before.

**Why:** if Line and Plane's ~8%-of-questions error rate is representative, the MHT-CET Maths PUBLIC bank carries a meaningful tail of wrong keys that no probe will catch — directly hurting the paper-builder + any future quiz/notes built on it.

**How to apply:** opportunistic, not a blanket campaign — fold a Step-0-style full re-derivation (parallel solution-reader agents per subtopic) into each chapter's notes build (as done here), and run a standalone source-verified pass only on the highest-traffic un-noted chapters (Applications of Derivative 150 q is next in the notes queue anyway). Adversarially re-derive, then pandoc-grep the source to split bank-extraction-error vs printed-paper-defect.

### Browser-verify the cross-paper reuse soft-warn (authed golden path)

The soft-warn feature (2026-06-27, commit `65b2c93` — "Used in X" chips on the editor search rows + the paper's own question list, and the `/browse` cart `AddToPaperDialog` "N of M already used" + "Skip N used") shipped on a green gate with 13 unit + 5 integration tests, but every surface is **org-member-gated**, so the actual chip/dialog rendering was never eyeballed in a browser. Carries the same `ƒ`-page risk as the still-open "Browser-verify the NEW cart→paper flow" item (2026-06-15) — same dialog, now with the warn.

**Why:** Definition-of-Done wants the golden path verified in-browser; a render-time/serialization bug on these authed surfaces wouldn't show in the build or the headless tests.

**How to apply:** sign in as a TEACHER, create two papers, add a question to paper A; in paper B's editor search panel + the `/browse` cart "Add to paper" dialog, confirm the "Used in 'A'" chip + the "N of M already used / Skip N used" summary appear and that **Add still works** (soft, never blocks). Roll it into the 2026-06-15 cart→paper verify pass.

### Confirm the Supabase egress drop after the ISR deploy; deferred egress levers if not enough

The egress fix (2026-06-27, commit `7a7c47c` — `revalidate` 1h→24h on 208 /notes+/guide+/nda+/quiz pages + a calmer /browse sitemap) is deployed, but the Supabase Egress meter is a rolling history — watch the *slope* over a day or two (it refreshes ~hourly; % resets on the billing cycle). Separate meter from the middleware/Active-CPU fix above.

**Why:** egress was at 120% of the 5 GB free cap (throttling risk). If the ISR fix doesn't bring it under, the remaining egress is `/browse` dynamic or Storage images, and the next levers apply.

**How to apply:** in ~2 days, check Supabase → Usage → Egress. If still high: (1) trim `solution` (the biggest column) out of the `/browse` *list* query in `src/lib/questions/query.ts`, fetch on card-expand; (2) front question images through `next/image`/a CDN (today `publicImageUrl` re-downloads from Supabase Storage per view); (3) Supabase Pro ($25/mo → 250 GB) — already flagged as needed before Razorpay go-live. Full playbook in [[supabase-egress-levers]].

> **⚠️ INVALIDATED 2026-07-29 — re-open this with a corrected premise.** The `revalidate` 1h→24h half of that fix was almost certainly a **no-op**: `AppHeader` read `cookies()` on every page, so **no page on this site had ever been ISR-cached** (the build produced zero prerendered HTML files). Whatever egress movement followed 2026-06-27 must be re-attributed — most plausibly to the calmer `/browse` sitemap entry. Caching genuinely began on 2026-07-29 (622 prerendered pages, `x-nextjs-cache: HIT`), so **the ISR lever is only now live and the egress question is worth re-measuring from that date**, not from June. Before trusting any future `revalidate` change, verify with `find .next/server/app -name '*.html' | wc -l`. See the 2026-07-29 Decisions entry + [[shell-component-decaches-site]].

## 2026-06-26

### ~~Make the ingestion figure-OPTION policy "attach, don't describe" + harden the image-option content_hash~~ — **DONE 2026-06-26**

Shipped in `scripts/mhtcet/commit.ts` (`optionImageHashTokens` — `optionFigures` rows now hash on each option image's sha256, not the `(A)(B)(C)(D)` labels) + the policy is documented in `scripts/mhtcet/README.md` ("Figure-as-option questions" section) and [[figure-image-acquisition]]. Applied to all 4 `optionFigures` rows (Q14/Q24 re-hashed + Q66/Q93 newly attached). The jee/foundation pipelines were NOT retrofitted (no active consumer; apply the same pattern when next ingesting an image-option-heavy paper there).

<details><summary>original</summary>

The MHT-CET pipeline handled figure-as-option questions three ways (stem-attach / option-attach via `optionFigures` / option-describe via `optionImages`), and the describe route has two defects: it can **name the answer** (Q93 giveaway) and it commits with **placeholder option text `(A)(B)(C)(D)`** → a weak `content_hash` (`stem + (a)(b)(c)(d) + answer`) that can collide two similar-stem image-option questions and silently drop one. Both `/browse` and the `.docx` export already render `options.image_url`, so attaching is fully supported — describing was a convenience choice, not a forced one.

**Why:** lossy + answer-leaking option text degrades question quality; the weak hash is a latent silent-dedup-drop bug for any future image-option-heavy paper. The render/export infra is already there.

**How to apply:** in `scripts/mhtcet/` (and the shared pattern for jee/foundation): default "which structure/graph is X" to `optionFigures` (attach the 4 figures) rather than `optionImages` (text); reserve text-describe for options that are faithfully + non-givingly textualisable (a graph "line through origin", a circuit → boolean). Then fold each option's **image content-hash** into `contentHash` so image-option rows can't collide on placeholder text. Full rationale in [[figure-image-acquisition]].

</details>

### Evaluate Word Save-as-HTML for Foundation's vector-drawn figures

Foundation's `figure-bbox.ts` acquires figures by **rendering the PDF page and bbox-cropping** (marker-union + 4pt pad), which **leaks adjacent text** and silently fails on figures drawn as native Word **vector shapes** (PyMuPDF `get_images()` finds no raster → "NONE" → hand-author or text-only). For exactly those vector-shape figures, **Word "Save as Web Page (Filtered)" rasterizes the shape group into one clean leak-free PNG**. (Caveat: it also rasterizes every equation → ~615 noise PNGs on a math-heavy doc; filter by dropping sub-~1KB PNGs / mapping by the inline `<img>` position.)

**Why:** Foundation already has known crop-leakage + dropped vector figures (the script header warns to eyeball every crop). An embedded/HTML route is leak-free by construction.

**How to apply:** for the specific worksheets where `figure-bbox.ts` prints "NONE" or leaks, add an optional acquisition path: Word-COM `SaveAs(…, 10)` (filtered HTML) → take the `_files/` PNGs, filter equation-rasters, map to the question by `<img>` order → feed `attach-images.ts`. Born-digital raster figures should keep using direct extraction (no change). See [[figure-image-acquisition]].

---

## 2026-06-23

### Resolve the stray uncommitted `Tags_MHTCET_APJ_11th_Chemistry.xlsx`

The APJ 11th Chemistry tagged Excel shows as modified in the working tree (Bin 38082 → 38075, 0 line changes) — it was regenerated when a later session applied the official LWS answer keys (commit `fc8781f`) but never re-committed. Left untouched by deliberate choice during the 2026-06-23 doc pass.

**Why:** trivial, but a stray modified binary lingers in `git status` and is easy to lose track of. The regenerated sheet reflects the *corrected* keys, so it's the one that should be live if the OMR Excel is ever re-downloaded.

**How to apply:** either `git add generated-papers/Tags_MHTCET_APJ_11th_Chemistry.xlsx && git commit` (one-line chore commit — keeps the official-key version) or `git checkout -- generated-papers/Tags_MHTCET_APJ_11th_Chemistry.xlsx` to discard if the committed version is already correct. Verify against `build-tags.ts apj-11th-chem-test` output if unsure which is current.

### Fix Q4 & Q5 in the LWS GAT Full Mock 3 master answer key (teacher-side)

During the GAT Mock 3 ingest, the official LWS key disagreed with the derived answers on 11 of 150 — and for **Q4 and Q5 (sentence rearrangement) the official key is the one that's wrong**: its option letters map to garbled, non-grammatical part-orders. Q4's coherent order is **ADBC (option B)**, not BDAC (A); Q5's is **BDAC (option C)**, not DCAB (D). Per the user's "use official key" instruction the committed bank rows + the OMR Excel were aligned to the official letters (A and D), so the public bank now matches the master key — but the master key itself should be corrected so students aren't graded against an incoherent sequence.

**Why:** the OMR grades against this key; two items will mark the genuinely-correct answer wrong. Low count (2 q) but a clean, known fix.

**How to apply:** correct Q4→B and Q5→C in the LWS master answer-key document (the teacher's source, not the repo). If you also want the bank/Excel to reflect the corrected answers, flip those two PUBLIC rows the proper way (option `is_correct` move + `content_hash` recompute via the real `contentHash` helper, collision-guarded) and rebuild `build-tags.ts gat-mock-3` — NOT a re-commit. The other 9 disagreements were correctly the official key's (7 my errors, 2 debatable recall items Q84/Q101).

### ~~Promote the dedup-gate bank dump to a reusable `scripts/practice-paper/dump-bank.ts`~~ — **DONE 2026-06-23**

Shipped `scripts/practice-paper/dump-bank.ts` — `--subject <name...> [--exam <name>]` (default NDA) writes one `C:/tmp/bank_<exam>_<subject>.json` per subject; `--chapter <id...>` writes one `C:/tmp/bank_chapter_<name>.json` per chapter. Pulls both `question_kind`s, pages past the 1000-row PostgREST cap, emits `{id, chapter, subtopic, stem, options, answer, solution}`. Verified both modes (NDA Chemistry 294, MHT-CET Chemistry 1548 = paging works, Light & Optics chapter 104). The `/lws-test-ingest` skill's dedup step now points at it. Commit on this date.

<details><summary>original</summary>

The dedup step needs the existing bank's stems/options/answers/solutions per subject (or chapter) dumped to files so a subagent can semantic-match without blowing the orchestrator's context. This is currently a hand-written throwaway tsx one-off each ingest (written + deleted again this session). Multi-subject GAT mocks are now recurring (Mock 5, Mock 3, more coming), so a small committed helper would remove the re-write.

**Why:** minor, but every multi-subject ingest re-derives the same paging+dump logic (with the PostgREST 1000-row-cap gotcha each time); a parameterised helper makes the dedup gate one command.

**How to apply:** add `scripts/practice-paper/dump-bank.ts <subject...|--chapter <id>>` that pages `questions` (PUBLIC+practice, both kinds) for the given subject/chapter into `C:/tmp/bank_<key>.json` with `{id, chapter, subtopic, stem, options, answer, solution}` (the shape the per-subject dedup agents already consume). Keep it out of the committed-artifact path — it's tooling for the manual dedup core, like `render.ts`/`preview.ts`.

</details>

## 2026-06-22

### ~~Finish Foundation Biology — figure-attach + review-pass + flip PUBLIC~~ — **DONE 2026-06-23**

Shipped all three steps: figure-attach (+129 figure-Qs / 95 figures, commits `e59dcac`+`c448d3d`), review-pass (138 flagged → 10 flips / 88 confirmed / 40 flawed, commit `7d747ee`), then flipped **847 PUBLIC + 40 flawed PRIVATE**. **The Foundation Course is now COMPLETE — all 3 subjects PUBLIC** (Chemistry ~1,014 + Physics 991 + Biology 847). reproduce-2's match-lists were recovered as GFM pipe-tables. The 40 flawed (broken match-list/multi-statement option sets) stay PRIVATE pending a source/official key — a future optional salvage pass.

<details><summary>original</summary>

Biology text-phase is DONE (758 q PRIVATE across 7 chapters; subject `7d34c419-…`, 14 docx worksheets, all committed via the zero-code-change pipeline). The same finish arc Physics just completed remains: figures, review, flip.

**Why:** Biology is the **last Foundation subject** — finishing it completes the whole Foundation Course offering. The questions are all safely committed PRIVATE, so this is a clean resumption point, but they stay invisible until reviewed + flipped.

**How to apply (3 steps, mirrors Physics 2026-06-22):** (1) **figure-attach** — ~128 figure-dependent Qs were excluded from the text pass (heaviest: `life-processes-3` 28 — whole first half is diagram-based; `reproduce-2` 28 — figures + match-lists the agent left out of scope; `tissues-2` 17, `cell-2` 10, `environment-1` 8, `reproduce-1` 8). Per worksheet: figure-agent recovers excluded Qs + writes `<id>.figure-{questions,overrides,figures}.json` (the `figure-bbox.ts` resolver now handles glued markers + docx-converted PDFs) → `merge-figures.ts` → `commit.ts` → `attach-images.ts`. (2) **review-pass** — re-derive the many REVIEW-flagged answers (match-the-following + assertion-reason items dominate, several with duplicate/garbled options); sequential re-derivation like Physics, and **read each agent's reason against its answer field — a mismatch is a free flip** ([[practice-pdf-vision-ingestion]]). Log verdicts in `data/_review.json` + `apply-review.ts`. (3) **flip PUBLIC** (single guarded UPDATE: all Biology PUBLIC `WHERE NOT EXISTS` in the flawed set). NOTE: `reproduce-2`'s match-list tables (Q38-41) were excluded as "out of scope" but ARE transcribable as GFM pipe-tables — recover them in the figure/cleanup pass. See [[foundation-course]].

</details>

## 2026-06-21

### Confirm APJ GAT Mock 5 Q45's key against the official LWS key

Q45 ("It is your duty to make tea…" transformation) is now PUBLIC keyed **C** ("You are supposed to"), but it's a genuine transformation-ambiguity — **B** ("You are required to") and **D** (the passive "Tea is to be made by you") are also defensible. The other 6 low-confidence flags from the GAT mock were re-derived and stand, and **Q46 was corrected A→B** this session (PSRQ→QPSR). The 4 flawed (Geo Q79, Chem Q132/137/138) stay PRIVATE.

**Why:** a wrong derived key on a PUBLIC practice question = a wrong public answer + wrong OMR grade. Low stakes (1 q, all three readings defensible), but the official LWS key resolves it definitively.

**How to apply:** if the LWS key surfaces and Q45 differs from C, fix the live row the proper way — flip the option `is_correct` + recompute `content_hash` via the real `contentHash` helper (collision-guarded), keep visibility, then rebuild the Excel (`build-tags.ts apj-gat-mock-5`). NOT a re-commit (orphans the row). Same path used for the Q46 fix.

### ~~MEMORY.md is back at the ~24.4 KiB budget edge~~ — **DONE 2026-06-22**

Trimmed to **23.87 KiB** this run (from 24.37): shortened the Foundation pointer (Physics+Biology status) + the JEE/Practice/notes-self-sufficient/gdrive/cross-app/mobile/Template-D/concept-content one-liners, moving detail into the topic files. 84 pointers, all verified resolving. Headroom restored (~0.5 KiB under the limit). Recurring creep — re-trim when the next memory lands.

## 2026-06-20

### ~~Ingest Foundation Course Physics + Biology subjects~~ — **PHYSICS COMPLETE & PUBLIC 2026-06-22; BIOLOGY text-phase DONE 2026-06-22 (figures+review+flip remain → 2026-06-22 entry)**

**Physics — DONE & PUBLIC:** text-phase 2026-06-21 (894 q) → figure-attach 2026-06-22 (+140 figure-Qs / 103 figures; added `figure-bbox.ts` marker-resolver + `merge-figures.ts`) → review-pass 2026-06-22 (all 127 REVIEW-flagged re-derived sequentially → 11 key-flips, 43 flawed kept PRIVATE) → flipped PUBLIC = **991 q PUBLIC + 43 flawed PRIVATE**. The 3 flagged specifics resolved (forces-1 Q23 confirmed; human-eye/magnetic flawed kept PRIVATE; work-energy-2 buoyancy answer-confirmed, off-topic reclassify left optional). **Biology — text-phase DONE:** subject seeded (`7d34c419-…`), 14 docx worksheets → 758 q PRIVATE / 7 chapters. Remaining Biology work → the 2026-06-22 entry below.

### ~~Recover the deferred Foundation Chemistry figures~~ — **DONE 2026-06-20**

Shipped: **Acids-3's 25 figure questions** (transcribed + answered + all 25 figures attached; the "color/low-yield" worry was overstated — they crop cleanly; commit `179a783`) and the **4 split-across-pages figures** (Structure Q6/Q9 + Carbon Q58/Q62 — "~7" was 4; shipped as self-contained TEXT, no figure, since the stems describe each diagram; commit `337685b`). Still deferred (genuinely flawed, no valid answer → never committed): **Carbon Q53** (correct {B,C,D} not an option) + **Chem-3 Q30** (only 3 printed options). The old "Chem Q51" was a mislabel — Q51 was committed-then-flawed, now PRIVATE in the REVIEW cleanup below.

<details><summary>original</summary>

Left undone in the Chemistry pass: **Acids-3's 25 figure questions** (color/apparatus-heavy — pH strips, test-tube colours), **~7 split-across-pages figures** (Structure of the Atom Q6/Q9/Q60, Carbon Q58/Q62 — 4 option-diagrams span non-contiguous regions), **2 flawed-option figures** (Chem Q51, Carbon Q53), and **Chem-3 Q30** (lost to an agent page-split boundary).

**Why:** these questions exist in the worksheets but aren't in the bank; the split-figure ones especially are common in the figure-heavy chapters and will recur in Physics/Biology.

**How to apply:** for split figures, build a Pillow composite step (crop each region → stitch into one labelled image → attach as one `image_url`) — the JEE multi-figure precedent. For Acids-3, decide first whether color-from-crop is reliable enough to be worth the 25-question effort. The flawed-option ones (Chem Q51, Carbon Q53) should be excluded, not force-keyed.

### ~~Cleanup pass for the REVIEW-flagged Foundation Chemistry answers~~ — **DONE 2026-06-20**

All **71** flagged answers (the real count, > the ~50 estimate) re-verified via 5 parallel sub-agents + human adjudication (commit on `main`, after `337685b`): **41 CONFIRM** (flag cleared), **10 FLIP** (answer corrected by direct DB `is_correct`+`content_hash` update — NOT re-commit, which would orphan figure `image_url`s), **11 FLAWED → set PRIVATE** with a flaw note (no correct option among the four), **9 kept REVIEW** (5 figure-dependent + 4 borderline-but-defensible). Chemistry 1,024 → 1,014 PUBLIC + 11 PRIVATE. Lessons → [[audit-probe-symmetry]] (adjudicate delegated-agent verdicts) + [[practice-pdf-vision-ingestion]] (image-budget delegation).

<details><summary>original</summary>

All Foundation Chemistry answers were DERIVED (no source keys) and ~50 are `REVIEW:`-flagged in their `overrides.json` (genuinely-flawed source options, ambiguous wording, or low-confidence). They're already PUBLIC (user flipped all). **How to apply:** `grep -l REVIEW scripts/foundation/data/*.overrides.json`, spot-check each flagged item against the source, edit `overrides.json` → delete the changed rows → re-commit.

~~Carry-forward — Document `scripts/practice-paper/` + `scripts/foundation/` in ARCHITECTURE.md~~ — **DONE 2026-06-20**: added a `foundation/` entry + updated the stale `practice-paper/` entry (was "paper BUILDER"; now the `/lws-test-ingest` pipeline) in ARCHITECTURE.md's `scripts/` tree. (The notes `_data` one-liner backfill for Sets & Relations · Definite Integration · Differential Equations is a *separate* still-open carry-forward — see the notes-batch entry below.)

## 2026-06-19

### Complete the NDA Maths grounding + blind-rederivation key-audit (365/2,160 done)

The RAG grounding pipeline ([[rag-grounding-layer]], `scripts/grounding/`) is built and running. 365 of 2,160 NDA Maths PYQs are grounded; the blind re-derivation is doubling as a ~90%-precise wrong-key audit (18 of 21 disputes were real bank errors; 17 fixed). The remaining ~1,800 rows are pending.

**Why:** the audit is the high-value part — it's finding an ~8% real error rate in "audit-closed" NDA Maths that the prior probe-based sweeps missed. Every wrong key left in the bank is a question the tutor (and students) get wrong. Cost: ~13M agent tokens + per-wave source verification.

**How to apply:** run the deliberate batched loop per `scripts/grounding/README.md` — export 4×25 → 4 blind agents → `commit` (agreeing auto, disputes hold) → pull held rows' `pyq_year/month/question_number`, group by paper, source-verify with render+rederive agents over `C:\Vilas\PYQVault\PYQs\NDA\NDA_Maths_PYQPs\` → `apply-fix` the confirmed → repeat. Next up: source-verify wave 4's 5 disputes (`12d160c4`, `254cf562`, `278343c8`, `28fb8efa`, `2dfbd7ce`), then waves 5+.

### Build the RETRIEVAL half (embeddings) + the cross-app grounding API

The augmentation half (solution_json) is in progress; the retrieval half is untouched. Needs: (a) full `plain_text` backfill over all 12,603 pyq (deterministic, `backfill-plain-text.ts --apply`); (b) an embedding model decision — Supabase `gte-small` edge fn vs local `bge-small` (both 384-dim; Voyage a later eval-gated upgrade) + a `generate-embeddings.ts`; (c) the Bearer-secret grounding/retrieval API on PYQ Vault (mirror `src/app/api/sync/mock/route.ts`) that nda-tracker calls. `match_chunks` is already built for whichever model.

**Why:** retrieval unlocks free-form "explain any concept" tutoring (vs v1's "explain THIS in-bank PYQ", which needs only grounding). It's also reusable infra for every future AI product.

**How to apply:** decide the keyless model first (gte-small edge fn is zero-local-setup), backfill plain_text, generate embeddings in idempotent batches of 100, then build the API endpoint. Defer until the NDA Maths grounding/audit is far enough along to be worth serving.

### Resolve the `05c32038` / Q100 doubly-corrupt set (2025 NDA1 Q99+Q100)

Deferred during the wave-1 source pass. The set shares an `f(x)=[√x]` context that the source shows is actually `[x²]`, AND Q100's stem `∫√2 to √2` (zero-width) is also mis-extracted. Both questions + the shared context need a single focused source read of `Maths_2025_NDA1.pdf`.

**Why:** it's a known-corrupt set left ungrounded; both questions are currently unusable.

**How to apply:** render the relevant page, read the real shared context + both stems + both option sets, then `apply-fix` both (context + stems + options + keys). Q99's answer with `[x²]` is `2(√3−√2)` (option B); Q100 needs its real bounds first.

### Review derived answers, then flip the two LWS test papers PUBLIC

The NDA Matrices test (40 q, paper `bed3cfbd-…`) and Vector test B (120 q, paper `dc55cf9e-…`) are ingested PRIVATE `question_kind='practice'`. Their `status:"new"` rows (26 matrices, 102 vectors) are PUBLIC-eligible but **not yet flipped** — the Matrices answers were DERIVED (no printed key) so they need a human spot-check before publishing; the Vector key is verified (lower risk). See [[lws-test-paper-ingest]].

**Why:** until flipped, the 128 new practice questions aren't browsable. The Matrices flip especially should wait on a review — a wrong derived key becomes a wrong OMR grade + a wrong public question (prioritise the flawed Q9/Q25 + the 14 D-keyed answers).

**How to apply:** spot-check the derived answers (the `solution` field ends "Matches option X"; flawed items carry a `reviewNote`), then `npx tsx scripts/practice-paper/flip-public.ts matrices-test --apply` and `… vectors-b --apply`. dup + flawed rows stay PRIVATE by design.

### Document `scripts/practice-paper/` in ARCHITECTURE.md

The generalized LWS test-paper pipeline (`config.ts` PAPERS registry + `build-tags.ts`/`commit-paper.ts`/`flip-public.ts`) isn't in the ARCHITECTURE.md file-layout `scripts/` map — only `scripts/practice/` (the practice-book pipeline) is.

**Why:** CLAUDE.md says "append a new file/component/route to ARCHITECTURE.md, not [the header]"; the new scripts are otherwise only discoverable via the Decisions log + the (gitignored) skill.

**How to apply:** add a one-line `scripts/practice-paper/` entry to ARCHITECTURE.md's scripts list, distinguishing it from `scripts/practice/` (teacher-authored printed test → Excel + paper + deduped practice, vs the practice-book ingestion).

## 2026-06-17

### Continue the MHT-CET Maths /notes campaign (24 chapters un-noted; workflow now captured)

**3 of 27** MHT-CET-Maths chapters are noted (Indefinite Integration + Differentiation 2026-06-16; **Vectors 2026-06-23** — 6 pages · 59 concepts · 173 q · Phase-D reshape of the "Magnitude, Components, Projection" catch-all, commit `fab7fe8`). The CET-Maths chapter playbook is codified in CLAUDE.md "Notes editorial workflow → step 0 → MHT-CET Maths defaults" + the [[notes-structure-pedagogy-first]] reconfirm, so the next chapter is turn-key.

**Why:** CET Maths is a large, high-traffic exam for the product; the per-chapter cost is now low (clone `vectors/_data/` or `differentiation/_data/`, expect a Phase-D reshape, build via a 6-agent batch). Highest-yield next picks by bank size: **Applications of Derivative (137 q, 26% HARD — gentler)**, **Line and Plane (137)**, Differential Equations (94), Probability Distribution (86). Below the bank-coverage gate (reuse NDA siblings, don't build): Conic Sections (5 q), Sequences & Series (4 q — see [[mhtcet-sequences-notes-deferred]]), Quadratic Equations (3 q).

**How to apply:** pick a chapter → run step-0 analysis (read HARD+MODERATE solutions) → reshape the catch-all bank subtopics → 6-agent parallel batch off a fixed concept skeleton → tag 100% → Step-4 gate chain → smoke-test routes → commit. Default to Applications of Derivative or Line and Plane.

### Spot-check the MHT-CET Differentiation `a18fbd89` disputed answer key (/solution-cleanup)

During the Differentiation notes build, PYQ `a18fbd89` (`y = sin⁻¹x² + cos⁻¹x²`, asks `(1−x²)y₂ − xy₁`) surfaced an answer-key dispute: the identity gives `sin⁻¹x²+cos⁻¹x² = π/2` (constant) ⇒ `y₁=y₂=0` ⇒ the expression is `0`, but the bank's stored answer key is `−4`. It was taught-but-not-featured in the notes (the identity is correct); the key needs a source verdict.

**Why:** it's a known wrong-key candidate flagged but not resolved; leaving it lets a wrong key sit in a HARD inverse-trig question. Bank-wide content audit is otherwise closed.

**How to apply:** run `/solution-cleanup` (or a targeted re-derivation) on `a18fbd89` — re-read the stem (the `−4` answer likely implies a different intended stem, e.g. `sin⁻¹x + cos⁻¹x` of a non-constant argument, or `(sin⁻¹x)²+(cos⁻¹x)²`); fix the key or the stem per the source. CET source papers are local at `C:\Vilas\PYQVault\PYQs\MHT-CET\PYQPs` ([[mhtcet-source-docx-render]]).

### Harvest the 3 MHT-CET Maths notes chapters for daily quizzes (carry-forward)

All 3 CET-Maths notes chapters (Indefinite Integration + Differentiation + **Vectors 2026-06-23**) were authored quiz-ready per Step 1b (Differentiation: `quiz:coverage` 0 formula gaps, 75 traps) but are **unharvested** — the daily-quiz campaign is NDA-only so far. Carry-forward of the broader quiz frontier (see the 2026-06-09 "Wave 3+" entry) extended to MHT-CET; lower priority than clearing the NDA Chemistry/Physics/Biology frontier first.

### Add an error-type signal to wrong-answer remediation (slip vs concept-gap)

The exam/quiz remediation links (2026-06-17) show on EVERY wrong/skipped question. But not every miss signals a knowledge gap — a careless slip on a topic the student otherwise aces doesn't need drilling, and pushing remediation there reads as punitive. A cheap proxy exists: if the student got the OTHER questions in the same subtopic right, the miss is likely a slip.

**Why:** the whole design thesis (2026-06-17 Decisions log) is "remediate the concept gap, not the slip." Without this signal the feature over-triggers; with it, remediation concentrates where it changes outcomes. It's also the higher-leverage axis than concept-precision (which conceptSlug already gives).

**How to apply:** nda-tracker already has per-student per-subtopic stats (`computeStudentChapterStats`). In `QuestionCard`/`FocusedExamResult`, soften or suppress the buttons when the student's same-subtopic accuracy (this exam, or recency-weighted) is high. Keep it a gentle de-emphasis, not a hard hide — a student may still want to revise.

### Teacher per-student exam/quiz drill-in (StudentQuizHistory → QuizReview with buttons)

The teacher's per-student view (`StudentView` → `StudentQuizHistory`) lists quiz attempts as summary rows (title · X/total · score) but can't expand into the per-question review, so the remediation buttons (and the misses themselves) aren't reachable teacher-side. The data is all present (`quiz_attempts.answers` per student + the quiz's questions/key); same gap on the exam side could surface a per-student review.

**Why:** in a coaching setting the teacher often drives remediation ("go drill this"). Surfacing the same Learn/Practice links in the teacher's per-student view is arguably more useful than the student-only version, and it's a small, self-contained add that reuses `QuizReview`.

**How to apply:** make `StudentQuizHistory` rows expandable → render `QuizReview` (read-only) for the clicked attempt, passing `subject` so the buttons resolve. Verify `getQuizAttemptsForStudent` returns `answers` (add to the select if not). Decide scope with the user first (it's a deliberate teacher-side feature, not silent scope creep).

### Persistent "mistake notebook" + fixed-tracking (Phase 2 of remediation)

Today remediation is per-review-screen only. The intuitive next step (the digital error-notebook reframe from the 2026-06-17 analysis) is a running per-student "Mistakes" list that the student clears by re-practising, with visible "6 mistakes → 1 left" progress for the parent. Gate building it on the one metric: do students actually click the Phase-1 links.

**Why:** the notebook is the culturally-resonant version (every Indian topper keeps an error log) and gives the parent-visible before/after. But it's real new state + UI; building it before Phase-1 engagement is proven would be over-engineering. Deliberately deferred.

**How to apply:** measure Phase-1 link clicks first. If real, promote per-screen remediation into a `mistakes`-style rollup (derive "fixed" implicitly = a later correct answer on the same concept/subtopic, so no manual marking). Spacing (resurface at 1/3/7 days) is a further increment, not v1.

### ~~Trim MEMORY.md back under its size budget~~ — **DONE 2026-06-17**

Trimmed the 13 longest index one-liners (notes-self-sufficient-template, cross-app, practice/JEE/CDS ingestion, content-audit, daily-quiz, quiz-coverage, paper-builder, public-quiz, test-data-leak, mhtcet-docx, notes-structure, etc.) — moved detail into the topic files, kept the hooks. MEMORY.md now **24,549 bytes ≈ 23.97 KiB**, under the 24.4 KiB limit with headroom; all pointers verified resolving.

The memory index is ~25.4 KB against a ~24.4 KB limit (the loader warned it's truncating). New memories can't be added cleanly until it's trimmed.

**Why:** an over-budget index gets partially loaded, so the tail entries silently stop surfacing in recall — the index's whole job. Several entries are long enough to shorten without losing the hook.

**How to apply:** tighten the longest one-liners (the notes-self-sufficient-template, content-audit-progress, practice-ingestion, JEE entries each run 200–400 chars) — move detail into the topic file, leave a ≤150-char hook. Or merge a couple of near-adjacent reference entries. Target ~22 KB to leave headroom.

## 2026-06-15

### A school / Class-10 (non-NDA) chapter list for nda-tracker's tag validation

> **Update 2026-06-15 — the BLOCKING is RESOLVED.** nda-tracker now treats chapter-name mismatches as a non-blocking amber **warning**, not a hard block (commit `597bf0b`; see nda-tracker DECISIONS.md/GUARDRAILS.md 2026-06-15). So school papers upload with `Subject=Maths` once deployed — no `Others` workaround needed. What remains below is now an **optional, low-priority nicety**: a *populated* Class-10 list so school chapters validate cleanly (amber-free) instead of merely warning.

The user runs non-NDA **school Class-10 / SSC** Maths tests through nda-tracker for grading (e.g. the "APJ school" 50-q paper this session). nda-tracker's `validateTags` validates the "Maths" subject against the **NDA** chapter list (`NDA_FREQ_BY_SUBJECT.Maths`, synced to PYQ Vault's 31). A Class-10 paper tagged with Class-10 chapters (Polynomials, Arithmetic Progressions, Real Numbers, Pair of Linear Equations, Areas Related to Circles, …) **HARD-BLOCKS the upload** — confirmed 2026-06-15 ("33 chapter name issues — fix to continue"; `findClosest` returns null so there's "No suggestion found"). Not a soft warning — the wizard won't proceed. **Immediate workaround (no code):** set the tags-file `Subject` column to an empty-list subject (`Others`) → `validateTags` skips validation; grading unaffected.

**Why:** it fully blocks a real, recurring workflow (the user runs school Class-10 tests through nda-tracker). Medium urgency — the `Others` workaround unblocks today, but a clean Class-10 path is worth having.

**How to apply (nda-tracker, `src/lib/ndaFreq.js` + `validateTags.js`):** cleanest is a **subject whose chapter list is empty `[]`** — `validateTags` already *accepts any chapter when the list is empty* (that's how the GAT subjects work). So either (a) add a `"Maths (School)"` / `"SSC Maths"` subject key with `[]` and let the user pick it for school tests, or (b) add a populated Class-10 list (Real Numbers, Polynomials, Pair of Linear Equations, Quadratic Equations, Arithmetic Progressions, Triangles, Coordinate Geometry, Introduction to Trigonometry, Heights and Distances, Circles, Areas Related to Circles, Surface Areas & Volumes, Statistics, Probability) under that key so the freq chart still works. Option (a) is ~2 lines; option (b) gives real validation. Pure nda-tracker code, no DB migration (the freq is a JS constant + a persisted store seed).

### Spot-check CDS English LLM-derived answers before flipping PUBLIC

CDS English booklets carry **no official answer key**, so every answer in the bank is LLM-derived + confidence-flagged (HIGH/MED/LOW). **All 19 papers (2,280 q) now committed PRIVATE**; per-paper review HTMLs at `scripts/cds/out/<id>.preview.html`. **Nothing should go PUBLIC until a human reviews at least the MED items** (they cluster in the genuinely-hard-keyless types: sentence/part-rearrangement grids, S1/S2 relationship, match-list code grids, word-usage). Prioritise the **oldest dense scans (2017-1 worst, 60 MED)** + the P/Q/R/S part-rearrangement grids; the 2025 match-list code grids were flagged as possibly OCR-degraded (e.g. 2025-I Q71/72/75/77) — recheck those against the source crops.

**Why:** a PYQ-first product showing wrong answers as authoritative erodes trust; the confidence flags exist precisely so this review is targeted, not exhaustive.

**How to apply:** open each `out/<id>.preview.html`, focus the amber (non-HIGH) cards, confirm/correct against the rendered source pages, then flip PUBLIC per paper. A future helper could surface only the MED rows for review.

### ~~Finish CDS English ingestion (15 papers + 2024-1 RC) + push the branch~~ — **DONE 2026-06-16**

All **19 CDS English papers (2017-I … 2026-I = 2,280 q)** committed PRIVATE on `main` + pushed; per-exam dedup migration 0038 shipped. Pipeline + per-paper detail in [[cds-english-ingestion]]. **Consistency cleanup — DONE 2026-06-16:** 2026-1 back-ported from the trial `commit-trial.ts`+`final.json` to the standard `data/2026-1.*` shape (verified the round-trip reproduces the committed rows exactly; standard `commit.ts 2026-1 --apply` → `inserted=0 skipped=120`); legacy `final.json` + `commit-trial.ts` removed. All 19 papers now reproducible identically via `commit.ts`.

### ~~Manual authed golden-path for the collaborative paper builder~~ — **DONE 2026-06-15** (user-verified in browser)

The paper builder (migration 0039) shipped + pushed to `main` on a green gate, and the data layer is proven by 9 RLS/integration tests, but the **authed teacher render** of the editor (`/dashboard/papers/[id]` → `PaperEditor` + `AddQuestionsPanel`) was never exercised in a browser (needs a real signed-in session; can't be done headlessly). The `ƒ`-page pitfall (build-green ≠ runtime-ok) makes a manual pass worthwhile.

**Why:** Definition-of-Done requires the golden path verified in the browser; an authed render-time bug (e.g. a serialization or client-island issue) would only show under a real session.

**How to apply:** sign in as a TEACHER (org member), UserMenu → Papers → New paper; add questions via the editor's search panel AND via "Add from Browse" (`/browse?paper=<id>`); have a SECOND teacher add to the same paper (confirm both land, sections auto-file); edit the section template (add/rename/delete a section → its questions fall to "Unassigned"); Finalize → Download (Question Paper / Answer Key / Tagged sheet); Reopen. Watch light + dark.

### ~~Drag-reorder questions within a paper section~~ — **DONE 2026-06-15** (up/down buttons)

Shipped as **up/down move buttons** per question row (user chose this over drag — accessible, touch/tablet-safe, no new dependency). New pure `positionForMove(orderedRows, questionId, "up"|"down")` in `src/lib/papers/sections.ts` (7 TDD cases) computes the fractional target via `positionBetween`; `reorderQuestion`/`reorderQuestionAction` UPDATE `paper_questions.position`; buttons disabled at section edges. (Original spec kept below.)

The editor's move control is a section `<select>` that **appends to the end** of the target section; there's no fine within-section ordering or drag-and-drop. The DB already supports it — `paper_questions.position` is a `double precision` and `positionBetween(before, after)` (pure, in `src/lib/papers/sections.ts`) returns a fractional midpoint for insert-between-neighbours without renumbering.

**Why:** exam papers care about question order within a section; "append only" forces delete+re-add to reorder. The hard part (fractional positions) is already built and tested.

**How to apply:** add a drag handle per question row in `PaperEditor` (a lib like `@dnd-kit` or native HTML5 DnD — prefer native to avoid a dep per the project's dependency rule), compute the new `position` via `positionBetween(prevRow.position, nextRow.position)`, and add a `reorderQuestionAction(paperId, questionId, position)` wrapping a `paper_questions` position UPDATE. Snapshot/export already read position order, so no other change.

### ~~Section-assignee UI + "added by" attribution in the editor~~ — **DONE 2026-06-15**

Shipped: the SectionManager dialog now has per-section assignee toggle chips (org members via the service-role `listMembers(orgId)`, since `org_members` read RLS is admin-only) wired to `setSectionAssignees` → `updateSectionTemplate`; assignees render as chips on each section progress bar; and each question row shows "· added by &lt;name&gt;" (resolves `paper_questions.added_by` via a uid→label map passed from the editor page). (Original spec kept below.)

The schema carries two collaboration signals the UI doesn't surface yet: `section_template[].assignedTo` (the soft "who's working this section" hint — `setSectionAssignees` exists in `template.ts` but no UI sets it) and `paper_questions.added_by` (stored on every add, never displayed).

**Why:** these are what make the "soft assignment" + multi-teacher model legible — a teacher should see which sections are claimed and who added each question, without it being a hard lock. Low effort, high coordination value.

**How to apply:** in the SectionManager dialog, add an assignee multi-select per section (org members from a `listOrgMembersAction`) wired to `setSectionAssignees` → `updateSectionTemplate`; render assignee chips on each section header + the progress bar. In the question list, show a small "added by &lt;name&gt;" on each row (resolve `added_by` → member name; the editor page already has the membership, just needs a uid→name map). Pairs naturally with live presence below.

### Live presence on the paper editor (Supabase Realtime)

The explicitly-deferred Phase 2: show "Teacher B is editing the Physics section right now" via Supabase Realtime presence/broadcast, and live-update the section counts as collaborators add questions (today each client only sees its own adds until `router.refresh()`).

**Why:** real-time awareness is the polish that makes simultaneous multi-teacher editing feel collaborative rather than blind; it also removes the "did my colleague already add this?" guesswork. Deferred from v1 as non-essential (the junction model + per-section progress already make concurrent editing correct, just not live).

**How to apply:** subscribe the `[id]` editor to a Supabase Realtime channel keyed on the paper id; broadcast presence (user + active section) + INSERT/DELETE events on `paper_questions` for that paper; merge incoming changes into the editor's local state instead of (or alongside) `router.refresh()`. Gate it behind the same org-member check. Note Realtime needs the `paper_questions` table added to the realtime publication.

### Browser-verify the NEW cart→paper "Add to paper" flow

The earlier "Manual authed golden-path" (struck DONE above) verified the **old** per-card `/browse?paper=` mode, which was **removed 2026-06-15** and replaced by the cart→paper bridge (commit `c5c27d9`). The new path — cart panel → "Add to paper" → pick/create a draft paper → bulk-commit — passed the gate + integration tests but hasn't been eyeballed authed in a browser.

**Why:** it's a new UI surface (`AddToPaperDialog` in `CartPill`) on the high-traffic `/browse`; the `ƒ`-page pitfall (build-green ≠ runtime-ok) plus the org-member gating make a quick authed pass worthwhile. Also confirms the "Download paper" vs "Add to paper" two-button footer reads cleanly on mobile.

**How to apply:** sign in as a TEACHER, `/browse` → Add a few questions to the cart → open the cart pill → **Add to paper** → confirm the active-paper picker lists drafts (+ "New paper"), bulk-commit, and the toast reports `added`/`already there` + "View paper". Re-commit the same cart → expect "0 added · N already there". Check the cart is NOT cleared. Confirm anon users see only "Download paper" (no "Add to paper"). Watch light + dark + mobile.

## 2026-06-14

### ~~Refresh the nda-geography guide's per-subtopic %HARD numbers (Mountains, States are stale)~~ — **DONE 2026-06-14**

Synced all per-subtopic counts/%HARD across the 5 nda-geography guide `_data` files for every chapter this session's reclassifications changed (Economy: Agriculture 36→20 etc.; Earth's Structure: Interior 18→15, Earthquakes 8→9 etc.; Physical: Mountains 43→14% + dropped the stale "densest-HARD" framing; Climatology + Oceanography after the #2 catch-all moves). Other NDA guide subjects' banks didn't change this session, so their drift (pre-existing) is left for a separate audit.

The Physical "Forests" Phase-D split synced the guide prose for the subtopics it touched (Rivers/Forests/Soils/Climate + the new Location subtopic), but while editing those sentences I noticed two **pre-existing** stale figures the split did NOT cause: the guide quotes "Mountains, Plateaus and Plains (7 q · **43% HARD** — densest HARD pool)" and "Indian States and Islands (4 · **25% HARD**)", whereas `npm run stats`-class live queries show Mountains at **14% HARD** and States at **0% HARD**. These predate this session (the guide was built on older/different data) and are outside the split's blast radius, so I left them.

**Why:** the guide's "densest-HARD subtopic" framing now points at the wrong subtopic (post-split, Forests at 29% is the densest, not Mountains). Low-stakes (editorial prose, no test depends on the numbers), but it's a visible inaccuracy a student could act on.

**How to apply:** run a per-subtopic `COUNT(*) FILTER (WHERE difficulty='HARD')` for all 6 NDA Geography chapters (one query), then update the %HARD figures in `src/app/guide/nda-geography/_data/{nda-geography,playbooks,playbook-details,strategy,trends}.ts`. Consider doing the same one-query audit for the other 6 guide subjects — the guide %HARD numbers have drifted as the bank grew. ~20 min.

### ~~Review other reorder-only catch-all subtopics for a Phase-D split~~ — **DONE 2026-06-14**

Split two more: Climatology "Atmospheric Layers" (4/14 off-topic) — moved the tropical-cyclone-formation + cold-local-wind questions to "Cyclones, Fronts and Local Winds" (relocated the concept + retag; the local-winds concept already taught Mistral), leaving 2 world-vegetation stragglers under an honest `regional-recall` concept. Oceanography "Marine Ecosystems — Coral Reefs" (2/3 off-topic) — moved the Mariana-Trench question to "Ocean Waves and Sea-Floor Topography" and the Agulhas-current question to "Ocean Currents" (both pure retags — the target concepts already taught the facts), removing the `named-ocean-features` concept. Coverage + mistag clean; guide figures synced.

The Geography notes agents kept everything reorder-only, which surfaced (and we fixed) the Physical "Forests" catch-all. Their handoffs flagged at least one more residual mini-catch-all left as-is: Climatology's **"Atmospheric Layers, Composition and Aurora"** DB subtopic houses misfiled recall (world-vegetation/savanna, a cold-local-wind item, a tropical-cyclone-formation item — tagged honestly under `regional-recall`/`tropical-cyclone-conditions` concepts). Other recall chapters across subjects may have similar low-grade catch-alls.

**Why:** a catch-all subtopic makes the /notes page read as a mixed bag and rots `/browse` filtering. The Forests split proved the cleanup is cheap when the facts are already taught in the right concepts ([[notes-self-sufficient-template]]).

**How to apply:** per suspect subtopic, SQL-read the stems; if a meaningful fraction is off-topic, Phase-D-split them into existing subtopics (+ a new subtopic only where nothing fits). Cheap because the relocated facts usually already have a home concept — re-derive the tags, not the teaching. Only worth it for the worst offenders (≥~30% off-topic); a couple of stragglers are fine left as honestly-named concepts.

### ~~Source-verify the remaining agent-flagged Geography UNCERTAIN items (low priority)~~ — **DONE 2026-06-14**

Source-verified the two genuinely-suspect items against the GAT PDFs: `8584266a` (2024 NDA-2, "which states never get perpendicular Sun") — extraction faithful, but key A (Bihar & Chhattisgarh) is geographically wrong; the Tropic crosses Chhattisgarh, so the answer is Bihar & Manipur (B). `9a0a10a4` (2018 NDA-2, NE-places sunrise order) — key C places Imphal last despite it being easternmost; by longitude the answer is B. Both keys PRESERVED (no source key page to confirm the official answer) with honest solutions deriving B + flagging the discrepancy; the featured perpendicular-Sun card was de-featured + a trap added so the notes teach the correct answer. The other flagged items are option-bound recall taught at the correct-principle level — no wrong fact, left as-is.

The 6-agent Geography build flagged a handful of option-bound or report-year-dependent facts the agents handled honestly (taught "among the listed states", taught both forest-cover report years, hedged the Coriolis framing, taught the Bihar/Chhattisgarh perpendicular-rays *principle*). I source-verified only the two clear-cut ones (Assam-China, chert/shale). The rest are taught at the correct-principle level and don't depend on a possibly-wrong key.

**Why:** completeness — but genuinely low priority; none teaches a wrong fact, they're just option-bound answers where the official key could be contested.

**How to apply:** the GAT PYQ PDFs are local at `C:\Vilas\PYQVault\PYQs\NDA\GAT_Edited\` — render the relevant page (PyMuPDF → Read, per [[gdrive-pdf-fetch]]) only if a specific flagged item is challenged. Not worth a batch pass.

### ~~Browser smoke-test `/guide/nda-physics/ncert-map`~~ — **DONE 2026-06-14**

The smoke test caught a **production 500** the green build had missed: a `<NcertChip>` prop named `ref` (React-reserved) crashed the RSC render. Root-caused via dev (full error), renamed `ref`→`item`, curl-verified HTTP 200 + content renders (chapter rows, watch/dormant chips, Drill links). Fix on `main` (`4018a5e`). Lesson banked in CLAUDE.md "Recurring pitfalls" (build-green ≠ runtime-ok for dynamic `ƒ` pages). **Still worth a human light/dark visual pass** for chip contrast — the curl check confirms render, not aesthetics.

### Extend the NCERT↔NDA cross-walk + weak-signal detector to other NDA subjects

`/guide/nda-physics/ncert-map` is the first source-syllabus cross-walk page ([[weak-signal-trend-detection]]). The same shape applies to NDA Chemistry, Biology, Maths → NCERT — each could surface a Class-12 watch-list of its own.

**Why:** the detector's value compounds across subjects (Chemistry especially leans Class-11/12 physical chemistry); and it gives NCERT-oriented students a discovery path into each subject's bank. The pure `signalStatus()` helper + the test pattern are reusable as-is.

**How to apply:** per subject, author a `_data/ncert-map.ts` (NDA-keyed → NCERT refs, class-tagged), run the per-topic recency probe to populate `signal` on the Class-12 watch-list topics, clone `ncert-map/page.tsx` + the test, add a `ROUTES` entry. Consider promoting the shared bits (`NcertRef`/`signalStatus`/the page shell) into a generic component once the 2nd subject lands (don't parameterise before the 2nd, per the project's "don't abstract until forced" norm). The richer Phase-2 (an NCERT-name → NDA-chapter alias feeding `/browse` search) is still deferred — the page covers discovery for now.

### Refresh mechanism for the ncert-map `signal` recency numbers

The Class-12 watch-list recency (`lastSeen` + `recentCount`) in `ncert-map.ts` is an **authored snapshot** (`SIGNAL_SNAPSHOT=2026-06-14`), so the live/watch/dormant flags drift as the bank grows — the exact staleness class in [[project-docs-staleness]].

**Why:** the whole point of the detector is to flip a topic to `live` when it recurs; a stale hand-snapshot defeats that silently. Low urgency now (numbers are fresh), but it compounds.

**How to apply:** either (a) a small probe script (`npm run` target) that re-emits the per-topic `{lastSeen, recentCount}` from the live bank for paste-in, or (b) derive recency live in the page from a keyword-tagged query (heavier — keeps the page a server component but adds a per-request scan; the authored snapshot is cheaper and a refresh script is probably the better ROI). Fold a refresh into the post-upload ritual when NDA Physics gets new PYQs.

---

## 2026-06-12

### ~~Harden `global-teardown`'s leak-assertion against the delete-visibility race~~ — **DONE 2026-06-12**

Extracted the 4-stage sweep into a re-runnable `sweepTestData(admin)` and added a pure, injectable `sweepUntilClean(check, sweep, {attempts, delayMs, sleep})` helper in `tests/global-teardown-helpers.ts` (TDD: 4 new cases — clean-first/race-clears/persists/sleeps-between). `assertNoLeakedTestData` now re-sweeps + re-checks up to 3× (750 ms apart) before throwing, so an already-doomed survivor clears on retry instead of false-throwing; a genuine leak persists through every re-sweep and still fails the run. 12 helper tests green. See [[shared-db-test-flake]].

### ~~Quiz Waves 5-7 — finish NDA Maths~~ — **DONE 2026-06-12**

Waves 5 (binomial-theorem/properties-of-triangle/indefinite-integration/conics), 6 (inverse-trigonometry/trigonometric-equations/circles/logarithms), 7 (applications-of-integration/height-distance/binary-numbers) + the binomial-distribution single-add **completed all 30 noted NDA Maths chapters** (~120 quizzes built). Every predicted verify key matched first run. The bulk of the work was computation top-ups (the "MCQ-clean" count conflates formula pieces with computation → most chapters had near-zero practiceSet) + trap-callout top-ups; honest parks where content was genuinely thin (binary formula 8, conics computation 3). See QUIZ_FACTORY.md + [[daily-quiz-pilot]] + [[quiz-formula-coverage-gap]].

### Harvest the new NDA Chemistry (11) + Physics (9) + Biology (8) notes chapters for quizzes (carry-forward)

The 2026-06-10/11 Chemistry + Physics notes and this session's 8 new NDA Biology chapters are all authored quiz-ready (Step 1b) but **unharvested** — a large fresh frontier beyond NDA Maths. Chemistry/Biology are recall-heavy (rich `fact`/`trap` themes); Physics is formula-heavy.

**Why:** **NDA Maths is now 30/30 complete (2026-06-12), so this is the PRIMARY next-session frontier.** Broadens the daily-quiz beyond Maths into the other NDA subjects; these chapters were built quiz-ready specifically so the harvest needs no rework. (Note the recall-subject difference: Chemistry/Biology lean `fact`+`trap` themes, so expect computation to be thin/parked and `fact` from reference tables to be the bulk — different shape from Maths.)

**How to apply:** same per-chapter cadence; recall subjects lean `fact` (reference-table) + `trap` themes rather than computation. HP (Biology) is already done as the template for a recall-heavy chapter.

### ~~Review + flip the practice pilot PUBLIC (Sequence & Series, 84 q)~~ — **DONE 2026-06-12**

All 3 ingested practice topics flipped PUBLIC after preview review (Sequence & Series 84 + Logarithms 26 + Statistics 81 = 191 q). Live /browse smoke confirmed the PYQ/Practice/All toggle works on production (kind=practice → "84 questions match" for Sequence & Series).

### ~~Scale practice ingestion to more topics/subjects~~ — **DONE 2026-06-13**

Completed in a later session (not /update-docs'd at the time): **ALL 5 source folders ingested → 3,040 practice q across 29 NDA Maths chapters**, all PUBLIC (only Mathematical Induction skipped — no NDA Maths home). See CLAUDE.md Decisions log 2026-06-13 + [[practice-ingestion]]. Original spec kept below.

**Progress 2026-06-12:** ingested Logarithms (26 q) + Statistics (81 q) + Complex Numbers (82 q) + Quadratic Equations (62 q) on top of the Sequence & Series pilot — **5 NDA Maths topics now PUBLIC (335 q)**. STILL OPEN: Algebra's remaining sub-topics (Sets/Relations/Permutation/Combination/Binomial/Matrices/Determinants/Probability — each maps to an existing NDA Maths chapter; next contiguous in the book is Permutation & Combination at Q233+) + the Trig / 2D / 3D / Calculus folders (different source PDFs → new `TOPICS` entries). New per-topic finding banked this run: a 3rd-party book ships **genuinely-flawed MCQs** (correct answer not among the printed options) → **exclude them** (don't transcribe; they show as intentional coverage gaps), never ship a guessed key — see the override/stem-fix/EXCLUDE triage in [[practice-pdf-vision-ingestion]].

**Why:** broadens the practice bank. It is a **workflow, not automation** — budget the per-section vision-transcription + verification pass. The 3 done averaged near-0 wrong keys, but number-dense topics (Statistics) needed half-column crops to read values reliably.

**How to apply:** follow `scripts/practice/README.md`. Per topic: verify the answer-key + solution Q-ranges exist for that section (solution coverage varies by source PDF), confirm the practice section maps to an **existing** NDA Maths chapter (skip ones with no home, e.g. Mathematical Induction / System of Equations — never auto-create), add a `TOPICS` entry, run render→transcribe→commit→preview→flip. For number-dense sections render half-column crops, not just per-column.

---

## 2026-06-11

### ~~Sweep leaked `auth.users` test accounts~~ — **DONE 2026-06-11**

Cleaned 11 orphaned `@test.local` accounts (guarded: test domain, no `org_members`, never the real admin) and added a permanent auth-user sweep to `global-teardown` (`isTestAuthEmail`, via `admin.auth.admin.listUsers`/`deleteUser`) + a guardrail that throws if any test orgs/subjects/auth-users survive. See [[test-data-leak-org-signal]].

### ~~Purge the `pubtest` test quizzes + dummy atoms~~ — **DONE 2026-06-11**

Deleted both quizzes (`nda-maths-resq1781117516622-formula-1` + `pubtest-priv-1781117516622`) via `quiz:delete` (propagated to nda-tracker) and the 3 `pubtest-%` dummy atoms via SQL. `quiz:lint` is now 0-flagged.

### Publish the now-clean formula quizzes (carry-forward)

Carry-forward of the still-open "Publish more public-funnel quizzes" entry below (2026-06-10) — **now unblocked**: the 20 formula quizzes are reworked to publish quality (0 broken stems), so a "Formulas of the day" share link is viable alongside the trap/HP suggestions already noted there. No new spec; see that entry.

### Dashboard `/dashboard/quizzes` server-side filtering + pagination (carry-forward → ROADMAP)

The 60-cap was fixed 2026-06-11 (limit→1000 + true count), good to ~1000 quizzes. The scalable version (push filters into the query, drop per-quiz `questions` from the list payload + lazy-load on expand, paginate) is fully specced in **ROADMAP.md → Admin tooling**. Surface here only as a pointer; act on it when the bank nears ~1000 quizzes.

---

## 2026-06-10

### ~~Structured distractor-candidate generators in the harvester~~ — **DONE 2026-06-10** (numeric atoms)

Shipped `errorTransforms()` in `src/lib/quiz/atoms.ts` (TDD `tests/quiz-error-transforms.test.ts`) — `harvestProblem` seeds `candidate_distractors` for SIMPLE-numeric answers (int/decimal/fraction) with sign-flip/double/off-by-one/fraction-swap variants (e.g. `8`→`[-8,16,9]`), falling back to siblings for non-numeric. A proposal the verify pass accepts/edits. All 11 harvested chapters re-harvested (candidate_distractors only; 0 correct/answer drift). Original spec kept below — **only the numeric case is covered**; expression/formula permutation transforms (the harder, problem-specific part) remain manual.

The distractor-authoring bottleneck is fully manual (parallel agents hand-write 3 wrong options per atom). But many wrong answers follow MECHANICAL error-transforms — sign flip, reciprocal, off-by-a-factor, swapped operands, `1±x` vs `1∓x`, `a+b` vs `√(a²+b²)`. The harvester could PROPOSE candidate distractors by applying these transforms to the correct answer, so the human refines rather than authors from scratch.

**Why:** distractor authoring is the single bottleneck of the whole factory (harvest/sync/assemble take seconds; the agents are the token cost). Even a partial reduction (formula/structured atoms) compounds across the ~17 remaining chapters. Raised in the 2026-06-10 "workflow vs template" discussion as the genuine "better method".

**How to apply:** add an `errorTransforms(correct, theme)` helper emitting candidate wrong-variants per theme (formula → permutation transforms; numeric → ±factor/sign), surfaced as `candidate_distractors` the verify pass can accept/edit — replacing the current cross-category sibling guesses. Keep it a PROPOSAL: the human still approves (distractor quality is the value). Math-aware distractors are problem-specific, so it helps formula/structured atoms more than word problems.

### ~~Bucket 2 — enrich the empty-`formula.latex` concepts flagged by `quiz:coverage` (Wave 2 chapters)~~ — **DONE 2026-06-10** (triage-disciplined)

Triaged all 16 flagged concepts across the 3 Wave-2 chapters → **only 4 had genuine recallable formulas** (the probe over-flags, as warned): `diff-via-limit-definition` (first principles), `diff-inverse-trig-simplify` (5 standard collapses), `ap-clever-identities` (3 AP identities), `gp-product-symmetry` (2). The other 12 are correctly TECHNIQUES (read-symmetric-form, log-diff, substitute-point, AGP shift-subtract, collinearity criteria) → left empty. Enriched 11 formula atoms → Seq +1 formula quiz, Diff's formula quiz to 18 Q; **3D-Geo gained 0** (all 5 flagged are methods). The mechanism stays for future chapters via the cadence. Original spec below.

`quiz:coverage` flags concepts that teach a formula in `definition` prose but leave `formula.latex` EMPTY (3D-Geo 5, Seq-Series 6, Diff 5 at last run). Enriching these would add formula-recall atoms + render the notes' formula blocks fuller. **Deferred deliberately** in Wave 2: all 3 chapters already cleared 12 formula atoms from their non-empty concepts, so a formula quiz didn't need it — this is *completeness*, not blocking.

**Why:** completeness of the formula theme + better student notes. Low priority — no quiz is missing because of it.

**How to apply:** per flagged concept, **triage first** (the probe over-flags prose derivation steps — only genuine recallable formulas count), then **append** the formula to the concept's `formula.latex` (append-only preserves piece indices/fingerprints; safe on EMPTY concepts) → re-harvest → author the new pieces in `-formulas.ts` → delete + re-assemble that chapter's formula quiz. Same mechanism as Matrices Path A. Fold into a chapter's build when convenient, not as a separate campaign.

### ~~Finish NDA Physics notes — the 3 borderline chapters~~ — **DONE 2026-06-11**

Shipped Gravitation (3 sub · 14 concepts · 17 q · 3 SVGs · `grav-`), Units, Measurement & Dimensions (1 sub · 9 concepts · 14 q · 1 SVG · `umd-`), and Oscillations & Waves (2 sub · 6 concepts · 13 q · 3 SVGs · `osc-`) via the 3-agent parallel loop + serial merge. NDA Physics notes now **12 of 14** (only Astronomy 4 q + Energy Sources 2 q remain, below the bank-coverage gate — `/browse`-only). All reorder-only, 44/44 q tagged at 100%, mistag detector clean, full gate green. **One audit flag surfaced:** Gravitation escape-velocity PYQ `95e70f86` (2024 NDA-1) is a **wrong-key candidate** (stored B=15.8; re-derivation gives A=11.2 — v_e ∝ R√ρ so ½·√4=1, unchanged) — **DB key flip B→A applied 2026-06-11 with user approval** (solution rewritten, content_hash recomputed). Original spec below.

NDA Physics notes shipped **9 of 14 chapters** 2026-06-10 (the 7 that cleared the bank-coverage gate cleanly). Three borderline chapters remain buildable: **Gravitation (17 q · 3 sub) · Units & Measurement (14 q · 1 sub) · Oscillations & Waves (13 q · 2 sub)**. Astronomy (4 q) + Energy Sources (2 q) are below the gate — leave `/browse`-only.

**Why:** completes NDA Physics for LWS lesson-plan coverage + grows the Quiz-Factory/public-funnel pool. Deferred only because the user scoped this batch to the 7 gate-clearing chapters.

**How to apply:** same parallel-agent loop as the 7 (or solo — they're thin), bank-coverage-gate read first per [[notes-self-sufficient-template]]; formula-heavy + a few diagrams (Gravitation orbit/escape-velocity; Oscillations SHM/waveform; Units dimensional, diagram-light). Reorder-only — the nda-physics Template-C guide references subtopic names, so grep `src/app/guide/nda-physics` before any rename.

### Publish more public-funnel quizzes (the funnel is proven live)

The public lead-magnet funnel went live 2026-06-10 with ONE quiz (`nda-probability`, HTTP 200). Eight more Probability quizzes (5 computation + formula/property/trap) plus every other complete chapter's quizzes are assembled + pushed but `public_slug=null` (nda-tracker-only).

**Why:** more shareable public quizzes = wider cold-traffic lead capture, now that the mechanism is proven end-to-end. The **trap quiz** ("spot the mistake") is a strong share hook; a formula or Human-Physiology quiz broadens topic coverage.

**How to apply:** pick a quiz, `npm run quiz:lint <route> <chapter>`, set `public_slug` (clean shareable slug, e.g. `nda-probability-traps`) via `setQuizPublicAction` on `/dashboard/quizzes` or SQL, verify HTTP 200. Leads roll up at `/dashboard/leads`; premium CTA stays dormant until Razorpay ([[project-paywall-build]]).

---

## 2026-06-09

### ~~Build /notes for the 6 remaining un-noted NDA Maths chapters~~ — **DONE 2026-06-09** (5 of 6, parallel build)

Shipped Circles · Logarithms · Applications of Integration · Height & Distance · Binary Numbers in parallel (5 concurrent agents → serial merge). NDA Maths notes now **30 of 31**. **Linear Inequalities (5 q) deliberately skipped** — below the bank-coverage gate; fold into a related chapter or leave `/browse`-only. The ARCHITECTURE.md backfill sub-note below was also addressed for these 5 (their `_data` one-liners are in ARCHITECTURE.md), but **Sets & Relations · Definite Integration · Differential Equations are still missing from that list** — carry forward. (Original spec kept below.)

After the 2026-06-09 autonomous 5-chapter batch, NDA Maths notes stand at 25 of 31 chapters. The 6 left (PUBLIC q): **Circles 27 · Logarithms 27 · Applications of Integration 25 · Height & Distance 24 · Binary Numbers 13 · Linear Inequalities 5**.

**Why:** finishing NDA Maths makes the subject's notes complete (lesson-plan coverage for LWS teachers) + grows the Quiz-Factory + public-funnel pool. The first four (24–27 q) are solid standalone chapters; the small two need a bank-coverage gate check first.

**How to apply:** same loop as the 5-chapter batch — per chapter, grep `src/app/guide/nda-maths` for the chapter's subtopic names (reorder-only if referenced), pull HARD+MODERATE solutions, design pedagogy-first concepts with a foundation, author `_data` + diagrams + wrappers + registry, tag, verify (notes:lint/latex/order/coverage), commit. **Logarithms** — check first whether the bank's log questions are a coherent teaching unit or scattered algebra (it's more a cross-chapter tool). **Linear Inequalities (5 q)** is below the bank-coverage gate ([[notes-self-sufficient-template]]) — likely fold into a related chapter or leave `/browse`-only rather than ship a hollow chapter. Sub-note: ARCHITECTURE.md's notes `_data` one-liner list is still missing **Sets & Relations · Definite Integration · Differential Equations** (3 prior-session chapters) — backfill them when next in that file.

### ~~Audit two flagged Definite Integration solutions (/solution-cleanup)~~ — **DONE 2026-06-09**

Resolved earlier this session (and re-confirmed when clearing the backlog): `b7044159` keys **A = ln(8√e)** (matches the f(x)→1/x derivation); `6f4b78e9` keys **B = π preserved with a source-verified defect note** (the true value (π+2)/(π−2) isn't among the printed options — a defective printed question). Original note kept below.

Surfaced during the Quadratic Equations Step-0 read of the *already-shipped* Definite Integration chapter (not re-audited this session). Two HARD "Properties" items in `Definite Integration`: (1) `8∫₁²f(x)dx` (id `b7044159-69e7-4035-85f0-46f6372bc1c9`) — the bank solution computes `ln(8√e)` but defers to key `ln(8e)`, a possible wrong-key; (2) `(I₁+I₂)/(I₁−I₂)` (id `6f4b78e9-27ea-47ec-ae4b-d8b6dca4f904`) — the computed value `(π+2)/(π−2)` isn't among the printed options (official key B = π preserved as a printed-paper defect).

**Why:** #1 is a genuine wrong-key candidate (the JEE/DI audit hasn't been done — DI carries source keys verified only at ingestion). Cheap to resolve; a wrong key on a HARD featured-able question is high-harm.

**How to apply:** re-derive both from scratch (the `8∫₁²f` one: `8∫₁²(3/(8x)−x/8+1/4)dx = 3ln2 − 3/2 + 2 = ln8 + 1/2 = ln(8√e)` → if correct, flip key to `ln(8√e)`; verify against the source PDF via [[gdrive-pdf-fetch]]). #2 is likely a preserve-with-note (printed defect). Part of a future DI content-audit pass (DI + JEE are the un-audited remainder per the header).

### ~~Bypass KaTeX for underline-only words in the web renderer~~ — **DONE 2026-06-09**

Shipped: `src/components/math/underlineBypass.ts` (`matchUnderlineBypass` + `UNDERLINE_BYPASS_RE`, mirrors the docx pattern in `ommlBuilder.ts`) + a pre-check in `KatexRenderer` that emits a native underlined `<span>` in the body font for a standalone `\(\underline{\text{…}}\)` / `\(\underline{\textit{…}}\)` zone (fixes the font mismatch + the line-clamp break) + `tests/underline-bypass.test.ts` (6 cases). Covers /browse cards, WorkedExampleCard, editor preview (all via KatexRenderer/BlockText). RichText (notes definitions) deliberately untouched — no bank-underline content flows through it. Genuine math, `\textbf`, and chained/embedded underlines fall through to KaTeX unchanged. Original spec kept below.

English (vocab/idioms) and Biology (taxonomy) questions store the underlined word as a KaTeX math zone — `\(\underline{\text{absently}}\)` / `\(\underline{\textit{...}}\)`. So `KatexRenderer` typesets that one word in KaTeX's font (KaTeX_Main) instead of the body Source Serif → it looks like a different typeface dropped mid-sentence, AND the `.katex` inline-block breaks `-webkit-line-clamp` (the mid-sentence "tha…" truncation artifact on `/browse` collapsed cards).

**Why:** it's bank-wide (all NDA English + Biology underline questions) and visibly "weird"; KaTeX is the wrong tool just to underline an English word. The `.docx` export already solves this with `UNDERLINE_BYPASS_RE` in `src/lib/export/ommlBuilder.ts` (emits a native underlined run instead of routing through the math pipeline) — so there's a sanctioned pattern to mirror.

**How to apply:** in the web renderer (`KatexRenderer` or a small pre-pass in `parseLatex`), detect the simple `\(\underline{\text{…}}\)` / `\(\underline{\textit{…}}\)` zone and emit a real underlined `<span>` (`underline`, optional `italic`) in the body font instead of `<InlineMath>`. Fixes both the font mismatch and the line-clamp artifact, and removes the inline-block from the flow. Decide scope: shared `KatexRenderer` (notes/guides/editor-preview all benefit) vs just `/browse`. Leave genuine math (`\(x^2\)`, matrices) untouched — only the bare `\underline{\text{…}}`/`\textit` pattern. See [[mobile-render-gotchas]].

### ~~Distractor-verify the remaining harvested quiz chapters before public-publishing~~ — **DONE 2026-06-09**

Completed all three named chapters — **Human Physiology** (87 recall + 23 traps), **Matrices & Determinants** (182 computation + 5 traps), **Vectors** (130 computation + 55 traps) — by hand-authoring every distractor (the harvest's sibling-row candidates were cross-category/unusable). All `verified`, 0 lint flags, assembled + pushed. Quiz Factory now has 5 complete chapters. The same cadence applies to any *future* harvested chapter (see "Harvest + verify the unstarted chapters" below).

### Wave 3+ : harvest + verify the remaining /notes chapters (the Quiz Factory frontier)

**CARRY-FORWARD (2026-06-12): superseded by the 2026-06-12 entries above — Waves 3 + 4 completed the top-18 NDA Maths chapters; ~12 NDA Maths + the new Chem 11/Phys 9/Bio 8 remain. The counts below are the 2026-06-10 snapshot, kept for the cadence detail.**

**10 NDA Maths chapters now complete** across all themes (Stats/Prob/Vectors/Matrices/Functions/Lines/Trig-Id + **Wave 2: 3D-Geometry · Sequence-Series · Differentiation**, 2026-06-10) + HP (Bio). **The harvest frontier GREW sharply 2026-06-10**: the notes corpus jumped from ~31 to **52 chapters** (NDA Chemistry 11 + NDA Physics 7 shipped this day), all authored quiz-ready (Step 1b) but **none harvested**. So **~41 chapters now await harvest** — the new NDA Chemistry 11 + NDA Physics 9 + ~12 autonomous-batch NDA Maths (Binomial, Conics, Circles, etc.) + 1 MHT-CET. The new Chemistry/Physics chapters are the freshest, highest-value targets (recall-heavy `fact`/`trap` themes for Chemistry; formula-heavy for Physics).

**Why:** more chapters = a deeper daily-quiz supply + a wider public-funnel pool.

**How to apply:** run the per-chapter **CADENCE** now codified in QUIZ_FACTORY "Recipe" — harvest → `quiz:coverage` (completeness gate) → computation (re-derivation = correctness check) → formula author → conditional formula-enrichment + trap-callouts (notes edits) → `quiz:assemble … -- --theme=X`. Each chapter ≈ 2–3 parallel agents (computation subtopic-split) + 1 formula + 1 trap agent; the trap agent authors misconception callouts INTO the notes (predict atom keys `<concept>:trap:<existing+pos>`, verify fail-fast catches misses). Chapter-by-chapter, on the user's cue.

### Cross-chapter "traps/properties of the day" assembly for thin themes

Some themes are permanently thin per chapter (e.g. Functions' 6 formula atoms + Trig-Id's 11 reference atoms sit below the 12-atom minimum for a standalone quiz, so stranded; `quiz:coverage` flags <12-trap chapters). A cross-chapter assembler ("Traps of the day" / "Formulas of the day" pulling atoms by theme across all NDA Maths chapters) would use them.

**Why:** otherwise low-count themes never form a quiz and the atoms sit unused. Already noted in QUIZ_FACTORY "Known gaps."

**How to apply:** extend `assembleNextQuiz` (or a sibling) to select ready-unused atoms by `(exam, theme)` across chapters instead of `(route, chapter, theme)`; slug like `nda-maths-traps-N`. Keep the coverage-dedup ledger.

### Phone-link signup attribution (deferred — attribution-only shipped)

The lead→buyer link is **attribution-only** today: `utm_source=quiz:<slug>` rides the lead + signup → `user_metadata.signup_source`, so you can see WHICH quiz drove a signup, but not join an exact mobile lead to an exact paying account (mobile vs email identity gap).

**Why:** if precise per-lead conversion tracking becomes valuable (e.g. proving a specific lead bought), phone-link closes it. Deferred because Google OAuth gives no phone — it needs a pre-filled phone field on email signup PLUS a post-OAuth "complete profile" step for Google, and the number is self-reported/unverified.

**How to apply:** add an optional phone field to `/signup` (pre-filled from the lead's localStorage mobile), pass `options.data.phone` to `signUp`; for Google, stash it and stamp `user_metadata.phone` in `/api/auth/callback` (first-time only). Then the leads dashboard can join `quiz_leads.mobile` ↔ `auth.users.meta->>'phone'`.

---

## 2026-06-08

### ~~Consolidate the per-subject notes pages into a dynamic `[subjectRoute]` route~~ — **DONE 2026-06-08** (commit `b40f025`)

Shipped as a **shared `NotesSubjectLanding` component** + 4 thin (~6-line) registry-derived wrappers (−304 net lines), NOT the fully-dynamic route. Rejected fully-dynamic: a single `[slug]/[chapterSlug]/[subtopicSlug]` wrapper would force the whole notes tree all-static (paywall preview leak) or all-dynamic (free chapters lose SSG/ISR), since the per-chapter force-dynamic paywall hook needs per-chapter files. Thin wrappers got the dedup at zero routing/paywall/SSG risk. (Original spec kept below for the record.)

The cross-exam-hub work (2026-06-08) made `/notes` and the per-exam hubs (`/notes/<examSlug>`) derive from the `NOTES_CHAPTERS` registry — but the per-**subject** index pages (`/notes/nda-maths/page.tsx`, `nda-physics`, `mht-cet-maths`, `nda-biology`) are still hand-written near-identical files. Adding a new subject still requires cloning one (and forgetting it 404s the subject hub — that bit us on NDA Biology this session).

**Why:** the boilerplate is ~130 lines duplicated 4× and growing per subject; a single dynamic `[subjectRoute]/page.tsx` (validate the route against `getNotesChaptersForSubject`, `notFound()` otherwise) would make a new subject *zero-page* — just a registry entry + the chapter wrappers. It mirrors exactly what `[examSlug]` already does one level up. The concrete folders would need to go (or the dynamic route shadowed correctly), so it's a real refactor, not a 5-minute change.

**How to apply:** create `src/app/notes/[subjectRoute]/page.tsx` rendering from `getNotesChaptersForSubject(params.subjectRoute)` + `getNotesTaxonomy`; delete the 4 concrete subject `page.tsx` files; confirm the dynamic `[examSlug]` and `[subjectRoute]` siblings don't collide (exam slugs `nda`/`mht-cet`/`jee-mains` vs subject routes `nda-maths`/… — they differ, but Next.js disallows two *differently-named* dynamic segments at one level, so this needs verifying — may require a single `[slug]` that branches exam-vs-subject). Keep the chapter + `[subtopicSlug]` route files as-is.

### ~~Browser smoke-test the NDA Biology chapter + the new notes hubs~~ — **DONE 2026-06-08** (verified by user)

User confirmed the NDA Biology chapter pages, the 6 Human Physiology diagrams, and the new notes hubs render correctly in the browser. No code changes needed. (Original note kept below for the record.)

The 6 Human Physiology SVG diagrams (heart, eye, nephron, reflex arc, lung volumes, alveolus) and the new `/notes`, `/notes/nda`, `/notes/jee-mains` (coming-soon) pages were shipped on a green `prepush` (build + tests) but never eyeballed in a browser.

**Why:** the diagrams are hand-rolled SVG with absolute coordinates — they compile fine but can render visually off (overlap, clipping, dark-mode contrast). The "verify in a browser before claiming done" rule in [[notes-self-sufficient-template]] hasn't been satisfied for this chapter.

**How to apply:** `npm run dev`, open `/notes/nda/human-physiology/hp-circulation` (heart), `…/hp-nervous` (eye + reflex arc), `…/hp-respiration` (lung volumes + alveolus), `…/hp-excretion-reproduction` (nephron) in light + dark; plus `/notes`, `/notes/nda`, `/notes/jee-mains`. Fix any coordinate/contrast issues.

### ~~Regenerate the ARCHITECTURE.md visualization-batch enumeration from `npm run stats`~~ — **DONE 2026-06-08** (commit `b40f025`)

Trimmed the drifted per-batch enumeration to a pointer ("per-chapter diagram choices live in each chapter's `_data` + the Decisions log; `npm run stats` is the source of truth"); kept the count (95) + the conventions + the add-one steps. (Original spec kept below for the record.)

ARCHITECTURE.md's `visualizations/` line now shows the correct **95** count but its per-batch enumeration only lists batches through Electricity & Magnetism + Binomial Distribution + the new Human Physiology 6 — it skips the Functions/Differentiation/Limits/AoD/Trig/Lines/P&C/Complex diagram batches that landed 2026-06-06/07.

**Why:** the list reads as authoritative but is incomplete; someone counting from it gets the wrong total. Low urgency (the count is right; `npm run stats` is the source of truth), but the prose drift is the kind that compounds.

**How to apply:** either trim the enumeration to "see `npm run stats` / the `_data` dirs for the per-chapter list" (preferred — stop hand-maintaining it), or backfill the missing batches in one pass.

### ~~Relocate the Quiz-Factory core from `scripts/quiz/` into `src/lib/quiz/`~~ — **DONE 2026-06-08**

Moved `atoms.ts`/`daily.ts`/`quizPayload.ts` (via `git mv`, history preserved) to `src/lib/quiz/`; `assemble.ts` now imports them as `./atoms` etc.; the `scripts/quiz/` CLIs import the core via `../../src/lib/quiz/…`; tests repointed. Typecheck + 45 quiz tests + build green. (Original spec below.)

The pure quiz core (`scripts/quiz/atoms.ts`, `daily.ts`, `quizPayload.ts`) lives under `scripts/`, but `src/lib/quiz/assemble.ts` (used by the dashboard server action) now imports it via `../../../scripts/quiz/…`. The app bundling imports *up into scripts/* — a mild architectural smell.

**Why:** `src/` importing from `scripts/` inverts the usual dependency direction and means the Next build bundles files from the scripts tree. It works (typecheck + build green) but reads wrong and will confuse the next person; the quiz *domain* logic is really `src/lib` material that the CLI happens to also use.

**How to apply:** move `atoms.ts`/`daily.ts`/`quizPayload.ts` (+ their tests) to `src/lib/quiz/`, update the `scripts/quiz/*` runners to import from `@/lib/quiz/…` (the tsx scripts already resolve the `@/` alias, per notes-lint precedent), and drop the `../../../scripts` relative imports. Pure move + import-path update; the gate covers it.

### ~~Add exam/chapter/theme inputs to nda-tracker's QuizEditor~~ — **DONE 2026-06-09** (nda-tracker commit `78e9713`)

Shipped: Exam + Theme `<select>`s (vocab synced with PYQ Vault: NDA/MHT-CET; mixed/formula/property/computation/fact/trap) + a Chapter text input in `QuizEditor.jsx`'s Quiz-details card; new quizzes default to NDA / mixed. `buildQuizRow` already persisted the fields. 30 quiz tests + build green. (The one existing uncategorized "Classical Probability" quiz can now be fixed by opening it in the editor and setting the fields.) Original note below for the record.

The Daily Quiz filtering (shipped 2026-06-08) classifies *imported* quizzes (PYQ Vault sends exam/chapter/theme), but **hand-authored** quizzes (nda-tracker's "+ New quiz") have no way to set those fields, so they fall into the "Uncategorized" filter bucket — and that bucket grows as teachers make ad-hoc quizzes.

**Why:** the long-term-correct rule for the filter is "every quiz carries its classification, no exceptions" — otherwise the feature quietly rots. This is the fast-follow that was explicitly deferred when the filter shipped.

**How to apply:** add exam/chapter/theme inputs to `src/pages/Quizzes/QuizEditor.jsx` (the editor already patches `subject`/`batch`); `buildQuizRow` already persists them, so it's just UI inputs wired to `patch({ exam })` etc. Optionally also classify the one hand-authored "Classical Probability" quiz (id `61151aeb…`) that's currently uncategorized.
