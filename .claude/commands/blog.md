**PYQ Vault only** (global since 2026-11-30, moved from Question_Bank's `.claude/commands/`, where it was a gitignored local file). Everything below runs in the Question_Bank repo, against PYQ Vault's database and scripts. Started from any other repo: say so, and work in the Question_Bank checkout (a worktree there if another session is using it). CadetPrep has no blog: one waits for someone to keep it up (CrackSSB D44). Defence exam news that matters to CadetPrep readers goes here, on PYQ Vault, linking to cadetprep.in's guides and age-limit pages where they fit.

Write a blog post or an exam's pattern-and-syllabus page for PYQ Vault, save it as a DRAFT in the database, and hand the owner a preview link. Every scan and refresh also checks upcoming exam dates on the official sites and saves them to the exam calendar (`npm run calendar`, "Exam dates" below). The owner publishes it with one tap at /dashboard/blog. **No branch, no push, no deploy** for an article (migration 0263, owner 2026-11-16).

`$ARGUMENTS`:
- empty → **scan**: find what happened in our exams and propose topics.
- a topic (e.g. `CLAT 2027 admit card out`) → **write** that post.
- `exam <exam-slug>` (e.g. `exam clat`) → **write or refresh** that exam's pattern, syllabus and marks page.
- `refresh` → check every published article's `watch` note and update what has gone stale.
- `key <exam-slug>` (e.g. `key rimc`) → **write the answer key post** on the evening of a sitting, before the official key (Mode 5).

---

## Standing rules (owner, 2026-11-16)

1. **You never publish.** The script writes drafts and, for a live article, a *waiting edit*. Only the owner's tap at `/dashboard/blog/<slug>` puts anything in front of readers. Never call `/api/admin/blog`, never update `articles.status` or apply `pending` by SQL.
2. **Every date, rule or number about an exam comes from the official notice**, linked in `sources`. A news report alone is a lead, not a fact: if nothing official exists yet, say "reported" in the text, name who reported it and when, and set `watch` to what would confirm it.
3. **Every number about past papers comes from the bank**, counted by a query you ran this session (read-only). Never from memory, never from prose in CLAUDE.md or CORPUS.md (it lags).
4. **Simple English, no em dashes** (the database refuses `—`, ` – ` and ` -- ` in title, description and body). Short sentences. Answer the reader's question in the first two sentences.
5. **Do not mention the pass, prices or paid features** in an article (owner rule: no pass in general copy).
6. **Graduate exams first** when choosing between topics (growth focus): NDA, CDS, CAPF, UPSC CSE, SSC CGL/CHSL/CPO, MPSC, UGC NET, CLAT, AFCAT. Then JEE, NEET, MHT-CET, boards.
7. Keep tool output small: read the verdict line, not whole pages.

## The three kinds

| kind | what | lives at | example |
|---|---|---|---|
| `news` | an announcement: a date, a notification, an admit card, a result, a cutoff, a pattern change | `/blog/<slug>` | "CDS 1 2027 notification out: 457 posts, apply by 31 December" |
| `data` | an analysis built on our bank: a paper analysis the day after a sitting, key vs our solve, chapter trends | `/blog/<slug>` | "CLAT 2027 paper analysis: what changed from 2022-2026" |
| `evergreen` | one exam's pattern, syllabus and marks, updated in place | `/exams/<exam>/syllabus` | "CLAT exam pattern, syllabus and marking scheme" |

A news post gets better with one number from the bank ("Maths has had 14 Trigonometry questions a paper since 2019"). Add one where it fits, and keep `kind: "news"`: the kind follows what the post is *for*.

---

## Mode 1: scan (`/blog`)

1. List what we already have, so nothing is written twice:
   ```sql
   select kind, slug, status, date_published, watch from public.articles order by updated_at desc;
   ```
   plus the three code posts in `src/lib/blog/posts.ts`.
2. **Every live article's `watch` note first.** For each row from step 1 with a `watch`, open that exam's official notices page and look for what the note is waiting on. A new official notice on an exam we already wrote about is a candidate too: an update to the live article, or a news post of its own. Never skip an exam because "we already have a page for it" (2026-11-19: the UGC NET subject-wise schedule came out the day of a scan, and the scan skipped UGC NET for exactly that reason).
3. **Read every exam's official notices list directly, not through search.** `curl` the official page in the table below and list its newest notices (file names often carry the upload date, e.g. `uploads/2026/11/20261119...pdf`). WebSearch is only a lead: it lags a same-day notice by a day or more. Where the page is built by JavaScript (upsc.gov.in What's New, mpsc.gov.in) and curl gets an empty shell, say so in the candidate list, never treat it as "nothing new". Read what you find yourself (`curl` + `pdftotext -table`), never a subagent. Look at the last ~14 days:

   | exams | official site |
   |---|---|
   | NDA, CDS, CSE, CAPF | upsc.gov.in (What's New, Examination Calendar, Active Examinations) |
   | JEE Main, NEET, UGC NET, JIPMAT | nta.ac.in, and each exam's own NTA site |
   | MHT-CET | cetcell.mahacet.org |
   | MPSC (all) | mpsc.gov.in |
   | SSC CGL, CHSL, CPO | ssc.gov.in |
   | CBSE 10/12 | cbse.gov.in |
   | ICSE, ISC | cisce.org |
   | MH SSC/HSC boards | mahahsscboard.in |
   | CLAT | consortiumofnlus.ac.in |
   | IPMAT | iimidr.ac.in, iimrohtak.ac.in |
   | AFCAT | afcat.edcil.co.in (moved from afcat.cdac.in by 2026-11) |
   | RRB NTPC | the RRB regional sites (*.gov.in) |

   Check each address is still right when you use it; never cite a URL from memory. IMAT and ENEM are on the intl site: no blog there yet, skip them.

   **A scanned notice PDF has no text layer** (`pdftotext` returns nothing; NTA's and CBSE's often are). No renderer is installed, but a scan embeds each page as a JPEG: pull them out (`b.find(b'\xff\xd8\xff')` up to the last `\xff\xd9` before `endstream`, in `python -I`) and Read the images.
4. **Exam dates, every scan** (section "Exam dates" below). Run `npm run calendar` first: it lists every exam's next sitting (official or EXPECTED) and the exams with none. While reading each official notices page in step 3, look for a sitting date the calendar lacks, an EXPECTED date now announced, or an official date that moved. Write every one you find with `npm run calendar` the same session, without asking (owner, 2026-11-22: an official date is a fact from the notice). A date change is also a news candidate.
5. Also look at what is coming in the next 4 weeks (the `npm run calendar` report): a sitting next week means a paper-analysis post the day after it, and an evergreen page should exist BEFORE it. **For every sitting of a small exam in the next 4 weeks** (school entrances, scholarship and olympiad-style tests, state exams: anything the big sites cover thinly), plan an exam-day answer key (Mode 5) and tell the owner which day they need a student's booklet in hand. That booklet is the one thing you cannot get yourself.
6. Show the owner 5-8 candidates, one line each: kind · exam · headline · official source + date · what our bank adds. Recommend the best two. When choosing, weigh the evidence in Mode 5: on 2026-11-29, 3 of 33 published posts had brought any sign-up, all three on small exams (Homi Bhabha, SPI, ISC); the NDA, JEE, NEET and CLAT pages had brought none. Rule 6 still sets the order among exams of the same size. Under them, list the calendar changes you saved (exam, sitting, old date -> new date, notice) and the exams still without an upcoming sitting. Wait for the pick.

## Mode 2: write a post (`/blog <topic>`)

1. **Research.** Open the official notice itself (the PDF if there is one). Note every date, number and rule with where it came from. For a sitting that has happened, read our bank for that exam.
   - Fetch pages yourself (`curl`, then `pdftotext`). No subagents: owner rule, and auto mode blocks them.
   - **Read a PDF table with `pdftotext -table`.** `-layout` and plain mode interleave the columns (a UPSC cut-off table came out with men's and women's figures swapped between columns; a bulletin's dates landed against the wrong events).
   - **Some official pages are built by JavaScript** (the CLAT 2027 home page and its notice list): curl gets an empty shell, and the browser may still show nothing. Then do not state what you could not read: word the sentence so it is true either way, or leave it out (CLAT FAQ, 2026-11-16).
   - A search summary is a lead, never a source: it reported a CLAT deadline extension that no official page could show.
2. **Bank numbers** (data posts, and the one number in a news post). Read-only `execute_sql` on production, PUBLIC rows only, `question_kind = 'pyq'` unless the point is practice. Useful ready-made reads: `npm run stats`; the trends matrices (`npm run mhtcet:matrix`, `cds:matrix`, `jee:matrix` write files, so read their committed output in `src/app/guide/*/trends`); chapter weights per paper (`select * from get_chapter_paper_weights('<exam uuid>')`, migration 0242, what the past-papers page uses). Say in the text what you counted ("counted from 19 NDA Maths papers, 2017-2026").
3. **Write the file** in the session scratchpad as `<slug>.md` (format below).
4. **Check it:** run from the repo root (on the owner's laptop, the main checkout):
   ```bash
   npm run blog:draft -- --file="<scratchpad>/<slug>.md"
   ```
   It lists every problem; fix and repeat until it says `would write ...`. Read its warnings too (title over 60 characters, no link into the site, unofficial sources).
5. **Check every link** returns 200: `curl -s -o /dev/null -w "%{http_code}" https://www.pyqvault.com/<path>` for each internal link, and the official URLs.
6. **Save the draft:** the same command with `--apply`. It prints the preview link.
7. **Hand it over:** send the owner the preview link `https://www.pyqvault.com/dashboard/blog/<slug>` with a 3-line summary: what it says, the official source, what to check. Then stop. They read it on their phone and tap Publish, or tell you what to change (edit the file, run step 4 and 6 again: a draft is overwritten in place).
8. **After the owner says it is published:**
   - Confirm it is live: `curl -s https://www.pyqvault.com/blog/<slug>` returns 200 and contains the title.
   - **IndexNow is automatic** (2026-11-17): Publish and Apply changes send the article, /blog and the exam page to IndexNow at once (`lib/blog/indexnow.ts`, inside the Publish route's `after()`); the daily IndexNow workflow is the backstop. Nothing to do. If you need to check, Vercel's logs show "IndexNow did not accept" or "submit failed" on a miss.
   - **Google:** `/gsc-index` adds any published article missing from its queue at the start of each run, so queueing by hand is only needed to put it in front TODAY (section below).
   - If the notice set an exam date and the calendar does not have it yet: save it now ("Exam dates" below).

## Mode 3: an exam's page (`/blog exam <slug>`)

The page at `/exams/<slug>/syllabus` has two parts:
- **Live, drawn by the page itself:** "the paper at a glance" (questions, marks, time, marking, per paper, from the mock blueprints) and "what N sittings show" (most-asked chapters). **Do not repeat those numbers in the body**: they update themselves, written copies would go stale. Open `https://www.pyqvault.com/mock/exam/<slug>/download` to see what they will say. If the exam has no mocks, those cards do not appear, and the body must state the pattern itself (from the notice).
- **Written, the article body:**
  - `## <Exam> syllabus`: by paper and section, the topics as the official notice lists them, in plain words. Link a topic to its `/questions/...` or `/notes/...` page where one exists (check with curl).
  - `## How the marking works`: what negative marking means in practice (when guessing pays), sectional limits, qualifying papers. Explain, do not just repeat the numbers.
  - `## What changed recently`: only what the notice says changed, with the year.
  - `## How to use past papers`: short, links to `/mock/exam/<slug>/download` and `/mock/exam/<slug>`.
- **Title:** `<Exam> exam pattern, syllabus and marking scheme` (no year: the page is updated, not replaced). Slug: `<exam-slug>-exam-pattern-syllabus`. `kind: "evergreen"`, `examSlug` set. One per exam (the database enforces it).
- Preview: the dashboard preview shows the whole page, live cards included.
- **An exam on `/entrance-exams-after-12th` that we do not carry** (BITSAT, VITEEE, COMEDK, NEST, ISI, CMI, NATA, NIFT...; owner, 2026-12-11): `examSlug` is its `examKey` in `src/lib/entranceExams/catalog.ts` (`validateArticle` accepts it). That page has NO live cards, so the body states the pattern itself: `## <Exam> exam pattern` (sections, questions, marks, time, marking, from the notice), then the syllabus and marking sections above, then `## Important dates` (registration window, exam date, result, from the body's own site; the page also shows the list's dates in a box above the body, so keep them the same), then `## Who can apply` (eligibility in plain words). Skip "How to use past papers" unless the body posts them; link the official site instead. Its source must be the body's own site (the catalog's `officialUrl` hosts count as official).
- **Every after-12th exam page, carried or not, gets an `## Important dates` section** written from the notice, so a new student understands pattern, syllabus and dates from the one page. Order the first batch by the list's soonest deadline.

## Mode 4: refresh (`/blog refresh`)

1. ```sql
   select slug, kind, exam_slug, watch, date_published, date_modified from public.articles
   where status = 'published' and watch is not null order by date_published;
   ```
2. For each, check whether the awaited thing happened (the notice, the admit card, the result). Also check every evergreen page against the newest notice for its exam.
3. Where it did: edit the article file (keep the slug, kind and exam), update the text and `watch` (or drop `watch` when nothing is left to wait for), and save with `--apply`. **For a live article this writes a waiting edit, not the live page.** Send the owner the preview link: they tap "Apply changes", which also stamps the "Updated" date.
4. Run `npm run calendar` and do the "Exam dates" check for every exam it lists as EXPECTED or with no sitting.
5. Report what was checked, what changed (articles and dates), and what is still waiting.

## Mode 5: exam-day answer key (`/blog key <exam-slug>`)

**Why this mode exists.** The Homi Bhabha 2026-27 Std IX answer key (`homi-bhabha-2026-27-std-9-answer-key`, saved the evening of the 28 Nov 2026 sitting, before MSTA's key) brought more sign-ups in its first day than all the other published posts together. It was also the first Homi Bhabha page Google sent anyone to: the Homi Bhabha sign-ups before it all came from Bing, Yahoo, Brave and DuckDuckGo. What made it work: posted the night everyone searches "answer key", before the official key, on an exam the big sites cover thinly, with answers nobody else had. The evergreen syllabus page from the day before brought none. One exam and one day: re-read `scripts/blog/readout.sql` after each new key post and add the result here.

**What it needs:** the printed booklet of THAT sitting, usually a student's phone scan the owner gets on exam day. Never a coaching site's retype (CLAUDE.md: no transcribed PYQ sources, the owner decides any exception).

1. **Ingest the paper first**, through the exam's own lane (its `scripts/<lane>/README.md`): transcribe, two blind solves, every disagreement and every answer below HIGH ruled by hand, defective questions given a notice, rows PUBLIC (only with the owner's OK for a keyless paper), and the paper's mock built. The ingestion standing exception allows up to 3 agents for this. The answers in the post come FROM the bank (rule 3), so the post waits for the rows, never the other way round.
2. **Read the answers back** with one read-only query, in paper order: question number, answer letter, the correct option's text, and the questions given a notice. Never type the table by hand.
3. **Write it** (`kind: "data"`, `examSlug` set):
   - **Title:** `<Exam> <year> <class or paper> answer key: all N answers` (aim for 60 characters). Slug: `<exam>-<year>-<class or paper>-answer-key`.
   - **First two sentences:** what was held and when, and that every answer is below.
   - **A `> ` note box straight after:** this is not the official key, the body had not published one when this was written, and check it against the official key at <official page link> when it comes out.
   - **How to score yourself:** the marking scheme as printed in the booklet (marks per question, any penalty).
   - **If the exam has a score calculator** (`/score-calculator/...`): a button to it straight after the first two sentences AND straight after the "how to score yourself" line, e.g. `[[Check your score in 2 min]](/score-calculator/homi-bhabha)` (owner, 2026-11-29). The calculator is what most readers came for; a link inside a sentence is missed on a phone.
   - **One table per section:** `| Q | Answer | Option text |`. The option text lets a student who remembers what they chose check without the booklet. Mark a question given a notice with ` *`.
   - **`## <N> questions with a problem as printed`:** each one in one or two sentences: what is wrong, which option is nearest or which two can be argued, and "count it both ways until the official key".
   - **Anything a student would want to know about the paper itself**, from the bank: a question repeated from an earlier paper (with its year and number), a section harder than usual. One short section, only if there is something.
   - **`## What to do now`:** the result date and the next round, from the conducting body's own schedule, and what to prepare for it. A student who has just sat the paper does not want more practice for it: of the first 5 Homi Bhabha sign-ups, none sat a mock. Link the next round's page, notes or past papers where we have them.
   - **Links:** the paper's own mock (`/mock/<mock-slug>`), the exam's past papers (`/mock/exam/<slug>/download`), notes, the syllabus page.
   - **`watch`:** the official key, and the result date.
   - **FAQ:** "Is this the official key?", "When is the result?", "Is there negative marking?", who goes to the next round, where to practise.
4. **Check and save** as Mode 2 steps 4-7, and tell the owner it is time-critical: the searches peak that night and the next morning.
5. **The same evening, optional:** the answer key as a PDF by email to students preparing for the exam (`scripts/email/send-answer-key.ts`: dry run first, `--sample-to` the owner, then `--apply`; watch the 100-a-day Resend quota, OPERATIONS.md). Only on the owner's say-so each time.
6. **When the official key comes out** (it is in `watch`, so `/blog refresh` finds it): settle every disagreement with the key, correct the bank rows in place, then update the post as a waiting edit: change the note box to say the answers now match the official key, list each question where it differed from ours and why, and give the official decision on each `*` question (dropped, two answers accepted). Send the owner the preview link. A second email needs a new paper key in `send-answer-key.ts` (one email per student per paper).
7. **Next year:** the same exam's key post is the year's best candidate. Plan it from the calendar in the scan (Mode 1 step 5).

---

## The file

A JSON header between two `---` lines, then the body.

```
---
{
  "slug": "cds-1-2027-notification",
  "kind": "news",
  "examSlug": "cds",
  "title": "CDS 1 2027 notification out: apply by 31 December",
  "description": "UPSC has notified CDS 1 2027 for 11 April 2027. The dates, the posts, who can apply, and what the paper looks like, with links to every past paper.",
  "tags": ["CDS", "Notification", "Exam dates"],
  "sources": [{ "label": "UPSC notice, CDS (I) 2027", "url": "https://upsc.gov.in/..." }],
  "watch": "Admit card, expected about three weeks before the exam",
  "faq": [
    { "q": "When is the CDS 1 2027 exam?", "a": "On 11 April 2027, as notified by UPSC." }
  ]
}
---

UPSC has notified CDS 1 2027. The exam is on 11 April 2027 and applications close on 31 December 2026.

## Important dates

| Event | Date |
|---|---|
| Applications close | 31 December 2026 |

## What the paper looks like

Three papers: English, General Knowledge and Elementary Mathematics. See [every CDS past paper](/mock/exam/cds/download).
```

**Header rules** (the script and the database check them): `slug` lowercase words joined by hyphens; `kind` news · data · evergreen; `examSlug` from `EXAM_REGISTRY` or an entrance-exams catalog key (needed for evergreen); `title` 20-70 characters (aim for 60 or less); `description` 70-160; 1-8 `tags`; `faq` at most 10, each question ending in `?`; `sources` https links, and news/evergreen need at least one official one; `watch` at most 300 characters.

**Body format** (nothing else renders): `## Heading` and `### Subheading` (never `#`, the title is the page's top heading) · paragraphs separated by a blank line · `- ` bullets · `1. ` numbered steps · `> ` a note box (use it for "Reported, not yet notified") · pipe tables with a `|---|` row · `[words](/path)` or `[words](https://...)` links · `[[Button words]](/path)` alone on its own line: a blue button (2026-11-29; only to a page on this site, 2-40 characters, for the ONE action the post wants, at most two per post) · `**bold**`, `*italic*`, `\( maths \)`. No HTML.

**Buttons work only once `feat/blog-button` is on the live site**: check with `git log origin/main --oneline --grep="button in a blog post"` after a `git fetch`. Until then a button line prints as its plain words, so a post that needs one waits as a draft or a waiting edit.

**Links inside table cells** work only once the renderer fix of 2026-11-16 (`ed4b247dd`, "links inside table cells render as links") is on the live site: check with `git merge-base --is-ancestor ed4b247dd origin/main` after a `git fetch`. Until then a link in a cell prints as raw `[words](/path)`, so put the links in a line under the table instead.

**A table with two values per row** (men and women, Session 1 and 2) gets a column for each, never "207.83 men, 287.01 women" in one cell (owner, 2026-11-16).

## Writing well

- **The title is the search.** Exam + year + the thing searched: "CLAT 2027 admit card out", not "Big news for CLAT aspirants".
- **First two sentences answer it.** Date, number, what to do. The rest is detail.
- **Headings are the questions students type**: "## When is the exam?", "## Is there negative marking?".
- **One table** where there are dates or numbers side by side.
- **3-6 FAQ**: the questions people search, answered in one or two sentences, plain text.
- **At least two links into the site**: the exam's past papers (`/mock/exam/<slug>/download`), mocks (`/mock/exam/<slug>`), notes (`/notes/<slug>`), its syllabus page (`/exams/<slug>/syllabus`), a chapter (`/questions/<exam>/<subject>/<chapter>`). Check each with curl.
- **Guessing advice follows the printed scheme only.** Never do "one chance in four" maths unless the notice itself says four options (CUET's and JEE's bulletins do not; KCET's and the MAH CETs' do). Without it, say: a guess gains on average once you can rule out one option (true for 4 or 5 options at a penalty of a quarter or less).
- **Syllabus topics only as the notice or the body's syllabus file lists them.** If the notice names a section without topics (NCHM JEE), say so and describe it by its name; do not fill in "the usual" topics.
- **No filler:** no "In today's competitive world", no "Let's dive in", no closing "All the best!". No meta-commentary about the article.
- **Length:** news 300-700 words; data 700-1,500; evergreen as long as the syllabus needs.

## Exam dates

Students' countdowns (the avatar menu, /me, V's day card and week plan, the board path, Learn) read the **`exam_sittings` table** (migration 0281). It is data: **no branch, no push**. A saved date shows within a day (one-day cache).

**Write dates directly, without asking** (owner, 2026-11-22), and list every change in your report with its notice so the owner can check.

1. **See the calendar:** run `npm run calendar` from the main checkout in PowerShell. It shows each exam's next sitting with OFFICIAL or EXPECTED, the exams with no upcoming sitting, and any STALE exam (the daily live test fails on those).
2. **Find the dates.** For every exam we carry (the report lists them; skip `(intl)` ones), read the official page from the scan table: an exam calendar (UPSC, SSC and NTA publish yearly ones), a notification or an information bulletin. Read the PDF with `pdftotext -table`. Never take a date from a news site, a coaching site or a search summary.
3. **What to write:**
   - **official: true** only when the conducting body itself has published the date. The notice's https link goes in `sourceUrl`; the table refuses an official row without one. If the notice calls the date tentative or probable, keep it official and say so in `source`.
   - **official: false** (shown to students as "expected") for an exam with no announced date that sits on a regular yearly pattern. Base it on that exam's last sitting from an official source, and say so in `source` ("expected from the 2026 sitting, 14 Sep 2026; not yet announced"). Do not write an expected date for an exam without a regular pattern; leave it without a sitting.
   - A **window** of several days gets its FIRST day as `date`, with the whole window in `source` ("NTA bulletin: 20-24 and 28 Jan 2027").
   - **Two sessions** (JEE January and April, NDA I and II) are two rows. `sitting` keys: `2027`, `2027-I`, `2027-II`, `2027-Jan`, `2027-Apr` (letters, digits and hyphens). `label` is what the student reads: "NDA 2027 (I)", "SSC CGL 2027 (Tier I)", no dashes, at most 80 characters.
   - **Never delete** a passed sitting: it stays as history. Add the next one instead.
4. **Write a file** in the session scratchpad, `sittings-<date>.json`, a JSON array:
   ```json
   [{ "exam": "ssc-cgl", "sitting": "2027", "label": "SSC CGL 2027 (Tier I)", "date": "2027-06-10",
      "official": true, "source": "SSC Calendar of Examinations 2027-28 (12 Nov 2026)",
      "sourceUrl": "https://ssc.gov.in/..." }]
   ```
   `exam` is the `EXAM_REGISTRY` slug (the report shows them).
5. **Dry run, then apply:**
   ```bash
   npm run calendar -- --file="<scratchpad>/sittings-<date>.json"
   ```
   It refuses the whole file on any problem (unknown exam, a course, a bad date, an official row with no https link, a dash in the label). Read every `update` line: it shows the old and the new value. A `warning` that an official date moves back to expected almost always means a mistake in the file. Then run the same command with `--apply`; it prints `saved N` and the calendar after the write. Those lines are the result: Node on Windows can exit non-zero after them (a libuv assertion while closing), which is not a failed write. To be sure, run `npm run calendar` again: the new date is in the report.
6. **Report** under the scan's candidates: each row saved (exam, sitting, old -> new, notice link), and the exams still with no upcoming sitting.

## The Google indexing queue

After the owner publishes, put the URL just above the first pending row of the PYQ Vault indexing queue CSV in the owner's laptop Downloads folder (`PYQVault-google-indexing-queue.csv`, laptop only), so the next `/gsc-index` run requests it first:

```bash
python -I - <<'EOF'
import csv, os
P=os.path.expanduser('~/Downloads/PYQVault-google-indexing-queue.csv')
NEW={'day':'0','rank':'0','url':'https://www.pyqvault.com/blog/<slug>','exam':'<exam-slug>','page_type':'blog','signups_landed_here':'0','detail':'<kind> article','status':''}
rows=list(csv.DictReader(open(P,encoding='utf-8')))
i=next((k for k,r in enumerate(rows) if not r['status']),len(rows))
rows.insert(i,NEW)
w=csv.DictWriter(open(P,'w',encoding='utf-8',newline=''),fieldnames=list(rows[0].keys()));w.writeheader();w.writerows(rows)
print('queued at row',i+2)
EOF
```

Use `page_type: "syllabus"` and the `/exams/<slug>/syllabus` URL for an evergreen page.

## The experiment

`blog-posts` in `src/lib/growth/registry.ts`: 6 weeks from the first database article, about 2-3 posts a week. Readout: `scripts/blog/readout.sql` (signups that landed on each kind), plus Search Console clicks by hand. Keep a kind if it brings 1%+ of all signups or 50+ clicks a week by the last week.

## Never

- Publish, apply a waiting edit, or flip `status` yourself.
- Write `exam_sittings` by SQL, or an exam date from anything but the conducting body's own page. Use `npm run calendar`.
- State a date, cutoff or rule without an official source, or a past-paper number without a query you ran.
- Write about an exam that is in neither `EXAM_REGISTRY` nor the entrance-exams catalog (`src/lib/entranceExams/catalog.ts`), or put a pass or a price in an article.
- Copy text from another site. Write it in your own words from the notice.
