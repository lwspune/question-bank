# PYQ touchpoints: everything an ingest or a correction reaches

Read this before you ingest new past-year questions for ANY exam, and before you change,
retire or re-key questions already in the bank. A question row is read by far more than
`/browse`: about 30 tables, 3,100 notes files, 48 ebooks, 38 blog posts and a dozen
generated files lean on it, and most of them do NOT update themselves.

Built 2026-12-02 from the live schema, not from memory (section 7 has the queries, so the
list can be re-derived). Each line says whether something keeps itself in step (LIVE), needs
a command (RUN), carries text that goes stale (TEXT), or is checked by nothing (GAP).

## 1. Steps that ARE ingestion (do them in the lane, before publish)

1. **Source and key.** Transcribe from the source of record; derive answers blind; compare
   with the official key; settle every disagreement (lane README). `audit:keys` for practice
   MCQs.
2. **Figures.** Crop, look, and run the watermark check (`scripts/lib/figures/watermark.ts`,
   `checkFigureFile`) on every figure file before upload. A picture that keeps its question
   sentence, or renders tiny (the site shows stems at most 256 px tall), is fixed before commit.
3. **Commit PRIVATE** through the lane's commit script (dedup, content_hash, taxonomy).
4. **Text probes on the new rows:** `audit:text <src>`, `audit:provenance`, `audit:figures`,
   `audit:omml <src>` (filter required), `audit:underlines`, `audit:watermark <filter>`,
   `board:lint` (board exams). Triage, read every hit.
   **Shared passages:** `npm run sets:shared-context` must end "total: 0 sets". A passage,
   case study, table or direction stored on several questions of one paper and chapter
   without a `set_id` shows above every one of them; `-- --sql=<dir>` writes the guarded
   apply.sql + revert.sql that link them (run with psql). Better: set the lane's set label.
5. **Wrong-option reasons ("traps")** for every new MCQ: two blind passes, writer and checker
   (QUESTION_PAGES_SPEC.md section 8, `scripts/option-reasons/BRIEF.md`). Each reason records
   the question's content_hash, so it hides itself when the question is later corrected.
6. **Animated solutions** where `VISUAL_INGESTION_FROM` (`src/lib/visuals/launch.ts`) lists the
   exam (empty on 2026-12-02, so no exam requires them yet; `tests/visuals-ingestion-gate`
   enforces it once an exam is listed).
7. **Translations** for every exam whose `EXAM_REGISTRY` entry is bilingual (MPSC, RAS, UP
   Board, CTET, MH SSC 10 among them; read the registry, not this line): the translation hangs
   off the English row (`question_translations`).
8. **Concept tags** for chapters that have `/notes`: `npm run notes:untagged` lists PYQs in a
   noted chapter with no tag (notes drills, checkpoints and Check my basics only see tagged
   questions). Tag with `scripts/notes-pipeline/jee/tag-chapter.ts`, then
   `npm run notes:untagged -- --update-baseline`. `ingest:touchpoints` shows the count, and the
   daily `tests/notes-untagged-baseline.test.ts` fails when a chapter rises above
   `scripts/lib/notesUntaggedBaseline.json` (added 2026-12-13: MHT-CET 2026 and SSC CGL 2026
   had gone PUBLIC wholly untagged).
9. **Publish** (lane script), then everything in section 2.

## 2. Built from the bank, NOT updated by it (RUN after an ingest or a fix)

| What | Stored as | Refresh | Alarm if forgotten |
|---|---|---|---|
| Sitting mocks, practice mocks | `mock_tests.questions` (ids in JSON, no FK) | `scripts/mocks/build.ts --paper=<exam> --only=<sitting>`; sittings come from `scripts/mocks/<exam>Sittings.ts` (SSC derives from the lane config; others are hand lists) | `mocks-registry`, `mock-questions-visible` (daily) |
| Chapter tests | `mock_tests` from `scripts/mocks/data/<exam>-sectional.json` | `build-sectional.ts --only=<slug> --apply --publish` | `mock-questions-visible` only catches a hidden question, not a new paper left out |
| Grace for flawed questions in existing mocks | `src/lib/mocks/flawed.json` | `scripts/mocks/regrace-flawed.ts` | GAP |
| Which paper a question sits in (/browse source pill) | `mock_question_papers` | LIVE: trigger on `mock_tests` | - |
| /question-papers | `board_papers` + `board_paper_items` (RESTRICT) | `npm run papers:build`; its lists cache a day (bump the key in `lib/questionPapers/query.ts` to show at once); `papers:smoke` | GAP for a new paper |
| Homework plans | `homework_plans` + `homework_plan_items` (RESTRICT) + `homework_plan_group_questions` | `homework:coverage` → `homework:new <plan>` → review → `homework:add-new` → `homework:build` | `homework-plan-coverage` (daily) |
| Top 10 PYQs tab, the repeat line, exam circles' Most Asked | read LIVE from the plan order | rebuild the plan (a rebuild re-ranks them) | via the plan |
| Ebooks (48 live: chapterwise, repeats, papers, pyq; 17,211 questions frozen in PDFs) | `ebooks` + PDFs in the `ebooks` bucket | `npm run ebooks:build -- --book=<slug> --apply` | GAP |
| /books curation | `book_questions` | `npx tsx scripts/books/sync.ts --book=<slug> --apply` (only adds) | `books-registry` (taxonomy names only) |
| Exam twins ("Asked in NDA") | `exam_twins` | `ingest:touchpoints` lists the runs with questions not yet compared (exam side or board side) and the subjects no plan covers; `npm run twins:pending` = every plan; runbook `scripts/cross-exam/README.md` | Probe (since 2026-12-03); the comparisons are read by hand |
| Guide trend matrices | `src/app/guide/*/_data/matrix.generated.ts` | `mhtcet:matrix`, `cds:matrix`, `jee:matrix` (`-- --check` = drift) | GAP (deliberately not in prepush) |
| Question pages pilot | `entry(exam, year)` list in `src/lib/questionPages/pilot.ts` | add the new year by hand if it should get pages; then IndexNow | GAP |
| Learn links to bank chapters | `src/lib/learn/bankLinks.generated.ts` | `learn:links` (taxonomy changes) | `learn-v-links-live` (daily) |
| Quizzes | `quizzes.questions` (snapshot, no FK) | snapshots by design; re-assemble only if wrong | GAP |
| Study paths and plans | `study_path_days.*_question_ids`, `study_plans.items` (no FK) | none; a retired question is left dangling | GAP |
| Item statistics | `question_item_stats` (keyed by measured_content_hash) | weekly `itemstats:rollup` | - |
| Score calculator keys | `score_keys` | `score:load-key` on key day | - |
| Exam calendar | `exam_sittings` | `npm run calendar` | `exam-calendar-live` (daily) |
| Sibling apps | nda-tracker (paper pushes, quiz push), MHT_CET_AI sync | `scripts/quiz`, `lib/sync` | GAP |
| Search engines | sitemaps (LIVE) | `seo:indexnow` for new pages | - |
| Embeddings | `embeddings` | dormant: the table is empty (2026-12-02) | - |

LIVE (nothing to do): `/browse`, `/questions` landing pages (refresh daily), `/board` reader,
stats, Start next, drill, `mock_question_papers`.

## 3. Text that states counts or years (TEXT, goes wrong after an ingest)

| Where | Scale | Alarm |
|---|---|---|
| /notes chapter intros, card blurbs, subtopic `whyItMatters` | every noted chapter; SSC CGL alone: 139 chapters say "N questions, k from the 2023 shifts" | `notes-intro-counts` (daily, intro + blurb only); `npm run notes:intro` for the rest |
| /guide prose and the /guide index cards (`meta: "10,167 questions · 2021-2026"`) | 17 guides | `npm run guide:prose` (triage), guide tests (drill targets only) |
| Exam pages, SEO descriptions, OG images (`/nda`: "5,000+", "4,800+ … 2017–2026") | a handful | GAP |
| `EXAM_REGISTRY` flags: `hasMocks`, `mixedFormats`, `pastPaperSolutions`, `solutionCoverage`, `noPublicContent`, `defaultLang` | per exam | daily prod-contract tests for each flag |
| Board revision sheets (`src/lib/board/revision/sheets/`, "all 79 … 2023-2026") | ~170 year ranges | GAP |
| Blog articles (`articles` table) | 38 published: 26 state counts, 21 year ranges | only 3 posts have a daily test |
| Ebook titles, descriptions, `stats` | 48 live | GAP |
| V's facts (`src/lib/chat/facts.ts`, e.g. "SSC CGL 2025" pages) | a few lines | Thursday `v:denials` only |
| Docs: CLAUDE.md exam table, CORPUS.md, MOCKS.md, the lane README, ARCHITECTURE.md, memory | every ingest | GAP |

## 4. Changing questions already in the bank

**Keep the row.** Correct text, options or key IN PLACE and set content_hash with the lane's
own builder; never delete and re-commit (it cuts every link below). Guard on the old hash and
back up first. Memory: feedback_correct_shipped_rows_in_place.

What a change reaches, by how the link is held:

- **Blocks a delete (RESTRICT):** `homework_plan_items`, `board_paper_items`. Rebuild the plan
  or paper first.
- **Silently loses the link (SET NULL):** `answer_grades`, `exam_room_messages`.
- **Deletes student data with it (CASCADE):** attempt answers, bookmarks, fix points, reports,
  reviews, concept and principle tags, translations, item stats, twins, board answers, V
  follow-ups, audience exclusions, book questions, paper questions.
- **No foreign key at all (left pointing at nothing):** `mock_tests.questions`,
  `quizzes.questions`, `study_path_days`, `study_plans.items`, `daily_reveals`,
  `user_activity.ref_id` (drill's due queue), `chat_interactions`, `v_eval_cases`.
- **Keyed on content_hash, so a correction makes them stale:** `question_reviews`
  (reviewed_content_hash), `question_item_stats` (measured_content_hash), option reasons
  (hidden until re-checked), `embeddings` (dormant).
- **Pinned by id in code:** 3,105 /notes files (featured PYQs, worked examples), the NDA
  guides, `src/lib/gallery/subjects/*`, `src/lib/mocks/flawed.json`. `git grep <id8> -- src`
  before retiring or rewording; notes:lint fails on a pinned PRIVATE row, but nothing reads a
  REWORDED one, so re-read every note citing it.
- **Making a row PRIVATE** that a published mock holds leaves a blank question: rebuild the
  mock in the same step (memory: feedback_retire_or_add_rows_in_a_mocked_sitting).
- **Solution changed:** its animated solution goes stale (`visuals:coverage`); re-tie or rebuild.
- **Key changed:** a finished mock attempt stores its score (`mock_attempts.score`,
  `correct_count`), so past attempts keep the old score unless regraded (`regradeAttempt`);
  the item statistics and option reasons for that question need a re-check.
- **Translation:** fix the Hindi or Marathi row with the English one.
- **Figure replaced:** `scripts/ssc-cgl/refigure.ts`-style in place, hash recomputed; the old
  object stays in `question-images` until `scripts/sweep-orphan-images.ts`.

## 5. The daily backstop (`npm run test:prod-contract`, 08:30 IST)

Catches: mocks vs registry, a published mock holding a non-PUBLIC question, homework plans
behind the bank, notes intro counts, registry flags vs the bank, books and Learn names vs the
taxonomy, guide drill targets, three blog posts' numbers, the visuals gate, the exam calendar.

Does NOT catch (the GAP rows above): a new paper with no mock or chapter test, /question-papers,
ebooks, twins (`ingest:touchpoints` lists them), guide matrices, question pages coverage, board revision sheets,
most blog posts, exam pages and OG text, V's facts, docs, and anything a REWORDED question
makes wrong.

## 6. After every ingest, in order

0. `npm run ingest:touchpoints -- --exam=<slug> [--with-private]` from the main checkout: the
   GAP rows for that exam in one read (sittings no mock or paper carries, plans behind, ebooks
   built before the newest question, pilot years, blog and V year ranges, exam-twin runs with new
   questions to compare and subjects no twin plan covers, the exam's commands). Every run it lists
   under EXAM TWINS is redone with its printed `prep.ts` command (owner, 2026-12-03: a new NDA
   paper always goes through twin finding).
   `--with-private` counts committed-but-unpublished rows, so run it BEFORE publishing to plan
   the follow-up. Triage: a held sitting shows as "not carried" on purpose.
1. Section 1 steps 1-9.
2. Section 2: rebuild what lists the exam (mocks, chapter tests, papers, plans, ebooks,
   books, matrices, twins, pilot pages, IndexNow).
3. Section 3: fix every count and year range for the exam (notes:intro, guide:prose, blog,
   exam page, V's facts, docs).
4. `npm run test:prod-contract` (or wait for the daily run) and read every failure.

## 7. Re-deriving this list

```sql
-- every table with a foreign key to questions, and what a delete does
select c.conrelid::regclass, a.attname, c.confdeltype from pg_constraint c
join pg_attribute a on a.attrelid=c.conrelid and a.attnum=any(c.conkey)
where c.contype='f' and c.confrelid='public.questions'::regclass;
-- question ids held without a foreign key
select table_name, column_name, data_type from information_schema.columns
where table_schema='public' and column_name ~* '(^|_)question(_id|_ids|s)?$|content_hash|items';
```

Plus: `git ls-files | grep -E "generated|^public/data/"`, `tests/prodContractFiles.ts`, and
`grep -rE "20[12][0-9] ?(-|–) ?20[12][0-9]" src` for year ranges. A new table that points at
questions belongs in section 2 or 4 the day it is added.
