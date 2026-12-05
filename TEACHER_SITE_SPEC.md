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
   domain in Vercel if the fallback is still kept.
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
3. **Chat bar.** Request -> filters -> real questions into the paper; follow-ups
   edit it. 5/day free, 100/day plan, counted per India day in the database.
4. **www landing** `/question-paper-generator`, sitemap, one V line.
5. **Later:** the scanner.
