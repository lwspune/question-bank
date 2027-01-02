> Extracted from CLAUDE.md (linked from its "Operations" pointer) to keep the always-loaded file lean.
> Edit here; keep the CLAUDE.md pointer terse.

## Operations

Day-to-day knobs and where to look when something goes sideways.

### Monitoring

- **Server logs:** AWS CloudWatch, the `pyqvault-prod` server function's log group (Vercel was retired 2026-12-21). The `/api/export`, `/api/sync/mock`, and `/api/upload/*` route handlers all `console.error` on the catch path; surface there.
- **Analytics:** our own visitor counter (`npm run visitors`, since 2026-12-04) and Microsoft Clarity, which gets the six anon **funnel events** below as session tags (Vercel Analytics until 2026-12-04). Frontend errors don't surface here yet — if/when noise picks up, consider Sentry.
- **Supabase logs:** dashboard → Logs → API/Postgres. Useful when an export 500s and you want to see the underlying SQL error.
- **Database-alive alert (2026-11-22):** `.github/workflows/db-alive.yml` reads one row every 5 minutes and emails the `ALERT_EMAIL` secret when the database stops answering (3 failed tries over about a minute), every 2 hours while it stays down, and once when it is back. Plain Node, no install; up/down lives in GitHub's cache. By hand: `node scripts/monitor/db-alive.mjs` (dry run, needs the two public Supabase env values). Added after the 2026-11-22 freeze: a scraper's 3-minute burst froze the 1 GB host at 00:47 IST and nobody knew until 06:00. **If the whole host stops logging** (postgres, pgbouncer, postgrest and auth all silent), it has frozen and will not come back by itself: restart the project (Settings → General). Who caused a burst: Supabase edge_logs `request.cf.asOrganization` (Vercel shows as Amazon Mumbai), then Vercel Logs → CDN Requests for page, country and user agent.
- **Supabase advisor:** run `mcp__supabase__get_advisors` periodically (or after a migration). Two acceptable lints today: `rls_enabled_no_policy` on `public.rate_limits` (intentional, service-role-only access) and `auth_leaked_password_protection` (Supabase auth setting, can be enabled in dashboard).

### Anon funnel events (Vercel Web Analytics, 2026-09-20)

Six custom events measure the three moments a stranger is ASKED for something. They exist because every conversion number the product had was a **numerator with no denominator**: `/request-access` triage counts who asked, `quiz_leads` counts who filled the form, and nothing counted who was asked and walked away.

| Event | Properties | Denominator for |
|---|---|---|
| `reveal_wall_hit` / `reveal_wall_signin_click` | `surface`, `exam` | sign-ups from the 3-reveal wall |
| `teacher_gate_shown` / `teacher_gate_cta_click` | `signedIn`, `mode` | `/request-access` submissions |
| `quiz_gate_shown` / `quiz_gate_submitted` | `quizSlug`, `mode` | `quiz_leads` rows |

**Read every count as a FLOOR, never a census.** These are client-side pings, so ad blockers, JS-off and bots all suppress them. `quiz_gate_shown` minus `quiz_leads` rows is *a floor on* abandonment, not the abandonment rate — never subtract a Vercel count from a Postgres count and call the difference real.

**This is the anon half only.** `user_activity` records LEARNING by a known student; these record FUNNEL by nobody in particular. The two never overlap, so nothing is double-counted — and no personal data is ever sent (the validator in `src/lib/analytics/funnelEvents.ts` refuses email- and mobile-shaped values, which matters because `quiz_gate_submitted` fires on the one form that collects both).

**Turning it off — two layers:**
1. **Granular, needs a redeploy.** Set the GitHub secret `NEXT_PUBLIC_FUNNEL_ANALYTICS=off` (or `0`/`false`/`no`; `aws-prod.yml` already passes it), then redeploy. Kills the six events, keeps pageviews. **Unset means ON** — a missing variable must not silently kill the feature.
2. **Total:** switch the project off in Clarity. (The old instant switch was Vercel Analytics, retired.)

**Cost:** $0.03 per 1,000 events against the $20 Pro credit — ~$0.30 for 10,000 gate-and-wall events a month. Note Pro includes **zero** free events (Hobby gave 50,000), so this meter bills from the first unit.

**Adding an event:** append to `FUNNEL_EVENTS` *and* wire a real emitter — `tests/analytics-funnel-emitters.test.ts` asserts both directions and fails on either half alone.

### Database backups

`npm run db:backup` → `backups/` (gitignored). ~25 MB, ~16 s. Full runbook:
[scripts/backup/README.md](scripts/backup/README.md).

- **Weekly, already registered:** Windows task "PYQ Vault DB backup" runs
  `scripts/backup/weekly.cmd` every **Monday 11:00** (verified end-to-end, not
  just registered). `-StartWhenAvailable` is set — without it a sleeping laptop
  silently skips the week. Output appends to `backups/last-run.log`; a scheduled
  run's console output otherwise goes nowhere.
  Check: `Get-ScheduledTaskInfo -TaskName "PYQ Vault DB backup"` (0 = success),
  but the real evidence is a dump in `backups/` newer than 7 days.
- **Before any bulk-write script, by hand.** This is the habit that matters: the
  realistic risk to this data has always been our own scripts, not Supabase.
- Needs **PostgreSQL 17+ client tools** (command-line tools only, no server) and
  `SUPABASE_DB_URL` in `.env.local`. The direct DB host is **IPv6-only** — on a
  network without IPv6 use the session pooler instead.
- The script **rejects and deletes** a dump that fails verification (non-zero
  pg_dump exit, under 1 MB, or any live table absent from the `pg_restore` TOC),
  and prunes nothing when it does — so a bad run can't cost you the good ones.
- **Not covered:** Storage bucket files (figures — regenerable from source PDFs),
  and anything off this machine. The dumps contain `auth.users`, student mobiles
  and quiz-lead consent records, so they must never leave `backups/` unencrypted.

### Deploys and settings (AWS, since 2026-12-04; Vercel retired 2026-12-21)

Every push to `main` is built on GitHub and deployed to AWS by `.github/workflows/aws-prod.yml` (runbook `scripts/aws/README.md`). **Every setting comes from a GitHub secret:** the build's are listed in `scripts/lib/buildEnv.ts` (a missing one stops the deploy before the build), the server's runtime-only ones are added in the workflow's deploy step. A new setting = a new GitHub secret + a line in `aws-prod.yml` (+ the list in `buildEnv.ts` if the build reads it). **When you rotate a key, change the GitHub secret and redeploy**, and `.env.local` for scripts. The Vercel-era build notes (deploy.yml, vercel.json, `bom1`, staged deploys) are in DECISIONS_HISTORY.md.


### Notes in the database (migration 0376, 2026-12-24)

The live notes pages read each chapter from `notes_chapters`, not from the deploy (ARCHITECTURE_SPEC.md 1.4). The `.ts` files under `src/app/notes/**/_data/` stay where notes are written; `npm run notes:publish` copies them in.
- **How notes go live.** A push of notes data alone (`_data` files, plus the sitemap dates) builds nothing: `notes-publish.yml` waits for any running deploy, publishes, refreshes the changed chapters' pages and clears them from CloudFront (plus the question card's "Teach me" panel, `/api/notes/subtopic*`, which CloudFront keeps a day), in minutes. Any other push deploys as usual and `aws-prod.yml` publishes after the new code is live ("Publish notes to the database"). Both run `scripts/notes/publish-live.sh`.
- **Is the database current?** `npm run notes:publish -- --check` (exit 1 on any difference). By hand from the main checkout: `npm run notes:publish` (dry run), then `-- --apply`. A page shows the old text until refreshed: add `--refresh=https://www.pyqvault.com` with `CRON_SECRET` set (SSM `/pyqvault-prod/cron-secret`), or wait for its daily revalidation.
- **When the database is down or a row is missing,** pages fall back to the deploy's own copy of the notes and the server logs `notes database ... serving the deploy's file`. Freshness suffers, pages do not.
- **Switch back to the deploy's files:** set the repository variable `NOTES_SOURCE` to `files` (Settings, Secrets and variables, Actions, Variables), then run AWS production by hand with `from_run=<the last good run id>` (a redeploy, no build). Delete the variable and redeploy the same way to return to the database.
- **History and rollback of one chapter:** every published version is in `notes_chapter_versions` (service role only). Revert the `.ts` file in git and publish; the history keeps both.

### Search engines: IndexNow and Google requests (2026-10-28)

**IndexNow runs by itself** (`.github/workflows/indexnow.yml`): after every successful deploy and daily at 09:30 IST it sends Bing (and Yandex, Naver, Seznam) only the sitemap pages that are new or changed since its last good run. Its log prints `new · changed · unchanged · generation-time only · removed` and Bing's reply. `generation-time only` is the ~570 hub entries whose date is just the moment the sitemap was built; they are never resent. To send everything again, delete the `indexnow-sitemap-*` caches (Actions → Caches) and run the workflow from the Actions tab. **Google does not take IndexNow.**

**Google has no API to request indexing**, so its ~10 requests a day are made by hand in Search Console (owner decision 2026-10-28). Claude does them in the owner's Chrome when asked ("do today's indexing"); the order and the log of URLs done are in Claude's memory note `project_daily_manual_indexing`.

### Student results (migration 0149, 2026-10-10; daily job 0375, 2026-12-23)

**The daily job opens the question by itself** (`.github/workflows/results-auto.yml`, 07:15 IST, `npm run results:auto -- --apply`). For each sitting in the exam calendar it opens the /me card on the sitting's recorded result date, else on the exam's usual wait plus 2 days (`RESULT_RULES` in `src/lib/results/auto.ts`, each wait with where it was measured), and asks for 35 days. By hand `npm run results:auto` is a dry run that prints every sitting's verdict (`-- --today=YYYY-MM-DD` shows a later day). `/dashboard/results` lists what it is waiting on.

- **Ranked exams** (boards, MHT-CET, JEE, NEET, CLAT, IPMAT...) ask "Did you score <line> in <sitting>?". The line is the owner's: set `scoreLine` on the exam's rule, commit, push. Until then that exam is never asked, and `/dashboard/results` lists it under "Waiting for your score line".
- **A known result date:** add `"resultOn": "YYYY-MM-DD"` (and `"resultSourceUrl"`) to the sitting in an `npm run calendar` file. A later date moves a card the job already opened; a file without `resultOn` never erases one.
- **"Said not out yet"** on `/dashboard/results` counts students who tapped Result not out yet (asked again 7 days later). Many of them mean that exam's wait is too short: lengthen it in `RESULT_RULES`.
- **A new exam in the calendar needs a rule**, or its students are never asked: the daily `tests/exam-calendar-live.test.ts` fails until it has one.

For a result the calendar does not hold (an SSB, a final merit list), add it by hand so students who chose that exam are asked on /me "Did you clear it?":

```sh
npm run results:announce -- --exam=nda --sitting="NDA 2 2026" --stage=ssb            # dry run: prints the window and how many students will be asked
npm run results:announce -- --exam=nda --sitting="NDA 2 2026" --stage=ssb --apply    # saves it; the card shows from the announcement date
```

`--stage` is `written`, `ssb`, `final`, `cleared` ("Did you clear <sitting>?") or `score` (with `--score-line="90% or more"`); `--announced=YYYY-MM-DD` (default today, IST); `--ask-days=21` (1 to 90). Answers and names waiting to be shown are at **/dashboard/results** (superadmin): Publish puts a name on /results, the homepage and exam-page strips at once; Take down and Decline remove it. Nothing publishes itself. A shown name may not carry a digit, `_` or `@` (a DB CHECK), so an account handle cannot go up by mistake. **When you already know a student cleared and have their consent:** open them in Registered Students (/dashboard/students → the student) → **Exam results → Mark result**: pick the result (or **+ New result**: exam, sitting, stage), check the name, tick consent, Publish. It is live at once on /results, the homepage, Pricing and that exam's mocks, notes and guides pages; **Take down** is on the same page. A new result made there also starts the three-week "Did you clear it?" card for that exam's students, the same as `results:announce`.

### Checked answer sheets (migrations 0153 and 0175, 2026-10-11)

Students upload a board paper they wrote on paper from its `/question-papers` page; they are promised a report within 48 hours: marks with a cause for every loss, and their own pages back with our marks on them plus a report PDF (0175, brought over from nda-tracker's homework grading). **Paid since 0317 (2026-12-04):** each student's first sheet is free, every later sheet is paid for in the upload box (Razorpay, one payment per sheet, no pass includes it). The price is on `/dashboard/pricing` (Answer-sheet checking); open checkouts keep the price they were opened with. Who paid: `select user_id, kind, status, payment_id, amount_paise, submission_id, created_at from answer_check_credits order by created_at desc;` (`submission_id` null = a check not used yet). A refund through Razorpay revokes the check (the `refund.processed` webhook).

- **Knowing something is waiting:** an email to every superadmin at 18:00 IST when a sheet or a grade question is waiting (`.github/workflows/grading-queue.yml`, needs the `RESEND_API_KEY` + `EMAIL_FROM` secrets the other email jobs use), the **Answer sheets** card on `/dashboard` (with the count) and `/dashboard/answer-sheets`.
- **Grading:** `npm run grading:pull`, then in a Claude session (several sheets in turn is fine): "Grade grading-inbox/<id> by scripts/grading/GRADING.md". Fill the grades and the page marks, `npm run grading:preview -- <id>` and look at every drawn page, then `npm run grading:commit -- <id> --dry` until it passes, then without `--dry` (uploads the marked pages and PDF, saves, emails the student). Needs Python with PyMuPDF and Pillow, and Windows (the marks use Segoe fonts). Unreadable or wrong paper: `npm run grading:commit -- <id> --reject="what to fix"` (gives the student's check back so they upload again free, emails them).
- **A student questions a grade:** listed in `grading-inbox/questions.md`; the routine is in GRADING.md.
- **Weekly:** `npm run grading:purge -- --apply` deletes scans, marked pages and the report PDF 30 days after checking (the promise made at upload) and abandoned uploads. Grades and their marks stay.
- `grading-inbox/` holds students' scans: gitignored, never copied elsewhere.

### The book store (migrations 0172-0173, 0186-0188; 2026-10-20)

Seven kinds of book sold one at a time as PDFs at `/store`, apart from the pass (pass holders pay 20% less): **Formula Books** and **Notes Books** (Rs 49, built from /notes), **PYQ Books** (Rs 149, built from the bank), and two board kinds (2026-10-26, priced by size: under 100 pages Rs 49, 100-300 Rs 99, over 300 Rs 149): **Solved Papers** (0186, 17 books from the stored `/question-papers`: every Maharashtra paper, one CBSE paper a year), **Repeated PYQs** (0187, 17 books from each subject's homework plan: every question asked again and every recurring type, chapter by chapter in `chapters.order_index` order, which must be the textbook's) and **Chapter-wise PYQs** (0188, 18 books: every question by chapter, then marks, then case studies, then "Earlier years"; CBSE from its one-paper-a-year selection, Maharashtra from the homework plan) and **Textbook Solutions** (0189, 33 books: every textbook exercise in the book's own order, read through the /board reader's loaders, each question under the book's number with its solution under it; HSC 12 and MH Class 11 Mathematics come in Part I and Part II, `PARTS` in `paperBooks.ts`). Questions printed apart from their paper drop empty section instructions (`lib/ebooks/contexts.ts`). The store shows one shelf per exam (`lib/ebooks/shelves.ts`). What each book prints is `src/lib/ebooks/catalog.ts` (board books: `paperBooks.ts`); the store copy, prices and on/off are rows of `public.ebooks`.

- **Build or rebuild:** `npm run ebooks:build -- --book=<slug>` (or `--all`) prints into `generated-papers/ebooks/<slug>/` (master, free sample, `contents.json`); `--only=<chapter>` for a quick look (a Solved Papers book's chapters are paper slugs; a wrong one lists the right ones). Read the PDF, then add `--apply` to upload a new version and record it. Buyers get the new version on their next download (re-stamped; their five-download count is unchanged). Formula and Notes books need a rebuild after a notes chapter changes; the PYQ book after an ingest or a key fix; a Solved Papers book after a new paper is published or a question in one is repaired; a Repeated or Chapter-wise PYQs book after its homework plan is rebuilt (or, for CBSE Chapter-wise, a paper is published); a Textbook Solutions book after a /board chapter is ingested or repaired. A Textbook Solutions chapter that does not print whole in 4 minutes is printed section by section and joined (Chrome hangs on some whole chapters, HSC 12 Maths Mathematical Logic among them). A cover print that hangs is retried twice with a fresh browser. **Run it from PowerShell, not Git Bash:** from Bash the local Edge exits at start ("browser exited (code 0)") while an Edge update is waiting. A Solved Papers build stops rather than print a paper with a question that is not PUBLIC.
- **Put a book on sale (the owner's call):** `update public.ebooks set active = true where slug = '<slug>';` The database refuses it until a master exists. Off sale: `active = false` (buyers can still download).
- **Price:** `update public.ebooks set price_paise = <paise> where slug = '<slug>';` Open checkouts keep the price they were opened with (the order is the contract).
- **A buyer out of downloads:** `delete from ebook_downloads where purchase_id = '<id>'` gives them five more (find the id in `ebook_purchases`).
- **A new book:** add it to the catalog (a notes subject, or a `/books` definition with a pinned chapter order), add its row in a migration (off sale), build, read, switch on.
- **Numbers:** the **Book store** experiment on `/dashboard/growth`; free-sample taps are the Vercel event `ebook_sample_click`.
- **Refunds** go through Razorpay as for the pass; the `refund.processed` webhook revokes the book.

### V's AI answers (migration 0158, 2026-10-15)

Questions typed to V get an answer from Claude Haiku 5.5 when switched on; otherwise the fixed "Let me get back to your question later" reply.

- **Key:** `ANTHROPIC_API_KEY` as a GitHub secret (runtime only, joins at deploy; the build never reads it) and in `.env.local` for the replay script. It must be a key scoped to a WORKSPACE (a user key without one is refused: "must include the anthropic-workspace-id header"), and the Console account needs credit: with none, every call fails and V quietly gives the fixed reply. Set a monthly spend limit on the workspace in the Console.
- **Switch, limits, cost:** `/dashboard/chat` (superadmin). The AI switch, messages per person per hour (account when signed in, connection when not), messages per hour for Premium Pass holders (0226: they go on past the free limit to this one, default 50, never below it; a free student at the limit is offered the pass, a Practice holder sees only when to ask again; each stopped message is kept as `hourly_limit` and counted on the page) and AI answers per day for the whole site (resets at midnight IST; past it, the fixed reply). The same page lists every typed question with V's reply, the AI answer count and the cost at list price.
- **Before changing V's rules or tools** (`src/lib/chat/facts.ts`): follow [V_SPEC.md](V_SPEC.md) section 5. `npm run v:eval` replays V's test cases (real student messages, `v_eval_cases`) through the live code and model, nothing stored for students, about $0.10 a run, and writes a report to `generated-papers/v-eval/`.
- **"How am I doing?" (2026-10-16):** V's `my_progress` tool reads a signed-in student's OWN results through `getOwnPerformance()` (the database function takes no user id) and the same `buildPerformance()` as `/performance`; weak/strong chapters use the mastery map's `bandOf()`. Each student's summary is remembered for 5 minutes per server instance (`createProgressMemo`), because it is the heaviest per-student read; measured 0.8-2.8 s on the three heaviest students. To see what V would read for a student without asking the AI, run `progressFacts(buildPerformance(await fetchStudentPerformance(admin, id), new Date()))` (`src/lib/chat/progress.ts`) from a throwaway tsx script. Since 2026-10-17 the tool also gives the student's practice outside mocks (`get_own_practice_counts`, migration 0165: today, last 7 days and all, by India's day; never remembered).
- **Token tracking (2026-10-16, migration 0162):** `/dashboard/chat` has an "AI use by day" table (last 30 India-time days: answers, failed, input, share from cache, output, cost) and its "AI cost so far" comes from the same database function, `chat_ai_usage_by_day()`, so no row limit can make it undercount. An answer that fails PART-WAY is saved as `ai_failed` with the tokens it already spent, and counts toward the daily AI cap. Calls made outside the site (tests, the replay script) are not recorded: the Anthropic Console is the bill.
- **Prompt caching (2026-10-16, migration 0161):** V's tools and fixed instructions are cached by Anthropic for 5 minutes (a re-read costs a tenth; the first read in a quiet spell a quarter extra). The page and the signed-out note go AFTER the cache mark (`buildSystemTail` in `src/lib/chat/facts.ts`); put anything that changes per question there too, or every request misses. To check it is hitting: `select date(created_at), sum(tokens_in) full_price, sum(cache_read_tokens) cached, sum(cache_write_tokens) written from chat_interactions where reply_source='ai' and cache_read_tokens is not null group by 1 order by 1;`. `cached` near zero for days means something per-question has crept into the fixed part. `/dashboard/chat`'s cost already prices all three.
- **Signed-out visitors (2026-10-16):** one typed question per browser, then V asks them to sign in (cookie `qb_v_asked`, a year; `src/lib/chat/anonLimit.ts`). Their later questions are still stored, with the sign-in reply and no AI call. To see how often the limit is hit: `select count(*) from chat_interactions where event_type='typed_question' and user_id is null and reply like 'To keep chatting with me%';`. The quick-question buttons stay open to everyone.
- **V knows the student (migration 0381, 2026-12-26):** the "V knows the student" box at `/dashboard/chat`: Off, Half of students (the `v-student-brief` experiment) or Every signed-in student. On, V gets a short brief of the student's own activity with each message (main exam and days left, answers this week and last, study time, weak and strong chapters, latest mock, mistakes waiting, slips, week plan), read with their own login and kept 10 minutes. It costs about a dollar a month more at today's traffic. Since migration 0384 the brief also carries the student's last 3 earlier chats with V (30 days; their own words, the questions they asked about, whether they said they did not understand), read by code, no AI summary. Clear chat in V's window makes V forget everything before it (`v_chat_forget`); the messages stay stored. The same switch gives V a `mock_detail` tool: one of the student's own mocks as its result page shows it (score, sections, chapters and easy questions that cost marks, time, the page's next-mock rule). Readout: `scripts/chat/brief-readout.sql`. Switching it Off is instant and needs no deploy.
- **V comes back (migration 0385, 2026-12-26):** the "V comes back" box at `/dashboard/chat`: Off, Half of students (the `v-comes-back` experiment) or Every signed-in student. On, a student who asked V about a question 1 to 7 days ago and has not practised that topic since sees "Want to try one like it?" above V's button (or as V's card), at most once a day, and it stops by itself after 3 not taken. No AI call and no cost. Offers are rows in `v_comebacks`. Readout: `scripts/chat/comeback-readout.sql`. Off is instant.
- **A wrong or odd answer:** read it at `/dashboard/chat`, fix the rule or the fact, replay, ship. Switching the AI off is instant and needs no deploy.
- **Photo questions (migration 0364, 2026-12-21):** the "Photo questions" box at `/dashboard/chat` (off by default; needs explanations on) gives signed-in students a camera button in V. `POST /api/chat/photo` keeps the photo in the private `v-photos` bucket (2 MB, JPEG/PNG/WebP, 5 a student an hour, inside V's daily cap) and Haiku copies the question out; the text goes to V as the student's message (`src/lib/chat/photo.ts`). Each photo is a row of `public.v_photos` (service role only): the text read (kept), the file path (kept 30 days), the read's tokens, and what V matched, was told was not theirs, or offered to try. **Photos are deleted 30 days after sending** by `npm run v:photos:purge` (dry run by default; `--apply` only in `.github/workflows/v-photos-purge.yml`, daily 03:15 IST); `/privacy` promises it, so if that workflow fails, run it by hand from the main checkout with `-- --apply`. The tiles "Photos read into a question" and "Photo reads cost" on `/dashboard/chat` cover the last 7 days; the experiment readout is `scripts/chat/photo-readout.sql`.
- **Conversations (migration 0159):** every chat is kept whole (conversation id, page, V's reply, thumbs). Read them under "Conversations" on `/dashboard/chat`; the thumbs-down ones are where to start. `npm run chat:export` writes them all as JSONL to `generated-papers/v-conversations.jsonl` (`-- --ai` for those with an AI reply); it carries no account id, and the folder is gitignored, so never commit an export.
- **Why V said "not found" (migration 0167, 2026-10-18):** each AI reply keeps what V searched in `tool_calls` (the search words, the exam it passed and the first 300 characters of what came back; `my_progress` keeps no result). Read them with `select message, reply, tool_calls from chat_interactions where tool_calls is not null order by created_at desc limit 20;`, and they ride on each reply in `npm run chat:export`. Signed-out visitors: a reply that only asks back (no links) does not use their one question, up to 3 times (cookie `qb_v_free`, `lib/chat/anonLimit.ts`).
- **Late answers (migration 0160):** to answer questions V could not answer at the time (signed-in students only), write the answers into `scripts/chat/followups/<date>.json` (question texts + reply, never account ids), run `npx tsx scripts/chat/followups.ts --file=<it>` (dry run: matches each answer to its student and checks every link answers 200), then add `--apply`. Re-running adds nothing. The student sees a badge on V the next time they are on the site signed in; "Late answers read" on `/dashboard/chat` shows who has.

### When to upgrade tiers

- **Vercel: retired 2026-12-21** (the rest of this line is history). Pro (since 2026-09-20) billed a $20 seat plus metered usage (~$1-2 a day in early October; the breakdown is in CLAUDE.md's Production line). Read Settings → Billing weekly: the meters that move are function invocations + Active CPU (a prefetch or caching regression shows up here first), ISR writes, deployment storage and **builds, which are billed on every machine type** ($0.0035 per CPU minute = build minutes × vCPUs; ~$0.35 a push on Enhanced, measured 2026-10-06; Usage → Build CPU Minutes shows the machine each day used). Observability Plus was switched off 2026-10-06; if "Observability Events" reappears on the bill, it was switched back on. Going back to Hobby is ruled out: it is non-commercial only and its hard caps (Active CPU 4 h/month, ISR writes 200k/month) are below a few days of our usage.
- **Vercel dashboard settings set 2026-10-06 (history; Vercel retired 2026-12-21):** deployment retention 14 days production / 7 pre-production; Deployment Protection = Vercel Authentication, Standard Protection (preview `*.vercel.app` URLs redirect to Vercel login; `question-bank-sage.vercel.app` redirects to `www`). **Firewall custom rules** (Vercel config version 18, 2026-11-22): DENY JA4 `t13d131000_f57a46bbacb6_e7c285222651` and `t13d131100_f57a46bbacb6_ab7e3b40a677` (a script with no ALPN: the Tencent burst, ~7.8k requests in one night); DENY AS 132203 / 45090 (Tencent), 136907 (Huawei Cloud), 45102 (Alibaba US); CHALLENGE countries CN, BR, BD, PK, AR; DENY PK; DENY user agent Lightpanda; CHALLENGE user agents Reflectionbot, SERankingBacklinksBot; CHALLENGE `/homework/<id>/day|group`. Measured beforehand in Firewall → Traffic: Chinese cloud networks were ~21% of a day's 58k requests. Google, Microsoft (Bing, OpenAI search), Amazon, Oracle and Facebook were deliberately NOT blocked. **On AWS since 2026-12-15 these are BLOCKS in the viewer-request CloudFront function, list in `scripts/aws/firewallRules.mjs`** (challenges became blocks, the homework one was dropped; why in that file). If a real visitor reports a 403, look there first.
- **Supabase Free (current)** is bounded by 500 MB DB + 1 GB storage egress + 5 GB bandwidth. The public bucket of question images is the egress risk; if egress crosses ~80% of the cap mid-month, plan a Pro upgrade.

### Rate limit visibility

The rate-limit table (Phase D) is service-role only and not exposed to the API. To see who's hitting the limit:
```sql
select bucket, count, window_start
from rate_limits
order by count desc
limit 20;
```
Buckets are formatted `export:anon:<ip>` or `export:user:<user_id>`.

### Rotating SYNC_SHARED_SECRET

No code change needed. Set a new value in:
1. The GitHub secret (and `.env.local`) → redeploy (`aws-prod.yml`)
2. MHT_CET_AI's env (whatever variable name its publisher uses) → redeploy

The secret is read at request time via `process.env.SYNC_SHARED_SECRET`, so a redeploy on Question Bank's side picks up the new value immediately. Until both sides match, syncs return 401.

### Billing (Razorpay) — env + going live

Checkout is dormant until 4 env vars are set as GitHub secrets (passed in `aws-prod.yml`) + `.env.local`: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `NEXT_PUBLIC_RAZORPAY_KEY_ID` (= key id, publishable for the client), `RAZORPAY_WEBHOOK_SECRET`. Without them `/api/billing/order` returns 503 (the `/pricing` Buy button shows "not configured"). Create a webhook in the Razorpay dashboard → `https://www.pyqvault.com/api/billing/webhook`, subscribe to **`order.paid`** (grants the pass) **and `refund.processed`** (a FULL refund revokes it — the refund policy promises this; a partial refund leaves the pass alone), secret = `RAZORPAY_WEBHOOK_SECRET`. **Payment capture must be automatic** (Settings → Payment capture): an uncaptured order never reaches `paid`, so neither grant path fires. If `refund.processed` is ever missed, revoke by hand in `/dashboard/entitlements`. **A missed `order.paid` is caught by the payment check (2026-11-15; every 30 minutes since 2026-11-22):** `/api/cron/payment-check` (AWS's schedule, function `pyqvault-prod-payment-check`, since 2026-12-04; `lib/billing/paymentCheck.ts`) grants any captured payment from the last 3 days that no pass or ebook row names (by the webhook's own rule) and emails the platform admins when it does. **It needs `CRON_SECRET`**, which the AWS deploy makes once (Parameter Store `/pyqvault-prod/cron-secret`) and the schedule sends as `Authorization: Bearer …`; without it the route answers 503 to every call, and the server log shows `payment check cron: CRON_SECRET not set`. `.github/workflows/billing-reconcile.yml` runs the same check once a day as a backup (GitHub secrets `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET`); GitHub ran its old 30-minute schedule every 6-8 hours. **The webhook alarm (migration 0283):** both webhook routes record each signed delivery in `billing_webhook_receipts`; when a paid order 30 minutes to 3 days old has none, the check emails "the Razorpay webhook has gone quiet" once a day. That email means: open Razorpay > Account & Settings > Webhooks and check the webhook reads **Enabled** (Razorpay disables a webhook by itself after a run of failed deliveries; it sat Disabled from 30 Oct to 22 Nov 2026 unnoticed), that `order.paid` + `refund.processed` are ticked, and that its secret matches the `RAZORPAY_WEBHOOK_SECRET` GitHub secret (to prove the live secret: POST a body signed with it to the webhook URL; an ignored event answers 200). Razorpay's own failure alerts go to the PYQ Vault Gmail account (the webhook's Alert Email); someone has to read it. **The return check (2026-11-22):** a checkout page that comes back after a UPI app asks `/api/billing/check-order` or `/api/billing/parent-check` about its open order, and the server grants it. To look further back by hand: `npm run billing:reconcile -- --days=30` (dry run). **Test mode needs no KYC**; KYC gates only live keys. Going live = swap the 4 vars to `rzp_live_…` values + repoint/add a live webhook (no code change). **Prices, lengths, perks and which passes are on sale are edited at `/dashboard/pricing`** (superadmin; `public.plans`, migration 0121) — no deploy. A price change never affects a checkout already open (the order notes carry the price as sold) or a pass already bought. A pass is taken off sale, never deleted. **The free-mock limit (migration 0120) is switched on from the same page:** tick the box, set the number, Save. Switching on stamps the date it counts from (mocks started earlier do not use a free slot); editing the number keeps that date. Every public page quotes the live number, or says nothing while it is off, so there is no ordering rule between deploy and switch-on. As of 2026-06-01 the account is **not yet created** — see [[project-paywall-build]].

### Billing (Paddle): the intl dollar passes, going live

**What it is (2026-11-17, migration 0271).** Paddle is the Merchant of Record for plans whose `plans.payment_provider = 'paddle'`: it sells the pass in its own name and collects the buyer's sales tax (EU VAT is owed from the first sale to an EU consumer). Everything in rupees stays on Razorpay. The order route picks the gateway from the plan the buyer's country chose, so an Indian visitor on intl still pays the rupee IMAT price through Razorpay. A Paddle pass is stored as a paid pass (`source = 'razorpay'`, which every report reads as "paid") with `payment_provider = 'paddle'` and the transaction id (`txn_...`) in `provider_ref`. Code: `src/lib/billing/paddle.ts`, `/api/billing/paddle/{verify,webhook}`, `src/components/billing/paddleCheckout.ts`.

**Env (GitHub secrets, passed in `aws-prod.yml`, + `.env.local`):**

| Name | What |
|---|---|
| `PADDLE_API_KEY` | Server key. Permissions: transaction read/write, customer read/write, price read, product read, adjustment read. **Keys expire** (the sandbox one on 2027-02-15): set a reminder to rotate. |
| `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` | Browser token for Paddle.js. `test_...` = sandbox, `live_...` = production. The server uses the SAME environment as this token, so the two can never point at different Paddles. |
| `PADDLE_WEBHOOK_SECRET` | The notification destination's secret key. |
| `PADDLE_ENV` | Informational only (`sandbox` / `production`). |

**Paddle dashboard settings (do them in sandbox AND live):**
1. Catalog → a product per pass (IMAT: "IMAT Premium Pass", tax category Standard digital goods). Its `pro_...` id goes in `plans.paddle_product_id`. A catalogue PRICE is optional: our server sends the plan's price with each transaction, so prices stay in `/dashboard/pricing`.
2. Checkout → Website approval: `intl.pyqvault.com` (Paddle reviews live domains; sandbox approves at once).
3. Checkout settings → Default payment link: `https://intl.pyqvault.com/pricing` (the pricing page opens `?_ptxn=` links).
4. Developer tools → Notifications → New destination: URL `https://intl.pyqvault.com/api/billing/paddle/webhook`, events `transaction.completed`, `transaction.paid`, `adjustment.created`, `adjustment.updated`. Its secret key is `PADDLE_WEBHOOK_SECRET`.

**Switch a plan to Paddle (after the live account is verified and the domain approved), and back:**
```sql
-- go live (product id from the LIVE dashboard, not the sandbox one)
update public.plans set payment_provider = 'paddle', paddle_product_id = 'pro_...' where id = 'intl-pass-6m';
-- roll back: nothing else changes, checkouts open Razorpay again
update public.plans set payment_provider = 'razorpay' where id = 'intl-pass-6m';
```
Then save any plan at `/dashboard/pricing` (or wait a day) so the cached plan list on /browse refreshes. The Terms switch from "Razorpay or Paddle" to "Paddle" for dollar orders by themselves once every dollar plan is Paddle's (`paymentTerms`).

**Refunds:** refund in the Paddle dashboard (Transactions → the order → Refund). Paddle sends `adjustment.updated`, and an approved FULL refund or a chargeback ends the pass (a partial refund does not), as Razorpay's full refund does.

**If a payment was taken but no pass appeared:** the 30-minute payment check (`npm run billing:reconcile`, `billing-reconcile.yml`) lists Paddle's paid transactions too and grants any with no pass row. Run it by hand for a dry run.

**Security rule worth knowing:** Paddle.js can open a checkout from the BROWSER with its own `custom_data`, so a grant only trusts a transaction with `origin = 'api'` and a one-off `custom` price, the two marks only our server (with the secret key) can make.

### Checkout follow-up: the 6 pm WhatsApp list (DAILY CRON, 2026-11-19)

`.github/workflows/checkout-followup.yml` runs `npm run billing:followup -- --apply` at 12:30 UTC (18:00 IST) and emails every superadmin the students who opened a pass checkout, or since 2026-11-26 an ebook checkout, in the 24 hours ending an hour before the run and did not pay. A student who left both is listed for the pass only. A failed payment is named beside the student ("payment failed: FamPay declined it", "not approved in time"), read from Razorpay's own payments, and a decline changes the typed message to "didn't go through ... trying again usually works" (FamPay declines a first try that a second try fixes: 5 of 5 retries paid, Nov 2026). Each student is listed once per 14 days; staff, intl (Paddle) passes and students whose pass already covers it are left out. A student with a mobile gets a **Message on WhatsApp** link that opens with the message typed (who you are, the pass and price, an offer to help, their parent pay link); one with no mobile is listed with an email link carrying the same text. Two accounts on one mobile appear once. Nobody listed, no email. Nothing reaches a student unless the owner presses send.

- **By hand:** `npm run billing:followup` is a dry run (prints the email, writes nothing, the parent link shows a placeholder). `-- --at=<ISO time>` shows the list as a run at that time would have; `-- --sample-to=<email>` mails the dry-run email to one address.
- **`--apply` writes one thing:** each student's parent pay link (`parent_pay_links`, the same link their own "Ask a parent" tap makes, 7 days). A parent's payment shows on `/dashboard/sales` under parent links.
- **Secrets:** the same four as the grading email (`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`), plus `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` for the failure line (without them the list still goes, minus that line, and the run logs why). One email a day from the shared 100/day Resend quota.
- **Ebook rows** carry no parent link (a parent's page sells passes only) and no exam; the price is the one checkout would charge (a Premium holder's 20% off).
- **Experiment `checkout-followup`:** readout `scripts/billing/checkout-followup-readout.sql` (students with a mobile against without, paid within 7 days).

### Hosting costs: the daily AWS email and the monthly readout (2026-12-05)

`.github/workflows/aws-costs.yml` runs `npm run costs:aws -- --apply` at 01:30 UTC (07:00 IST) and emails every superadmin: this month so far by service (before credits) and by line item (service + usage type with the amount used, e.g. S3 uploads vs storage vs reads; added 2026-12-06), credits, after credits and tax, yesterday, the month-end forecast and last month. The subject starts **"Cost jump:"** when the forecast is more than 1.5x last month's charges and above $1. The same text is on the run's summary page.

- **Credentials:** role `github-costs-pyqvault` in account 094813111570 (created 2026-12-05 in CloudShell): `ce:GetCostAndUsage` + `ce:GetCostForecast` only, usable only by runs of this repo on `main`. Not the deploy role. Its policies are written down in `scripts/aws/costs-role.mjs` (and tested); change the role there first, then in AWS.
- **Per day, by hand (2026-12-18):** Actions → AWS costs → Run workflow with `daily_days` = 7 prints each line item per UTC day in the run summary and emails nobody (`npm run costs:aws -- --daily=7`). One more request ($0.01), so never on the schedule. Days AWS still marks as estimates are starred. Use it to tell a deploy day from a quiet day per line.
- **Cost:** AWS bills $0.01 per Cost Explorer request: one cost request, one line-item request (none on the 1st) and one forecast a day, ~$0.90 a month. The line items or the forecast failing prints "none (reason)"; the email still goes. The member account reads its own costs; nothing is needed in the management account.
- **By hand:** `npm run costs:aws` is a dry run but needs the AWS CLI and credentials, which this PC does not have; run the workflow from the Actions tab instead, or save answers with `-- --save-dir=<dir>` and replay them with `-- --from-dir=<dir> [--at=<ISO>]`. `-- --sample-to=<email>` mails one address.
- **Forecast:** "none (not enough data yet)" until the account has enough history (AWS's DataUnavailableException; true on 2026-12-05, the account began 2026-12-01). Days are AWS's UTC days, and the last few are estimates.
- **Secrets:** `RESEND_API_KEY` + `EMAIL_FROM`, and the Supabase pair to read the superadmin addresses. One email a day from the shared 100/day Resend quota.
- **Supabase and Vercel have no cost API we can use:** Supabase's billing endpoints refuse a personal access token ("Unsupported access token", checked 2026-12-05). Once a month, read Supabase's Billing → Usage + Invoices pages (and Vercel's Usage page while Vercel is the fallback) through Claude in Chrome while signed in, and note the figures.

### Creator programme (migration 0316, 2026-12-04)

Creators are students or teachers who post short videos about PYQ Vault. Each earns **50% of every purchase** (passes and ebooks) made by a student who signed up through their link, on the amount paid **less Razorpay's fee** (no GST: not registered), until their end date. A creator link gives **no 25% off** and the creator gets **no free days**. **100 seats** in the first programme; a creator who leaves keeps their seat. Everything runs from the main checkout with `npm run creators` (dry run until `--apply`):

- **Applications (migration 0319, 2026-12-05):** graduates apply from `/me` (Join the creator program: name, mobile, Instagram/YouTube, handle, followers, the "graduate and 18+" tick). Open `/dashboard/creators` (the hub card's badge counts applications and videos waiting), open their profile, WhatsApp them if needed, then **Approve** (makes them a creator with a handle from their channel; their link is on their /me card) or **Reject** (the reason is for you; they see only "We could not add you this time"). One application per account; to let someone apply again, delete their `creator_applications` row by psql.
- **Videos and the free Practice Pass:** creators paste each reel or short on their /me card. On the creator's page mark each **Looks fine** or **Not valid** (the reason is shown to them). At 5 marked fine, tap **Give Practice Pass** (no end date; ending the creator revokes it, and only it).
- **Payouts and End** can also be done on the creator's page (Record payout, End creator); the CLI below does the same.
- **Add by hand:** `npm run creators -- add --email=<their account email> --handle=<instagram handle> --apply` (they must have an account first). It prints their link. A link can open any page of ours: `<link>?to=/questions/<exam>/<subject>/<chapter>`. Give them a free pass yourself at `/dashboard/entitlements` if agreed.
- **Monthly payout:** `npm run creators -- report` (add `--lines` for every sale) shows per creator: cleared (paid more than 15 days ago, so refunds have fallen out), held, paid so far and **OWED NOW**. Pay that by UPI, then `npm run creators -- payout --handle=<h> --amount=<rupees> --ref=<UPI ref> --apply`. A negative figure means a refund came after a payout: it comes off the next one. Sales under "to check" (Paddle, dollars, a fee Razorpay did not return) pay nothing until you settle them by hand; run the report again for a missed fee.
- **End:** `npm run creators -- end --handle=<h> --apply`: no commission on purchases from that moment, and new sign-ups through their link become ordinary invites (25% off).
- **More seats:** `update public.creator_settings set seat_cap = <n>;` (psql).
- **Readout:** `scripts/creators/readout.sql` (sign-ups, buyers, purchases per creator); experiment `creators` on `/dashboard/growth`.
- **Not code, the owner's agreement:** 18+, "#ad" or "paid partnership with PYQ Vault" on every video, their own account, no promised marks; TDS on commission is for the CA.

### Data partners: setting up a company (data.pyqvault.com, Phase 5, 2026-12-11)

Companies that take the question bank through the data API. Everything is on **/superadmin/data-partners** (superadmin only); the partner guide is the contract (https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX).

1. **New partner:** company name, contact email, licence end (optional; after it every exam stops), notes (only you see them).
2. **Add a login** on its page: their email and a password ("Suggest" makes one). Send both to the company yourself. An email that already has a PYQ Vault account is refused: ask them for another address. The first login defaults to Owner.
3. **Switch an exam on** with start and end dates. Only PYQs are shared, minus `data_never_shared`.
4. The company signs in at data.pyqvault.com and makes its own keys (at most 5 working). Make one from the partner's page only when they ask; it is shown once.
5. **Languages** (Phase 6a, migration 0347): tick the ones the contract names (Hindi, Marathi, Telugu, Bengali, Malayalam; none by default, English always). Questions then carry those translations in the API, and each language gets its own nightly file for each exam that has questions in it (none otherwise, 0393: the API answers `404 no_translations`). The first language file is built at 00:30 IST; for one at once, `npm run data:snapshots -- --exam=<slug> --lang=hi --apply` from the main checkout.

**Reports from partners** (Phase 6b, migration 0348): a partner sends `POST /v1/reports` when its editors or students find a wrong question. The /superadmin card shows how many wait. Open **/superadmin/data-partners/reports** (oldest first): read the report, open the question with "Edit the question", fix it (the fix reaches every partner through the changes feed), then close the report as Fixed, No change needed or Duplicate with a note. The partner reads the note in the API and on the portal's Reports page, so write it to them. A closed report can be answered again to change the note. No email is sent for a new report (owner, 2026-12-11): check the card.

**Status:** Paused = the API refuses every call (an unpaid invoice), the company keeps the data. Ended = refused, and the company must delete the data. **Set password** for a forgotten password; **Remove** deletes the login's account unless it also belongs to an organisation, another partner or the platform staff. Rules and writes: `lib/dataApi/partnerAdmin*.ts`.

### Score calculator booklet codes (migration 0324, 2026-12-06)

The RIMC calculator (`/score-calculator/rimc`) marks GK booklet code D; a student with another code signs in and sends photos of the GK question pages. Each upload emails the superadmins ("Booklet code B photos ..."). To add the code, in a Claude session from the main checkout:

1. `npm run score:booklet-map -- --calculator=rimc --code=B --download=<scratchpad dir>` saves the photos.
2. Read each question's WORDS and find it in code D (`scripts/milschool/data/rimc-2026-dec-gk.merged.json`); write `{ "ref": [d1, ..., d75] }` where code B's question i+1 is code D question ref[i]. A page the photos miss means asking for another upload, never a guess.
3. `npm run score:booklet-map -- --calculator=rimc --code=B --order=<file.json>` (dry run), then `--apply`: saves the order (the database refuses one that skips or repeats a question), deletes the photos, marks the uploads mapped and emails each student. The page offers the code within 5 minutes.
4. Delete the downloaded photos from the scratchpad.

### Exam rooms (migration 0289, 2026-11-25)

- **Students and staff see them as "Exam circles"** (renamed 2026-11-26). Addresses, tables and code still say rooms: `/dashboard/rooms`, `exam_room_*`, `npm run rooms:daily`.
- **Moderation:** `/dashboard/rooms` (superadmin). A message reported by 3 members hides itself; Keep shows it again (earlier reports stop counting), Hide keeps it hidden, Mute author 7 days stops them posting in that room. The evening email (`rooms-digest.yml`, 18:30 IST) lists the same plus doubts nobody answered for 2+ hours.
- **Switch a room off:** Close room on the dashboard (`exam_rooms.open = false`). Students stop seeing it and nobody can post; its history stays.
- **Daily questions:** three a day since 2026-11-30 (migration 0304): `rooms-daily.yml` at 07:00, 13:00 and 19:00 IST posts one per open room for its slot (the newest pinned, earlier ones stay answerable), and a student's join posts one at once when the room has none in the current slot (0291, `lib/rooms/slots.ts`). A late schedule still posts its own slot, and a re-run posts nothing. Under an answered question the card shows the repeat line and "n% students got this right" from every answer to it anywhere (`question_answer_tally`, 5 answers minimum). The picker skips a question that does not read on its own (2026-11-28, `standsAlone` in lib/rooms/daily.ts): an instruction naming the paper's question numbers, or a stem under 25 characters of words. To change today's, paste a question id into Swap today's question (a PUBLIC MCQ of that exam, no figure). By hand: `npm run rooms:daily` (dry run) shows the plan; to post it now, run the workflow from the Actions tab (`gh workflow run rooms-daily.yml`).
- **Read a room:** click its name on `/dashboard/rooms` (`/dashboard/rooms/<exam>`): the whole chat newest first, hidden messages too, each student's email, and today's question with how many picked each option. You are not a member and nobody sees you there.
- **Grey lines in the chat** ("Asha joined", "Asha answered the daily question") are written by the database (0291): a student's first join of a room only, and each daily answer, never saying right or wrong. They are not messages: no unread, no report, no reply, left out of every count.
- **Who wrote it:** students see only room nicknames; /dashboard/rooms shows the account email beside a reported one. A nickname clash is refused per room, ignoring case.
- **A student who hid the button:** `student_profiles.rooms_button_hidden_until` (a time, or `infinity` until they turn it back on). They can show it from the account menu or Account; nothing for staff to do.
- **Post as the team, with a picture (migration 0295):** Post as PYQ Vault team on either dashboard page. Web links in a team post are tappable (students still cannot post links). A picture is optional: PNG or JPEG up to 1 MB (save a big one as JPEG), plus one line saying what it shows, read aloud to students who cannot see it. It lands in the public `question-images` bucket at `circles/<exam>/`. Only team posts can carry one; the database refuses it on any other message.
- **Reactions (migration 0298):** six (👍 ❤️ 😂 😮 🙏 🔥, stored as the words like/love/laugh/wow/thanks/fire), one per student per message, on any message but a grey line or a hidden one. Students see counts only; `/dashboard/rooms/<exam>` lists who gave each (nickname and email). A reaction is not a message: no unread, no notification, not in the evening email. Readout: section 4 of `scripts/rooms/readout.sql`.
- **Limits (in the database, not the route):** 5 s between a student's messages, 100 a day, 1,000 characters; Ask V 5 a day per student; reactions on 300 messages a day. Change them only by a migration.

### Outbound email (Resend) — the mock-recommendation campaign

**Provider:** Resend, account `official.lwspune`. Domain `pyqvault.com` **Verified**, region Tokyo (ap-northeast-1), DNS auto-configured at GoDaddy. Free tier = **100 emails/day, 3,000/month, 2 req/sec** (the 600ms throttle in [resend.ts](src/lib/email/resend.ts) is sized to that rate limit). Env: `RESEND_API_KEY` + `EMAIL_FROM` (`"PYQ Vault <mocks@pyqvault.com>"`), in THREE places: `.env.local` (hand-run scripts), GitHub repo secrets (the crons) **and Vercel Production** — the `/contact` alert to `hello@pyqvault.com` is sent by a ROUTE (`/api/contact` → `notifyNewContactMessage`), so it needs them on Vercel. They were missing there until 2026-10-06 and every contact alert silently never sent: the message row still saved and the sender still saw success, so only Resend's log (no send to `hello@` at all) showed it. A failed alert logs `contact notification not sent` in Vercel → Logs. Missing either ⇒ a script fails fast before touching an address.

**The 100/day quota is SHARED with Supabase Auth mail** (see the SMTP section below — same Resend account), so the two email crons are capped at **welcome 30 + mock report 10 = 40/day worst case** (the due nudge's 30 went when its email stopped on 2026-12-29), leaving ~60 for sign-up confirmations and password resets. On 2026-09-28 the crons tried 202 sends and 52 nudges failed with `429 daily sending quota`; any auth mail that day would have failed too. Raising one `--limit` means re-adding them all.

**Run it:**
```sh
npm run email:preview -- --html          # render the templates — no DB, no key, no send
npm run email:send                       # DRY RUN (default) — prints recipients, writes NOTHING
npm run email:send -- --apply --limit=3  # stage it: send to the first 3
npm run email:send -- --apply            # the rest
npm run email:send -- --apply --only=a@b.com
```
The `--` before flags is required — npm swallows them otherwise. That mis-typing is safe by construction (a dropped `--apply` just dry-runs), but it's why a "send" can look like it did nothing. `npx tsx scripts/email/send-next-mock.ts …` works too, without the `--`.
**Re-running is safe.** Every send writes a UNIQUE `dedupe_key` to `email_sends`, so a repeat run picks nobody already emailed for that mock — `first_mock:{user}` is once-ever, `next_mock:{user}:{mock}` never repeats a paper. The campaign **self-continues**: after the 7-day cooldown, each `next_mock` student is offered the next unattempted paper down the catalogue. Nothing to schedule; just re-run it.

**Suppress someone** — always via the real mechanism, never a code skip-list:
```sql
INSERT INTO public.student_profiles (user_id, email_opt_out)
SELECT id, true FROM auth.users WHERE email = 'someone@example.com'
ON CONFLICT (user_id) DO UPDATE SET email_opt_out = true, updated_at = now();
```
Students self-serve the same thing via the unsubscribe link in every email (`/unsubscribe/[token]` → confirm button → `POST /api/unsubscribe/[token]`; GET never acts, because mailbox scanners prefetch links).

**Reading the outcome — two traps.**
1. **`sent=N` is NOT evidence of delivery.** A pre-existing GoDaddy DMARC (`p=quarantine`) means an auth failure lands in **spam silently** — no bounce, and `email_sends.status` still says `sent`. Check Resend → Logs, or ask a recipient.
2. **Watch bounces.** Bounce rate is what throttles or suspends a sending domain. `isUndeliverable()` blocks RFC-2606 reserved TLDs (leaked test fixtures live in `auth.users` — the roster is derived from it), but a real-but-dead address still bounces.

**Audit:** every attempt — sent OR failed — is one immutable `email_sends` row (own-row readable by the student; service-role written).
```sql
SELECT status, count(*), max(created_at) FROM public.email_sends GROUP BY status;
```

**Delivery is PROVEN, not assumed (2026-07-16):** the first campaign put **31/31 in the inbox** — Gmail reported **SPF PASS · DKIM PASS (`pyqvault.com`) · DMARC PASS**, delivered in ~1s via `ap-northeast-1.amazonses.com`. So the domain is healthy; if a future send lands in spam, suspect the **content**, not the DNS (see the auth-mail note below for a worked example).

**NOT the same thing as Supabase Auth SMTP** — see the next section. This is our app calling the Resend **API**; auth mail is sent by Supabase itself.

### Outbound email — the welcome (DAILY CRON, 2026-09-24)

**What it is:** "How PYQ Vault works" — the three-step loop for the student's exam — once per account EVER (`STUDENT_EDUCATION_SPEC.md`, migration 0117). `.github/workflows/welcome.yml` runs at **03:30 UTC (09:00 IST)**, the morning after a signup and clear of the 21:00 IST report and the 12:30 IST nudge. Same two extra repo secrets as the report (`RESEND_API_KEY`, `EMAIL_FROM`).

```sh
npm run email:welcome                              # DRY RUN — who would get it, and the skip histogram
npm run email:welcome -- --limit=3 --text          # print three rendered plain-text bodies
npm run email:welcome -- --sample-to=you@x.com     # one rendered sample to a reviewer, writes NO row
npm run email:welcome -- --report                  # recipients with any activity within 48 h of the send
```

**The first runs are a campaign, and that is deliberate.** Every account that has never been welcomed is a candidate — the first dry run picked **373 of 379** (6 opted out) — because the students who did not know the features existed are EXISTING accounts. Newest first, `--limit=100` per morning, so the backlog drains in about four days and today's signup is never behind July's. **Dry-run and read a few bodies before the schedule fires**; `--apply` lives only in the workflow file.

**One ever is a property of the table:** the dedupe key is `welcome:<userId>` with NO day, and `email_sends.dedupe_key` is UNIQUE, so a re-run can never mail anyone twice. The 24-hour quiet window after any other send is policy in `src/lib/email/welcome.ts`. A `--sample-to` writes no row precisely so it cannot burn the account's single key.

**Do not add "you haven't tried X" copy.** The template is content-led by rule; most recipients are the backlog and absence-led copy is the guilt trip the sibling app measured.

### Outbound email — click tracking (2026-09-27, migration 0122)

Every CTA in the mock report, the due nudge and the welcome goes through `https://www.pyqvault.com/api/e/<token>?to=<path>` (so does a browser notification's tap, whose token is on a `push_sends` row and writes `push_clicked` — 0128); the token is on the `email_sends` row (`click_token`) and a click writes one `email_clicked` row to `user_activity` for that student, then redirects. `npm run email:due-nudge -- --report` and `npm run email:welcome -- --report` print `clicked` beside their conversion: **clicked but no drill/activity after = the login wall** (the targets are sign-in gated and a phone reader is often signed out); **not clicked = deliverability or the copy** — check Resend's dashboard for bounces/spam before touching either. Opens are not recorded (no pixel), by choice. Resend's own click tracking stays OFF — turning it on would rewrite the links to Resend's domain and the click would leave our table.

### The due nudge email: STOPPED (owner, 2026-12-29)

The daily job sends the browser notification only. In the month to 29 Dec the email went out 840 times to 332 students with no clicks; 6 of 810 sends were followed by a drill within 24 hours; 52 bounced, mostly full inboxes. Resend's overall bounce rate was 5.1% (136 of 2,675), on the domain that also carries sign-up codes.

**To turn it back on:** first check where our mail lands in Gmail (`npm run email:due-nudge -- --sample-to=<address>`; it writes no row). Then add an `npm run email:due-nudge -- --apply --limit=30` step after the push step in `due-nudge.yml` with `RESEND_API_KEY` and `EMAIL_FROM`, put `continue-on-error: true` back on the push step, update `tests/due-nudge-workflow.test.ts`, put "practice reminders" back in `/privacy`, and re-add the daily budget above. Skip addresses that have bounced: nothing does that today.

**Readout, about 2027-01-12:** Resend's bounce rate (expected about 4.6%) and `drill_completed` a day, before and after.

### Browser push — the due-queue nudge (DAILY CRON, 2026-10-01, migration 0128)

A student who taps **Turn on** on the mock result page (or on `/account`) gets the due nudge as a browser notification (the only channel since 2026-12-29). Spec: [PUSH_SPEC.md](PUSH_SPEC.md). The cron (`.github/workflows/due-nudge.yml`) runs `npm run push:due-nudge -- --apply` FIRST, then the email; the email run skips every subscribed student (`has-push`) and both read each other's send log, so one-a-day holds across channels.

**Secrets — three, generated once with `npx web-push generate-vapid-keys`:** `VAPID_SUBJECT` (`mailto:` the owner), `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`. They live in `.env.local`. **The site build gets the PUBLIC key only** (`aws-prod.yml`; the result page and `/account` pass it to the browser as a prop; the server never sends). **GitHub repo secrets hold all three** (the cron sends). Without the public key in the build the ask card and the account card render nothing; until the GitHub secrets exist the push step fails loudly and the email step still runs.

**Rotating the keys invalidates every subscription** (a browser's subscription is bound to the public key) — every student would have to turn notifications on again. Do not rotate without a reason.

**Test it on a real browser:** turn notifications on at `/account`, then `npm run push:due-nudge -- --self-test=<your email>`. It sends a "PYQ Vault test" notification to every browser that account subscribed and writes NO `push_sends` row, so it cannot burn the day's nudge. Staff accounts can self-test; the real run never reaches staff. `-- --report` prints subscribed browsers, sends, taps and drills within 24 h.

**What is not seen:** delivery is confirmed to the browser, not display; a notification shown and dismissed leaves nothing. iPhone browsers cannot receive push unless the site is added to the Home Screen; the account card says so.

### Outbound email — the per-attempt mock report (DAILY CRON, 2026-09-20)

**This one is scheduled; the campaign above is not.** `.github/workflows/mock-report.yml` runs at **15:30 UTC (21:00 IST)** daily — after a full study day, batching a student's whole day into one evening email rather than interrupting them three times. GitHub queues schedules under load, so treat it as "around 21:00", not on the minute.

**It needs TWO repo secrets the six CI secrets do NOT include** — `RESEND_API_KEY` and `EMAIL_FROM` (Settings -> Secrets and variables -> Actions). Without them the job **fails loudly** rather than quietly mailing nobody. The campaign above reads the same two from `.env.local` because it is hand-run; this one runs on GitHub, so it needs them there as well.

```sh
npm run email:mock-report                          # DRY RUN — who is owed a report
npm run email:mock-report -- --lookback-hours=48   # exactly what the cron sees
npm run email:mock-report -- --sample-to=you@x.com # one rendered sample, writes NO row
npm run email:mock-report -- --apply               # send by hand (the cron does this for you)
```

**`--apply` lives in the workflow file and nowhere else**, so running this by hand to ask "who is owed a report?" can never send one as a side effect.

**Two bounds, and only one moves.** `SINCE` in the runner is the immovable forward-only floor (542 attempts predate the feature and none may ever be mailed about). `--lookback-hours=48` is the cron's narrower window so a nightly run does not re-read every attempt ever; `resolveCutoff` **clamps it to `SINCE`** — it can never widen. 48 rather than 24 so one missed run self-heals the next day.

**Re-running is safe and the backlog is bounded.** Every send writes a UNIQUE `dedupe_key` (`mock_report:<attemptId>`), so a second pass mails nobody twice; `--limit=25` caps one run if a multi-day outage lets a backlog build behind the window.

**Most finished attempts get NO email, by design.** `readReportCandidates` drops anything under `ENGAGEMENT_FLOOR` (20% of the paper answered) — on 2026-09-19 that was 6 of 9 attempts. A report on a paper somebody opened and walked away from is noise. Reports with nothing countable to say are skipped too (`hasFindings`).

```sql
-- what actually went out
SELECT status, count(*), max(created_at) FROM public.email_sends WHERE kind='mock_report' GROUP BY status;
```

### Supabase Auth SMTP (sign-up code / password reset code / invites)

Wired 2026-07-16. **Supabase → Authentication → Emails → SMTP Settings:** host `smtp.resend.com` · port 465 · username `resend` (literally, not an email) · password = a Resend API key · sender `noreply@pyqvault.com` / "PYQ Vault".

**Enabling SMTP does NOT lift the throttle** — that's a separate setting and the whole point of the exercise. **Authentication → Rate Limits → "Rate limit for sending emails"** is now **30/hour** (was Supabase's built-in 2/hour, which is dev-only). Both halves are required; check both when auth mail "sends" but nobody gets it.

**Email codes, not links (2026-11-29).** Email sign-up and password reset both send a 6-digit code ({{ .Token }}) that the student types on our page: `/signup` (and `/login` for an account that never typed it) and `/forgot-password`. Code: `src/lib/auth/emailCode.ts`. The two templates live in the repo, `scripts/auth/templates/`, with NO link (the stock `{{ .ConfirmationURL }}` points at supabase.co and Gmail filed it as phishing). Change them there, never in the dashboard, and apply with `npx tsx scripts/auth/apply-email-settings.ts` (dry run; `--apply` writes the templates, subjects and code length; `--confirm-email` also turns on "Confirm email"). `tests/auth-email-settings.test.ts` fails if a template loses the code or gains a link. Invite and magic-link templates still carry the stock link; nothing sends them today (teachers are created on /dashboard/members).

**"Confirm email" is ON** (was off until 2026-11-29: anyone could make an account on another person's address, and a later Google sign-in on that address was joined into it; 18 accounts were joined that way, most likely the same person). Turn it on only AFTER the code pages are live, or a new email account has nowhere to type its code. Supabase sends a new sign-up code at most once a minute per address (the page counts down), and every auth email counts toward the 30-an-hour auth limit and the shared 100-a-day Resend quota.

**Is the code arriving?** Supabase auth logs: `user_confirmation_requested` / `user_recovery_requested` with a ~2-3 s `duration` means SMTP took it. Then `select count(*) filter (where email_confirmed_at is null) from auth.users where raw_app_meta_data->>'provider'='email' and created_at > now()-interval '7 days'`: email sign-ups that never typed the code. A rising share there means the code email is landing in spam.

### Adding a new domain to sign-in (2026-10-30)

A domain that people sign in on must be listed in TWO places, or sign-in breaks there:
1. **Supabase → Authentication → URL Configuration → Redirect URLs:** `https://<domain>/api/auth/callback` (used by the redirect Google button and email links).
2. **Google Cloud Console** (project `lws-question-bank`) **→ Google Auth Platform → Clients → "PYQ Vault" → Authorized JavaScript origins:** `https://<domain>`. The Google button on /login and /signup and One Tap are drawn by Google and only work on listed origins. If the domain is missing, the button still draws but the click fails (`origin_mismatch`), and the redirect button does NOT step in, because it only shows when Google's button cannot be drawn. Takes 5 minutes to a few hours to start working.

The **redirect URIs** on that Google client are the Supabase callback (`wunvtnqlzjrkvolslbnm.supabase.co/auth/v1/callback`, `auth.pyqvault.com/auth/v1/callback`) and do not change per domain. Listed today: www, apex, intl (both places, 2026-10-30), the old `question-bank-sage.vercel.app` and localhost:3000.

### Refreshing item statistics (weekly, Monday)

How hard each bank question really is, and where a distractor outpulls the key. Spec:
[ITEM_STATS.md](ITEM_STATS.md). **THIS IS A TWO-REPO STEP** — the tracker has no endpoint to
pull from (it sits at 12/12 Vercel Hobby functions), so the contract is a JSON file, and no
single cron covers it.

```sh
# 1. nda-tracker — read-only, writes to neither database
cd ../nda-tracker && node item_stats.js --out=item-stats.json

# 2. PYQ Vault — ingest it, then roll up our own /mock responses
cd ../Question_Bank
npm run itemstats:ingest -- --file=../nda-tracker/item-stats.json          # dry run
npm run itemstats:ingest -- --file=../nda-tracker/item-stats.json --apply
npm run itemstats:rollup -- --apply
npm run itemstats:report                                                   # coverage + leads
```

Both writes are **idempotent** upserts keyed on (question, source, sitting), so a re-run is
safe and a half-finished run is fixed by running it again. Nothing here re-grades anything.

**Why weekly rather than on upload:** results arrive at roughly one exam a week, the numbers
are advisory rather than transactional, and with no endpoint on either side "after each
upload" is a human step regardless. The Monday `db:backup` slot is the anchor.

**What to look at afterwards:** `/dashboard/item-stats` (superadmin). The queue is ranked
**MARK ≠ KEY first** — the only unambiguous finding, meaning students were marked against a
different answer than the paper records — then keys nobody chose, then distractor ratios.
Everything below the first group is a **lead, not a verdict**: a distractor outpulls the key
when the key is wrong AND when the trap is well built, and measured on this corpus the trap is
the commoner case. Record what you conclude in `question_reviews` (migration 0074).

**If the ingest refuses the file** with a `grain` error, the tracker export was changed to pool
by question. It must stay one row per (question, exam record) — a pooled figure cannot be
un-pooled when a sitting turns out to be bad.

### Managing members (admins + teachers)

`/dashboard/members` is the admin UI as of 2026-05-26. Add new admins/teachers with name + email + password + role; reset passwords; change roles; remove members. Last-admin protection + self-protection prevent locking yourself out. The page is admin-only; teachers are redirected to /browse.

For one-off ops outside the UI (cron, scripted bulk reset, etc.), the helpers in `src/lib/members/admin.ts` are importable from any server-only context (they use `createSupabaseAdminClient()`). For purely manual SQL reset of a password without the UI:
```sql
update auth.users
set encrypted_password = crypt('new-password', gen_salt('bf'))
where email = 'admin@example.com';
```
Run in the Supabase SQL editor with the service role.

**An institute's first member is its admin (2026-12-29).** Whoever is assigned to an institute with no admin becomes its ADMIN, whatever role was picked (`roleForNewMember`); the dialogs say so. An institute's only member can be removed even as admin. The admin sets the name and logo its papers print at `/account#paper-header` (migration 0394).

**No daily paper limit for one account (migration 0378).** The 5-papers-a-day limit covers staff too. To lift it for a named account, add a row to `paper_limit_exempt` (service role): `insert into paper_limit_exempt (user_id, note) values ('<uuid>', '<who, why, date>');` and delete the row to put the limit back. Its downloads then skip the three daily-count tables; `export_events` still logs them, and the 200-questions-a-file and hourly request limits still apply. On the list since 2026-12-26: Siddharth Bhat (teacher).

**An institute's own Android app (2027-01-02).** Its name and logo on the phone, the same website inside. Steps in `scripts/institute-app/README.md`; the address bar goes only after the push that adds its line to `assetlinks.json`. The signing key is outside the repo (`~/.pyqvault-android/keys`): keep a copy off this laptop.

**Classes and homework (2026-12-30, migration 0396).** A teacher needs no branch: Account menu, My classes, make a batch, share its link. Homework (`/dashboard/homework`) is free for the student and never counts as a free test. A batch with no branch is seen only by its maker and the institute's admins, so file it under a branch when another teacher must see it.

### Flipping visibility on existing questions

The default for new rows is **PUBLIC** (since migration 0022). To take a batch PRIVATE (e.g., a paid-org-only release):
```sql
update questions
set visibility = 'PRIVATE'
where source_file = 'NDA_2024_paper.xlsx';
```
The reverse (flipping PRIVATE → PUBLIC) is rarely needed now since the default is PUBLIC, but the same shape with `set visibility = 'PUBLIC'` still works.

### Setting PYQ year/month/comment for a whole upload

Preferred path: open `/uploads/<jobId>` as the org admin, click **Edit** on the PYQ row, fill any of Year / Month / Comment, save. The PATCH covers all questions linked via `upload_job_id`. For a one-shot SQL backfill (e.g. tagging a batch that was uploaded before Phase A landed):
```sql
update questions
set pyq_year = 2025, pyq_month = 'May', pyq_note = 'Shift I'
where source_file = 'MHT_CET_2025_PCM.xlsx';
```
Use SQL only when you can't reach the upload via the UI (ambiguous `upload_job_id`) — otherwise the UI is auditable.

### Deleting a whole upload

`/uploads/<jobId>` → **Delete upload** removes every question linked via `upload_job_id` (cascades options + question_images via FK), then deletes the storage objects, then deletes the `upload_jobs` row. Pre-0013 questions have `upload_job_id = NULL` and are unreachable via this UI — delete those by `source_file` from SQL if needed:
```sql
delete from questions
where source_file = 'BAD_BATCH.xlsx' and upload_job_id is null;
```


### Gate cost — measured per stage (moved from CLAUDE.md 2026-09-16)

> **Since 2026-10-09 the hook runs NO build.** It picks `prepush:quick` or `prepush:quick:nonotes` (the notes:lint diff rule is the only rule left) and the push is built once, on GitHub, by `deploy.yml`, which does not deploy a failure. The local build had taken production down twice (10-04 and 10-09: a full notes prerender at ~3,700 requests a minute, then a cascade of re-run shared loads, then a wedged host until a restart). A build by hand is `npm run build` or `npm run gate prepush`; it still reads production, but now through `src/lib/supabase/buildFetch.ts` (10 requests in flight, 20 s deadline) with a 15 s failure memo on shared loads, so a slow database makes the build fail fast instead of taking the site down. **Do not run one casually, and never two back to back.** The paragraph below describes the hook as it was and keeps the measured stage costs.
>
> **Pre-push gate (as it stood until 2026-10-09).** `.githooks/pre-push` runs `npm run prepush` before any push — whose checks **mirror CI** (CI has run no build since 2026-10-04, so the build below is the only pre-deploy one besides Vercel's own): typecheck → lint → **docs:budget** → notes:lint → notes:latex → **test** (vs the dedicated TEST project) → build (single source of truth: the `prepush` script). So a green pre-push means a green CI. **test:prod-contract left this chain 2026-08-31** — it runs on a daily schedule instead (see the Commands note above). Widened 2026-06-02 from the old build-only chain after a broken test passed pre-push and only failed in CI (it didn't run `npm test`). **The BUILD step is conditional since 2026-08-05** — the hook diffs the pushed range and runs `prepush:quick` (no build) when nothing `next build` reads changed, `prepush` otherwise. 78 of 145 pushes in the preceding 30 days were data/docs-only, and each was building 689 pages twice (here + CI) for ~25 MB of egress apiece. The rule is an **allowlist of SKIPS** (`*.md`, `tests/`, `scripts/`, `supabase/`, `generated-papers/`) so an unrecognised path BUILDS — it can only ever be too cautious. Pure core `scripts/lib/needsBuild.ts` (spec `tests/needs-build.test.ts`), CLI `scripts/needs-build.ts`. **Since 2026-10-04 a local build prerenders one notes subtopic page per chapter** (`src/lib/notes/prerender.ts`; all of them when the push changes notes, and always on Vercel) **and runs 2 pages at a time** (`next.config.mjs`) — two back-to-back local builds took the production database down that day. **Cost — MEASURED 2026-08-09, per stage, two runs (the old "~3–4 min with a build, ~1–2 min without" was wrong by 3–5× and is corrected here): ~12–17 min with a build, ~8 min without.** typecheck 20-24s · lint 9-11s · **notes:lint 69-76s** (named like a static check, but it validates the editorial modules against the LIVE DB) · notes:latex 7-8s · **test 5m32s-5m47s** · test:prod-contract 36s · **build 3m52s-8m49s**. Two things the measurement settled: the test stage is NOT a cold free-tier project waking up (it is the same to within 15 s on a warm second run) — **it is `maxForks: 2` applied globally to all 244 test files when only 82 touch a database**; and the BUILD is the volatile stage, swinging 2.3× on identical code because it prerenders ~317 pages against production and inherits whatever that database is doing. Activated by the `prepare` script (`git config core.hooksPath .githooks`) on `npm install`. `.gitattributes` pins LF on `.githooks/*` so the shebang resolves on Linux/WSL contributors. Escape hatch for WIP pushes: `git push --no-verify` — don't reach for it unless you know why.

> **Re-measured 2026-09-21 (12 cores, warm caches) — and two stages changed.** typecheck 9 s · lint 4 s · docs:budget 1 s · notes:latex 2 s · **notes:lint 91 s** (it grows with the bank) · **test 147 s at `maxForks: 5`** (was 317 s at 2; measured 2/4/6/8 → 317/194/120 s green, 8 fails) · build 4-9 min unchanged. The static checks are **16 s** of the gate. Two changes: (1) the fork cap is 5 — its old "ONE shared prod project" rationale predated the test-project split; the real walls are Supabase Auth's `/auth/v1/token` limit (**150 per 5 min PER IP**, shared by a gate re-run a minute after a red one) and test-project contention. A rate-limited sign-in used to surface as a fake `42501` RLS failure because 41 sign-ins discarded the error — `mustSignIn` now throws with the reason, so read the FIRST error, not the RLS one. (2) **notes:lint is conditional** — the hook picks one of four `prepush*` scripts (build × notes:lint) via `scripts/needs-build.ts` + `scripts/needs-notes-lint.ts`; CI mirrors both. A push touching nothing under `src/app/notes`, `src/lib/notes`, the lint, `supabase/` or deps skips it; run it by hand after an ingest or taxonomy rename, which no diff can see. Typical no-build push: **~2m45s** (was ~7 min). Runs at 5 forks, spaced 5 min apart: #1 146.7 s · #2 130.1 s, both green.

> **notes:lint re-measured 2026-10-26: ~40 s (about 10 s of it loading the registry).** It had grown to ~30 min locally, and it never once finished in the daily prod-contract job (cancelled at the 25-minute limit every day from 2026-10-05, the day it joined): it awaited ~6 lookups per subtopic note in turn, and the registry had reached 2,220 notes (484 chapters). It now reads each table in bulk (`src/lib/notes/lintNotes.ts`: `.in()` chunked at 200, every read paged past 1,000 rows, ~90 requests in all), and `tests/notes-lint-batch.test.ts` fails if the request count grows with the number of notes. A database error now stops the run (exit 2) instead of reading as "not found".

> **CI gate.** `.github/workflows/ci.yml` runs the gate's checks (typecheck → lint → `notes:lint` → `notes:latex` → `npm test`) on every push to `main` + every PR, **with no build since 2026-10-04**: Vercel runs the same `next build` on the same commit and does not deploy a failure, and CI + Vercel building at once doubled the production-database load after every push. Checkout uses **`fetch-depth: 0`** for the conditional notes:lint rule — without the base commit it fails safe to "run". The local pre-push hook now runs this same chain (see Pre-push gate above), so CI is a backstop rather than the first place these checks run — it still matters because it runs on a clean checkout with repo secrets even if someone `--no-verify`s. Requires SIX repo secrets: the prod trio (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — notes:lint) **plus the test-project trio (`TEST_SUPABASE_URL`, `TEST_SUPABASE_ANON_KEY`, `TEST_SUPABASE_SERVICE_ROLE_KEY`) — since 2026-08-06 `npm test` refuses to write fixtures against prod, so CI's test step FAILS until these exist.** Vercel still owns deploys; CI is the correctness gate.
