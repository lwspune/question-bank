# Architecture plan: content out of the code (PYQ Vault, 2026-12-24)

The owner said the code "feels like a monolith" (2026-12-23) and asked for the long-term fix, "even if it means a bigger task now". This file is the plan and its status log. Every number names its source; "not measured" means measure before deciding.

## Why

The site is one Next.js app, and that is fine. What hurts is that **content is stored as code**. Each content edit is a code change, so it goes through the full typecheck, the full test run and a full 46-minute deploy. The notes are about 70% of the source lines.

## Baseline (before any change)

| Metric | Value | Source | Date |
|---|---|---|---|
| Push deploy, end to end | 46 min: build 24.7, upload 14.0, prune 4.6 | aws-prod run 50751852320 | 2026-12-21 |
| Pages pre-built per deploy | 5,635 (notes 3,242, questions sitemap 885, mock 325, guide 243, board 201, formula 136) | same run, prerender log | 2026-12-21 |
| Stored-page upload per deploy | 6 GB, 25,383 files, all new per build id | same run | 2026-12-21 |
| Peak build memory | 8.3 GB | same run | 2026-12-21 |
| Build time vs pages | 4,751 pages 11.4 min, 5,239 pages 28.4 min; the slow ~770-page tail is unexplained | two aws-prod runs | 2026-12 |
| CI | 18 min (tests 10.0, notes integrity 2.4, typecheck 2.1, lint 1.6); 1,708 test files | ci.yml runs | 2026-12 |
| Source size | 15,996 ts/tsx files, ~1.9 M lines; `src/app/notes` 1,332,363 lines | `git ls-files` + wc | 2026-12-23 |
| Notes content | 11,647 `_data` .ts files (plain data), 1,990 chapters, 7,965 subtopic notes, 66 MB JSON; median chapter 29 KB, p99 114 KB, max 245 KB | content-file writer, temp script | 2026-12-23 |
| Notes code | 617 diagram component files (real code); 606 route files, each a one-line wrapper (`makeChapterRoute("…")`) | find | 2026-12-23 |
| Import loop | 134 code areas in one cycle; `src/lib` imports `src/app` 2,012 times, 1,944 of them from `src/lib/notes/chapters.ts` (the registry, reaching 11,948 files) | import-graph script | 2026-12-23 |
| Registry at runtime | no page loads it (its importers: ebooks catalog, gallery build inputs, quiz assemble) | import graph | 2026-12-23 |
| Commits since 11-23 | 518 on main: 18 notes-content-only, 386 app code | `git log --first-parent` | 2026-12-23 |
| Deploys | 24 push deploys, Dec 1-23 | GitHub Actions | 2026-12-23 |
| AWS cost | ~$2.15 quiet day, ~$2.70 deploy day (credited so far) | daily cost email | 2026-12-21 |

## Target (agreed 2026-12-24)

1. **Content lives in the database**, written as files outside `src/` and published by a command. This is how Learn (`learn:import`, migration 0192) and the blog (migration 0263) already work: their content goes live with no deploy.
2. **Code-only deploys**, with a warmer after the deploy instead of pre-building thousands of pages.
3. **A modular monolith:** one app, with a test on the import graph so areas stop reaching into each other.
4. **Later, only with numbers:** a typecheck per module, running only the tests a change affects, admin as its own app.

Phase 1 is the notes. Owner decisions so far: notes go into the database (2026-12-24); **publish trigger (a)**: a GitHub workflow runs `notes:publish` when a push changes notes, and a push that changes only notes content skips the full build.

## Phase 1: notes in the database

How the notes are served today: `loadChapterContent` in `src/lib/notes/chapterSource.ts` is the ONE place a page (and V, through `src/lib/chat/notesSource.ts`) gets a chapter. In development it imports the `.ts` source. In production it reads `generated/notes-content/<subject>/<chapter>.json`, which the build writes from that source (`npm run notes:content-files`). So the switch is one function. Steps 1-4 change only where that function reads from. Nothing a student sees changes.

### 1.1 Tables (S)
- **Migration `notes_chapters`:** one row per chapter, keyed `(subject_route, chapter_slug)`, holding the chapter's JSON exactly as the content file holds it today.
  - `content` is `json`, not `jsonb`: `json` keeps the text as written (key order included), so a row is byte-for-byte the file and the proof in 1.3 is a hash match.
  - `content_sha256` must equal the hash of `content` (a CHECK). The content must be a chapter (`chapter.chapterName` a string, `notes` an object) and under 1 MB (largest today 245 KB).
  - Anyone may read; only the service role writes (no write policies).
- **`notes_chapter_versions`:** every content a chapter has had. A trigger writes it whenever the hash changes, so the history can't be skipped by a script. Server-only (no read policy). Rollback = publish an old version.
- **Proof:** tests against the test database: the CHECKs refuse bad rows, the trigger writes one version per real change and none for a no-op, anon can read chapters and cannot write either table.

### 1.2 `npm run notes:publish` (M)
- Builds every chapter's text with the SAME serializer the content files use (`serializeChapterContent`), compares hashes with the table, and writes only what changed. It reports chapters to delete (no longer in the registry) and deletes them only with `--prune`.
- DRY RUN by default; `--apply` writes; `--target=test` uses the test project (the `learn:import` pattern). It records the git commit it published.
- After writing, it refreshes the changed pages: it calls a new `/api/notes/revalidate` route (its own secret, `NOTES_PUBLISH_SECRET`), which runs `revalidatePath` for each changed chapter's pages, then it invalidates those paths in CloudFront (pages there are cached up to a day).
- **Proof:** unit tests for the diff (new, changed, unchanged, removed); a test-project run; a second run writes nothing.

### 1.3 Equivalence proof (S)
- `notes:publish --check`: every registry chapter has a row whose hash equals its content file's, and there are no extra rows. Run against the test project and then production.
- One sample page per notes template (subject, chapter, subtopic, formula sheet) rendered from files and from the database, compared.

### 1.4 Pages read the database (M)
- `loadChapterContent` gains a third source, `NOTES_SOURCE=db`: one read by primary key with the anon client. Pages are cached, so this runs only when a page is (re)built.
- The per-server memory cache keeps a chapter for at most 60 seconds when reading the database, so a publish can't be hidden by a warm server.
- The switch is the `NOTES_SOURCE` setting on the AWS server. **Rollback: set it back to `files`**, with no build. The content files stay in the build until 1.8, so the fallback is real.
- **Proof:** the 1.3 render compare on the deployed site; `NotesContentMissingError` behaviour kept (a registered chapter with no row is a broken publish, not a 404).

### 1.5 Notes-only pushes skip the build (M)
- A workflow on push: if the changed files are only notes content (`src/app/notes/**/_data/*.ts`, plus the generated sitemap dates file), it runs `notes:publish --apply` and skips `aws-prod.yml`'s build. Anything else runs the normal deploy, which also publishes.
- **Guard:** a test walks the production import graph from every page and route and fails if any `_data` file is reachable outside the development-only branch. A skip is safe exactly for the files that test proves the server does not carry.
- Known limits until 1.6: a renamed subtopic or concept changes generated files, so that push builds; the sitemap's `lastmod` dates catch up at the next code deploy (they under-claim, which is safe).

### 1.6 Retire the generators (L, one at a time)
The six committed generators exist because content is code: nav index, chapter loaders, V's notes data, concept names, sitemap dates, gallery index. Each becomes a small database read (cached, and kept out of the header so the header stays cache-safe), or stays generated from the published rows. One commit each, each with its own drift test removed only after its replacement is proven.
- **Done 2026-12-26:** V's concept and chapter lists, and the notes sitemap dates (status log).
- **Closed 2026-12-27 (owner): the outline, the chapter index and the nav counts stay generated.** Checked: (1) all 47 deploys from 2026-11-23 to 2026-12-26 carried code besides notes data, so moving them would have saved no build; (2) the nav's topic counts are `slugs.length`, the number of topic pages, and a change there adds or removes URLs, which needs a deploy anyway; so do the chapter/subtopic names and concept slugs that join notes to the bank's taxonomy and tags; (3) what is left is display text (chapter title, card line, topic titles, concept names, formula counts), read by about 15 files, and both it and the published content come from the same `_data` files in the same deploy, so they cannot drift. Real work and some title/SEO risk for no measured gain. **Revisit if** notes-only pushes become regular (1+ a week: the run count of `notes-publish.yml`, which had never run by 2026-12-27). `chapterLoaders`, `notesData`, `formulaPages` (registry only) and the gallery (diagram code) stay generated until 1.8.

### 1.7 One route set for all notes subjects (M)
Replace the 606 one-line route files (3 per subject) with one dynamic route set. Every URL stays the same. `/notes/[examSlug]` already exists beside the subject folders, so the new routes must tell an exam slug from a subject route; a test lists every URL before and after and they must be identical.

### 1.8 Content out of `src/` (L, after about a week live)
Move `_data` to `content/notes/`, with its own typecheck and the notes tools pointed there. Then delete the content-file build step and the files from the deploy bundle. This is the step that takes 1.33 M lines out of the app's typecheck and tests.

## Phase 2 and later (not started; each gets its own plan and numbers)
- Code-only deploys: stop pre-building notes and other content pages, warm the most-read ones after a deploy. Measure the build-time tail first.
- Import-graph guard test for the modular monolith.
- The 223 "Failed to set Next.js data cache" warnings: one 2.2 MB cache entry on the `/questions` landing pages (over Next's 2 MB limit), likely `loadAllChapterRows` / `loadChapterLandings` in `src/lib/questions/landing.ts`. Not measured beyond the log.

## Deliberately out of scope
- Microservices or splitting the app: the runtime coupling is modest (a page reaches a median of 207 files); the cost is in the pipeline.
- Splitting the typecheck now: declined 2026-12-22 because each slice pulled in 13k of 17k files. That number comes from the registry (11,948 files). Revisit after 1.8.
- Cost: AWS saving is maybe $5-10 a month (an estimate). The case is time and risk: shorter deploys, and fewer builds reading production.

## Status log
| Date | Item | Result |
|---|---|---|
| 2026-12-24 | Plan | Owner said start; worktree `qb-notes-db`, branch `feat/notes-in-db` |
| 2026-12-24 | 1.1 tables | Migration 0376 on the TEST project only. 7 database tests pass. Found and fixed a CHECK that let a chapter with no `chapterName` through (a NULL CHECK passes; now `coalesce(..., false)`) |
| 2026-12-24 | 1.2 + 1.3 publish and check | `notes:publish` wrote all 1,990 chapters (67.5 MB) to the TEST project in 85 s; every row passed the database's hash CHECK, so each is its content file byte for byte. A second run: 0 to write. `--check` exits 0 when equal and 1 with one row removed. On disk: 31 MB per table. Page refresh after a publish moves to 1.4, where pages start reading the table |
| 2026-12-24 | 1.1-1.3 in production | 0376 applied to production by psql (one transaction) and recorded in `supabase_migrations.schema_migrations`; `src/types/db.ts` regenerated (only the two tables changed). `notes:publish --apply` wrote all 1,990 chapters (68.9 MB) in 36 s; `--check` exit 0. Read as the public: a chapter 200 (117 KB, 0.46 s), the history refused (42501). Nothing reads it until the next push |
| 2026-12-24 | 1.4 pages read the database | Live production renders read the row (no copy kept); the build reads files; a failed or missing row falls back to the deploy's files, logged; `NOTES_SOURCE=files` (repository variable, passed by aws-prod.yml) switches back. `/api/notes/revalidate` + CloudFront paths refresh a publish. **Render proof:** a dev server reading the PRODUCTION table (no content files in the worktree, so no silent fallback) against one reading the `.ts` source: chapter, subtopic, print and formula pages of NDA Maths Statistics, 22,364 visible text lines, 0 different. The refresh route answered 3 pages on a real server, 401 on a wrong secret; `notes:publish --refresh` restored a deleted test row and refreshed its pages |
| 2026-12-24 | 1.5 notes-only pushes skip the build | `aws-prod.yml` `paths-ignore` = notes data + sitemap dates; `notes-publish.yml` publishes such a push (waits for a running deploy, stops if main moved on, typechecks first); a normal deploy publishes after it goes live, never before (the old server would meet notes written for the new one). Guards: `tests/notes-only-push.test.ts` (rule, both workflow lists equal, no `.tsx` under `_data`) and the existing content-reach baseline (0 routes carry `_data`). **Not yet seen on GitHub:** both workflows run first on the next push |
| 2026-12-24 | Teach me panel | The panel on a question card reads `/api/notes/subtopic`, which CloudFront keeps for a day, so a publish left it on the old notes for up to a day. A publish now also clears `/api/notes/subtopic*` from CloudFront (the chapter is in the query string, so one wildcard path covers every chapter). Guard: `tests/notes-refresh-paths.test.ts` |
| 2026-12-25 | 1.7 one route set | 603 per-subject route files replaced by `notes/[slug]/page.tsx` (exam hub or subject page, the old `[examSlug]` merged in: Next needs one name for sibling dynamic segments), `[slug]/[chapterSlug]` (`dynamicParams = false`) and `[slug]/[chapterSlug]/[subtopicSlug]`. `tests/notes-url-inventory.test.ts` lists every notes URL from the registries (index, 88 exam hubs, 201 subjects, every chapter, subtopic and print page) and passed on the old layout before the change and on the new one after; the link helper now checks notes paths against the registries |
| 2026-12-26 | 1.6 part 1: V's lists + notes sitemap dates | Migration 0379 `notes_chapters.meta` (+ hash, CHECKs): `notes:publish` stores each chapter's summary (name, topic slugs and titles, concept names; `lib/notes/chapterMeta.ts`), summary-only changes write two columns, no version, no refresh; `--check` covers them. V's explain_concept + chapter_overview build their lists from it (`chapterMetaSource.ts`, 10-minute copy per server, last good copy on a failed refresh); `notesConcepts.generated.ts` (1.95 MB) + `notesChapters.generated.ts` (0.41 MB) deleted. Migration 0380 `content_changed_at`: set by publish on a content write, seeded once from git dates; the sitemap reads it (a failed read = no lastmod, never the build date); `seo:dates` now guides only (138 KB -> 1.5 KB) and left the notes-only push rule. Proof: rebuilt from summaries the lists equal the generators' output for every chapter, and read back from the test project they equal the committed files (21,199 concepts, 1,990 chapters); seeded dates equal a fresh git run for all 1,944 dated chapters. The committed dates file was stale: 221 chapters had no date and carried the build date every deploy. **Left:** the outline, chapter index and nav counts (read at module load by 14 modules), see 1.6 below. |
| 2026-12-27 | 1.6 closed | Part 1 live and checked after the push (deploy 52008379997): notes pages 200, fakes 404; all 9,938 notes sitemap URLs dated, none at build time; V read the summaries, all 200. Steps 5-6 (outline, index, nav counts) closed without building, owner's call: see 1.6. |
