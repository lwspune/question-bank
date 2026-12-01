# One page per question: analysis and pilot plan

Written 2026-12-01. **Owner decision the same day: build a pilot, but only AFTER the Cloudflare move ([CLOUDFLARE_MOVE_SPEC.md](CLOUDFLARE_MOVE_SPEC.md)). The move is the priority.** Nothing here has been built. When the move is done, turn section 6 into a full plan (route, data, tests, success rule) and get the owner's OK before writing code.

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
  | Common traps (proposed, awaiting the owner's OK) | the `traps` of the concept(s) the question is tagged with (`question_concept_tags`), at most 2, linking to that notes concept | 1,662 tagged | 7,899 | 9,588 |

  \*Mock answers alone reach 5 on 38 / 76 / 94 of these. 0304's pooled count (bank, board, drill, circles) is higher, but most pages will start without the line.

  **Not built for the page:** vector "similar" search (`embeddings` has 0 rows, and an unchecked look-alike list breaks "no wrong suggestions"); a per-option split (0304 chose a plain %); view counts; comments.

  **Also on the page:** "Q14 of the March 2025 paper" with links to the paper and to it as a timed mock, plus previous / next question in that paper; "Practise 10 like this" into `/browse` (normal limits there); V's "Ask V" (and a V `NAV_FACTS` line for the new page); a small "Report an error" (existing question reports). A question carried by two exams gets one canonical page.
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
