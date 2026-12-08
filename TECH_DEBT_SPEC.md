# Tech debt plan

Written 2026-11-05. Status: **approved by the owner 2026-11-05.** D1 decided (remove the chip); D3 decided (SheetJS 0.20.3, vendored); D4 done by the owner 2026-11-05 (the advisor's leaked-password warning is gone; the sign-up test with a leaked password is still to do).

Every claim here is a measurement taken on 2026-11-05, with the command or source that
reproduces it. Where something is not yet measured, the plan says so and makes measuring it
the first step. Sizes (S/M/L) are estimates from the counted files, not measurements.

How each item runs: its own branch, test first where there is logic, `npm run gate`, a
before/after sheet for anything a user can see, then merge. Approving a phase approves its
items; the **decision points** marked below still stop for the owner.

**Measurement (owner, 2026-11-05): all build and deploy measurements happen ONCE, after every phase is built and deployed.** Each item is verified without a build (typecheck, lint, tests, a dev-server check); the Baseline table is the "before". Moved to after that deploy: 2.5 (the heap limit) and every before/after comparison. Not builds, so still done in place: 2.3's traffic per page family (Vercel Analytics) and 4.0's advisory counts (scratch installs). Each phase stays in separate commits so a failing deploy build can be bisected; the deploy does not publish a failed build.

Builds follow the owner's
rule (no casual local builds): measurement builds are the normal deploy build or one `staged`
workflow run, each asked for first.

---

## Baseline (re-measure at the end of each phase)

| Measure | Value 2026-11-05 | Source |
|---|---|---|
| Deploy run, total | 30.4 min (17.9-21.1 min on 15-17 Oct) | `gh run list --workflow=deploy.yml` |
| Deploy: Build step | 1,577 s; compile 4m03s, type+lint 1m17s, page data 1m29s, **prerender 19m09s** | deploy log of b32e9be10 (phase timestamps) |
| Pages prerendered | 5,187 (5,182 on 3 Nov) | same log |
| Routes in the build | 1,446 | same log, route table |
| Build memory | ran out on 4 Nov ("Reached heap limit … heap out of memory"), fixed by an 8 GB heap in b32e9be10; runner has 16 GB | failed run of c74b6bc6f |
| Peak build memory | **not measured** (step 2.0 adds it) | |
| CI run | 9.6 min; typecheck 81 s, lint 33 s, tests 377 s | latest ci.yml run, step timings |
| `npm audit` | 29 (3 critical, 13 high, 11 moderate, 2 low) | `npm audit --json` |
| CLAUDE.md | 155.7 of 156.3 KB (100%); ~44,537 tokens per session with MEMORY.md | `npx tsx scripts/docs-budget.ts` |
| Prod-contract job | failed 8 days running (28 Oct to 4 Nov), cancelled 6 days before that | `gh run list --workflow=prod-contract.yml` |
| Notes chapter page JS | 411 kB first load (325 kB on 3 Nov) | deploy route tables, 3 Nov vs 4 Nov |

---

## Phase 0: owner decisions (no code)

| # | Decision | Data | Options |
|---|---|---|---|
| D1 | **Concept Ladder links are dead.** Question cards in MHT-CET Maths, Circle (71 PUBLIC questions) show a lesson chip (`src/lib/links/questionResources.ts:189` via `resolveLesson`) to conceptladder.in, which answers `HTTP 402`, `X-Vercel-Error: DEPLOYMENT_DISABLED` on every page (curl, 2026-11-05). The daily check passed all 9 links through 2026-11-01 and failed from 2026-11-02. | 9 prod-contract failures are this. | (a) re-enable the Concept Ladder Vercel deployment; (b) point the chip at the in-app Learn lessons (imported, migration 0192); (c) remove the chip. |
| D2 | **Which pages to build ahead.** Prerender is 19 min for 5,187 pages: /notes 893, /questions 797, /formula 397, /board 390, /guide 189, /mock 119, plus ~523 chapter landings (route table). | **Measured 2026-11-05** (Vercel Analytics, production, 2026-10-18 to 11-04, 18 days): notes subtopics 2,314 pages, 963 viewed, 1,351 never; notes chapters 523, 184 never; /questions 797, 309 never; /formula chapters 72 with 2+ views; /board chapters 390, 110 never, 179 with 2+. **Owner chose (c):** build ahead pages with 2+ views for notes subtopics, formula and board; keep /questions and notes chapters fully built. | Build ahead only pages with traffic above a cut-off you pick; the rest render on first visit and are then cached, as homework days and print handouts already are. |
| D3 | **Where `xlsx` comes from.** npm's latest is 0.18.5 (no newer release on npm), flagged high twice: prototype pollution and ReDoS (`npm audit`). Used by `src/lib/upload/parser.ts` and `src/app/api/export/route.ts`. | SheetJS publishes fixed builds only from its own site. | (a) pin the SheetJS 0.20.x tarball by URL with its lockfile hash (same API); (b) replace with another library (a new dependency; your rules prefer not). |
| D4 | **Leaked-password protection is off** (Supabase security advisor). | Dashboard switch, not code. | You switch it on (Auth settings), or decline. |
| D5 | **Next.js target.** 14.2.35 is the last 14.x (published 2025-12-11, npm). npm dist-tags: `backport` 15.5.29, `latest` 16.4.5. | **Measured 2026-11-05 (4.0)**, `npm audit` on scratch resolutions: today 28 (3 critical, 12 high); Next 15.5 25 and still an open `next` advisory; Next 16.4 (React 18) 24, `next` clear; + React 19 24 (no change); + Vitest 5 + zod 4 + `@types/node` 22, fresh lock: 10 (0 critical, 0 high). `npm audit fix` alone (lockfile only): 21. **Owner chose the recommendation:** `npm audit fix` first, then 4.3 (Vitest 5, zod 4, `@types/node` 22; clears every critical), then Next 16.4 + ESLint 9 with React staying on 18 (both Next versions accept React 18; 19 adds nothing for security). | Decided. |

---

## Phase 1: stop the bleeding (small, independent; S each)

### 1.1 Concept Ladder chip: remove it (D1 decided 2026-11-05)
- **Evidence:** above. **Fix:** remove the `lesson` chip from `getQuestionResources` and its renderer, delete `src/lib/links/conceptLadder.ts` and retire `tests/concept-ladder-urls.test.ts` with it (prodContractFiles too). Test first: a resources test asserting no lesson chip for a mapped Class 12 Maths chapter.
- **Verify:** no `conceptladder.in` string left in `src/` (grep); a /browse card on a mapped chapter shows no chip (browser, phone width); prod-contract loses those 9 failures.
- **360:** scope one resolver, its renderer and its test; blast radius the 71 PUBLIC MHT-CET Circle questions (the only chapter mapped), whose chip links to a dead page since 2026-11-02; reversible by revert.

### 1.2 Prod-contract back to green, and make a failure noisy
The latest run (41813110379) fails 14 of 370 tests, with these causes:

| Failure | Measured cause | Fix |
|---|---|---|
| `notes-intro-counts` (8) | SSC CGL intros claim counts the bank has outgrown (vocabulary 36 vs 1,036 live; ancient-india 53 vs 132; medieval-india 45 vs 118; government-structure 26 vs 148; climatology 13 vs 42; national-income 39 vs 98). Two "claims 2025" are a year read as a count (modern-physics, astronomy-space). | Rewrite the six intros to not state a count that drifts; check whether the probe should skip 4-digit years (test first). |
| `solution-coverage-registry` | mpsc-forest-service-prelims declared none, measured 336/399; mpsc-agriculture-service-prelims none vs 590/700; mpsc-state-services-mains some vs 276/300. | Update `EXAM_REGISTRY` flags. These change visible copy, so an old-vs-new table. |
| `past-paper-solutions-registry` | mpsc-state-services-mains: 276/300 have solutions, flag not set. | Set `pastPaperSolutions: true`. |
| `guide-mht-cet-maths-playbooks` | perpendicular stems 148 live vs 147 in the guide. | Update the count. |
| `all-exam-stats` (`pickExamCardHref`) | test needs an exam with `noPublicContent`; none has it now. | Test bug: use a made-up registry entry in the test. |
| `concept-ladder-urls` (9) | D1. | 1.1. |

- **Make it noisy:** the job was red 14 days with nobody acting. On failure, the workflow opens or updates one GitHub issue (uses `gh`, no new dependency, no Resend quota; that quota is 100/day and shared with sign-up mail, OPERATIONS.md).
- **Verify:** 3 green daily runs in a row.

### 1.3 Notes chapter pages: +86 kB JavaScript on all 523
- **Evidence:** chapter landing first load 325 kB (3 Nov, 31 Oct) to 411 kB (4 Nov). Same window: subtopic page +2 kB, /board +6, /browse 0. The only commit in that window touching `NotesChapterLanding.tsx` is a601fc9c6, which statically imports the client component `NotesTopPyqs` (board reveal, `PaperDownload`, `PresentRegistry`). It renders only where `TOP_PYQS_SUBJECTS` has the subject: nda-maths, 30 of 523 chapters.
- **Fix:** load it only for those subjects (`next/dynamic`, or a server split so other subjects never reach it).
- **Verify:** next deploy's route table shows the chapter landing at about 325 kB; NDA Maths chapters still show the list (browser check, phone width).

### 1.4 Package hygiene
- `jszip` and `xlsx` are in `devDependencies` but imported by production code (`src/lib/export/docxBuilder.ts`, `pptxBuilder.ts`, `src/lib/upload/parser.ts`, `src/app/api/export/route.ts`). Move both to `dependencies`.
- `xlsx`: per D3. **Recommendation (data 2026-11-05):** SheetJS 0.20.3, the version its own site serves as `xlsx-latest` (read from the tarball's package.json; Apache-2.0). The advisories cover versions below 0.19.3 (GHSA-4r6h-8v6p-xvw6) and below 0.20.2 (GHSA-5pgg-2g8v-p4x9), so 0.20.3 clears both. The app uses 6 calls (`read`, `write`, `utils.sheet_to_json`, `aoa_to_sheet`, `book_new`, `book_append_sheet`) and 8 scripts import it, all on the same API. **Vendor the tarball** into the repo (`vendor/xlsx-0.20.3.tgz`, 2,409,319 bytes) and depend on `file:vendor/xlsx-0.20.3.tgz`, so no build or CI run depends on cdn.sheetjs.com being up. Exposure today is low: the only parser of uploaded files is `/api/upload/preview`, behind `requireSuperadmin()`; the export route only writes.
- `zod`: high advisory (memory exhaustion on oversized constrained collections), fixed only in 4.x (3.25.76 is the last 3.x, npm). **Not yet measured:** whether any of the 15 files importing zod validates public input with the affected collection rules. Check those 15 first; if exposed, move zod 4 up from Phase 4.
- **Verify:** `npm audit` count drops; export (Word, PDF) and upload golden paths in the browser.

### 1.5 Database quick fixes (one migration)
- `search_path` not set on `public.record_quiz_lead` and `private.organizations_protect` (security advisor). Set it.
- ~~Leftover table `question_principle_tags_bak_20260819`: drop.~~ **KEPT (owner, 2026-11-05).** Measured: it is the 2026-08-19 rollback copy of the principle-tag split (commit 5db95ff9d); live has since diverged (529 live rows vs 488; 102 only in live, 61 only in the backup), so it is no longer a usable rollback but is the only record of those 61 removed tags. Cost 72 kB and an INFO advisory shared by 32 intended tables, so dropping it buys nothing measurable.
- **Review only, no change unless a leak is found:** 18 SECURITY DEFINER functions callable by signed-in users and 7 by anon (advisor). Read each and confirm it filters by `auth.uid()` or returns only public data. Record the verdict per function in this file.
- **Leaked-password protection (D4, owner switches it on):** 182 accounts use email + password (131 created in the last 30 days); 2,227 use Google and are unaffected (`auth.identities`, 2026-11-05). Per Supabase's docs, existing users still sign in; sign-up and password changes with a leaked password are rejected with error code `weak_password`. Our sign-up page shows Supabase's raw message (`src/app/signup/page.tsx`, `setError(signUpError.message)`), while sign-in errors already go through a plain-words mapper in `src/lib/auth/credentials.ts`. **Add `weak_password` to that mapper for sign-up** (test first), wording: "This password has appeared in a data leak, so it is easy to guess. Please choose a different one." Not measured: whether the check also applies to logins a teacher creates through the admin API (`src/lib/batches/studentLoginsAdmin.ts`, typed or generated passwords). Check with one test login after the switch.
- **Verify:** advisors re-run; the two warnings, the table and the leaked-password warning gone; a sign-up attempt with a known leaked password is refused with the new wording and creates no account.

### 1.6 CLAUDE.md under budget
- **Evidence:** 155.7 of 156.3 KB, so the next Decisions entry fails `docs:budget`. Measured savings: the "September entries … evicted" paragraph is 15,699 bytes (~3,900 tokens); the 10 October entries are 7,417 bytes (~1,850 tokens), all flagged "due for archiving"; 45 of the 80 commands in the Commands section are already documented in OPERATIONS.md, README.md or a `scripts/*/README.md`.
- **Fix:** archive per the existing convention (long form must already be in DECISIONS_HISTORY.md; `docs:budget` names any that aren't); replace the eviction paragraph with one sentence; shorten those 45 commands to one line each with a pointer. Via the `update-docs` skill.
- **Target:** at most 125 KB (about 8,000 fewer tokens per session). **Verify:** `docs:budget`.

---

## Phase 2: build scaling (sequential; each step measured before the next)

### 2.0 Measure build memory (S)
- Wrap the Build step in `deploy.yml` with `/usr/bin/time -v` so every deploy logs maximum resident memory. Baseline from the first run after merge.

### 2.1 Spike: one subject's notes pages as a dynamic route (M, throwaway branch)
- **Evidence:** 522 chapter `page.tsx` and 522 `[subtopicSlug]/page.tsx` are byte-identical apart from the slug (hashing each file with the slug replaced: 522 + 522 identical, 3 others differ). Each imports `src/lib/notes/chapters.ts` (7,762 lines, 481 imports of chapter content); 1,075 files import it. Precedent: `/notes/print/[subjectRoute]/[chapterSlug]` already serves every chapter from one route.
- **Unknown the spike settles:** each chapter folder keeps its `_data/` after its `page.tsx` goes. The spike proves whether a static folder with no page (`nda-maths/statistics/`) lets `nda-maths/[chapterSlug]` serve `/notes/nda-maths/statistics`. A level-1 dynamic folder is not possible: `/notes/[examSlug]` already uses that level, and Next allows one slug name per level (as noted for `/formula`).
- **Spike on nda-maths (30 chapters):** check (a) every old URL answers 200 on local dev; (b) the sitemap's notes URLs are identical before and after; (c) the HTML of 3 pages matches, ignoring build ids.
- **Decision point:** if the folders shadow the route, move `_data` out to `src/content/notes/` instead (larger rename). Bring the data back to the owner.

### 2.2 Roll out to all 52 subjects (M-L)
- 1,044 page files become 104 (2 per subject), or fewer if 2.1 allows. Replace the registry's static imports with a generated per-chapter loader, the pattern already used by `src/lib/board/revision/loaders.generated.ts` and `src/lib/chat/notesData.generated.ts`. Consumers that need every chapter at once (sitemap, notes-lint, guides) keep a lean generated index (`notesNavIndex.generated.ts` exists).
- **Verify against baseline:** route count (1,446, expected about 506), compile time (4m03s), peak memory (2.0), sitemap URL list identical, `notes:lint` green, notes pages render (spot check per exam).

### 2.3 Prerender budget (after D2) (M)
- **Measure first:** views per page family over 28 days from Vercel Analytics (read in Chrome, per the standing memory note), set against the counts in D2.
- Build ahead what clears the owner's cut-off; the rest render on first visit, then serve from cache (`revalidate` unchanged).
- **Verify:** prerender time (19m09s); first-visit response time on 10 sample pages; Search Console indexed counts unchanged 2 weeks later.

### 2.4 Repeated database reads during a build (M)
- Already approved and open in SUGGESTIONS.md ("A build is too expensive for the production database", 2026-10-04: e.g. `exams?name=eq.JEE Mains` requested 446 times in one build). Do it here: count requests by shape in one build, cache the top repeats for the build, re-measure requests and peak per minute.

### 2.5 Drop the 8 GB heap if it is no longer needed (S)
- After 2.2-2.4, if peak memory (2.0) is well under Node's default heap, remove the override so the runner's 16 GB stays headroom. Keep it if not; the number decides.

---

## Phase 3: structural consolidation (items independent of each other)

### 3.1 Guide pages from one component (M)
- **Evidence:** 14 `playbooks/[slug]/page.tsx` of 248-335 lines; nda-biology vs nda-geography differ in 34 lines, every one the subject name or its data import. MHT-CET Physics vs Chemistry strategy pages (707 and 698 lines) differ in 97 lines with subject names masked.
- **Fix:** one shared playbook page and one strategy layout, each driven by a per-subject settings object.
- **Verify:** fetch every guide URL from local dev on `main` and on the branch, and diff the HTML (ignoring build ids): zero differences. The existing guide taxonomy tests stay green.

### 3.2 Access-rule checks run once per query, not per row (M)
- **Evidence:** 63 policies call `auth.uid()` per row (performance advisor; `pg_policies`). Busiest affected tables by scans: org_members 4.9M, mock_attempts 274k, mock_tests 243k, attempt_answers 196k, user_activity 174k. Slowest affected reads by `pg_stat_statements` (role `authenticated`): a mock_attempts read, 297 ms mean over 331 calls; an attempt_answers read with no filter of its own, 604 ms mean, from `src/lib/drill/query.ts:324` (`select question_id … order(question_id)`), so the `EXISTS … auth.uid()` rule runs over all 69,097 rows. `src/lib/practiceTests/seen.ts:20` and `src/lib/email/service.ts:86` have the same shape.
- **Fix:** (a) a migration rewriting the 63 policies to `(select auth.uid())`, same logic; (b) the three reads filter by the student's own attempt ids.
- **Verify:** the RLS integration tests on the test project; `EXPLAIN (ANALYZE, TIMING OFF)` as a test user before and after; `pg_stat_statements` mean for those shapes after 7 days (baseline 604 ms and 297 ms).

### 3.3 Database types (M, then by touch)
- **Evidence:** `src/types/db.ts` does not exist although `npm run db:types` writes there; no Supabase client is typed (`<Database>`: 0); 65 `as unknown as` casts in `src/`; 176 files call `.from("…")`; the schema has 103 tables and 97 functions.
- **Fix:** generate the types and commit them; add typed client factories; new code uses them; existing modules move over when edited. A ratchet test fails if `as unknown as` count in `src/` rises above 65 (same pattern as `tests/voice-ratchet.test.ts`).

### 3.4 Paging helpers (S, then by touch)
- **Evidence:** `readAllPages` (`src/lib/supabase/readAllPages.ts`, since 2026-10-23) is used in 9 files; 40 files in `src/` call `.range(`, most as hand-written paging loops; 48 local page/chunk constants; no shared helper for splitting `.in()` id lists (~200 per request, CLAUDE.md). This limit has caused 5 production bugs (CLAUDE.md, Recurring pitfalls).
- **Fix:** add `readInChunks` beside `readAllPages`; a ratchet test fails if the count of files with hand-written paging loops rises; move files over when edited.

### 3.5 One site address, one slug rule (S)
- **Evidence:** `SITE_URL = "https://www.pyqvault.com"` defined in 10 files (CLAUDE.md says 4); intl.pyqvault.com exists, with `canonicalFor` in `src/lib/sites/intl`. 5 slug functions (`ChapterBreakdownTable`, `board/query`, `mocks/sectional`, `papers/template`, `questions/slugs`).
- **Fix:** one exported constant; check each of the 10 uses for whether it should be site-aware. For slugs: run all 5 over every chapter and subtopic name in the bank; merge only the ones whose outputs are identical (URLs depend on them).

### 3.6 Data checks, change only if numbers justify it (S)
- 47 foreign keys without an index (advisor): measure the child-table row counts and whether the parent is ever deleted (org deletion cascades); index only those that matter.
- Dead code: run `npx knip` once (not added to package.json) and review its list; a rough import scan this session found no confirmed unused files in `src/lib` or `src/components`.

---

## Phase 4: framework upgrade (after Phase 2; L)

### 4.0 Measure before choosing (S)
- In scratch folders, install next@15.5.29 and next@16.4.5 with matching React and ESLint, and run `npm audit` on each, giving the advisories left per target (D5).
- Size of the change, counted 2026-11-05 in `src/`: 612 page/layout/route files read `params` (522 are notes subtopic pages, so about 90 after 2.2); 567 `generateMetadata`; 50 use `searchParams`; 13 `cookies()`; 3 `headers()`; 99 route handlers; 7 `"use server"` files; 18 `unstable_cache`; 89 `fetch(`; 1,247 `export const revalidate`; 75 `export const dynamic`; 7 `forwardRef`. Doing Phase 2 first is what cuts the `params` count from 612 to about 90.
- Read both upgrade guides and list each breaking change against these counts in this file.

### 4.1 Next 15 + React 19 (L)
- Official codemods, then the full gate. **Caching check** (this site has silently lost all caching before, CLAUDE.md "shell component de-caches site"): count prerendered `.html` files in the build output and read `Cache-Control` on 10 sample pages, before and after; the counts must match.
- Before/after sheets on the main page types (owner rule).

### 4.2 Next 16, ESLint 9 (L)
- Per the 4.0 list. Build time before and after is measured and reported.

### 4.3 Test runner and validation (M)
- Vitest 2 to 5 (critical advisory on vitest/tinypool; dev only), zod 3 to 4 (15 files; earlier if 1.4 finds exposure).
- **Not planned:** Tailwind 4, TypeScript 7, lucide 1.x. `npm audit` lists no advisory for any of them, and Tailwind 4 would change styles site-wide. Revisit only with a reason.

---

## Phase 5: keep it from coming back (S each)

- **Build budget report** in `deploy.yml`: print build minutes, route count, pages prerendered, peak memory and the 5 heaviest routes by first-load JS; warn (not fail) past thresholds set from the post-Phase-2 numbers.
- **Prod-contract failure opens an issue** (1.2).
- **Ratchets:** `as unknown as` (3.3), hand-written paging loops (3.4).
- **Weekly `npm audit` report** in an existing scheduled workflow, report only.

---

## Deliberately out of scope (with the data)

- **Unused indexes:** 38, 2.5 MB in total (largest `vocab_entries_chapter_idx`, 1 MB). Not worth a migration.
- **`scripts/` size:** 287 MB, 14,139 files, 94 pipelines; CI checkout takes 12 s. It is the ingestion record, and moving it saves almost nothing measured.
- **Line-level hygiene in `src/`:** 0 `console.log`, 2 TODO/FIXME, 0 `@ts-ignore`, 50 `any`, 44 `eslint-disable`. Already healthy.
- **Ingestion write path:** all 36 commit scripts that write call `commitStaged`; the other 7 hand off to one that does; none inserts into `questions` directly.
- **33 tables with RLS on and no policy:** service-role-only tables, as the access model intends (CLAUDE.md, Multi-tenancy).
- **Migration names vs files:** the database records some migrations without the number prefix; `npm run testdb:migrate` already guards the drift this could hide.

---

## Order and dependencies

```
Phase 0 decisions
  └─ Phase 1 (1.1-1.6 in any order; 1.1 needs D1, 1.4 xlsx needs D3)
       └─ Phase 2: 2.0 → 2.1 (decision point) → 2.2 → 2.3 (needs D2) → 2.4 → 2.5
            ├─ Phase 3 (3.1-3.6 independent; may start alongside Phase 2)
            └─ Phase 4: 4.0 (D5) → 4.1 → 4.2 → 4.3
                 └─ Phase 5 thresholds set from post-Phase-2 numbers
```

## Status log

| Date | Item | Result |
|---|---|---|
| 2026-11-05 | Plan written | approved; D1 = remove the chip |
| 2026-11-05 | D4 leaked-password protection | on (owner); advisor warning gone. `/signup` maps `weak_password`/`pwned` to plain words. Owner's own sign-up test still to do |
| 2026-11-05 | 1.1 chip removed | merged locally. Scope was ONE chapter (MHT-CET Circle, 71 PUBLIC questions), not "Class 12 Maths"; the site failed the daily check from 2026-11-02, not 10-28 |
| 2026-11-05 | 1.2 prod contract | 14 of 14 original failures fixed: the 8 "stale intros" were a PROBE bug (thousands comma, years read as counts, per-year counts), fixed test-first; fixing it exposed 13 real stale MHT-CET Chemistry intro totals (the 2026-11-04 bank repair), updated with HARD counts re-measured; MPSC solution flags; MHT-CET Maths 147 -> 148; exam-card test made self-contained. A full prod-contract run then showed 2 NEW failures from the same repair (MHT-CET Chemistry guide overview 3,371 vs 3,389 live, matrix stale; the 2026-10-10 blog post's chapter table): content refresh, owner to decide |
| 2026-11-05 | 1.2 "make it noisy" | NOT built: the repo has had 0 GitHub issues ever, so an issue has no evidence of being seen over the failure emails that went unread for 8 days. Owner to choose the channel |
| 2026-11-05 | 1.2 alert channel | owner chose EMAIL. `prod-contract.yml` now emails the platform admins on failure, naming the failing tests (`src/lib/ops/checkFailureEmail.ts`, TDD); step limits 12/6/2 min (about 3x the slowest of the last six runs: 254 s, 70 s, 2 s) turn a hang into a failure, since a cancelled job (10-21 to 10-26) is not one. Not yet seen firing: it needs a real failure, or a one-off test send |
| 2026-11-05 | MHT-CET Chemistry refresh (owner: do it now) | guide + blog on the repaired bank: total 3,371 -> 3,389, 21 chapter counts, 48 subtopic/chapter prose figures, 2023-24 rates (e.g. Structure of Atom 2.00 -> 2.07), HARD_BY_YEAR, EASY shares 56/60% -> 57/61%, /guide total 10,149 -> 10,167; every 2025-26 rate unchanged, so no strategy claim moved; blog mark shares unchanged (71/17/12). Full prod-contract: 41/41 files green |
| 2026-11-05 | 1.3 Top 10 PYQs lazy | `next/dynamic` in NotesChapterLanding (TDD source guard). Dev: NDA Statistics keeps the section and answers a tap; AFCAT Average has none. The kB saving is UNMEASURED until the next deploy route table (baseline 411 kB, expected ~325) |
| 2026-11-05 | 1.4 packages | merged: xlsx 0.20.3 vendored as a file dependency (both advisories fixed; `npm audit` 29 -> 28, high 13 -> 12); jszip and xlsx moved to dependencies (jszip kept at 3.10.1). zod: measured that zod 3 parses every element despite `.max()` (4 MB body -> 634 MB heap, 0.9 s on /api/profile); `boundedArray` caps it first (22 ms, one issue) on the 2 routes the public reaches; editor and sync authenticate first. zod 4 stays in Phase 4 |
| 2026-11-05 | 1.5 database | migration 0217 pins search_path on record_quiz_lead and organizations_protect (replayed on the test project; 14 covering tests green; applied to prod; advisor warning gone). SECURITY DEFINER review: all 18 pin search_path; each scopes by auth.uid(), checks a role, or returns public settings/lessons; v_search_answers filters PUBLIC and all 760 publish_blocked IMAT rows are PRIVATE: no leak. The backup table is KEPT (see 1.5) |
| 2026-11-05 | 2.0-2.2 (part 1) | 2.0: deploy build logs peak memory (GNU time). 2.1 trial on nda-maths passed: chapter folders holding only `_data` do not shadow the `[chapterSlug]` route; 4 pages identical in head tags + visible text; unknown chapter 404 (dev shows Next's error shell, the browser shows the full site 404; `dynamicParams = false` added; check the prod HTML after deploy). 2.2: all 47 subjects moved, 1,046 page files -> 94; 140 sampled URLs (first/last chapter + a subtopic per subject) all 200 (IMAT on the intl host). Found: the DEV server ran out of its default heap after ~22 compiled notes routes (each carries the whole registry); not compared with before. That registry-per-route load is what 2.2 part 2 (lazy chapter loaders) targets |
| 2026-11-05 | 2.2 part 2 | the notes routes, NotesChapterLanding and NotesSubtopicPage no longer import the registry: a generated chapter index + one lazy loader per chapter (`npm run notes:chapter-loaders`); keepGoing.ts and formula/chapterPages.ts read the index. Value graphs 3,600 / 3,791 modules -> 240 / 431 (+ one chapter). loadNotesChapter rebuilds all 523 registry entries identically (test). Dev: 4 pages identical to before INCLUDING the 404 (now the full site 404 in the HTML); 140 sampled URLs all 200; on the default heap the dev server now served ~62 compiled notes routes before running out (was ~22): improved, NOT solved, dev still accumulates per route. Notes pipeline register.py and NOTES_WORKFLOW.md no longer create per-chapter pages |
| 2026-11-05 | 2.3 prerender budget (D2 = c) | a Vercel build pre-builds notes subtopics read 2+ times plus the first subtopic of each chapter (923 of 2,314; the first one keeps a render check per chapter), formula chapters read 2+ times (72 of 355) and board chapters read 2+ times (179 of ~390); /questions and notes chapters unchanged; a local build unchanged. Lists in `src/lib/seo/prerenderHotPaths.ts` (copied from the browser, verified by count + hash against it, every path live); `PRERENDER_ALL=1` builds everything again. deploy.yml no longer sets NOTES_FULL_PRERENDER. Checked in Next's build code that the chapter route's `dynamicParams = false` does not reach the subtopic routes, so a left-out page renders on first visit. Expected about 1,885 fewer pages of 5,187: UNMEASURED until the deploy. After deploy: a non-listed notes subtopic, formula page and board chapter must answer 200 |
| 2026-11-05 | 2.4 repeated reads | measured, NO code needed: the 2026-11-04 deploy build (edge logs, user agent `node`, Microsoft Limited) sent about 21,400 requests; the largest exact repeat was 24 (the 2026-10-04 build had `exams?name=eq.JEE Mains` 446 times); peak 1,972 a minute (about 2,600 in October). 2.3 removes the board chapter pages' reads on top. SUGGESTIONS.md item updated |
| 2026-11-05 | **Post-deploy measurements** (deploy run 42062822328, pushed ca8cc80df) | The deploy job took **14 min 56 s** (16:17-16:32 UTC). Build report: build **10.6 min**, compile 70 s, **3,266 pages pre-built (was 5,187: 1,921 fewer, ~1,885 expected)**, **742 routes (was 1,446)**, peak memory **5,677 MB** (within thresholds). **2.5 decided: KEEP the 8 GB heap**: peak memory is above Node's ~4 GB default heap, which ran out on 2026-11-04. Live checks: notes subtopics and formula pages NOT on the pre-built list answer 200 on first visit (0.8-1.5 s) and from cache after (0.3-0.5 s, `X-Vercel-Cache: HIT`); a board chapter not on the list 200 in 3.1 s; unknown notes chapter 404; cacheable pages HIT, /pricing still private. Notes chapter first-load JS now **465 kB gzip** (sum of the page's script tags; NOT comparable with the 411 kB Next 14 route-table figure, a different method, and the old deployment is behind Vercel deployment protection, so no like-for-like baseline). Still to read: database API requests per hour over the next 24 h vs the 2026-11-05 baseline (~4,000-9,500 an hour outside builds); pg_stat_statements for the attempt_answers / mock_attempts shapes ~7 days on (baseline 604 / 297 ms); the failure email has still never fired for real |
| 2026-11-05 | Phase 5 | **Build report** in deploy.yml: the build's output is kept (`tee build.log`, pipefail so a failed build still fails) and a step writes build time, compile time, pages pre-built, routes and peak memory to the job summary, with a `::warning::` past 30 min or 7,000 MB (provisional: the levels that hurt on 2026-11-04; retune from the first deploys). Report only, never fails or holds a deploy (`scripts/deploy/buildReportCore.ts`, 6 tests). Not included: the 5 heaviest routes by first-load JS, which Next 16's build output no longer prints. **Weekly npm audit** in prod-contract.yml, Mondays and manual runs: severity counts + every high/critical package with its fix (`scripts/ops/auditReportCore.ts`, 2 tests); `continue-on-error`, so it can never trigger the failure email. **Ratchets** shipped in 3.3 (`as unknown as`) and 3.4 (paging loops). The failure alert went to email (1.2, owner's choice), not an issue |
| 2026-11-05 | 4.1-4.2 Next 16 + ESLint 9 | Next 14.2.35 -> 16.4.5, eslint-config-next 16.4.5, ESLint 8 -> 9.39.5, React kept on 18 (D5). The official codemod made 86 files await `params`/`searchParams`/`cookies()`/`headers()`; it did NOT reach the shared route factories (notesRoutes, playbookRoute*) or 2 opengraph-image routes, so every notes chapter/subtopic and guide playbook page answered 404 on dev, while `tsc` passed (page files only re-export the factory). Fixed, and `tests/next16-async-params.test.ts` now fails any sync `params` in src/app (it fails on the old code). Also: `revalidateTag(tag, { expire: 0 })` x2 (keeps Next 14's immediate expiry; Next 16 requires a profile); the server client calls `cookies()` at creation and awaits it in the callbacks (deferring the call turned an outside-request error into an unhandled rejection in 3 route tests); `serverExternalPackages` + `outputFileTracingIncludes` moved out of `experimental`; `next lint` (removed) -> `eslint src` with a flat config; the 7 React Compiler rules eslint-plugin-react-hooks 7 adds (99 findings in shipped code) set to `warn`; `middleware.ts` kept (Next 16 deprecates it; the proxy rename changes runtime, so separately). Verified: tsc 0, lint 0 errors, full suite 921/921 (clean run); dev smoke on 35 URLs; before/after sheets 12 pages x phone + desktop: identical apart from Next's dev badge, except /pricing (an unpushed copy change already on main) and /questions (live's cached count vs today's); ONE local build (owner OK): 322 s, 3,269 prerendered .html; route markers vs the 11-04 deploy: 143 S->G are the 2.2 notes routes (still prerendered), 1 G->D (`/guide/nda-maths/principles/[slug]`) was already dynamic live (`private, no-store`, MISS), so no caching lost; Cache-Control on 12 pages: cacheable/private classification identical to live. `npm audit`: 15 -> 11, **0 critical and 0 high** (after one more lockfile-only `npm audit fix`; from 28 / 3 critical / 12 high this morning); the 11 left are moderate/low in typescript-eslint, minimatch, esbuild and katex. Follow-ups in SUGGESTIONS.md 2026-11-05 |
| 2026-11-05 | npm audit fix | lockfile only, `package.json` unchanged: 28 -> 21 (high 12 -> 7) |
| 2026-11-05 | 4.3 test tools + zod | Vitest 2 -> 5.1.0 (Vite 7.3.7 now listed: Vitest's required peer, and 7 not 8 because Vite 8 drops esbuild, which the config's JSX setting uses), zod 3 -> 4.6.7, `@types/node` 20 -> 22 (matches CI's Node 22). Code: `.errors` -> `.issues` (2 files), `poolOptions` -> `maxWorkers` (both configs). zod 4.6.7 re-measured on the 2,000,000-element request: 1 ms, no measurable heap, one issue (zod 3: 634 MB, 0.9 s), so `boundedArray` is now a plain `.max()`, kept so public arrays must name a limit. zod 4's stricter `.uuid()`: every real id passes (questions, subjects, chapters, subtopics, mock_attempts, learn_items: 0 of 141,765 fail); 3 made-up test ids fixed. Full suite green on Vitest 5. Audit 21 -> 15; 1 critical left (`next`) and every remaining high comes through Next or eslint-config-next, so the Next 16 step clears them |
| 2026-11-05 | 4.0 measure | scenarios resolved in scratch folders (`--package-lock-only`, nothing installed in the repo), each through `npm audit`: see D5. Requirements found: Vitest 5 needs Vite >= 6.4 (resolves itself) and `@types/node` >= 22 (the repo has ^20 while CI and `engines` are Node 22: a fix in itself). Left after the full target: 10 moderate/low, from typescript-eslint's minimatch and katex |
| 2026-11-05 | 3.6 data checks | **Foreign keys: no index added (data).** A missing FK index costs only when a parent row is deleted (UUID keys never change). Parent deletes since the last stats reset: auth.users 0 (29 of the 47 keys; its 11,156 updates touch other columns), questions 2, push_subscriptions 2, homework_plan_groups 5,326. That last one's check (`plan_id, group_n` on 20,218 rows) already narrows to one plan through the primary key: 0.66 ms for the biggest plan (1,593 rows, 65 pages), ~3.5 s across all 5,326, inside rebuild scripts. pg_stat_statements shows no live query filtering on any of the 47 columns. **knip (run once, not added):** 1,126 'unused files' are almost all standalone scripts (entry points knip cannot see); in src/ 3: `lib/daily/service.ts` kept on purpose (the hidden question-of-the-day card, its header says so), `guide/_components/ComingSoonStub.tsx` and `TrapBox.tsx` unreferenced since 2026-05-15 -> deleted. Packages: `@radix-ui/react-checkbox` imported nowhere, `@types/katex` redundant (katex 0.16.45 ships its own types) -> removed (lockfile: 80 lines removed, none added). 156 unused exports in src/ left: mostly kept for tests, which knip without a config does not count |
| 2026-11-05 | 3.5 site address + slugs | **SITE_URL:** 15 local constants (not 10) + 2 written-out uses -> one `SITE_URL` in `lib/brand.ts`; `intl.ts`'s WWW_ORIGIN points at it; a test fails any other file in src/ writing the address. Site-awareness checked per use: /formula, /mock and /exams canonicals already use `canonicalFor`; the sitemap drops intl URLs (`app/sitemap.ts`); live llms.txt lists no intl exam. One finding NOT changed (it would change what students share): an IMAT mock's share link is built on www and 308s to intl. **Slugs:** all five run over 15,400 chapter, subtopic, subject and exam names: the four ASCII rules agreed on every one -> one `slugify` in `lib/slug.ts` (board/query and papers/template keep their exports pointing at it); its guard test then found 4 more inline copies of the same operations, also moved. `slugifyName` (/questions) stays separate: it strips accents and differs on 2 names (Kössel, L'Hôpital), and its URLs are indexed |
| 2026-11-05 | 3.4 paging helpers | `readInChunks` beside `readAllPages` (src/lib/supabase/): ids 200 per request (the URL limit), each chunk paged past 1,000 rows (the row cap), duplicates sent once, no request for an empty list; 6 unit tests. A ratchet counts files with a hand-written paging loop (31) or a hand-written `.in()` id-chunk loop (25) and lets both only go down; `lib/mocks/ownAnswers.ts` moved over (30 / 24). Measured: 21 local chunk constants, all 200 but one 150 and one 300; the 300 (`email/service.ts`, ~11 KB of ids) is under the 833-id failure (~31 KB) and that job handles at most 30 students a day, so it moves when the file is next touched. The rest move over when edited |
| 2026-11-05 | 3.3 database types | `npm run db:types` now calls the Management API (no CLI install) and writes `src/types/db.ts` (103 tables; `--check` for drift). Typed twins of all four clients (`createTyped{Anon,Server,Admin,Browser}Client`); a compile-time test proves each types a real query, and a deliberately wrong expectation fails it. Found: @supabase/ssr 0.5.2's generics turn every row into `never` with today's generated format, so the server and browser twins take supabase-js's `SupabaseClient<Database>` type instead. Proof file `lib/results/admin.ts`: 5 casts removed, and the typed client exposed a row type claiming 2 columns its query never selected (unused, so no live bug). Ratchet: `as unknown as` 65 -> 60, may only go down. The rest move over when touched |
| 2026-11-05 | 3.1 guide pages | the 14 playbook detail pages are now thin settings files over THREE shared routes, one per template group (NDA 7 · JEE + CDS Maths 4 · MHT-CET 3): the groups are 223-340 lines apart, so one component would need a flag per difference. 3,854 lines -> 1,225 (factories included). Verified: all 238 URLs (224 pages + a 404 per subject) captured from local dev before and after, scripts and chunk links stripped, two baseline runs identical, after = before byte for byte. MHT-CET pages now read the lean notes index instead of importing the whole notes registry. A test keeps every playbook page a settings file. **Strategy pages NOT merged (data):** with the subject masked, pages in a group still differ by 95-401 lines, and the differences are subject prose and hand-entered numbers (paper ranges, mark tables, strand shares), not structure; sharing them would move that prose into data without removing any |
| 2026-11-05 | 3.2 access rules | (a) migration 0218 wraps every bare `auth.uid()` in the 63 rules (generated from pg_policies; fingerprint over all 139 rules identical on the test project and on prod after applying, so no rule's logic moved; 0 bare left). As the student with the most answers (3,590), `select question_id from attempt_answers order by question_id`: 69 ms / 2,402 pages read -> 26 ms / 798 pages (single runs; mock_attempts now found by index). (b) drill's seen set and the practice builder's answered set now read through the student's own attempt ids (`lib/mocks/ownAnswers.ts`, test on the test project): warm 5-run average 16.6 -> 7.7 ms, and it no longer grows with other students' answers. CORRECTION: `email/service.ts:86` is a service-role read of every student (the email job), so access rules never ran there; nothing to change. A test fails any later migration that adds a bare `auth.uid()` to a rule. pg_stat_statements means after 7 days: still to read (baseline 604 ms, 297 ms) |
| 2026-12-07 | queries: top 3 readers (0329-0331) | db:health flagged 2.3 TB read a day (0.9 TB on 11-28); three statements were 60% of all reads since 12-01 (1.14 of 1.89 billion blocks), all one shape: a function statement planned without its argument, so an "optional filter" (`p_x IS NULL OR ...`) or a whole-table start defeated the index. **question_page_pool** (6.6 TB, 55 MB a call): plpgsql, one statement per driving filter + index (exam_id, pyq_note); generic plan subtopic 10,628 -> 17 buffers, sitting ~10,600 -> 176, chapter -> 83. **Top 10 link** (`getSubjectChapterTopSlug`, 1.9 TB, 165 MB a call): new `subject_chapter_top_slug` starts from the chapter's questions; JEE Maths 14,305 -> 52. **get_my_pyq_progress** (843 MB a call): practised set first, questions by key; heaviest student 130,454 -> 18,097. Rehearsed on prod (rolled back), old vs new: 409 + 305 + 75 real inputs, 0 differences. Guard: tests/optional-filter-ratchet.test.ts (8 older functions baselined). Re-measure each statement's MB per call in pg_stat_statements after the push. |
| 2026-12-08 | queries: audit:provenance + re-measure | **get_my_pyq_progress** re-measured: 109 calls since the 12-07 17:30 IST snapshot read ~3.4 MB a call (843 before). **audit:provenance** (`scripts/audit-provenance.ts`, queryid -5865083039543454656) was the top reader still standing: OFFSET paging over 160,842 PUBLIC noted rows, 161 pages at ~641 MB each, ~103 GB a run (937 calls since 12-01). Now pages by id (`.gt("id", last)`): 161 calls, 8.6 MB each, ~1.4 GB a run, 7 ms a page (225 before); row count matches SQL. **Left, deliberately:** two superadmin dashboard RPCs spill to disk, `get_growth_snapshot` (/dashboard/growth, ~17 MB a call, 65 calls since 12-01) and `get_pmf_snapshot` (~32 MB a call, 21 calls); rare, owner-only, fix when next touched. |
