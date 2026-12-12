Check a site's search health — Google Search Console (through Claude in Chrome) plus a probe of the live sitemap — compare it with the last run, and end with a ranked list of fixes. READ-ONLY: this skill finds and proposes; it never changes the site, the database or Search Console.

Built 2026-11-29 for PYQ Vault from its core-update audit (Question_Bank memory `project_thin_page_audit_core_update.md`); global since 2026-11-30, one method for every site, what differs per site in **Sites** at the end. The worked examples below are PYQ Vault's. Run it every 2-4 weeks, the week after a Google core update finishes, or when the owner asks "how is SEO doing?".

`$ARGUMENTS`: `[site] [quick]`. `site`: `pyqvault` or `cadetprep`; omitted, the repo you are in decides (Question_Bank -> pyqvault, CrackSSB -> cadetprep); anywhere else, ask. Empty = the full check. `quick` = Steps 1-3 only (Search Console numbers, no sitemap probe).

---

## Rules

- **Read-only.** No "Validate fix", removals, sitemap submits or settings in Search Console without asking. Requesting indexing has its own skill (`/gsc-index`).
- **Every fix goes through the normal flow:** plan → owner OK → worktree branch → tests first → before/after sheet for anything visible → gate → merge. A fix that reworks SHIPPED pages also needs the 360 (scope · blast radius · does it really apply · risk + reversibility · cost · recommendation) before touching it.
- **Numbers, not impressions.** Every finding carries the count that backs it and where it was read.
- Write intermediate files only to the session scratchpad. Close every tab you open.

## Files

- **Log:** the site's memory `project_seo_check_log.md` (its block says where), section `**Runs:**` — one dated block per run with the numbers listed in Step 6. The previous block is what this run compares against. A site's first run creates it.

## Step 1 — Open Search Console

Load the Chrome tools in ONE ToolSearch call (`tabs_context_mcp, tabs_create_mcp, navigate, computer, find, get_page_text, browser_batch, tabs_close_mcp`). `tabs_context_mcp` first, then work in a NEW tab. Property: the site's (its block). Search Console opens in Chrome's default Google account; switch with the account menu if the property is not listed. Sign-in page → stop and ask the owner; never type credentials.

## Step 2 — Indexing (Pages report)

1. `https://search.google.com/search-console/index?resource_id=<property, URL-encoded>` → `get_page_text`: Indexed, Not indexed, and the count per reason.
2. Open these reasons (click the row via `find`), set **Rows per page → 500** (`find` "Rows per page dropdown", click it, then the last option), `get_page_text`:
   - **Crawled - currently not indexed** — the list Google judged not worth indexing. Save the URLs to the scratchpad.
   - **Server error (5xx)** — then `curl` each URL: a `429` with `X-Vercel-Mitigated: challenge` is the **Vercel Firewall**, not our code (2026-11-29: `/homework/*/day|group` were challenged for every visitor; fixed with robots `Disallow`). A 200 now = a one-off.
   - **Not found (404)**, **Soft 404**, **Duplicate without user-selected canonical** if they grew.
3. Probe each crawled-not-indexed URL once (Step 5's script) and group them:
   - **redirects** (old www IMAT URLs 308 to intl) — nothing to do, Google moves them;
   - **assets / OG images / old `/browse?` URLs** — nothing to do;
   - **crawled in the last ~2 weeks** — wait;
   - **long pages (>500 words)** — overlap or low authority, not thin; name the cluster (e.g. the NDA guide sub-pages);
   - **short pages (<150 words)** — the real candidates.

## Step 3 — Search traffic (Performance, last 28 days)

1. Queries: `.../performance/search-analytics?resource_id=<property>&num_of_days=28&breakdown=query`, rows → 500, `get_page_text`. GSC's own query filters (`query=!vault`) return nothing — classify yourself.
   - **Brand** = the query contains one of the site's brand words (its block).
   - Visible non-brand is only part of it: GSC hides rare queries. **Non-brand clicks ≈ total clicks − brand clicks** is the honest figure; the homepage's clicks ≈ brand clicks is the cross-check.
2. Pages: same URL with `breakdown=page`, rows → 500. Group clicks by the site's sections (its block). Report the top groups and their share of non-brand clicks; flag one exam over ~40% (seasonal: HSC peaks before its Feb-Mar boards).
3. **Low click-through:** pages with ≥1,000 impressions and CTR <1%. For each, open its queries: `&breakdown=query&page=*<url-substring>` (the `*` = contains). Classify BEFORE proposing anything:
   - **Brand sitelink** — the queries are "pyq vault": `/about`, `/browse`, `/guide/nda-maths` (2026-11-29). Fine.
   - **Answered in the title** — e.g. the NDA cut-off post at position 5 with the number in its title: the searcher reads it on Google. Fine; never hide the answer to force clicks.
   - **Mismatched intent** — the queries want something else (SPI primes notes shown for olympiad number theory). Fine.
   - **A real gap** — the page ranks for what it is about and the snippet doesn't say why to click. Only these are fixes.
4. **After a core update:** compare the week after it finished with a week before it began (Google's guidance), skipping festival weeks (Diwali). Status dashboard: `https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history`.

## Step 4 — Close the tab.

## Step 5 — Sitemap probe (skip on `quick`)

Count the live sitemap by section, then fetch a sample of each section once (no redirect follow) and measure what a crawler reads. Pages to sample: about 1 in 100 per section, at least 3.

```bash
S=<scratchpad>; curl -s <the site's sitemap> | grep -o '<loc>[^<]*' | sed 's#<loc>##' > $S/all.txt
sed -E 's#https://[^/]+/##; s#/.*##; s#\?.*##' $S/all.txt | sort | uniq -c | sort -rn
```

```js
// node probe.mjs <urls.txt> <out.tsv> : status, redirect, canonical, robots, words, title
import { readFileSync, writeFileSync } from "node:fs";
const [, , inF, outF] = process.argv;
const rows = [["url","status","location","canonical","robots","words","title"].join("\t")];
const g = (h, re) => (h.match(re)?.[1] ?? "").trim();
for (const url of readFileSync(inF, "utf8").split(/\r?\n/).filter(Boolean)) {
  try {
    const r = await fetch(url, { redirect: "manual", headers: { "user-agent": "Mozilla/5.0 (seo-check)" } });
    let c = "", rb = r.headers.get("x-robots-tag") ?? "", w = 0, t = "";
    if (r.status === 200 && (r.headers.get("content-type") ?? "").includes("html")) {
      const h = await r.text(), head = h.split(/<\/head>/i)[0];
      c = g(head, /<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i);
      rb ||= g(head, /<meta[^>]*name="robots"[^>]*content="([^"]*)"/i);
      t = g(head, /<title[^>]*>([\s\S]*?)<\/title>/i).replace(/\s+/g, " ");
      const body = (h.split(/<body[^>]*>/i)[1] ?? "").replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<(header|footer|nav)[\s\S]*?<\/\1>/gi, " ")
        .replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ");
      w = body.split(/\s+/).filter((x) => /[a-z0-9]/i.test(x)).length;
    } else await r.arrayBuffer().catch(() => {});
    rows.push([url, r.status, r.headers.get("location") ?? "", c, rb, w, t].join("\t"));
  } catch (e) { rows.push([url, "ERR", "", "", "", 0, e.message].join("\t")); }
  await new Promise((s) => setTimeout(s, 300));
}
writeFileSync(outF, rows.join("\n"));
```

Read it as follows:

- **Thin section:** most sampled pages under ~150 words AND many of them. A hub listing links is allowed to be short (plan pages, exam pickers); a template repeated hundreds of times with a sentence each is not. 2026-11-29 example: 1,418 `/learn/lesson/*` at ~40 words (one slide in the DOM) → noindex + out of the sitemap.
- Before calling a section thin, **check its clicks in Step 3** (`&breakdown=page&page=*/<section>/`): a short page that brings students (the mock hubs, 22 clicks/28 days) gets MORE content, not noindex.
- **Canonical mismatches:** a canonical on another host that redirects back (intl `/homework/imat-*` named www, which sent IMAT to intl) → fix with `canonicalFor` / `canonicalOnHost` (`src/lib/sites/intl.ts`).
- **noindex on a page that carries our unique data** (e.g. "asked N times" lists) → find where that data has an indexed home before proposing anything; the notes chapter Top 10 (`src/lib/notes/topPyqsSubjects.ts`) is the usual answer.
- Check `robots.txt` on every host the site has (its block lists them and the code behind each).

## Step 6 — Report and log

Report to the owner in this order: what changed since the last run (indexed, crawled-not-indexed, 5xx, total clicks, brand vs non-brand, top exams), then findings ranked by impact, each with its evidence, a proposed fix and the 360 where it touches shipped pages. Say plainly when something needs no fix and why. Offer, do not start, the fixes.

Append to the site's log:

```
- **YYYY-MM-DD:** indexed N · not indexed N (discovered N, crawled-not-indexed N, 5xx N) · 28-day clicks N (brand ~N, non-brand ~N, NN%) · top non-brand: <exam> ~N, <exam> ~N · sitemap N URLs (per host) · thin sections: <list or none> · proposals: <one line each>
```

---

# Sites

## pyqvault — PYQ Vault (Question_Bank)

- **Property:** `sc-domain:pyqvault.com` (covers www and intl). **Sitemap:** `https://www.pyqvault.com/sitemap.xml` (and intl's).
- **Log:** memory `project_seo_check_log.md` in this project's Claude memory folder on the owner's laptop.
- **Brand words:** `vault`, `valut`, `mitvault` (the "pyq vault mit manipal" family is ANOTHER site's brand; count it but say so).
- **Sections:** `/questions/<exam>`, `/notes/<exam>-*`, `/exams`, `/board`, `/question-papers`, `/blog`; group by exam too.
- **Hosts and robots:** `www` from `src/app/robots.ts`, `intl` from `intlRobotsTxt` in `src/lib/sites/intlSitemap.ts`. Canonicals across hosts: `canonicalFor` / `canonicalOnHost` (`src/lib/sites/intl.ts`).
- **Indexing requests:** `/gsc-index pyqvault`.

## cadetprep — CadetPrep (CrackSSB)

- **Property:** `sc-domain:cadetprep.in`, under the LWS Pune Google account (Chrome's default; not the PYQ Vault account). **Sitemap:** `https://cadetprep.in/sitemap.xml`, one host; it is exactly `PUBLIC_PAGES` in `src/lib/auth/routing.ts`.
- **Log:** memory `project_seo_check_log.md` in the CrackSSB project's Claude memory folder on the owner's laptop. Baseline 2026-11-30: 4 indexed, 53 not indexed, 21 web clicks (Search Console overview).
- **Brand words:** `cadetprep`, `cadet prep`. The old name `crackssb` is the repo's, never the readers' (D30).
- **Sections:** `/` (landing), `/ssb-interview` and later guides, `/attempts-calculator`, `/age-limit` and `/age-limit/<exam>`, `/privacy`.
- **Expected not-indexed, no fix needed:** every signed-in page redirects to `/login` for a crawler (the app is behind sign-in); `/sheets/*` are public but `noindex` (SUGGESTIONS.md); the `crackssbai.vercel.app` / `crackssb-bay.vercel.app` aliases canonicalise to cadetprep.in (`metadataBase`). Many of the 53 not-indexed are likely these: count them before calling anything a problem.
- **Hosts and robots:** one host, `src/app/robots.ts` (every crawler allowed, AI ones included, D43). Canonicals: each page's `alternates.canonical`.
- **Bing:** Bing Webmaster Tools (in the PYQ Vault Bing account, verified by meta tag) and IndexNow on every deploy (D47); read Bing's Search Performance and AI Performance there too, if the owner wants Bing in the report.
- **Indexing requests:** `/gsc-index cadetprep`.
