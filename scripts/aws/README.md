# AWS lab

The site on a `cloudfront.net` address: CloudFront in front, the server on one Lambda in Mumbai
(ap-south-1), beside the database. AWS plan phase 2 (2026-12-01): measure India routing (Jio,
Airtel, BSNL, ACT), speed from India and the US, the AI-crawler test and SEO parity against Vercel
before any switch. Every answer is `X-Robots-Tag: noindex, nofollow`. www and Vercel are untouched.

- **Run:** a push to `lab/aws` builds (reads production once, owner's OK) and deploys
  (`.github/workflows/aws-lab.yml`). Actions -> AWS lab -> Run workflow with `from_run=<run id>`
  redeploys that run's saved build (7 days) and reads nothing from production.
- **Access:** GitHub OIDC role `github-deploy-pyqvault` in account 094813111570 (project
  "Touch Grass Later" in the PYQVault organisation), trusted for `lab/aws` only. No AWS keys.
- **Files:** `open-next.aws.config.ts` (root; the adapter's AWS config, beside Cloudflare's
  `open-next.config.ts`), `lab-storage.json` (bucket + image repository stack),
  `lab-template.mjs` (the CloudFront + Lambda stack, built from OpenNext's
  `open-next.output.json`; spec `tests/aws-lab-template.test.ts`), `lab-deploy.sh`.
- **The lab is not production:** only the three database settings reach the server (no payment,
  email or push keys), no tag table (revalidateTag does nothing), no revalidation queue (a stale
  page is rebuilt in the server), no visitor country, no image optimiser (the site uses none).
- **Code size:** Lambda takes a zip up to 250 MB unzipped. Past 249 MB the deploy builds a container
  image instead (ECR `pyqvault-lab-server`, 10 GB limit). **That switch does not deploy on the live
  stack:** zip to image replaces the function, and CloudFormation refuses to replace the custom-named
  `pyqvault-prod-server` (2026-12-08: 243 MB failed the deploy at the old 240 cutoff; the site stayed
  on the previous build). The cutoff was raised to 249 to ship; the bundle grew 236 → 243 MB in two
  days, so trim it or make the image move work (a new function name) before it passes 249.
  **2026-12-10 (owner: split, then image):** the 4 routes that print PDFs with headless Chrome
  (67 MB of the 243) run in their own zip function, `pyqvault-prod-pdf` (`functions.pdf` in
  `open-next.aws.prod.config.ts`; CloudFront sends their paths to its own origin). The deploy's
  Sizes step prints both functions; the page check asks the PDF function's address for its 403 and
  a signed-out formula sheet for its 401 (404 = the route or its notes files are missing there). A
  new route that prints with Chrome must join that list (`tests/aws-pdf-function-config.test.ts`
  fails until it does). **2026-12-12 (Part 3): the server is ALWAYS a container image** (10 GB
  limit; ECR `pyqvault-prod-server` / `pyqvault-lab-server`, last 3 kept), under its own name,
  `pyqvault-prod-server-image` (lab `pyqvault-lab-server-image`): each code type has its own name, so
  the move made a new function, wired to CloudFront before the old zip function was deleted. Both log
  groups are kept. The image is built for the chip `server-arch.mjs` picks (ARM unless a compiled
  file is in the bundle): FROM + COPY only, so no emulator, with `--provenance=false --sbom=false`
  (Lambda refuses an image index), and the deploy checks the built image's chip before pushing. Each
  repository's policy lets its own stack's functions pull. `cold-starts.sh <stack>` (lab only) times
  fresh starts; production's are in `run-times.sh` (`cold_starts`, `init_ms`). To go back to the zip:
  revert the change (the zip keeps its own name, so that is a new function again).
- **Cost guard:** budgets in the management account email at any spend over $0.01 and at $10/month.
  A daily cost email reads Cost Explorer through a separate read-only role, `github-costs-pyqvault`
  (`costs-role.mjs`, `.github/workflows/aws-costs.yml`, OPERATIONS.md "Hosting costs").
  Logs are kept 7 days. Idle, the lab costs nothing measurable (pay per request).
- **Take down:** `aws cloudformation delete-stack --stack-name pyqvault-lab`, then empty the bucket
  and delete `pyqvault-lab-storage` (region ap-south-1).

## Production (AWS plan Step 2, owner 2026-12-03)

The stack that will serve www.pyqvault.com: `pyqvault-prod` (+ `pyqvault-prod-storage`), same
account and region. Until the switch it answers on its own cloudfront.net address, noindex on any
host but ours; www and Vercel are untouched.

- **Run:** `.github/workflows/aws-prod.yml`, by hand (`from_run=<run id>` = a saved build, no
  production read) or by a push to `lab/aws` that changes `.github/aws-prod-build` (a build: reads
  production, owner's OK first). Inputs `domains`, `cert_arn`, `cron_enabled` stay empty/false
  until the switch.
- **Beyond the lab:** Node 24; the tag table (`pyqvault-prod-tags`) and FIFO rebuild queue, so
  `revalidateTag` and `revalidate` work as on Vercel (`open-next.aws.prod.config.ts`); the deploy
  seeds the table through `pyqvault-prod-init`; every app setting as a hidden stack parameter;
  the payment-check cron (on since the switch: an EventBridge schedule runs `pyqvault-prod-payment-check`,
  a small function that GETs `/api/cron/payment-check` with the bearer and logs only the status; a deploy
  calls it once; `cron-status.sh` in the check job reads it); alarm emails (`ALERT_EMAIL`). **Not an
  EventBridge connection:** on 2026-12-04 one 401 switched that off for good, and after it was turned
  back on it still got 401 where the same token by hand got 200.
- **Request log (owner 2026-12-13):** CloudFront writes one line per request (time, path, status,
  user agent, cache hit or miss; never cookies) to its own bucket, `RequestLogBucket` of
  `pyqvault-prod-storage`, under `cloudfront/`, deleted after 14 days (it carries visitors' IPs, so
  it never goes into the database). Its own bucket because the classic log needs ACLs, which the
  main bucket has off. Made because server calls went 355k -> 577k a day on 2026-12-12 with page views
  flat. The check job's "Server calls per hour" step (`hourly-calls.mjs`) prints 7 days of hourly
  CloudFront requests beside server calls, from CloudWatch's free metrics.
  Its "Origin Shield, live" step (`origin-shield.mjs`, owner 2026-12-18) lists every distribution in
  the account: each origin's live Shield setting (origins by id, never host) and 24 h requests.
  Its "What reaches the server" step (`request-log-summary.mjs`, owner 2026-12-14) reads the last
  24 h of the log and prints totals only (the repo is public): server requests by kind (link data
  `_rsc`, pages, API, posts, redirects), by visitor (people, Googlebot, ChatGPT search, training-only
  bots, ...), scripts and tools by the name they send (20+ requests; emails and IPs masked, owner
  2026-12-31), by host, the top 20 paths and the slowest. No IP, query string or referrer; ids in
  paths become `:id`. If it says access denied, the deploy role needs `s3:GetObject` + `s3:ListBucket`
  on the log bucket.
- **Who loads one page (owner 2026-12-22):** `gh workflow run aws-prod.yml -f trace_path=<path>
  [-f trace_hours=168]` runs the `trace` job alone (deploys nothing): `request-log-trace.mjs` reads
  that page's loads from the request log (an exact path, or one ending in `*`; 1-336 hours, default
  48) and prints referrer, browser name, CloudFront edge, network, TLS, IST hour, how often each IP
  came back and what else the same IPs asked for. Made for a bot our counter (`site_events`) shows as
  US desktop "direct" visitors, one page each: it runs the page's script under an ordinary browser
  name, so the summary above counts it as people. The run page is public, so no IP, cookie or query
  string is printed, and a browser name shows only with 5+ loads, a referrer site with 5+ and a
  network (first two parts of the IP) with 20+ (`tests/aws-request-log-trace.test.ts` holds both).
- **Firewall (owner 2026-12-15):** the Vercel Firewall's rules, as 403 blocks in the viewer-request
  function, before anything else: two TLS fingerprints, four Chinese cloud networks, five countries
  (CN, BR, BD, PK, AR) and three scraper user agents. The list and why each is there:
  `firewallRules.mjs` (spec `tests/aws-firewall.test.ts`). Blocks only: a function cannot run a real
  challenge, and AWS WAF (which can) costs ~$15-40 a month. Server paths only, not the static files.
  A header CloudFront does not give blocks nothing, so the function records which of country, network
  and fingerprint it saw (`x-pv-fw`, shown on the cloudfront.net address) and the Page check warns
  unless it reads `c1;a1;j1`.
- **Blocks from /dashboard/bots (owner 2026-12-22, migration 0366):** the bot page's Block button
  makes an `edge_blocks` row for a network (AS number) or TLS fingerprint (JA4), 30 days. The database
  refuses a protected network (search, AI clouds, CDNs, big Indian ISPs:
  `private.edge_block_protected_asn`), anything a signed-in visit used in the last 7 days, and
  anything not seen in them. `EdgeBlocksFunction` (`pyqvault-prod-edge-blocks`, every 2 minutes, the
  cron switch) GETs `/api/cron/edge-blocks` (bearer CRON_SECRET), writes the keys into
  `EdgeBlocksStore` (a CloudFront KeyValueStore; key `a:<asn>` / `j:<ja4>`, value the expiry in epoch
  seconds) and POSTs the ids back; with nothing pending it makes no store call (the store's API is
  $1 per 1,000 calls). The request function reads both keys when CloudFront gave the header and
  answers 403 until the expiry; any store error blocks nothing. The function's code is a bundle the
  deploy builds (`build-edge-blocks.mjs`, esbuild, the SDK's key-value store client + JavaScript
  SigV4a signer from devDependencies; the app never imports the SDK, `tests/aws-prod-template.test.ts`
  scans `src/`). After the stack update the deploy runs the LIVE request function once in CloudFront
  (`aws cloudfront test-function`, fails the run if it does not hand the request on) and one sync.
  The counter records `asn`/`ja4` per row from CloudFront's headers on AWS only, so the page's
  network tables fill from the deploy on. Specs: `tests/edge-blocks*.test.ts`,
  `tests/aws-edge-blocks-sync.test.ts`, `tests/aws-firewall.test.ts` ("edge blocks").
- **Bot link preloads (owner 2026-12-16):** right after the firewall, a request carrying
  `next-router-prefetch` whose user agent names ChatGPT-User, OAI-SearchBot, GPTBot, `…bot/`, a
  crawler or a spider gets an empty 204 and never reaches the server; anything from Google is let
  through. ChatGPT's browser preloaded the link data behind every link it saw: 138k server calls a
  day (12-16 request log, 29% of all). A real link click carries no such header, and Next loads the
  page normally when a preload comes back empty. List: `QUIET_PREFETCH` in `firewallRules.mjs`. The
  request log shows the effect: ChatGPT's link data in "What reaches the server" should fall.
- **Origin guard:** CloudFront sends `x-origin-verify` (a secret made once, Parameter Store
  `/pyqvault-prod/origin-secret`); the server answers 403 to anything without it
  (`originGuard.ts`, `guardedStreamingWrapper.ts`), so nobody can call the public function URL
  with a forged CloudFront-Viewer-Country (price) or -Address (rate limits). The page check
  fails the run if the function URL answers anything but 403.
- **Settings (all GitHub secrets; nothing is pulled from Vercel since 2026-12-21):** the build gets the
  12 in `scripts/lib/buildEnv.ts` (a missing one stops the deploy before the build); six runtime-only
  ones (ANTHROPIC_API_KEY, GOPOST_LEADS_SECRET, NDA_TRACKER_IMPORT_URL, PADDLE_WEBHOOK_SECRET,
  QUIZ_IMPORT_SECRET, RAZORPAY_WEBHOOK_SECRET) join only at deploy time; a missing one stops the
  deploy. CRON_SECRET is made once by the deploy (Parameter Store `/pyqvault-prod/cron-secret`):
  only AWS's schedule and AWS's server use it. PADDLE_ENV is read by no code.
- **Cost cuts (2026-12-11; first 10 days $15.04, ~2/3 of it the server function):** (1) each deploy
  uploads its stored pages (4.9 GB, ~20,700 files) under `_cache/<build id>/`, and nothing deleted old
  builds'; after a deploy succeeds, `prune-cache.mjs` deletes all but the live build and the one before
  it (record `_deploys/live-build.txt`; spec `tests/aws-prune-cache.test.ts`). It runs as its own step
  after the Page check, in bulk delete-objects calls, inside a 10-minute budget, and cannot fail the run;
  what is left waits for the next deploy (2026-12-12: one-file-at-a-time deletes timed the deploy out). Old builds' DynamoDB tag
  rows stay on purpose (deleting is billed like writing); the deploy prints the table's size. (2) Origin
  Shield only on the S3 origin: it bills every request passing it, and most server requests cannot be
  cached. (3) The noindex function only on page paths, not static files. (4) The server at 1536 MB
  (was 2048; peak 1,535 MB with Chrome still in it) on ARM, 20% cheaper per second, once Chrome moved
  to the PDF function: `server-arch.mjs` keeps it on x86 with a warning if the built bundle carries a
  compiled file (`.node` or a Linux binary) or is a container image. The PDF function stays x86 at
  2048 (Chrome). After the next push, re-measure the server's peak (`check_only`); 1024 only if it fits.
- **Files:** `prod-template.mjs` (spec `tests/aws-prod-template.test.ts`), `prod-params.mjs`,
  `prod-deploy.sh`, `prune-cache.mjs`, `server-arch.mjs`, `prod-storage.json`.
- **Adding a domain** (done for createquestionpaper.pyqvault.com, 2026-12-05, and data.pyqvault.com, 2026-12-12): add it to
  `CERT_DOMAINS` with a NEW idempotency token (`cert-template.mjs`), to `WEB_NAMES` + the CAA list
  (`dns-template.mjs`), to `OUR_DOMAINS` (`prod-template.mjs`, or CloudFront marks it noindex) and
  to the dns job's alias check; push. Then run `make_cert` (it reuses a certificate only if it
  covers every name, `cert-template.mjs find`), a deploy with `from_run=<the push's run>`,
  `domains=` the full list and `cert_arn=` the new certificate, then `dns_target=aws`. Sign-in on
  the new name also needs its callback in Supabase Auth and its origin in Google (owner); not for
  data.pyqvault.com, whose portal signs in by email + password only (no redirect). A host that is
  for no search engine stays OFF `OUR_DOMAINS` (data.pyqvault.com does).
