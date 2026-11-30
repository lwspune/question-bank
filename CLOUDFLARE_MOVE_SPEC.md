# Moving PYQ Vault from Vercel to Cloudflare

Written 2026-11-28. Owner decision the same day: leave Vercel and host on Cloudflare Workers. Supabase stays.
This file is the plan. Nothing in it has been built yet. Each phase ends with a check, and the next phase starts only after the owner's OK.

## 1. Why, in numbers

| Visitors a day | Vercel (a month) | Cloudflare (a month) |
|---|---|---|
| ~1,000 (today) | ~$127 | ~$15-35 |
| 10,000 | $300-450 | $50-120 |
| 100,000 | $2,200-3,700 | $400-900 |

- These are estimates from our billing notes (VERCEL_COST_SPEC.md) and list prices. They are not measurements. Phase 1 measures CPU per request, which firms up the Cloudflare column.
- Today's saving is about Rs 8,000-9,500 a month, which is large for a site this size.
- Cloudflare does not charge for bandwidth or static files. Workers bill CPU time, and waiting on Supabase is not CPU time. The Vercel lines that go away entirely are the CDN tier, Fast Origin Transfer, build minutes and Observability.

## 2. What moves and what stays

**Stays as it is:** Supabase (database, auth, RLS, storage), the GitHub Actions schedules (emails, sweeps, backups, db-health), Resend, Razorpay, Paddle, Anthropic, Clarity, the domain names, and every URL on the site.

**Moves:**

| Today on Vercel | On Cloudflare |
|---|---|
| Vercel Functions in Mumbai (`bom1`) | One Worker built by the OpenNext adapter (`@opennextjs/cloudflare`) |
| Static files on Vercel's CDN | Workers Static Assets (free, unlimited) |
| ISR cache (Vercel's own) | R2 bucket (pages), D1 (tag store for `revalidateTag`), Durable Object queue (background refresh) |
| Vercel Cron, `/api/cron/payment-check` every 30 min | A Cron Trigger on Cloudflare |
| `@sparticuz/chromium` for PDFs | Cloudflare Browser Rendering |
| Vercel Web Analytics + funnel events | Cloudflare Web Analytics for page views; funnel events: see decision D2 |
| Vercel Firewall rule (blocks Lightpanda) | Cloudflare WAF custom rule |
| DNS at GoDaddy | DNS at Cloudflare (domain stays registered at GoDaddy) |
| `deploy.yml` (`vercel build` + `vercel deploy --prebuilt`) | A new workflow: `opennextjs-cloudflare build` + `wrangler deploy`, still on GitHub's free runner |

## 3. Everything in the code that is tied to Vercel

Found by a scan of the code on 2026-11-28. Phase 1 confirms the list by actually building.

| # | Where | What it does | Change | Phase |
|---|---|---|---|---|
| 1 | [vercel.json](vercel.json) | Mumbai region, Vercel Git builds off, the payment-check cron | Replaced by `wrangler.jsonc`; deleted at the end | 5, 10 |
| 2 | [.github/workflows/deploy.yml](.github/workflows/deploy.yml) | Builds and deploys to Vercel, with the `[SENSITIVE]` and service-key guards | New `deploy-cloudflare.yml`. The service-key guard is kept and pointed at `.open-next/`; the `[SENSITIVE]` guard is no longer needed | 5 |
| 3 | `scripts/deploy/fill-vercel-env.ts`, `build-report.ts` | Fills Vercel's locked settings; reports build cost | The fill step goes (the build reads GitHub secrets directly). The build report is kept and taught OpenNext's output | 5 |
| 4 | [next.config.mjs](next.config.mjs) | `cpus: process.env.VERCEL ? 4 : 2`; `serverExternalPackages` and `outputFileTracingIncludes` for Chromium, PDF fonts and KaTeX | Switch on a host-neutral flag (`CI_BUILD=1`, say); drop the Chromium lines once PDFs move | 3, 4 |
| 5 | `VERCEL=1` read elsewhere (prerender budget, `src/lib/seo/prerenderBudget.ts`) | Decides how many notes, formula and board pages are built ahead | Same host-neutral flag | 3 |
| 6 | [src/lib/acquisition/country.ts](src/lib/acquisition/country.ts) | Reads `x-vercel-ip-country` | Read `cf-ipcountry` first, then the Vercel header, so one build works on both hosts. Cloudflare sends `XX` and `T1` (Tor) codes, which must map to null. About 30 files call `readCountry`; none reads the header directly | 3 |
| 7 | `src/lib/http.ts` | Visitor IP from `x-forwarded-for` / `x-real-ip` | Read `cf-connecting-ip` first. Used by rate limits, so a wrong IP would rate-limit everyone as one visitor | 3 |
| 8 | 14 `opengraph-image.tsx` files with `runtime = "edge"` | Share pictures | Remove the edge line. Check that `ImageResponse` and its fonts work under OpenNext (it uses WebAssembly) | 3 |
| 9 | [VercelAnalytics.tsx](src/components/analytics/VercelAnalytics.tsx), `src/lib/analytics/trackFunnel.ts` | Page views and the anon funnel events | Decision D2 | 3 |
| 10 | `/api/export`, `/api/export/formula-sheet`, `/api/export/revision-sheet` ([printPdf.ts](src/lib/export/pdf/printPdf.ts)) | Prints PDFs with headless Chromium; fonts read from disk | Rewritten for Browser Rendering; fonts embedded in the HTML instead of read from disk | 4 |
| 11 | `maxDuration` on about 10 API routes (30-60 s) | Vercel time limits | Not used by Workers. Workers have no wall-clock limit while the visitor is connected, only a CPU limit (set `limits.cpu_ms`). The class invite route, which sends 200 emails one after another, is mostly waiting, so it should be fine; Phase 1 checks it | 5 |
| 12 | `x-vercel-id` / `x-vercel-cache` in probes, docs and `growth/insights.ts` checks | How we confirm region and caching | New checks read `cf-ray` and the OpenNext cache header | 10 |
| 13 | `src/lib/supabase/buildFetch.ts` | Caps build-time load on the database | Kept as it is. It keys on Next's build phase, not on Vercel | none |
| 14 | `after()` in the blog route and IndexNow | Work after the response | OpenNext supports it (`ctx.waitUntil`). Check in Phase 1 | 1 |
| 15 | ~70 `unstable_cache` calls, `revalidateTag` / `revalidatePath`, `revalidate` exports | Data and page caching | Supported once R2, D1 and the queue are set up. This is the main thing Phase 6 proves | 6 |
| 16 | `src/app/notes/*/_data/` (~4,580 files, ~48 MB of text) | Notes content compiled into the server program | Only if the Worker is too big: Phase 2 | 2 |

Not affected: no `next/image` anywhere, `sharp` is used only by local scripts, middleware stays in `middleware.ts` (Next 16's `proxy.ts` is still experimental on OpenNext), `src/lib/gallery/buildInputs.ts` reads files only in the generator, and the sibling apps (nda-tracker, MHT_CET_AI) call the same URLs.

**Settings to copy into Cloudflare** (24 names the code reads): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`, `PADDLE_API_KEY`, `PADDLE_WEBHOOK_SECRET`, `VAPID_PUBLIC_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`, `TEACHER_REQUESTS_NOTIFY_EMAIL`, `CONTACT_NOTIFY_EMAIL`, `SYNC_SHARED_SECRET`, `GOPOST_LEADS_SECRET`, `CRON_SECRET`, `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, `NEXT_PUBLIC_CLARITY_PROJECT_ID`, `NEXT_PUBLIC_FUNNEL_ANALYTICS`, `PDF_BROWSER`, plus `NODE_ENV` and `VERCEL` (which go away). Vercel will not show its Sensitive values, so the owner re-enters each one from its source (Supabase, Razorpay, Paddle, Resend, Anthropic dashboards), not from Vercel.

## 4. Decisions for the owner

| # | Question | My recommendation |
|---|---|---|
| D1 | Workers Paid plan ($5 a month) | Yes. The free plan's 3 MB size and 10 ms CPU limits cannot run this site |
| D2 | Funnel events (`quiz_gate_shown` and the other five) after Vercel Analytics goes | Send them to Clarity as custom events (`clarity("event", ...)`). It is already on every page and costs nothing. The other choice is a small table in Supabase, which is more exact but means one more write per event |
| D3 | Smart Placement (Cloudflare runs the Worker near the database instead of near the visitor) | Decide from the Phase 1 numbers. Indian visitors usually reach an Indian Cloudflare site already, close to the Mumbai database |
| D4 | When to switch the domain | Early on a weekday morning IST, not during a mock deadline or a pass sale. Before 19 December if possible, so the next Vercel cycle is never billed on the $100 CDN tier |
| D5 | How long Vercel stays as the fallback | Two weeks after the switch, then delete the project and cancel the plan |

## 5. The phases

Each phase lists its work, its check, and how long it should take. Work happens in a worktree (`../qb-cloudflare`, branch `feat/cloudflare`), never in the shared main folder, and never with `.env.local` copied in (the 11-18 incident).

### Phase 0. Accounts and inventory (owner, ~1 hour; no code)

1. Create the Cloudflare account and turn on Workers Paid (D1). Create an API token for deploys (Workers, R2, D1 edit) and add it, with the account ID, as GitHub secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
2. Export every DNS record from GoDaddy for `pyqvault.com`: A and CNAME (www, intl, email), MX (GoDaddy mail and Resend's `send`), all TXT (SPF, DMARC `p=quarantine`, Google verification, Resend's DKIM and SPF). Appendix A lists every record visible from outside; the export must hold at least those. Save the export; Phase 8 checks against it record by record.
3. Write down today's baseline for the later comparison: TTFB from India on `/`, a filtered `/browse`, a `/notes` page, a `/questions` page and `/mock`; the error rate on the Vercel Logs page; Vercel's monthly bill so far.

**Check:** the account, the token in GitHub, and the DNS export file all exist.

### Phase 1. Trial on a test address (1-2 days; decides the rest)

On `feat/cloudflare`, add the adapter (`@opennextjs/cloudflare`, `wrangler`), `wrangler.jsonc` and `open-next.config.ts`, with R2 for the cache. Deploy to a `*.workers.dev` address only. The trial build reads production like every build (bounded by `buildFetch.ts`), so it runs once on GitHub's runner, when the owner says so, never twice in a row.

Measure, with a pass mark for each:

| Check | Pass |
|---|---|
| Worker size after compression | Under the Paid limit (10 MiB per Cloudflare's limits page today; confirm the number on the day) |
| Startup time | Under Cloudflare's 1 s startup limit |
| `/`, `/browse` (filtered and bare), `/questions/...`, `/notes/...`, `/board/...`, `/mock`, `/guide/...`, `/pricing`, `/blog/...` | Same HTML as production, checked side by side |
| Middleware: signed-out home cache, `/browse-start` rewrite, intl host redirects | Same redirects and rewrites as production |
| CPU per request on the five busiest pages | Recorded; feeds the cost table |
| TTFB from India (the owner's phone on mobile data, plus curl from here) | Within ~20% of the Phase 0 numbers |
| TTFB of an UNCACHED page from the US (where Googlebot crawls from), with and without Smart Placement | Recorded; decides D3. A Worker running in the US makes every database call cross to Mumbai, and a slow server makes Google crawl less |
| A 200-question Word export with figures | Finishes under the 128 MB memory limit |
| `revalidateTag` from a superadmin edit | The edited page updates |
| V's streaming reply, a Razorpay test order, email sign-in | Work (Google sign-in needs the workers.dev address added in Google Cloud and the Supabase allow-list first; remove them after) |

**Check:** a one-page trial report with each number. If the Worker is too big, Phase 2 is needed. If anything else fails badly (for example, the adapter cannot run Next 16.4), stop and decide with the owner before going further.

### Phase 2. Notes out of the server program (only if Phase 1 says too big; 3-5 days; ships on Vercel first)

- At each build, a script turns each notes chapter into one JSON file. On Vercel those files are served as static files; on Cloudflare they go to R2.
- The two generated loader files ([chapterLoaders.generated.ts](src/lib/notes/chapterLoaders.generated.ts) and `src/lib/chat/notesData.generated.ts`) fetch a chapter's JSON instead of importing its code. Pages and V keep calling the same functions.
- The ~829 diagrams stay as code; notes already name them by key.
- Authoring does not change: the same `.ts` files, types, `notes:lint`, tests and git history. Scripts that run on our machine or GitHub (quiz harvest, gallery, lint) keep reading the `.ts` files.
- Also check the sitemap, the Visuals gallery, V's concept search and the formula sheets, which read notes too.
- Tests first: one test asserts that every chapter's JSON equals what the `.ts` module exports, so the two can never drift.

**Check:** shipped on Vercel; a sample of notes pages per subject looks the same as before (compared as HTML); V answers a notes question; then Phase 1's size check is re-run and passes.

### Phase 3. Changes that work on both hosts (1 day; ships on Vercel first)

Items 4-9 in the table: the host-neutral build flag, country and IP headers that read Cloudflare's names first, OG images off the edge runtime, and the funnel events moved per D2. Tests first for the header readers (a `cf-ipcountry` of `XX` or `T1` gives null; `cf-connecting-ip` wins over `x-forwarded-for`).

Shipping these on Vercel first means the switch day changes only the host, not the code.

**Check:** gate passes; after the push, country is still recorded on new activity rows, OG images still load, and funnel events show up in their new home.

### Phase 4. PDFs on Browser Rendering (1-2 days; can ship on Vercel first)

- Browser Rendering has a REST API that works from any host, so the new PDF printing can go live while we are still on Vercel and be compared there.
- `printPdf.ts` sends the same HTML it builds today to Browser Rendering's PDF endpoint and gets the file back. On Cloudflare it can use the binding instead of the REST call.
- Fonts (the PDF fonts and KaTeX's) are embedded in the HTML as data or served from our static files, so nothing is read from disk.
- `@sparticuz/chromium` and its config lines are then removed.
- The formula-sheet fit step (`npm run audit:formula-sheets`) runs against the new printer, because text width depends on fonts.
- Cost: 10 browser hours a month are included, then $0.09 an hour. That covers thousands of PDFs.

**Check:** the same question paper, answer key, formula sheet and revision sheet printed by both ways, compared page by page (a before/after sheet for the owner, since downloads are what the Premium Pass sells); `audit:formula-sheets` passes; branding (watermark + footer) is present on pass downloads and absent on staff downloads.

### Phase 5. The Cloudflare build and deploy pipeline (1 day)

- New workflow `deploy-cloudflare.yml` on the free GitHub runner: `npm ci`, `opennextjs-cloudflare build` (runs `next build` with the same 8 GB heap), the service-key guard on `.open-next/`, then `wrangler deploy`.
- Runtime secrets go in with `wrangler secret put` (owner re-enters values, see the list in section 3). Build-time `NEXT_PUBLIC_*` values come from GitHub secrets, as today.
- A `staged` run uploads a new version without sending traffic to it (Workers versions + gradual deployments), like today's `--skip-domain`.
- `limits.cpu_ms` set from the Phase 1 numbers, with headroom.
- The payment-check cron moves to a Cron Trigger in `wrangler.jsonc` that calls the route with `CRON_SECRET`.
- While both hosts run, this workflow is started by hand only. `deploy.yml` keeps deploying to Vercel on every push.

**Check:** a hand-started run deploys a version to workers.dev, and the cron fires (its run shows in the payment-check log).

### Phase 6. Cache set-up and proof (1 day)

- R2 incremental cache for ISR pages and `unstable_cache`, D1 tag cache, Durable Object queue for background refresh. Prebuilt pages are copied into R2 at deploy (OpenNext's populate-cache step).
- The prerender budget (`prerenderHotPaths.ts`) stays: the same hot pages are built ahead; the rest on first visit.
- `next.config.mjs`'s `headers()` (a week for icons, a day for the manifest, `/sw.js` never kept) must come out the same; `tests/static-cache-headers.test.ts` is re-pointed at the Worker.
- Cache safety check, as on 2026-07-29: fetch cached pages and grep them for emails, org names and staff-only controls. A cached page is one copy served to everyone.

**Check:** a cached page is served from cache on the second visit; an ISR page refreshes after its `revalidate` time; a tag edit updates its pages; the leak grep finds nothing.

### Phase 7. Side-by-side run on the test address (2-3 days, mostly waiting)

Run the full checklist on the workers.dev deploy (section 6), and leave it up for a couple of days with the owner using it on their phone. Compare errors with Vercel's for the same pages.

**SEO parity**, on a sample of ~50 sitemap URLs across every page type: the same status code, the same redirect target (apex to www, IMAT www to intl, `/request-access`), and the same `<head>`: title, description, canonical, robots meta, hreflang, JSON-LD, OG tags. `npm run audit:page-weight -- --html-diff` already compares page HTML for SEO; point it at both hosts. `sitemap.xml` and `robots.txt` must match byte for byte (apart from `lastmod`). The workers.dev copy must send `noindex` (an `X-Robots-Tag` header on that host only), so Google never indexes the test address as a duplicate of the site.

**Check:** every checklist line passes, the SEO parity sample matches, the owner has used it on a phone, and the error count is no worse than Vercel's.

### Phase 8. Move DNS to Cloudflare, still pointing at Vercel (owner + me, ~2 hours, then 1-2 days of watching)

This step changes who answers DNS, not where the site runs. Doing it on its own day means that if email or sign-in breaks, we know DNS is the cause.

1. Add `pyqvault.com` to Cloudflare; let it scan the records; check every record against the Phase 0 export and add any it missed.
2. **Set every record to DNS only (grey cloud)** for now, so traffic still goes straight to Vercel exactly as today. Mail records (GoDaddy mail, Resend) stay DNS only for good. (`auth.pyqvault.com` does not exist today, checked 2026-11-29: Supabase is reached at its own `supabase.co` address, so nothing about sign-in rides on our DNS.)
3. Turn OFF any "block AI bots" / AI crawl control setting on the zone. The owner's rule: never block AI search or assistant bots (OAI-SearchBot, ChatGPT-User, Perplexity, Claude, Gemini, Meta, Applebot). Recreate the Lightpanda block as a WAF rule. Also OFF: **Managed robots.txt** (Cloudflare can add its own block lines to our robots.txt), **Bot Fight Mode** (it can challenge crawlers; the WAF rule handles the scrapers we do want stopped), **Rocket Loader** and **Email Address Obfuscation** (both rewrite page HTML and can break Next.js pages). Leave "Always Use HTTPS" on and Browser Integrity Check at default.
4. In Search Console, check whether any pages are still indexed under `question-bank-sage.vercel.app`. If so, keep that address redirecting to www until Google drops them, and delete the Vercel project only after (Phase 10).
5. At GoDaddy, change the nameservers to Cloudflare's two. The domain stays registered at GoDaddy.

**Check:** `dig` shows Cloudflare's nameservers; the site, email sign-in, Google sign-in work; mail to an `@pyqvault.com` address still arrives in GoDaddy mail; a test email from Resend arrives with SPF, DKIM and DMARC all passing; Search Console still verifies.

### Phase 9. The switch (owner + me, ~1 hour, then 48 hours of watching)

1. Freeze pushes for the day.
2. Deploy the current `main` to Cloudflare (Phase 5 workflow) and confirm it on workers.dev.
3. Attach `www.pyqvault.com`, `pyqvault.com` and `intl.pyqvault.com` to the Worker as custom domains (the apex still redirects to `www`). This replaces their records that point at Vercel.
4. Nothing else changes: the Supabase auth allow-list, Google origins, the Razorpay and Paddle webhook URLs and the sibling apps' sync URL all use the same domain names.
5. Watch for the first hour: the checklist in section 6 on the live domain, Worker errors and CPU in the Cloudflare dashboard, Supabase load (db-health), a real Razorpay payment if one comes in (or the reconcile job's next run), the payment-check cron.
6. Point `deploy.yml` off (or delete it) so pushes go to Cloudflare only.
7. Fetch a page as Googlebot and as OAI-SearchBot on the live domain (no challenge, same HTML), and run Search Console's URL Inspection live test on the homepage and one notes page.
8. For the two fallback weeks, read Search Console daily: Crawl stats (response time, and server errors by day) and Pages (no rise in "Server error (5xx)" or "Crawled, not indexed"). A Worker over its CPU limit answers with an error Google counts as a server error.

**Check:** the checklist passes on the live domain; no rise in errors or database load over 48 hours; the next morning's GitHub email jobs ran normally; Search Console's crawl response time and 5xx count are no worse than the week before the switch.

### Phase 10. Clean-up (half a day, after two quiet weeks)

- Delete the Vercel project and cancel the Pro plan (D5). Remove `vercel.json`, `deploy.yml`, `fill-vercel-env.ts`, `@vercel/analytics`, the Vercel GitHub secrets, and the `question-bank-sage.vercel.app` entries in the Supabase allow-list and Google Cloud.
- Update CLAUDE.md (Production line, CI gate, Supabase/Vercel plan notes), OPERATIONS.md (monitoring, deploys, secrets), ARCHITECTURE.md, the probes that read `x-vercel-*` headers, and the memory notes. Close VERCEL_COST_SPEC.md with the final numbers.
- Write the first month's Cloudflare bill against section 1's table.

## 6. The checklist for Phases 7 and 9

Signed out on a phone and on desktop:
- `/`, an exam home, bare and filtered `/browse`, a `/questions` chapter page, a `/notes` page with a diagram, a `/board` chapter, a `/guide` page, `/pricing` in India and (VPN) the Gulf price, `/blog` post, an OG image link, `intl.pyqvault.com` and its IMAT pages, a public `/quiz/<slug>` through the lead form.

Signed in:
- Google sign-in and email sign-in; `/me` and the Map tab; start, answer and submit a mock and see its result; `/drill`; V answers, streams and shows maths; save a question; an exam circle message.

Money and downloads:
- A Razorpay checkout opens and a test payment grants the pass (webhook arrives); a Paddle checkout opens on intl; a pass-holder PDF download (branded) and a staff Word download (unbranded, 200 questions).

Staff and background:
- `/dashboard` and a superadmin edit that refreshes its page; an upload preview; the payment-check cron's run; push notification self-test.

## 7. Risks and how each is handled

| Risk | How it is handled |
|---|---|
| The adapter lags Next.js releases; Next 17 / React 19 would wait on it | Accept it; check OpenNext's support before any Next upgrade. Phase 1 proves 16.4 works today |
| The Worker is too big | Phase 2, done on Vercel first where a mistake is easy to undo |
| Higher CPU per request than estimated | Phase 1 measures it; the cost table is redone before Phase 9 |
| 128 MB memory per Worker | Phase 1's 200-question export; if it fails, the export moves to its own Worker or streams its output |
| Email breaks during the DNS move | DNS moves on its own day (Phase 8), every record copied and checked, Resend records DNS only |
| Cloudflare blocks AI bots by default | Phase 8 step 3 turns it off, and the check re-fetches a page as OAI-SearchBot |
| SEO slips: a changed `<head>`, redirect or robots.txt, a crawler challenged, a slower crawl, or the test address indexed | Phase 7 SEO parity sample and `noindex` on workers.dev; Phase 8 bot settings off; Phase 1 US timing for D3; Phase 9 daily Search Console reading |
| A wrong IP header rate-limits everyone together | Phase 3 test; after the switch, check that rate-limit rows show many IPs |
| ISR or tag refresh behaves differently | Phase 6 proves each path before the switch |
| Debugging is harder (Workers are not plain Node) | `wrangler tail` for live logs; the Phase 7 side-by-side run catches most of it before students do |
| Something breaks after the switch | Rollback (section 8) |

## 8. Rollback

Vercel stays deployed, paid and unchanged for two weeks after the switch. To go back: in Cloudflare DNS, point `www`, the apex and `intl` at Vercel again (the old records are in the Phase 0 export), DNS only. Cloudflare's own DNS changes take effect within a minute or two. Then switch `deploy.yml` back on. Nothing in the database depends on the host, so there is no data to move back. Any push made on Cloudflare in between must also be deployed to Vercel before rolling back.

## 9. Effort and timeline

| | Work |
|---|---|
| Phases 0-1 | 1-2 days, then a go/no-go |
| Phase 2 (only if needed) | 3-5 days |
| Phases 3-6 | 4-5 days |
| Phase 7 | 2-3 days, mostly waiting |
| Phases 8-9 | 2 short sessions with the owner, a few days apart |
| Phase 10 | Half a day, two weeks later |

**Total:** about 2 weeks of calendar time if the Worker fits, about 3 weeks if notes must move. The Vercel cycle runs 20th to 19th. A switch by about 5 December lets the two-week fallback end before 19 December, so no further Vercel cycle is paid. A later switch means paying one more cycle, and moving the fallback to Hobby is not allowed (Hobby is non-commercial).

## Appendix A. Phase 0 baseline (2026-11-29, ~08:35 IST)

Time to first byte, signed out, curl from the owner's machine in Pune over broadband, 3 runs each (the middle value; every response from `bom1`). Phase 1 compares the Worker against these from the same machine.

| Page | Vercel cache | TTFB (s), middle of 3 | Range | HTML size |
|---|---|---|---|---|
| `/` | HIT | 0.40 | 0.24-0.49 | 471 KB |
| `/browse` | HIT | 0.26 | 0.25-0.35 | 201 KB |
| `/browse?exam=nda&subject=Mathematics` | MISS (rendered each time) | 0.42 | 0.37-0.94 | 234 KB |
| `/notes/nda-maths/statistics/central-tendency` | HIT | 0.24 | 0.19-0.24 | 1,075 KB |
| `/questions/nda/biology/cell-biology` | HIT | 0.13 | 0.12-0.21 | 685 KB |
| `/mock` | HIT | 0.23 | 0.18-0.28 | 207 KB |
| `/guide/nda-maths` | HIT | 0.25 | 0.11-0.31 | 249 KB |
| `/pricing` | MISS | 0.31 | 0.29-0.48 | 77 KB |

**Vercel bill, cycle 20 Nov - 20 Dec, read 2026-11-29 (day 9):** upcoming invoice **$47.88** = $20 seat + the $20 included credit fully used + **$7.88 on-demand** (before GST). Flat Rate CDN tier **10M requests**: **2.92M used in 9 days**, on course for ~9.7M by 19 Dec, right at the tier edge (the next tier costs $100). Fast Data Transfer: 43 GB included. Error rate: not read; Vercel's Observability and Logs pages would not load in the browser. Phase 7 compares errors on both hosts side by side instead. Phone-on-mobile-data timings are taken in Phase 1, on both hosts at once, because a phone network varies too much from day to day to compare against a number taken earlier.

Every DNS record for `pyqvault.com`, read from GoDaddy's DNS page on 2026-11-29: **21 records** (13 of them also visible from outside). Phase 8 checks Cloudflare's copy against this table line by line. **DNSSEC is off** at GoDaddy (it must be, or the nameserver change breaks the domain). GoDaddy's Forwarding tab was not checked; the apex A record points at Vercel, so the apex redirect is Vercel's, not GoDaddy's.

| # | Type | Name | Value | What it is | On Cloudflare |
|---|---|---|---|---|---|
| 1 | SOA | `@` | ns59.domaincontrol.com | Zone header | Cloudflare writes its own; not copied |
| 2-3 | NS | `@` | ns59 / ns60.domaincontrol.com | GoDaddy's nameservers | Replaced by Cloudflare's two in Phase 8 |
| 4 | A | `@` | 216.198.79.1 | Vercel (apex, redirects to www) | Grey until Phase 9 |
| 5 | CNAME | `www` | 8a63181ab779f5c5.vercel-dns-017.com | Vercel (the site), TTL 30 min | Grey until Phase 9 |
| 6 | CNAME | `intl` | 8a63181ab779f5c5.vercel-dns-017.com | Vercel (intl site) | Grey until Phase 9 |
| 7 | CNAME | `email` | email.secureserver.net | GoDaddy webmail | Grey |
| 8 | CNAME | `secureserver1._domainkey` | s1.dkim.pyqvault_com.bfa.onsecureserver.net | GoDaddy mail DKIM key 1 | Grey (DKIM records must never be proxied) |
| 9 | CNAME | `secureserver2._domainkey` | s2.dkim.pyqvault_com.bfa.onsecureserver.net | GoDaddy mail DKIM key 2 | Grey |
| 10 | CNAME | `b3ec43bf580ffd02e49a0840b81f5eef` | verify.bing.com | Bing Webmaster Tools verification | Grey; keep, or Bing verification is lost |
| 11 | CNAME | `_domainconnect` | _domainconnect.gd.domaincontrol.com | GoDaddy's one-click setup helper | Not needed off GoDaddy DNS; drop |
| 12 | MX | `@` | smtp.secureserver.net, priority 0 | GoDaddy mail | Copy exactly |
| 13 | MX | `@` | mailstore1.secureserver.net, priority 10 | GoDaddy mail | Copy exactly |
| 14 | MX | `send` | feedback-smtp.ap-northeast-1.amazonses.com, priority 10 | Resend bounces | Copy exactly |
| 15 | TXT | `@` | `google-site-verification=t8jszK7Q...` | Search Console | Copy exactly |
| 16 | TXT | `@` | `v=spf1 include:secureserver.net -all` | SPF for GoDaddy mail | Copy exactly |
| 17 | TXT | `send` | `v=spf1 include:dc-fd741b8612._spfm.send.pyqvault.com ~all` | Resend SPF | Copy exactly |
| 18 | TXT | `dc-fd741b8612._spfm.send` | `v=spf1 include:amazonses.com ~all` | The helper record 17 includes | Copy exactly; without it Resend's SPF fails |
| 19 | TXT | `resend._domainkey` | Resend's DKIM public key (`p=MIGfMA0...`) | Resend DKIM | Copy exactly |
| 20 | TXT | `_dmarc` | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` | DMARC | Copy exactly |
| 21 | SRV | `_autodiscover._tcp` | 0 0 443 autodiscover.secureserver.net | Mail app auto-setup (GoDaddy mail) | Copy exactly |

So 18 records are copied (all but the SOA, the 2 NS and `_domainconnect`). Cloudflare's import scan usually misses records it cannot guess by name, so check the Bing record (10), the SPF helper (18) and the SRV (21) by hand.

**The domain itself (GoDaddy, 2026-11-29):** expires 4 June 2027. **Auto-renew turned ON 2026-11-29** (owner's yes; ₹1,599/yr to GoDaddy from the saved card; the page now reads "Renews on Jun 4, 2027"). It stays registered at GoDaddy through this move (only the nameservers change). GoDaddy's offer to turn on auto-renew for the owner's other domains was declined; those are unchanged.

`auth.pyqvault.com` does not exist (no such name). OPERATIONS.md lists `auth.pyqvault.com/auth/v1/callback` among the Google client's redirect URIs; that entry is unused today and changes nothing here.

**Cloudflare (2026-11-29):** account `98a81e66d2ce77f035302fee135893ac` (not a secret), Workers Paid on, R2 on. Deploy token `github-deploy` (an Account API token): Workers Scripts, KV, R2, D1, Pages, Observability write; Account Settings and Workers Tail read; Workers Routes write on all zones. **It expires on 29 November 2027**: make a new one before then and replace the `CLOUDFLARE_API_TOKEN` secret, or every deploy stops. Phase 9 may need Zone DNS edit added for custom domains; a token's permissions can be edited without changing its value.

## Appendix B. What the Phase 1 trial found (2026-11-29 and 30)

Every figure here was measured in a trial run unless it says "estimate". The runs are GitHub Actions runs of `deploy-cloudflare.yml` on the branch `feat/cloudflare-split`. Nothing touched the live site.

### B.1 The limits that apply (Cloudflare's limits page, read 2026-11-30)

| Limit | Value | Our Worker |
|---|---|---|
| Size | 64 MiB uncompressed, on every plan (the old 10 MiB compressed limit was removed on 2026-09-04) | 56.1 MiB with the notes content out |
| Start-up | 1 second | 28 to 40 ms |
| Memory | 128 MB for one running copy of the Worker; past it, Cloudflare finishes the requests in flight and starts a fresh copy | over it (see B.3) |
| Source maps | 60 MiB; the upload is refused past it | 94 MiB, so the upload is switched off |

The first day of the trial measured against the old 10 MiB limit. That was a mistake: the limit had changed three months earlier.

### B.2 Size

| Build | Worker size |
|---|---|
| Turbopack (what Vercel uses) | 248.6 MB. Turbopack copies each shared module into many files, and one Worker carries all of them |
| Webpack | 117.6 MB |
| Webpack, notes content out, minified by wrangler | 56.1 MiB (58.8 MB) |

- About 47 MB of the webpack Worker is notes text compiled in as code. Phase 2 moves it out.
- Wrangler re-prints the server code. Without `"minify": true` that adds about a quarter to the code's size.
- With the notes out, our own server code is 29.5 MB for all 649 page types, and one page type needs about 2 MB of it (5 MB at most).
- Next keeps one "client reference" list per page type: 646 lists, 18.8 MB in the Worker after the adapter shares what it can. Pre-building fewer pages does not shrink them; only fewer page types would. The pre-built page list is 3.3 MB.
- The pre-built pages are 3.8 GB (14,903 files). Uploading them to R2 at deploy time failed after 8 minutes (run 4). The trial deploys without that upload.

### B.3 Speed, and the real blocker

The trial Worker was deployed to its workers.dev address twice (runs 46334120138 and 46337878949) and taken down after each.

- Every request took 2 to 4 seconds to the first byte, 100 out of 100, including `robots.txt` served from cache. The live site takes 0.2 to 0.4 seconds.
- `wrangler tail` showed 1.3 to 1.8 seconds of that is the Worker's own processor time. The database, R2 and D1 were not the cause.
- A counter added to the Worker showed why. A copy that had answered only a light request was reused again and again. A copy that loaded the server answered exactly one page and was never seen again: 25 out of 25.
- When 12 requests arrived at once, several shared a copy before it was dropped, and those took 0.12 to 0.2 seconds inside the Worker. That is what a page costs once the server is loaded.

So the 2 seconds is the cost of loading a 58 MB server for every request, because the loaded server is over the memory limit. Fitting the size limit is not enough. The loaded server has to fit in 128 MB.

Two of the ten pages checked returned errors (`/browse`, `/notes/nda`). Both came from the trial's blanking of the notes content, not from Cloudflare.

### B.4 Where the code runs

| Where | One database read |
|---|---|
| A Worker with `"placement": {"region": "aws:ap-south-1"}` (it ran in Mumbai for requests from India and from the US) | 8 to 13 ms |
| A Worker with no placement, reached through Singapore | 64 to 190 ms |
| A Cloudflare Container started by a request from India (Singapore, 4 out of 4) | 72 to 100 ms |
| A Cloudflare Container started by a request from the US (Chicago) | about 285 ms |

- Containers have no India location and no setting to pin one. A container that first starts for a US visitor stays in the US even when Indian visitors wake it later.
- So the move uses Workers, placed beside the database.
- One reading from one internet provider: this address was served through Singapore while Cloudflare's own site was served from Mumbai. Check the real domain from several Indian networks in Phase 7 (open `<host>/cdn-cgi/trace` and read `colo=`).

### B.5 Ways to get the loaded server under 128 MB

1. Load a page type's client reference list only when that page is asked for. Today all 646 load on the first request. One list loads in 0.5 ms. Nothing a visitor or Google sees changes.
2. Several Workers instead of one. The adapter documents this: a small routing Worker answers cached pages without loading the server, and the server can be split by section. This is the closest match to how Vercel runs the site. It cannot use preview addresses, skew protection or the adapter's own deploy command.
3. Fewer page types. Notes and guides are 340 of the 649, because each subject has its own page file. This rewrites how those pages are produced, so it is the last resort.

Rule from the owner (2026-11-30): the move must not affect SEO. Same addresses, same HTML, same titles, canonical links, sitemap and robots file, proved by `npm run audit:page-weight -- --html-diff` before any switch; and no switch until Cloudflare answers as fast as Vercel does today.

### B.6 Tools the trial left on the branch

| File | What it does |
|---|---|
| `scripts/deploy/mem-watchdog.sh` | stops a build step before the machine runs out of memory, and names the process |
| `scripts/deploy/worker-breakdown.mjs` | what fills the Worker, from the adapter's build map |
| `scripts/deploy/worker-entry.mjs` | the Worker entry: OpenNext's Worker with a guard that keeps `/_content/*` private (Phase 2 step 5; the blanking script `stub-notes-content.mjs` went with it) |
| `scripts/deploy/cloudflare-content-assets.ts` | copies the notes and gallery content files into the static assets under `_content/`, each checked against its manifest |
| `scripts/deploy/asciify-js.mjs` | writes every character above 127 in the built code as an escape (B.7) |
| `scripts/deploy/trial-entry.mjs` | measurement only: shows whether a copy of the Worker is reused |
| `scripts/deploy/check-build-secrets.mjs` | refuses to save a build that holds a secret setting's value |
| `scripts/deploy/measure-worker-memory.mjs` | reads one copy's memory and a processor profile from the local Workers engine |

Workflow inputs: `deploy`, `skip_cache_upload`, `isolate_probe`, `take_down_after`, `save_build`, `measure_memory`.

### B.7 The lab: tests from a saved build, and the fix they found (2026-11-30)

Run 46340678320 saved its built output as the artifact `trial-build` (519 MB, kept 7 days). Before saving, `check-build-secrets.mjs` searched all 66,688 files for the value of each secret setting and found none. `.github/workflows/cf-lab.yml` starts from that saved build, so a lab run needs no new build. It runs on a push to the branch `lab/cf` only; the experiments are in `scripts/deploy/lab-run.sh`.

**Memory of one copy, read in the local Workers engine** (`measure-worker-memory.mjs`):

| Moment | As first built | With the fix below |
|---|---|---|
| Worker loaded, no work done | 114.2 MiB | 59.6 MiB |
| After the first real page | 143.9 MiB | 89.2 MiB |
| After seven page types | about 220 MiB | 109 to 120 MiB |

The limit is 128 MB. The readings after several pages include memory not yet cleaned up, because the engine does not let a test force a clean-up.

**The cause.** The engine keeps a program's text at one byte a character only while every character is in the basic Western set. A single character outside it makes the engine keep the whole text at two bytes a character. Our 54.6 MiB of code held 496 such characters in 57 million (long dashes, curly quotes, a Hindi character range), so it was held as 109 MiB. The bundler's own "ASCII" setting does not remove them, because it leaves search patterns as written.

**The fix.** `scripts/deploy/asciify-js.mjs` rewrites every such character in the built files as an escape, which means the same thing to the program. It runs after the pack and before the deploy. Afterwards the code holds none.

**On real Cloudflare** (lab run 46346320450, deployed from the saved build, taken down by the run):

| | Before the fix (B.3) | After |
|---|---|---|
| Pages one copy served | exactly 1 | 45 and counting, across 8 page types |
| Time to the first part of the answer | 2 to 4 seconds | middle value about 350 ms from India, about 400 ms from the US |
| A request that lands on a brand-new copy | every request | some; these take about 2.3 to 3.7 seconds |

Not tested yet: hours of real traffic across hundreds of page types, the real notes content (every run used the blanked build), the stored page cache, and the page-by-page comparison for SEO.

### B.8 Cloudflare as a cache in front of Vercel, sized (2026-11-30)

From the billing export (pace of 21 to 23 November): about $127 to $136 a month, of which $40 is fixed. A cache in front can only reduce the reads of cached pages and the transfer they cause, about $33 a month, and only the repeat reads. Estimated saving: $13 to $24 a month, plus avoiding the jump to the $100 request tier. So it is a side benefit of the DNS move, not a route by itself. The large saving comes from taking the server off Vercel.

## 10. Next step

Phase 1 is done; Appendix B has what it found. With the notes content out and the escape fix in B.7, the Worker fits Cloudflare's size, start-up and memory limits and answers in about a third of a second. Next, in order: (1) Phase 2 for real, moving the notes content out of the code, shipped on Vercel first; (2) `asciify-js.mjs` as a step of the Cloudflare pipeline; (3) a longer test on the test address with the real content, watching how often a new copy starts; (4) answering cached pages without loading the server, to cut the slow first request of a new copy. Every step is held to the SEO rule in B.5.
