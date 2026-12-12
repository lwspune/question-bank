Request Google indexing for a site's pages from its queue (up to 20 a day, until Google says "Quota exceeded"), in Google Search Console, through Claude in Chrome: pick the rows, inspect each URL, request indexing, record the result in the queue file and the site's memory log, close the tab.

Global since 2026-11-30 (moved from Question_Bank's `.claude/commands/`, where it was a gitignored local file). One procedure for every site; what differs per site is in **Sites** at the end.

`$ARGUMENTS`: `[site] [N | rebuild]`.
- `site`: `pyqvault` or `cadetprep`. Omitted: the repo you are in decides (Question_Bank -> pyqvault, CrackSSB -> cadetprep); anywhere else, ask.
- empty = the next 20 pending rows (owner, 2026-11-08: was 10; 15 in one day went through on 11-08 with no quota message, and Google does not publish the limit, so aim for 20 and let "Quota exceeded" stop the run). A number (e.g. `5`) = that many. `rebuild` = re-rank the site's queue (its block says how).

**Standing OK:** requesting indexing for our own pages on each site's property (its block gives the date of the owner's OK) needs no ask each day. Nothing else in Search Console (removals, sitemaps, settings, validation) is covered: ask first for those. Quota is per property, so one site's run does not use another's.

---

## Step 1 — Pick the rows

Run the site's own pre-step first if its block has one (PYQ Vault adds new articles to the queue). Then list the pending rows (`QUEUE` = the site's queue file):

```bash
python -I -c "import csv,sys;r=[x for x in csv.DictReader(open(sys.argv[1],encoding='utf-8')) if not x['status']];print(len(r),'pending');[print(x['rank'],x['url']) for x in r[:22]]" "QUEUE"
```

Columns: `day,rank,url,exam,page_type,signups_landed_here,detail,status`. A row is **pending** when `status` is empty; work top-down by `rank`. Take the first 20 (keep the next 2 as spares: "already indexed" rows do not use a request, so pull spares until 20 requests are made). A run of 20 takes ~20-25 min. If 0 pending -> stop and run `rebuild`.

## Step 2 — Open Search Console

Load the Chrome tools in ONE ToolSearch call (`tabs_context_mcp, tabs_create_mcp, navigate, computer, find, get_page_text, javascript_tool, browser_batch, tabs_close_mcp`). `tabs_context_mcp` first, then a NEW tab; never reuse an old tab id. Navigate to `https://search.google.com/search-console?resource_id=<property, URL-encoded>` (the site's block below). It opens in Chrome's DEFAULT Google account; if the site's property is under another account (its block says which), switch with the account menu, top right. If it shows a sign-in page, stop and ask the owner to sign in; never type credentials.

## Step 3 — Each URL

1. Click the top bar **"Inspect any URL in "<domain>""**, clear it (ctrl+a typed a literal "a" on 11-05; the bar empties itself after each inspection, or click its X), type the full page URL as the queue holds it, press Enter. (The direct `/inspect?id=` URL 404s; always use the bar.)
2. Wait ~6-8 s, then read the verdict with `get_page_text` (or a screenshot):
   - **"URL is on Google"** → status `already indexed <date>`. Does NOT use a request; move on.
   - **"URL is not on Google"** (Discovered / Crawled - currently not indexed / unknown to Google) → note the sub-reason, then click **REQUEST INDEXING**.
3. After the click, Google runs a live test: **wait 45 s** (two `wait 10` + … ; screenshot at 45 s, not 40 — the dialog often lands at 40-45 s). Then read the dialog:
   - **"Indexing requested"** → click **Dismiss** (was "Got it" until 11-05). Status `requested <date>` (append `(unknown)` if Google had never seen it).
   - **"Quota exceeded"** → STOP the run; today's quota is used. Leave this row pending, and log the number of requests that went through before it (that is how we learn the real daily limit; at least 15 on 11-08).
   - **"Indexing request rejected"** → open *View tested page → More info → JavaScript console* if offered, note the reason, status `failed <date>: <reason>`. Retry ONCE later in the run (on 10-30 a one-off ChunkLoadError "Soft 404" passed on retry). Two failures = a real page problem: report it to the owner.
   - **"Oops! Something went wrong"** → retry the click once.
   - No dialog after 45 s → re-inspect the URL; if it now reads "Crawled" with today's crawl, click REQUEST INDEXING again (happened 11-04).
4. Keep a running list `url → status` as you go; do not write the CSV until the run ends (one write, fewer chances to corrupt it).

Use `browser_batch` for the click-type-Enter sequence to save round trips. Keep tool output small: read the verdict line, not the whole page.

**What worked on 11-09 (one URL per batch: two URLs in one batch timed out the tool and lost one verdict):** JS-click Dismiss (`[role=button]` whose trimmed innerText is `/^dismiss$/i` and has a non-zero rect) → wait 2 s (without it the next typed URL went nowhere) → click bar → type → Enter → wait 8 → one JS step that checks the page text contains the URL, reads the verdict, and clicks REQUEST INDEXING (`[role=button]`, `/^request indexing/i`, non-zero rect: the label is CSS-uppercased, and a hidden copy in title case has a zero rect) → 45 s of waits → read the result. Match results case-insensitively: the dialog says **"Quota Exceeded"** (capital E). After a successful request the page itself shows an "Indexing requested" label beside REQUEST AGAIN, so that text alone confirms the request even after the dialog closes.

**What worked on 11-10 (smoother):** define two helpers on `window` ONCE (they survive between inspections, it is one page app): `__readAndDismiss()` reads the result, sets `window.__quota=true` on a quota message, and clicks Dismiss only after "Indexing requested"; `__inspect(slug)` reads the verdict and clicks REQUEST INDEXING only when `!window.__quota`. Then each batch is: 45 s of waits → `__readAndDismiss()` → wait 3 → **click the bar TWICE (1 s apart)**: after a Dismiss the first click is swallowed and the typed URL goes nowhere (twice on 11-10) → wait 1 → type → Enter → wait 8 → `__inspect(slug)`. That reads one URL's result and starts the next in one round trip, and the quota guard stops the run without a stray click. **Quota is a rolling window, confirmed:** 11-08 15, 11-09 ~11, 11-10 only 7 (Quota Exceeded on the 8th). Expect ~7-10 a day after a big run. A skipped day restores the full window: 11-13 took 22 with no quota message after no run on 11-12. **Have `__readAndDismiss()` count successes (`window.__n=(window.__n||0)+1` on "Indexing requested") and return the count:** on 11-13 a mental tally ran 2 behind and the run overshot 20. The double-click on the bar is needed for the FIRST URL too, on a freshly loaded Overview page.

**11-11 trap: the nav drawer is also `role=dialog`.** In `__readAndDismiss()`, skip any dialog whose text contains "Sitemaps" (`!/Sitemaps/.test(d.innerText)`), else it reads the drawer, misses the real result and the next click abandons it. A lost result cannot be checked later: the "Indexing requested" label does NOT survive a fresh re-inspection, so leave that row pending. If the reader returns NO DIALOG / DIALOG at 45 s, wait 10 s more and read again before moving on. 11-11 went 10 confirmed, quota on the 12th.

**What worked on 11-16 (20 in a row, fastest yet):** screenshots were DENIED on search.google.com that day, so work without them: `find` "Inspect any URL combobox" gives the bar's ref (`ref_20`, valid on both Overview and the inspect page all run), and clicks go by `ref`. The WHOLE cycle fits one batch per URL: wait 2 → click ref ×2 (1 s apart) → type → Enter → wait 8 → `__inspect(slug)` → 50 s of waits → `__readAndDismiss()`. Wait 50 s, not 45: 4 of 20 still read "Submitting request" / "Testing if live URL…" at 50 s, and one more 10-15 s wait then confirmed each. On "Oops! Something went wrong", JS-click Dismiss, wait 3, call `__inspect(slug)` again (it re-clicks REQUEST INDEXING); that passed first time. A batch can fail with "Couldn't determine which page this action targets" before doing anything: call `tabs_context_mcp` (alone, not in parallel with another browser call) and resend it. If `tabs_context_mcp` says the extension is not connected, stop and ask the owner to reconnect Chrome.

**11-17: the permission flips day to day.** That day `find` was DENIED and screenshots worked (the reverse of 11-16), so the bar was clicked by coordinate (736,32 in a 1536-wide frame; same spot on Overview and the inspect page). Take one screenshot first and use whichever works. **Read the result twice in the same batch** (`__readAndDismiss()` at 50 s, wait 10, call it again; the second returns NO DIALOG harmlessly once the first dismissed): one row was lost on 11-17 because a single NO DIALOG read at 50 s let the batch move on. When the inspect verdict is ON GOOGLE, start the next URL straight away (no 50 s wait).

**11-19: a batch can lose its connection mid-wait** ("connection was lost before its result came back"). Do not resend it. Call `tabs_context_mcp`, then one JS read: `window.__n`, whether the page text holds the URL and "Indexing requested", and `__readAndDismiss()`. That says whether the request went through, is still "Testing…" (wait and read again), or never started. Twice on 11-19, nothing lost.

**11-19: the limit can arrive WITHOUT "Quota Exceeded".** After 29 requests, the 30th got "Oops! We had a problem submitting your indexing request" twice (a retry did not help), and then the next inspection failed with "Something went wrong. If the issue persists, try again in a few hours". Treat two Oops in a row on the same URL, or a failed inspection, as the day's limit: stop and leave the row pending. Also wait ~13 s (not 8) after Enter before `__inspect`: one page loaded late and read "URL NOT ON PAGE YET".

**11-20: the window is rolling, so a big day costs the next one.** After 29 on 11-19, 11-20 took ONE request before the same Oops wall. After a 25+ day, skip the next day (or expect ~1). Two helper fixes: (1) the Oops dialog's Dismiss is a plain `<button>`, not `[role=button]`; dismiss with `button,[role=button]`, or the dialog stays open, the next REQUEST INDEXING click lands behind it, and the stale Oops reads as a second failure. (2) Count a success once per dialog (set a flag on the dialog element): reading twice before the dialog closed counted one request as two.

**11-24: an Oops can be the PAGE, not the limit.** /board/mh-hsc-12/mathematics/vectors got two Oops (as on 11-19 and 11-20, which were read as the day's limit), and the very next URL went through, as did three more. That page's HTML is 5.3 MB. So after two Oops on one URL, try ONE different URL: if it passes, mark the first `failed <date>: Oops x2` and carry on; if it also fails, that is the limit. Measured line (11-26): 3.7 MB passes, 5.3 MB and 7.5 MB fail (/board/cbse-12/mathematics/integrals), so pages over ~4-5 MB of HTML are the suspects (`curl -s -o /dev/null -w '%{size_download}' <url>`).

**12-05: keep each batch under ~60 s, and stop when Chrome kills the tab.** A batch carrying the previous URL's 60 s of waits PLUS the next URL's inspection (~80 s) lost its connection twice; the work had gone through, the read had not. Then Chrome dropped the whole tab group, and a fresh tab died mid-batch ('No tab with id'): three tab losses = stop the run, record what was confirmed, and leave the lost rows pending. On resume, TWO batches per URL worked with no drops for 16 URLs: (1) click the bar twice, type, Enter, wait 13 s, `__inspect`; (2) only if it CLICKED: wait 50 s, `__readAndDismiss()`. Also: the queue can hold a URL twice (an already-requested row plus a pending copy), so the Step 4 write fills PENDING rows only.

## Step 4 — Record

Write the statuses back (edit the `RESULTS` dict; `QUEUE` = the site's queue file):

```bash
python -I - <<'EOF'
import csv
P=r'QUEUE'
RESULTS={ # url -> status
}
rows=list(csv.DictReader(open(P,encoding='utf-8')))
hit=0
for r in rows:
    if r['url'] in RESULTS and not r['status']: r['status']=RESULTS[r['url']]; hit+=1
assert hit==len(RESULTS), f'{len(RESULTS)-hit} urls not found in queue'
with open(P,'w',newline='',encoding='utf-8') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
print('updated',hit,'| pending',sum(1 for r in rows if not r['status']))
EOF
```

If the owner has the CSV open in Excel the write fails (file locked): say so and ask them to close it; never write to a copy.

Then append ONE line to the site's memory log in the existing style: `- YYYY-MM-DD: already indexed (skipped) … Requested (N): … Failed: …` — short paths, not full URLs, plus any new quirk worth knowing next time. Add a quirk to Step 3 of THIS file too if it will recur (Step 3 serves every site).

## Step 5 — Finish

Close the tab you opened. Report to the owner in 3-4 lines: requested N, already indexed N, failed N (with reason), pending left / days left. Nothing to push; this touches no repo files.

## Checking whether it works (every ~2 weeks)

**Re-check requested pages against the indexed list (owner, 2026-12-07):** "requested" is not "indexed". Collect Google's indexed URLs and put any page requested 2+ weeks ago that is still missing back at the top of the queue (after articles) with detail `re-request: …`; mark queue rows found indexed `already indexed <date> (GSC indexed list)`. How (read-only, uses no quota): the indexed list is a 1,000-row SAMPLE (the URL filter only filters that sample), so open three drilldowns and union them: `.../search-console/index/drilldown?resource_id=sc-domain%3Apyqvault.com&pages=ALL_URLS`, `&pages=ALL_SUBMITTED_URLS`, `&pages=ALL_NON_SUBMITTED_URLS`. All rows are in the DOM: read `document.body.textContent` (not innerText), match `https://www.pyqvault.com…`, keep only the `/[a-z0-9-/._]*` prefix (the text is glued to the crawl date, "…chapterDec"), and keep the union in `localStorage` (window variables die on navigation). Compare inside the page and return only INDEX NUMBERS into your list, since tool output truncates. On 12-07 the union was 1,204 of 1,570 indexed (the rest are query-string variants and unseen submitted pages), so "not seen" is "probably not indexed", and the run's free inspection settles it. Result that day: 135 of 144 requested ChatGPT pages were indexed (94%), so requests work.

Search Console -> Pages -> indexed count, and Performance -> filter out the brand query -> non-brand clicks. Requested pages usually show as indexed within days to two weeks; a page still "Discovered" a month after its request is a sign the page itself is weak, not that the request failed. Record the reading where the site's block says.

---

# Sites

## pyqvault — PYQ Vault

- **Property:** `sc-domain:pyqvault.com` (domain `pyqvault.com`; queue URLs are `https://www.pyqvault.com/...`). Standing OK since 2026-10-28.
- **Google account:** the one Search Console opens with from Question_Bank sessions; switch accounts if the property is not listed.
- **Queue:** `~/Downloads/PYQVault-google-indexing-queue.csv` on the owner's laptop (laptop only).
- **Log:** memory `project_daily_manual_indexing.md` in this project's Claude memory folder on the owner's laptop, section `**Log:**`.
- **Readings:** `READINGS["google-indexed"]` in Question_Bank's `src/lib/growth/registry.ts` (by commit, the usual flow); 121 indexed on 10-23. Brand query: "pyq vault".
- **Pre-step to Step 1:** **Add any published article the queue is missing** (owner, 2026-11-17), so new articles go first without anyone remembering: read the live sitemap, take every `/blog/<slug>` and `/exams/<exam>/syllabus` URL, and insert each one that has no row yet just above the first pending row (`day` 0, `rank` 0, page type `blog` or `syllabus`, detail `article`). Print how many were added.

```bash
python -I - <<'EOF'
import csv, os, re, urllib.request
P=os.path.expanduser('~/Downloads/PYQVault-google-indexing-queue.csv')
xml=urllib.request.urlopen(urllib.request.Request('https://www.pyqvault.com/sitemap.xml',headers={'User-Agent':'Mozilla/5.0'}),timeout=90).read().decode()
arts=[u for u in re.findall(r'<loc>([^<]+)</loc>',xml) if re.search(r'pyqvault\.com/(blog/[^/]+|exams/[^/]+/syllabus)$',u)]
rows=list(csv.DictReader(open(P,encoding='utf-8'))); have={r['url'] for r in rows}
new=[u for u in arts if u not in have]
i=next((k for k,r in enumerate(rows) if not r['status']),len(rows))
for u in reversed(new):
    ex=re.search(r'/exams/([^/]+)/syllabus',u)
    rows.insert(i,{'day':'0','rank':'0','url':u,'exam':ex.group(1) if ex else '','page_type':'syllabus' if ex else 'blog','signups_landed_here':'0','detail':'article','status':''})
if new:
    w=csv.DictWriter(open(P,'w',encoding='utf-8',newline=''),fieldnames=list(rows[0].keys()));w.writeheader();w.writerows(rows)
print('articles added to the queue:',len(new))
EOF
```

- **Second pre-step: re-rank by ChatGPT traffic** (owner, 2026-12-10: "prioritize the pages which have most traffic on ChatGPT"). Run it after the article step, every run. It reads our visitor counter (`site_events`, live since 12-05; distinct ChatGPT visitors per page over the last 7 days), then orders the PENDING rows: articles first, then every page with 3+ ChatGPT visitors (most first; a sitemap page not yet in the queue is added, `day` 0, detail `chatgpt 7d: N`), then the rest in their current order. Done rows are never touched; pending ranks are renumbered. Read-only on the database. Run from the Question_Bank checkout (it reads `.env.local` and that repo's supabase-js); a dry run prints the new top 25, `--apply` writes. ~1-2 min (the sitemap fetch is slow).

```bash
node ~/.claude/scripts/gsc-chatgpt-rank.mjs --apply   # from the repo root; the script is on the owner's laptop only | sed -n '1,2p;$p'
```

  Why visitors, not signups: on 12-10 ChatGPT visitors far outnumbered signups, so visitors are the better signal; many of the pages ChatGPT sent visitors to sat deep in the queue (`/questions/cbse-12` was 14th; HSC `/board/.../oscillations` 226th) or were not in it at all. Nearly every ChatGPT visitor reads only the page they land on, so visitors per page = landings per page. If the script fails, say so and run Step 1 on the queue as it stands.

### Rebuilding PYQ Vault's queue

When the queue runs out (or the owner changes exam priorities), rebuild it the same way it was first built (2026-11-04). Work in the scratchpad, never in the repo.

1. **Sitemap:** `curl -s https://www.pyqvault.com/sitemap.xml`, strip the domain → `urls.txt`.
2. **Already indexed:** Search Console → Pages → *View data about indexed pages* → set rows per page to 500 → collect URLs with `javascript_tool` (`[...new Set(document.body.innerText.match(/https:\/\/[a-z.]*pyqvault\.com[^\s]*/g))]`), read it back in slices of ~22 (the tool output truncates near 1,000 characters). Add every URL already in the queue CSV with a status, and every URL in the memory log.
3. **Page size:** PUBLIC question count per exam × subject × chapter (SQL on `questions` ⋈ `chapters` ⋈ `subjects` ⋈ `exams`, slugify names with lower-case + non-alphanumerics → `-`). The result is large; let the tool save it to a file.
4. **Proof of demand:** signups per landing page from `student_profiles.acq_landing` (service-role script, paged by 1,000; strip `?`/`#` and trailing `/`). Stored paths are cut at ~60 characters, so match a stored path of 50+ characters as a PREFIX of the URL.
5. **Score** = exam weight × page-type weight × size factor + 0.15 × log2(1 + signups landed). Keep the top 500, 20 per `day` (the run takes rows by rank and ignores `day`, so the column is only a rough schedule).
   - Exam weight (Nov 2026): jee-mains, cbse-12, mh-hsc-12 = 1.0 · cbse-10, mht-cet = 0.9 · neet, mh-ssc-10 = 0.6 · everything else left out. Re-weight by the next exams on the calendar and the latest signups by `target_exams`.
   - Page type: exam home 1.0 · /questions chapter 1.0 · question-paper subject 0.9 · question-paper year 0.85 × recency (2026 1.0, 2025 0.95, 2024 0.8, 2023 0.65, older 0.4) · /board chapter 0.8 · notes subject 0.8 · notes chapter 0.7 · mock hub 0.75 · guide hub 0.7 · guide section 0.55 · formula 0.4-0.6 · notes subtopic 0.2.
   - Size factor for /questions chapters: 0.6 + 0.4 × min(1, total questions / 200). Use TOTAL, not PYQ count: MH HSC chapter pages are mostly textbook questions and rank far too low on PYQs.
   - Skip: single mock papers (`/mock/<slug>/paper`), /learn, /homework, /quiz, legal pages, /browse, opengraph images.
   - **Since 2026-12-10 the second pre-step re-ranks every run by ChatGPT VISITORS (7 days), which supersedes the signup ranking below:** after a rebuild, run it once so the new queue starts in that order. The signup rule stays as the fallback for pages the visitor counter has no data on.
   - **ChatGPT-proven pages come next, outside the scoring** (owner, 2026-12-07): every sitemap page with 3+ signups in the last 60 days whose `acq_source` matches `chatgpt` (same path rules as step 4) that is not yet indexed or requested goes right after the articles, ranked by those signups, ALL exams (the exam weights below do not apply to them), single `/mock/<slug>/paper` pages included; skip /browse, /app, /homework. `detail` = `chatgpt 60d: N`. Why: ChatGPT is 57% of signups and on 12-07 57% of its signups landed on pages the weighted queue had never held (SSC, MPSC, UP Board, CDS, UGC NET were unweighted). Google indexing does not feed ChatGPT (Bing via IndexNow does, automatically); this puts Google's small daily quota on pages already proven to convert.
   - **Articles come first, outside the scoring** (owner, 2026-11-17): every `/blog/<slug>` and `/exams/<exam>/syllabus` URL in the sitemap that is not yet indexed or requested goes at the TOP of the new queue (`day` 0, `rank` 0, page type `blog` or `syllabus`), newest first, before the scored rows. Carry over any pending `day` 0 rows from the old queue the same way. The `/blog` skill adds each new article there when the owner publishes it; a rebuild must not push them down or drop them.
6. Write the CSV with the same columns (empty `status`), show the owner the exam and page-type mix plus Day 1, and update the queue line in the memory note.

## cadetprep — CadetPrep

- **Property:** `sc-domain:cadetprep.in` (domain `cadetprep.in`; queue URLs are `https://cadetprep.in/...`). Standing OK since 2026-11-30 (owner).
- **Google account:** the LWS Pune account, Chrome's default. NOT the PYQ Vault account: Bing's import from that account found no site (2026-11-30).
- **Queue:** `~/Downloads/CadetPrep-google-indexing-queue.csv` on the owner's laptop (laptop only).
- **Log:** memory `project_daily_manual_indexing.md` in the CrackSSB project's Claude memory folder on the owner's laptop, section `**Log:**`.
- **Readings:** in the log line (no registry yet). 4 indexed, 53 not indexed on 2026-11-30. Brand query: "cadetprep" / "cadet prep".
- **Bing** gets IndexNow on every deploy (CrackSSB D47); this command is for Google only.
- **Rebuild:** the queue is the live sitemap (`https://cadetprep.in/sitemap.xml`; it is exactly the code's `PUBLIC_PAGES`). Add every sitemap URL with no row, ranked: pages tied to an open application window first (an age-limit page whose next sitting is open, e.g. `/age-limit/afcat` while AFCAT applications are open), then the other `/age-limit/*` pages, `/attempts-calculator`, `/age-limit`, `/ssb-interview` and any guide, `/` last (the brand page Google finds anyway); `/privacy` never. A page whose content changed a lot since its request (a notice moved its dates) may be queued once more with detail `refresh`.
