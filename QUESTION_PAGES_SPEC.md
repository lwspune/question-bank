# One page per question: analysis and pilot plan

Written 2026-12-01. **Owner decision the same day: build a pilot, but only AFTER the Cloudflare move ([CLOUDFLARE_MOVE_SPEC.md](CLOUDFLARE_MOVE_SPEC.md)). The move is the priority.** Later that day the owner asked to start the pilot now, on Vercel ("lets do pilot of per question page"); the page is a plain Next.js route, so it moves with the site.

**Built 2026-12-01 (branch `feat/question-pages`, migration 0305), owner's choices:** all ~14,900 pages at once (JEE Mains 10,045 · MH HSC 12 board 2,131 · SSC CGL 2025 2,743, PUBLIC pyq with a solution of 150+ characters, not cancelled); Bing first (googlebot-only noindex, `GOOGLE_INDEXES_QUESTION_PAGES` in `src/lib/questionPages/pilot.ts`); SSC CGL slice = 2025. Route `src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/[questionSlug]/`, pure core + loader `src/lib/questionPages/`, Bing-only sitemap `/questions-sitemap.xml` (`npm run seo:indexnow -- --sitemap=/questions-sitemap.xml --apply` sends it). Growth experiment `question-pages`. **Second round, same day (owner: "we agreed many point... build all"):** migrations 0304 + 0305 + 0306 applied to production (0306 by psql). Added: subtopic weightage (the chapter's marks a paper split by the subtopic's share of the chapter's past-year questions, 10+ only), "Most students who miss this pick B" (`question_wrong_picks`, 0306: mock picks + bank/board/drill `answer_wrong` rows with `chose`, 5+ wrong picks, the top option at least half of them and 1.5x the next), "Q14 of the <paper>" with Read the full paper + Take it as a timed mock, and a folded "More questions with full solutions" list on each pilot chapter page (SSC CGL chapter pages had linked 0 of the 2025 pilot questions). Still not on the page: wrong-option reasons (section 8, no data yet).

**Common-traps fallback: launch read FAILED, switched off (`CONCEPT_TRAPS_ON = false` in `src/lib/questionPages/query.ts`).** 2026-12-01, 50 random pilot questions with tagged concepts (`npx tsx scripts/question-pages/traps-sample.ts 50`, seed 0.42): 83 traps shown, **29 miss their question (35%)**, 22 of 50 questions show at least one. A tag points at a whole concept and a concept's traps are about the concept in general (a pendulum-on-a-planet question got the height-above-Earth and lift traps; an antonym of "cacophony" got "fulsome" and "demur"). The rule was 10% or fewer, so the next step is the per-question "does this trap apply?" check before it can be switched on.

**Section 8, wrong-option reasons (owner, 2026-12-01), runs on its own clock:** the DATA work may start now, alongside the move; the code (table, surfaces) comes later, after a plan and the owner's OK.

## 1. Where the idea came from

PYQBox (pyqbox.com, domain registered 2026-08-16, AdSense-funded, nothing for sale) puts every past-year question on its own indexable page, for example `/jee/main/physics/semiconductors/identify-the-logic-operation-performed-by-the-given-8b5c6cd8/`. Each page:

- is titled with the stem and the sitting ("Identify the logic operation performed by the given circuit | JEE Main 2022 (25 Jun Shift 2) PYQ");
- carries schema.org `Quiz`, `Question`, `Answer` and `BreadcrumbList` data;
- shows the options, the answer and the solution behind one "Show answer & solution" tap, with no sign-in.

Its sitemaps list about 25,000 such URLs (JEE ~15,800, NEET ~5,300, SSC ~2,600, GATE ~1,100, IAT ~600) of the 94,900 questions it claims. It is on our competitors watch list (`src/lib/competitors/watchList.ts`).

We index chapters (`/questions/<exam>/<subject>/<chapter>`, 50 questions a page, `LANDING_PAGE_SIZE` in `src/lib/questions/landing.ts`), papers (`/question-papers`, `/mock/.../paper`) and notes. **No URL of ours is about one question.** The questions past the first 50 of a chapter are on `/browse` only, and robots.txt blocks `/browse?` for every crawler.

## 2. First assessment, and why it changed

The first answer (same day) was **defer**. It reasoned from Google:

- Google had indexed about 1.38K of our pages, with 6,435 discovered but not indexed (GSC, 2026-11-29). Adding tens of thousands of URLs would mostly join that queue.
- We had just taken 1,418 thin Learn lesson pages out of the index during the November core update. Mass question pages could look like the same thing at a larger scale (Google's scaled-content policy).
- Uncached renders cost money on Vercel and load the database.
- Showing every answer openly could undercut the signed-out answer limit.

The owner pushed back on three points. Two of them hold, and the defer answer was weighted toward the wrong channel:

> Our main channel is ChatGPT, and students paste exact questions into ChatGPT. We are moving to Cloudflare, so cost should drop. And one page per question is a slow, costly way to collect answers, so it barely touches the answer limit.

## 3. Evidence (measured 2026-12-01)

### Where ChatGPT sends signups today

`student_profiles` created in the 28 days to 2026-12-01 with `acq_source` like `chatgpt`, grouped by the first path segment of `acq_landing`:

| Landing | Signups |
|---|---|
| `/questions/<exam>/<subject>/<chapter>` | **897** (all but 8 of the `/questions` rows) |
| `/notes` | 121 |
| `/mock` | 115 (57 of them paper pages) |
| `/question-papers` | 110 |
| `/exams` | 65 |
| `/board` | 63 |
| everything else | under 15 each |

About 1,430 ChatGPT signups in total. **Chapter pages are already what ChatGPT links to most (63%).**

By exam, the `/questions` landings were: MH HSC 12 223 (46 distinct pages), SSC CGL 134 (47), CBSE 12 83 (32), MPSC Group B & C 72 (12), JEE Mains 55 (32), MHT-CET 42 (23), SSC CGL Tier II 37, MH SSC 10 35, CDS 34, RRB NTPC 28.

**What the pattern says:**

- Not one of the 897 landing URLs carried a query string or an anchor, so ChatGPT links the chapter, never a question in it.
- Many signups land on few pages (223 on 46). That fits TOPIC searches ("HSC Matrices PYQs"), not pasted questions, which would spread over thousands of pages.
- So the "student pastes the exact question" search is a pool **we do not compete for at all today**: no page of ours is a close match for one stem. How big that pool is cannot be measured from here. Only a pilot will show it.

### Other facts used

- OAI-SearchBot was already our busiest single crawler: about 9,600 requests a day (Vercel Firewall, recorded in `src/app/robots.ts`, 2026-09-29). We allow OpenAI's search crawlers by name; GPTBot (training) falls under the wildcard.
- Clarity, 11 Oct (`chatgpt-vs-google` in `src/lib/growth/insights.ts`): ChatGPT visitors are one-question visitors. 53% left after one page (Google 35%), and 34% opened an answer (Google 24%).
- A web search for that JEE stem returned Cracku, Competishun, Allen (`allen.in/dn/qna/<id>`, one page per question) and Careers360. PYQBox did not appear, even for a `site:pyqbox.com` search. The search tool was not Google, so this is weak evidence, but the incumbents already hold exact-question searches with one page each.
- We already ping Bing through IndexNow (`src/lib/seo/indexnow.ts`). ChatGPT search leans partly on Bing's index. That is our understanding, not something measured here.

### The pilot's pool

PUBLIC questions with a solution of 150+ characters (a rough stand-in for "has a worked solution"):

| Exam | Kind | PUBLIC | With a solution |
|---|---|---|---|
| Maharashtra HSC Class 12 | pyq (board papers) | 2,240 | 2,131 |
| Maharashtra HSC Class 12 | practice (textbook exercises) | 4,735 | 4,553 |
| SSC CGL | pyq | 11,234 | 8,371 |

Textbook exercises matter here too: students paste homework questions into ChatGPT at least as often as past-paper questions.

## 4. The owner's three points, answered

**1. Would it bring extra ChatGPT traffic? Probably yes; how much is unknown.**
When ChatGPT does search for a pasted question, a page whose title and heading ARE that stem is the closest match there can be. That is why Allen, Cracku and Competishun each built one. The unknown is how often ChatGPT searches at all: for a plain maths or physics MCQ it often just solves it. It is likelier to search when the question cites a paper or a figure, or when the student asks for the source. Visitors who do arrive would be the one-question visitors Clarity already shows us, and a question page gives them exactly that one thing.

**2. Cloudflare cuts the cost: agreed, with one condition.**
On Workers a cached page costs close to nothing (no bandwidth charge, cheap requests, CPU billed only while working). The condition is a working edge or R2 page cache. CLOUDFLARE_MOVE_SPEC.md Phase 6 proves it; until then every crawler fetch is a render plus a database read, and OAI-SearchBot alone makes about 9,600 requests a day today. At pilot size (a few thousand pages) cost would not matter even on Vercel, so cost alone was never a reason to wait. The owner chose to wait because the move comes first.

**3. The answer limit: agreed.**
Collecting answers one page at a time is slow and costly, so it is no real threat to the signed-out limit. That limit (the reveal wall, cut from 10 to 5) is aimed at students practising many questions in `/browse`. A wall in front of a ChatGPT visitor's one answer only makes them leave. Show the answer and the full solution openly, and make the next step "practise the next 10 in this chapter", where the normal limits apply.

## 5. The risk that remains, and how to handle it

**Google quality.** Large numbers of near-empty pages can pull down how Google rates the whole site, and recovery takes months. Handle it with substance and a slow start:

- **Only questions with a worked solution get a page.** The Learn lessons were thin at about 40 words. A page with stem, figure, options, worked solution, the sitting, the repeat line ("asked again in ...") and "n% got this right" is real content.
- **Start with Bing.** Keep the pilot out of the Google sitemap at first, ping it to Bing through IndexNow, and let OAI-SearchBot find it through chapter-page links. Add it to the Google sitemap only when the pilot looks healthy.
- **Watch Google's verdict.** Read GSC indexing for the pilot pages, and the site-wide indexed count, every week.

**Duplicate text.** The stem would appear on the chapter page and the question page. That is normal for a list page and a detail page. The question page is the canonical home of the question, and the chapter page links to it.

**Crawl load.** Covered by the edge cache (point 2). The `/browse?` disallow stays.

## 6. Pilot sketch (to become a plan after the move)

- **Questions (owner, 2026-12-01):** Maharashtra HSC Class 12 board PYQs with a solution (2,131), one slice of SSC CGL (one year of shifts), **and JEE Mains** (10,045 with a solution: the largest pool, 65% of it in repeat groups). Optionally the HSC textbook exercises later, to test the homework-paste pool on its own.
- **Page (owner's list, 2026-12-01).** Every part comes from data we already hold. A part with no data for that question is left out, never filled with a guess ("no wrong suggestions"). Coverage measured 2026-12-01 on the pilot pool:

  | Part | Source | HSC 12 (2,131) | SSC CGL (8,371) | JEE Mains (10,045) |
  |---|---|---|---|---|
  | Stem (the page heading), figure, options, answer, full worked solution, all shown openly | `questions` + options | all | all | all |
  | Exam, year, shift, question number | `pyq_note`, `question_number`, through `publicPyqNote` | all | all | all |
  | "Asked n times" | repeat groups (0216) through `repeatLine.ts`, the same wording as the card's repeat line | 1,460 | 4,428 | 6,479 |
  | "n% students got this right" | `question_answer_tally` (0304); hidden under 5 answers | few* | few* | few* |
  | Same question in other exams | `exam_twins` only (today: NDA Maths and the boards) | 147 | 0 | 0 |
  | Similar questions below | members of the repeat group, linking to their own pages; with no group, "More from this subtopic", labelled that way | as "asked n times" | | |
  | Chapter weightage | `marksPerPaper` (`lib/guide/marks.ts`): "about X marks a paper (Y%)", over the exam's own sittings; board exams use each question's printed marks | all | all | all |
  | Subtopic weightage | the same, **only when the subtopic has 10+ questions** (owner, 2026-12-01); below that, name and link the subtopic only | | | |
  | Why each wrong option is tempting (owner, 2026-12-01) | the per-option reasons of section 8; plus "Most students who miss this pick B" once 5+ wrong picks agree | built over time (section 8) | | |
  | Fallback: common traps | only when section 8 has no reasons for the question: the `traps` of its tagged concept(s) (`question_concept_tags`), at most 2, linking to that notes concept. **Launch condition:** read 50 random pilot pages; ship if 10% or fewer traps miss their question, else run a per-question "does this trap apply?" check first | 1,662 tagged | 7,899 | 9,588 |

  \*Mock answers alone reach 5 on 38 / 76 / 94 of these. 0304's pooled count (bank, board, drill, circles) is higher, but most pages will start without the line.

  **Not built for the page:** vector "similar" search (`embeddings` has 0 rows, and an unchecked look-alike list breaks "no wrong suggestions"); a per-option split (0304 chose a plain %); view counts; comments.

  **Also on the page:** "Q14 of the March 2025 paper" with links to the paper and to it as a timed mock, plus previous / next question in that paper; "Practise 10 like this" into `/browse` (normal limits there); V's "Ask V" (and a V `NAV_FACTS` line for the new page); a small "Report an error" (existing question reports). A question carried by two exams gets one canonical page.

  **Mockup, OK'd by the owner 2026-12-01:** https://claude.ai/artifact/NBy6f7tQJpAHLKQYe8pBni (JEE Main 31 Jan 2024 Q94, real bank data; its three wrong-option reasons were written for the mockup). Layout as drawn: answer open at the top; "18% got this right" and "Most who miss it pick D" under the options; solution; a "Why students pick the wrong options" card (most-picked first); Practise 10 / Ask V; paper navigation (previous / next question, full paper, take it as a mock); report link. Side panel on desktop, below the main column on a phone: chapter and subtopic weightage, similar questions. In `/browse` after a wrong answer, only the chosen option's reason shows, in a "Why D is tempting" box above the solution button. The reasons card and that box depend on section 8, which was parked on 2026-12-02, so neither was built. "Most who miss it pick D" was built (wrong-pick counts, migration 0306, and the common-trap line).
- **URL:** under the chapter, for example `/questions/<exam>/<subject>/<chapter>/<short-stem-slug>-<id-prefix>`. The id prefix keeps the URL stable when a stem is corrected.
- **Structured data:** `Quiz` / `Question` / `Answer` and breadcrumbs, as PYQBox and Allen do.
- **How crawlers find it:** each question on its chapter page links to its own page; a separate sitemap shard; an IndexNow ping on publish.
- **Caching:** built on first visit and kept (never prerendered at build; a build that reads production has taken the database down twice), refreshed when the question is edited.
- **Measure for 4 weeks:**
  - ChatGPT signups whose `acq_landing` is a question page, against chapter-page landings for the same exams (baseline above: MH HSC 12 223, SSC CGL 134 in 28 days);
  - OAI-SearchBot and Bingbot fetches of pilot pages (Cloudflare logs);
  - the indexed share of the pilot in Bing Webmaster Tools, and later GSC.
- **Success rule (proposal, the owner sets it):** roll out to every exam if pilot pages bring 30+ ChatGPT signups in 4 weeks and Google's indexed count for the site does not fall; drop it under 10.

## 7. Re-measuring the baseline

Landing split (change the interval as needed):

```sql
select split_part(split_part(coalesce(acq_landing,'(none)'),'?',1),'/',2) as section, count(*) n
from student_profiles
where created_at > now() - interval '28 days' and acq_source ilike '%chatgpt%'
group by 1 order by 2 desc;
```

Per exam, with distinct pages:

```sql
select split_part(a,'/',3) exam, count(*) n, count(distinct split_part(a,'?',1)) distinct_pages
from (select acq_landing a from student_profiles
      where created_at > now() - interval '28 days' and acq_source ilike '%chatgpt%'
        and acq_landing like '/questions/%') l
group by 1 order by 2 desc;
```

Staff accounts were not excluded in these counts. Exclude them (`platform_admins`, `org_members`) when the readout needs to be exact.

## 8. Wrong-option reasons: why a student picks each wrong option

**Status: PARKED by the owner on 2026-12-02** ("finish this and park the rest; not sure about the value add"), after 734 questions (2,202 rows) in `scripts/option-reasons/batches/`. Nothing is in the database and no page shows them. The plan below is kept for if it is picked up again.

**Owner decision, 2026-12-01:** build, for every MCQ, a short reason for each WRONG option: the mistake or confusion that leads a student to it. This is a data asset built over months, and the owner sees it as our moat. Concept traps (section 6) are only the fallback while a question has no reasons. **Data work may start now, alongside the Cloudflare move; coding comes later**, after a plan and the owner's OK.

### 8.1 Why it is hard to copy

A question, its answer and its solution can be scraped (PYQBox, Allen) or solved by ChatGPT. Two things here cannot be copied:

1. **Each reason is checked against the key.** For a numerical question, "this mistake gives exactly B" can be recomputed.
2. **Our own pick data.** Every wrong pick is recorded: mocks in `attempt_answers.selected_label`, bank/board/drill in `user_activity` (`kind='answer_wrong'`, `metadata.chose`). Measured 2026-12-01: **39,014 wrong picks over 17,500 questions; 1,742 questions have 5+; the top 5,000 questions carry 61% of all wrong picks.** So we can say "most students who miss this pick B" only where it is true, and spend the work where students actually go wrong.

### 8.2 Where students see it

1. **First surface (owner, 2026-12-01): right after a wrong answer in `/browse` and drill.** "You picked B. Students who pick B usually ..." This is immediate feedback on the exact mistake (engagement gate: immediate feedback, deliberate practice). It does not wait for question pages or the move.
2. **The question page:** the reason for every wrong option, after the solution (section 6).
3. Later: mock review, and V (which can quote the reason for the option the student chose).

Never during a running mock. A question with no reasons shows nothing new on the answer surfaces; on the question page it falls back to concept traps.

### 8.3 Data model (sketch, to become a migration in the coding plan)

A new table, one row per (question, wrong option), separate from `options` (the `exam_twins` pattern: provenance and review run on each row):

- `question_id`, `option_label`;
- `reason` (the student-facing sentence) or **`no_common_reason = true`** (filler option: nothing is shown);
- `mistake_kind`: calculation slip · sign or units · misread the question · partial answer (stopped one step early) · mixed-up fact or term · rule misapplied · other;
- `checked_how` (recomputed · fact checked · both passes agreed · settled by hand), `review_run`, `created_at`;
- **`content_hash` of the question when the reason was written.** If the question is later corrected, the hashes differ and the reason hides until it is re-checked.

Database rules: the label must be a WRONG option of that question (trigger, like `exam_twins_guard`); a length cap; the 0280 method-notes CHECK (no "verified by", no "the solver"); service-role writes only; read only where the question is PUBLIC. Numeric and written questions have no options and are out of scope (numeric could later get "common wrong numbers").

**Until the table exists**, settled batches are committed as data files, `scripts/option-reasons/batches/<batch>.json`, one entry per (question_id, label, content_hash, reason | no_common_reason, mistake_kind, checked_how). The later commit script loads them, so nothing settled is lost and nothing is re-done.

### 8.4 Writing rules

- **Never invent a reason.** If no real mistake or confusion leads to the option, record `no_common_reason`. A plausible story that is wrong is worse than nothing ("no wrong suggestions").
- Simple English, one or two sentences, about 200 characters at most. Name the mistake, not the student: "Forgetting to square the 2 gives 6, which is B."
- No method notes, no em dashes, LaTeX only inside `\( \)`.
- The pick-share line ("Most students who miss this pick B") only at 5+ wrong picks, and only when one option has clearly the most.

### 8.5 How reasons are written and checked

- **Agents may be used (owner, 2026-12-01)**, the way ingestion uses them: at most 3 running at once; each takes one slice and writes a DRAFT file; agents never write to the database or touch git, and the checker never sees the writer's draft.
- **Two blind passes.** A writer drafts a reason per wrong option; a checker, working blind, decides independently which mistake leads to each option. The main session compares the two, settles every disagreement and spot-checks agreed rows, as with `exam_twins`.
- **Check by subject:**
  - Maths, Physics, Chemistry numericals: the named mistake must REPRODUCE that option. Recompute it; if it does not land exactly on the option, the reason fails.
  - GK, Biology, Polity, Geography, English: the reason states what the wrong option really is or what it is confused with, checked as a fact.
- **Key audit as a side effect.** Explaining why each option is wrong re-checks the key. A wrong key found is fixed in place with the lane's hash builder; anything unsure goes to `scripts/visuals/NEEDS_OWNER.md`.

### 8.6 Order of work

1. **Calibration batch:** the ~200 most-missed questions (query below), across subjects. The owner reads about 30 and sets tone, length and the quality bar. Measure: writer/checker agreement, the share of `no_common_reason`, wrong keys found, and questions an hour, so the rest can be sized.
2. **By real wrong picks:** the 1,742 questions with 5+ wrong picks, then down the list (top 5,000 = 61% of wrong picks).
3. **The question-page pilot pool:** JEE Mains, MH HSC 12 board PYQs, the SSC CGL slice.
4. Then the rest of the bank, exam by exam, by traffic.

**Status: PARKED after batch 4 (owner, 2026-12-02: "finish this and park the rest; not sure about the value add").** Four batches of the most-missed questions are settled in `scripts/option-reasons/batches/` (calibration-1, batch-2, batch-3, batch-4): 734 questions, 2,202 rows (1,758 reasons, 444 `no_common_reason`). Writer/checker agreement ran 68-91% a slice, and nearly every disagreement was the same slip under another label. 66 questions were held out on a key doubt or a defect as printed; the list went to the owner on 2026-12-02 and no key was changed. **Nothing is in the database and no page shows a reason:** the table (8.3) and the surfaces (8.2) are not built. A cheaper lane, one writer plus a verifier that flags only bad rows, is written (`VERIFY_BRIEF.md`, `settle.ts --mode=verified`) but was never run. Before restarting, decide the value first: ship batch 1-4's reasons on `/browse` and the question pages, and read 8.7 on them.

### 8.7 How to know it works (for the coding plan)

On the `/browse` and drill surface: among students shown a reason, the miss rate when they meet the same question or the same concept again within 14 days, against a matched control (the method of the `repeat-line` experiment). Register it in `src/lib/growth/registry.ts` when it ships.

### 8.8 Picking the questions

Most-missed questions, both pick sources (re-run before each batch; restrict to PUBLIC MCQs when building it):

```sql
with picks as (
  select aa.question_id qid, aa.selected_label lab from attempt_answers aa
   join options o on o.question_id = aa.question_id and o.label::text = aa.selected_label and not o.is_correct
  union all
  select ua.ref_id::uuid, ua.metadata->>'chose' from user_activity ua
   where ua.kind = 'answer_wrong' and ua.metadata ? 'chose')
select qid, count(*) wrong_picks, mode() within group (order by lab) top_wrong
from picks group by qid order by wrong_picks desc limit 200;
```

Staff picks are included; exclude `platform_admins` and `org_members` users when the counts must be exact.

## 9. Rollout to every exam (owner, 2026-12-15)

**Decision.** Before the 28-day readout, the owner chose to roll the pages out to every exam: ChatGPT and Bing take weeks to pick a page up (pilot visitors from outside, ChatGPT 29 in the 9 days to 12-11 then 33 in the next 7; Bing 28 then 58), so pages built after the readout would mature after the February boards and the April entrance exams. The readout still runs on the pilot exams and now decides whether the pages stay (`question-pages` in `src/lib/growth/registry.ts`). Cost sized the same day: roughly $2-5 a month for wave 1 and $8-15 for all of it, almost all from re-rendering a page after a deploy when a crawler comes back; pages are never built at build time.

**State on 2026-12-15.** 2 signups had landed on a question page (of 3,031 since 12-02), both of them first-time visitors who then signed up at a wall elsewhere. About 109 people a week arrived on a question page from outside (Bing 58, ChatGPT 33). Bing had indexed about 10,700 of the 14,761 pilot pages (73%).

**Waves** (`QUESTION_PAGE_WAVES` and `QUESTION_PAGES_LIVE_WAVE` in `src/lib/questionPages/pilot.ts`; raise the constant by one to release the next wave):

| Wave | Exams | Pages (12-15) | Their exams |
|---|---|---|---|
| 0 | the pilot: JEE Mains, MH HSC 12, SSC CGL 2025 | 14,919 | |
| 1 | CBSE 12 and 10, MH SSC 10, UP Board 12 and 10, eleven other state boards, MH Scholarship (20 exams) | 22,650 | from 8 Feb 2027 |
| 2 | the entrance exams: MHT-CET, NDA, CDS, NEET, JEE Advanced, CUET, the state CETs, IPMAT, CLAT, AILET, the defence schools and the rest (34) | 38,105 | mostly April-May |
| 3 | the government-job exams: SSC (and SSC CGL's other years), RRB NTPC, UPSC, CAPF, RPSC, UGC NET, CTET, AFCAT, every MPSC exam (21) | 33,002 | no single peak |

**Left out** (`QUESTION_PAGES_EXCLUDED`): ICSE and ISC (the copyright hold on CISCE papers), IMAT and ENEM (on intl.pyqvault.com, which has no question-page sitemap), and the exams with no past-year questions. Every registry exam must be in a wave or this list: `tests/question-pages.test.ts` fails for a new exam until it is.

**Pages are English only.** UP Board (Hindi by default), RPSC and the MPSC exams get the English row's page (owner, 2026-12-15); a page per language is a later project.

**Sitemap.** `/questions-sitemap.xml` is now an index of one file per live exam, `/questions-sitemap/<exam>.xml` (one file may hold 50,000 URLs; the rollout is ~108,600). Bing keeps the address it already has; an exam not yet live is a 404 there.

**Releasing a wave.**
1. `npm run qpages:wave-check -- --wave=<n>` (needs only the public anon key): samples 10 questions per exam the wave adds and flags broken maths, an MCQ without exactly one right option, a missing figure or passage and audit:text's defects, then prints stems and solutions to read. Fix a real defect in place, or hold the exam back. Wave 1 on 2026-12-15: 0 of 180 sampled flagged.
2. Raise `QUESTION_PAGES_LIVE_WAVE`, test, merge, push.
3. After the deploy: open `/questions-sitemap.xml` and one new exam's file; send the wave to IndexNow exam by exam (`npm run seo:indexnow -- --sitemap=/questions-sitemap/<exam>.xml --apply`), never all at once (a crawl burst is the risk, not the bill); the next day read `npm run db:health` and the AWS cost email.
4. Weekly: signups and outside visitors landing on question pages, per exam (the queries in section 7, five path segments).

## 10. Try first and Next question (owner, 2026-12-24)

**Why.** In the 7 days to 2026-12-23, 318 visits started on a question page from outside (Bing 158, ChatGPT 110) and 7 in 10 left after that page. Of the 92 who stayed, 51 went to another question page. Signups that started on one: 4 since 2026-12-01 (3 ChatGPT, 1 Bing). About two thirds of those visits were written questions (205 of ~322). The page opened with the right option green, so there was nothing to do.

**What changed.**
- Options are buttons; a tap shows right or wrong, then the solution, the facts and the traps. Written and numeric questions say "Try it yourself first" with Show model answer / Show answer; an MCQ also offers Show solution. The hint is the card's Hint button.
- Step by step opens after the answer where `stepsEligible` (it renders a placeholder on the server, so the server HTML keeps the plain solution and the steps version mounts only after the tap).
- Free answers (owner: "landing page free, rest count"): the page a visitor arrived on from outside always answers (`lib/questionPages/freeLanding.ts`: the loaded page is this one and the referrer is not us); a page reached inside the site uses the bank's meter, surface `bank` (owner: no new surface, which would have meant five database changes).
- Next question: the page's one filled button, under the answer. The next page of the same topic, then the chapter, in one fixed order per chapter so following it never loops (`lib/questionPages/nextQuestion.ts`). The paper's own links became "Previous / Next in this paper". Practise more like this is outlined.

**Search.** Everything (options, hint, the "Answer" mark, solution, facts) is in the server HTML, hidden until the tap; JSON-LD unchanged. The redesign HTML diff on four pages (JEE MCQ and numeric, HSC and CBSE 10 written) removed nothing; it added Hint, the try-first line, Show answer and the Next question link.

**Readout** (experiment `question-page-try`, 21 days, `scripts/growth/question-page-try-readout.sql`): keep if 40%+ of visits starting on a question page from outside go on to a second page (29% before) and outside arrivals do not fall. Owner chose to ship before the `question-pages` readout of 2026-12-29, so that readout reads the try-first page from the push on.
