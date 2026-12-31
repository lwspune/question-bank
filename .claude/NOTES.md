# Working notes for Claude sessions (PYQ Vault)

The owner's standing rules for working in this repo, gathered from the laptop's Claude memory and global settings (2026-12-12) so that cloud sessions follow them too. CLAUDE.md stays the source of truth for the product; this file covers **how to work**. Read it before starting a task. If a rule here and one in CLAUDE.md disagree, CLAUDE.md wins. Mention the clash to the owner.

The repo is **public**: never add business figures, student data, emails, keys or machine paths to this file.

## Talking to the owner

- Plain, simple English: short sentences. Explain git and GitHub terms (PR, rebase, force-push) in a line when they come up.
- Give clock times in IST (UTC+5:30), never UTC.
- A short reply ("yes", "#3") to a message that held several questions is ambiguous. Ask again, one question per decision.
- In a brainstorm nothing gets built. Don't end each reply with "shall I build X?".
- Past decisions can be revisited when data or an outside idea shows a better option. Propose it, don't defend the old one.
- A root cause you hand to the owner ("owner to check X") must be checked by you first whenever you can, and never buried under a workaround.

## Planning and scope

- For a new feature or a non-trivial edit, analyse, present a plan and get confirmation before writing code. Then: test first (TDD), implement, verify.
- TDD covers behaviour. Pure CSS, markup or Tailwind-class changes need no test, and don't add jsdom just to assert class names.
- Search the codebase for something that already does the job before proposing a new page, component or feature. Copy how a sibling section (notes, board, mock) already does navigation before designing new nav.
- When the owner agrees a list of parts, build all of them, or ask before cutting one.
- New learning → fold it into new work automatically (a probe, a test, a runbook step). Reworking **already shipped** work to apply it needs a backfill-ledger entry in SUGGESTIONS.md, a short impact analysis and the owner's explicit OK.
- Before scoping an audit or cleanup, ask what authoritative source exists (the printed paper, the official key) and where.
- Never invent advice for students or mockups. Compute it from data, or say nothing.

## Git

- Several sessions share the main checkout. **Never switch its branch.** Start new work in a worktree (`git worktree add ../qb-<name> -b <branch> main`). Merge in a checkout that has `main`, guarded in one chain: `[ "$(git branch --show-current)" = main ] && git merge --no-ff <branch>`.
- Default flow (owner, 2026-12-13, CLAUDE.md "Pre-push gate"; the 12-12 branch-and-pull-request rule is withdrawn): work on a branch in a worktree, run the tests it touches plus `npm run gate:static`, merge `--no-ff` into local main and stop. No pull requests. The owner pushes main later, usually from another session.
- **Never push, a branch or main, unless the owner says "push"**: a push to main deploys. A "go ahead" on a plan, a green gate or a merge is not a push request. Assume the push happens later in another session: write any step that must follow it as `AFTER PUSH: <exact command>`.
- Stage explicit paths, not `git add -A`. Read `git diff --cached` before committing (a shared file can carry another session's hunks), and check that every new import's target is tracked (`git ls-files <path>`).
- After a merge, check `git log --oneline HEAD^1..HEAD`. More commits than you made means foreign work came along.
- Never leave staged or uncommitted work in the shared checkout while a gate runs. Another session can commit it.
- Write commit messages to a file and use `git commit -F`. Run branch, commit, merge and worktree-remove as separate steps, so one failure cannot cascade into a branch delete.
- Conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`), one logical change each. Never commit generated papers (`generated-papers/**/*.xlsx|docx|pdf`).

## Checks and gates

- Before a local merge: targeted tests plus `npm run gate:static`, not the full gate. **Ask before running a full gate** (`npm run gate`). The push hook runs it anyway.
- No gate for a change no check can read (workflow files, deploy shell scripts).
- **Memory (15.6 GB machine).** `npm run typecheck` runs TypeScript 7 (`typescript-7`): about 3.5 GB and 12-25 s. TypeScript 5.9 (still installed for lint and `next build`) needs about 7 GB and 4 minutes, so never call `node_modules/typescript/bin/tsc` for a full check. The typecheck runs one at a time across all worktrees and agents (a lock in the shared `.git`; a second caller prints "waiting" and starts when the first ends). Typecheck once, at the end of a task, not after each edit. While working, run only the tests of the files you changed (`npm test -- tests/x.test.ts`) and the full suite once at the end; a full run that overlaps another session's uses 3 workers instead of 5.
- Never open a worktree as its own VS Code window: each window starts another TypeScript server holding the whole project (1-3 GB). Drive worktree sessions from the main window.
- Never run a local `next build` unless asked: it reads PRODUCTION and has taken the site down. GitHub builds every push.
- Piping a gate through `| tail` hides its exit code. Use `npm run gate`, which prints `GATE_RESULT:` last.
- Gate failures come in three kinds: CODE (fix it), ENVIRONMENT (disk full, out of memory) and SERVICE (quota, billing). Treat each differently.
- A script that loads the whole /notes registry (about 8,200 modules) runs as `tsx --no-cache`, also when you call it directly (`npx tsx --no-cache scripts/…`). Without the flag tsx's cache writes pile up open files and the script dies with EMFILE on Windows (2026-12-19). `tests/tsx-no-cache.test.ts` checks the npm scripts.
- Pass the `source_file` filter to `audit:text` / `audit:keys` / `audit:omml` after an ingest. An unfiltered run re-scans the whole bank.

## Database

- **Never put `.env.local` (production keys) in a folder without `.env.test.local` and run tests there.** A test teardown once swept production and deleted live questions. A new worktree gets `.env.test.local` only.
- A read-only production script for a worktree's code (notes:lint, a dry run) runs from INSIDE the worktree with `--env-file=../Question_Bank/.env.local`. Run from the main checkout against `../qb-x/scripts/...`, the `@/` path alias loads MAIN's `src/`, so the script checks the wrong files (2026-12-23: notes:lint reported 7 errors already fixed on the branch).
- DB writes and migrations go through `psql` with `SUPABASE_DB_URL`: one guarded file, one transaction. The Supabase MCP write tools get declined.
- One production database, no staging. Order destructive or behaviour-changing DDL so the deployed app never meets a schema it can't handle.
- Back up (`npm run db:backup`) before any bulk-write script.
- Apply DDL (`alter table`, constraints) with `set local lock_timeout = '3s'` first, and never while `db:backup` runs. An `alter table` waits behind the dump's locks, and while it waits it blocks every read of that table on the live site (2026-12-26: a constraint change sat 2 minutes behind a backup until the statement timeout).
- Fix a live question in place and recompute `content_hash` with the lane's own builder. Never delete and re-commit. Before making a row PRIVATE, check whether a published mock holds it (it would render blank).
- A fix applied only to a derived store gets reverted by the next generator run. Write it into the source the pipeline reads.
- Scope every write to the slice your pass owns (subject, exam, section), never to a shared identifier alone.

## Content and ingestion

- Ingest only from the board's original papers, never from transcribed compilations, chapterwise docs or spreadsheets (they can only reproduce a gap). Transcribe and solve **as printed**, and let the answer-key gate adjudicate.
- Subagents may be used for question ingestion without asking, at most **3 at once**. Each agent takes one slice, works from the source only, writes a draft and never touches the database or git, nor sees the answer key it will be compared against. The main session reads every draft, settles disputes and alone does DB writes, figures and commits. Exceptions where the owner said **no agents**: the SSC 10 Marathi language paper, MH Class 9 Science and its twin runs, and SSC CGL notes. Ask before using agents on a brand-new ingestion lane.
- Homework grading (nda-tracker `/grade`) may also use subagents, at most 3, under the same draft-only rule.
- A blind re-derivation is blind only if you never saw the stored key. Check the option set and order against the page before trusting any key check.
- A broken or shifted source key is worse than none: triage numbering first, then route each paper SAFE (trust + verify) or BLIND.
- Keep duplicate questions: repetition is a high-yield signal. Conflicting keys between duplicates are a correctness fix.
- Before declaring a corpus COMPLETE, reconcile the work list against the database in both directions.
- New labellers drift from the bank's difficulty scale. Calibrate on old samples and check the mix before committing.
- Every ingested figure is checked for a printed watermark before upload. A visuals pass that finds a missing figure adds it rather than just flagging it.
- Questions you cannot fix (wrong key, broken stem) go on the standing report (`scripts/visuals/NEEDS_OWNER.md`) and are named in progress updates. Fix a wrong solution as soon as you find it, in place.
- No disclaimer or method note ever reaches a student (solutions, books, PDFs). Provenance goes in `derived_model` / `question_reviews`.
- Claude-drawn high-fidelity figures (biology and the like) are rejected. Maths diagrams computed from the numbers are fine.
- When rewriting solution prose, write maths as LaTeX inside math zones, not Unicode symbols.

## UI and product

- Students are mobile-first: design for a phone before a desktop.
- A UI change ships with a before/after screenshot sheet (`npm run ui:shots`), shown to the owner before merging. Copy-only changes get an old-vs-new table. New `/notes` chapters need no sheet. Screens behind a sign-in or a click cannot be captured headless: say so.
- `file:`/`before:`/`after:` variants on `bg-card`, `border` or `rounded-*` classes break the production CSS build, and the local gate can't see it.
- General copy (/start, /about, hubs, signup, homework) never mentions the pass. Before suggesting a pricing or product change, check `src/lib/growth/registry.ts` for a running experiment on it.
- Every PDF download needs a pass.
- `/play` games may use lives, game over, random drops and scores inside a round. Everything else follows the engagement principles in CLAUDE.md.
- Exam-circle team replies end on the last useful line, with no closing question.
- **Class slides (`/dashboard/lessons`):** read `CLASS_SLIDES.md` first, for any exam or subject. Start from evidence: how often a type is asked, what students get wrong, known traps, quick routes.
- Cookie names use underscores (`qb_exam`), not colons.
- **Feature previews (owner, 2026-12-26):** a student-facing feature that gets a first-time preview ships with an entry in `src/lib/featurePreview/catalog.ts`, a clip in `src/components/featurePreview/clips/` (added to `clips/index.ts`, CSS under its own prefix), and a `PreviewSpot` under the feature. The same list feeds the public `/features` page and V's line about it, so keep it current; a new entry rides `chat_settings.feature_previews` unless its feature has its own switch. Each preview shows once per account ever, never two on one visit.

## Dev servers and temp files

- Before starting a dev server, stop the idle ones (and only those). Reuse one already serving this work. `npm run dev:list` lists every project's dev servers with port, start time (IST), live connections and the `taskkill /T` line that stops the whole tree; run it again after stopping yours to prove it is gone.
- Stop the dev server you started as soon as its check is done, with its whole process tree. Prove it is gone from the process list, not just from the port.
- Restart `npm run dev` after adding routes (Tailwind JIT can miss new files).
- Write intermediate files only to the session scratchpad. Images for the owner go in `generated-papers/ui-shots/<date>-<topic>/`. Never delete `generated-papers/ebooks/` builds or the owner's personal files.
- After a merge, remove your own worktree once nothing in it is unmerged. Delete a `node_modules` junction first: a recursive delete follows the junction and empties the main checkout's `node_modules`.

## Verification habits

- A status line in a doc is a claim, not evidence. Check the code or live data before repeating it.
- Diagnose from the actual row and the rendered code, not from a plausible story.
- A green probe proves nothing if it never reached the code (an anon curl to `/dashboard/*` is bounced by middleware first). Auth-gated and click-gated UI can't be proven headless: say so.
- A test can be green because of the bug. Pick test points where the right and wrong answers differ, and assert mappings in both directions.
- When two independent passes fail on the same items, the fault is in what they share.
- Before reporting `user_activity` numbers, check what each event kind means in `src/lib/activity/events.ts` and cross-check a second table.
- A monitoring threshold set from first principles is almost always too noisy on first contact with real data.

## Laptop-only items (not available in cloud sessions)

The global commands `/gsc-index`, `/seo-check` and `/ai-check` (copied into `.claude/commands/`) drive Chrome and read queue files and logs on the owner's laptop, so they only work there. The PYQ source PDFs, backups, Claude memory and `.env.local` also live only on the laptop.
