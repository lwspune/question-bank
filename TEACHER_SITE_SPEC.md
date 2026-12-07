# Teacher site — spec (2026-12-05)

`createquestionpaper.pyqvault.com`: a question-paper maker for teachers, built
from PYQ Vault's real past questions. Its own product on its own host, so it can
grow (an answer-sheet scanner and more) and be split off later.

## Owner's decisions (2026-12-05)

- **Own subdomain**, not a www path: it may become a separate product. Google
  ranking starts at zero there, so a public www page links in (Phase 4).
- **Who is a teacher:** anyone who signs up on the teacher site. Not verified
  (a teacher cannot be: CLAUDE.md, the 2026-10-01 note in lib/export/access).
- **Teacher Plan:** ₹1,999 for 1 year. Word + PDF, no PYQ Vault watermark,
  the teacher's own name and logo on the paper, unlimited papers.
- **Free:** ONE paper ever, paper and its key together.
- **Chat:** signed in only. 5 messages a day free, 100 a day on the plan
  (India day). It only PICKS real questions from the bank; it never writes one.
- **The builder:** today's /browse view (filters, list, cart), with the chat
  bar at the bottom.

## How it is built

- **One codebase, one database, a third host**, the way intl.pyqvault.com works
  (NICHE_SITES_SPEC.md). `src/lib/sites/teacher.ts` holds every routing rule,
  pure and tested (`tests/teacher-site.test.ts`); `src/middleware.ts` applies it.
  The look is chosen from the PATH (`/teacher/...`) or, on shared pages, from the
  browser's host after mount; never by reading the host in a shared layout.
- **Separable by construction:** the site's code lives under `src/app/teacher/`
  and `src/lib/teacher/`; its data in its own tables (`teacher_accounts` now,
  papers and chat usage later). It reads the question bank only through a small
  set of functions, so a split later means pointing those at an API.
- **Sign-in is per host:** each subdomain keeps its own login cookie (as intl
  does). Same account, signed in separately.
- **Plan scope = `teacher`**, the retired ₹499 Teacher Pass scope. It already
  covers Premium on www (Word downloads, mocks, practice), sits in
  SELLABLE_SCOPES and the DB CHECK, and its plan row `teacher-pass-1y` exists,
  inactive. At launch the owner edits that row at /dashboard/pricing to ₹1,999 /
  365 days and switches it on. The app keeps it off www's /pricing and out of
  every www wall (`TEACHER_SITE_SCOPES` in lib/billing/plans). One comp
  `teacher` grant exists (no expiry); it gets the plan, which is fine.
- **Teacher accounts are left out of every student email and push**
  (`readStudents`), as intl-only students are.

## Phases

1. **Site + accounts (this branch).** Host routing (www `/teacher/*` 308s to the
   teacher host; the teacher host serves `/` from `/teacher`, its own `/welcome`,
   the shared sign-in and legal pages, and 308s everything else to www);
   `teacher_accounts` (migration); `/teacher/welcome` records the account;
   teacher header, no V; robots disallow-all until Phase 2 ships; student emails
   skip teachers; teacher scope kept off www's pricing. Merges DARK: the
   teacher host does not resolve yet, so nothing is public.
   **Launch step (before Phase 2 goes public, owner's OK first):** the host
   name added to `scripts/aws` (CERT_DOMAINS with a new idempotency token, and
   the `cert` job's "reuse a certificate already made" lookup must then match
   the new name list, or it hands back the old three-name certificate;
   prod-template OUR_DOMAINS; dns-template WEB_NAMES + CAA), then aws-prod.yml
   `make_cert`, a deploy with `domains` + `cert_arn`, and `dns_target=aws`.
   Owner by hand: Supabase Auth redirect URL + Google OAuth JS origin, and the
   domain in Vercel if the fallback is still kept. In the same push: flip
   `TEACHER_SITE_LIVE` (Phase 4) and let the teacher host be indexed (its
   robots.txt and home page metadata).
   **Done in two branches (2026-12-05/06):** `feat/teacher-launch-infra`
   (merged: CERT_DOMAINS + token `pyqvault2026c`, the cert job reuses a
   certificate only if it covers every name, `cert-template.mjs find`;
   WEB_NAMES + CAA; OUR_DOMAINS; the dns job's alias check) and
   `feat/teacher-go-live` (held until DNS and sign-in work: the switch on;
   the teacher host's robots.txt open except `/api/`, `/account`, `/papers`,
   `/settings`, `/welcome`, `/browse?`; its sitemap lists `/` and `/pricing`;
   home and pricing indexed, pricing with a canonical; the builder and private
   pages stay noindex).
2. **Builder (branch `feat/teacher-builder`, migration 0321).** Done:
   - **Routes:** the teacher host rewrites `/browse`, `/papers`, `/settings`,
     `/pricing` to `/teacher/...` (query kept). `/teacher/browse` is
     `renderBrowse` with a `teacher` field: teacher header and footer, teacher
     hero, no V, no bookmarks, no notes chips, no reveal meter (answers open
     freely), no student cart pill. Present and Report stay.
   - **Your paper:** the same localStorage cart (`qb:cart:v1`); the pill opens a
     sheet with the title, Save to My papers, Download, Untick all. Editing a
     saved paper loads it into the cart (`replaceCart`) and marks it in
     `qb:teacher:editing:v1`, so Save updates it instead of making a copy.
   - **My papers:** `teacher_papers` (0321): title 1-120 chars, `question_ids
     uuid[]` up to 200, own rows only by RLS, insert only with a teacher
     account, at most 500 per teacher (trigger). `/papers` lists them,
     `/papers/<id>` shows the questions in order with Rename and Download.
   - **Name and logo:** `teacher_accounts.display_name` + `logo_path`, written
     only by the service role (`/api/teacher/settings`, rate-limited, the logo
     checked by its first bytes, PNG/JPEG up to 500 KB) into the private
     `teacher-logos` bucket. Printed at the top of Word and PDF: logo top left,
     name centred above the title (`lib/export/teacherHeader.ts`).
   - **Download gate:** `resolveTeacherExportAccess` (teacher host only; www
     keeps `resolveExportAccess`). Plan or staff: Word (default) or PDF,
     unbranded, with the header. Anyone else signed in: the free paper, a
     branded PDF with no header. The free paper is the student one
     (`free_downloads`, one paper per account, its key counts as the same
     paper), so a student who used theirs on www has none left here.
     Slides and the tagged file are refused there. The papers-a-day limit
     still applies.
   - **Pricing:** `/pricing` shows `teacherSitePlan(plans)` or "opens soon";
     checkout is the usual `useCheckout`. The plan row `teacher-pass-1y` still
     says ₹499 "Teacher Pass" and is off: edit it at launch.
   - **Not checkable headless:** every signed-in screen (save, rename, delete,
     the logo upload, a plan download with the header, the free paper,
     checkout). The owner checks them on a phone after the launch step.
3. **Chat bar (branch `feat/teacher-chat`, migration 0322).** Done:
   - **The bar:** fixed at the bottom of Make a paper (`TeacherChatBar`), with a
     conversation panel above it: each reply, the questions it added (chapter,
     year, difficulty, the opening with its math) and **Undo last change**.
     The conversation stays in this browser (`qb:teacher:chat:v1`, like the
     cart) until **New chat**. Signed out it says "Sign in to ask". "Your
     paper" sits above the bar at any height (`--teacher-chat-dock`).
   - **Only real questions, by construction:** the model never sees or names a
     question id. Three tools (`lib/teacher/chat/tools.ts`): `find_chapters`
     (V's chapter search plus long words cut short, so "trigonometry" finds
     Trigonometric Identities, and a whole subject past the search's 20) gives
     each chapter a C number; `add_questions` asks for N from C numbers with
     topics, difficulty, years, kind and format, and the SERVER picks PUBLIC
     questions, spread across chapters and years, never one already in the
     paper (`pickQuestions`); `remove_questions` drops by position. Changes in
     one model step run one after the other (two adds at once raced in the
     first smoke run).
   - **Route:** `/api/teacher/chat` (POST a message + the paper's ids + the
     picked exam; GET today's allowance). The message row is written BEFORE
     the model runs; the reply carries the new paper, which replaces the cart.
     V's model and loop (`askV`, Haiku 5.5, low effort, cached instructions).
   - **Limits held by the database (0322):** `teacher_chat_messages`, one row a
     message, written by the service role only, read by its owner. A trigger
     refuses a row past 5 an India day, or 100 with a `teacher`/`all`
     entitlement or as staff (SQLSTATE QB429), under a per-teacher lock; a
     failed answer is marked failed and gives its turn back. Tokens are kept
     per row, so the real cost can be read after launch.
   - **Cost, measured:** `npm run teacher:chat-smoke` (real data and model,
     writes nothing) ran a 4-message conversation at $0.0006 a message, about
     ₹0.05, against V's $0.0008.
   - **Not checkable headless:** a signed-in send (the sheet shows a sample
     conversation put in local storage), the 429 and failure messages, Undo.
4. **www landing (branch `feat/teacher-landing`, no migration).** Done:
   - **`/question-paper-generator` on www**, for the search "question paper
     generator" (the teacher host starts at zero in Google). Cached a day, no
     cookies: hero with the two printed files (`TeacherPaperPreview`), live
     previous-year counts, four steps (pick, ask, check, download), the price
     line from the plan row (or "opens soon"), every exam with its count, an
     FAQ that is also its FAQPage JSON-LD, buttons to the teacher host.
   - **One switch, `TEACHER_SITE_LIVE`** (`lib/teacher/landing.ts`), off until
     the teacher host resolves: the page is not indexed and is left out of the
     sitemap, llms.txt and V's NAV_FACTS (the V coverage test lists it under
     NOT_FOR_V meanwhile), and the homepage and /nda "For teachers" banners keep
     their old /browse link. **Flip it in the launch push**: the banners then
     say "Make a question paper" and open this page (owner, 2026-12-05).
   - The FAQ names no price, so it cannot disagree with the plan row.
5. **Later:** the scanner.
