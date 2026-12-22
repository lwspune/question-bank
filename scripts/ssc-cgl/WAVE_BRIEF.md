# SSC CHSL and RRB NTPC /notes: what differs from SSC CGL Tier I

Written 2026-12-22 (owner: own notes for SSC CHSL and both RRB NTPC levels, every chapter with 5+
questions but Current Affairs; up to 15 agents; no push). **Read `scripts/ssc-cgl/NOTES_BRIEF.md`
first and follow ALL of it** (re-cut, pages, rungs, text rules, "By subject"). This file lists only
what differs; where the two disagree THIS file wins.

## Where you work

The worktree `C:\Users\vilas\Downloads\qb-notes-wave` (NOT the Question_Bank checkout the CGL brief
names). Use absolute paths, or start every shell command with
`cd /c/Users/vilas/Downloads/qb-notes-wave && `. Never touch another folder.

**Name every bank row of the chapter in the plan, PRIVATE rows too.** The dump shows PUBLIC rows only,
so the dry run refuses with `UNASSIGNED ... PRIVATE` (Data Interpretation did). File each PRIVATE row
on the page that matches its old subtopic; `expected` and `total` stay PUBLIC-only.

**Never run the whole-project `npx tsc --noEmit -p .`** (the CGL brief's step): with 15 agents at
once each copy takes 2-3 GB and three of them used up the machine's memory. Type-check only your files:
`generated-papers/_scratch-<prefix>-tsconfig.json` extending `../tsconfig.json` with just your
`_data` files in `"include"`, then `npx tsc --noEmit -p <that file>`.

## Your exam

| | SSC CHSL | RRB NTPC (Graduate) | RRB NTPC Undergraduate |
|---|---|---|---|
| Manifest | `scripts/ssc-cgl/notes-manifest-chsl.json` | `scripts/rrb-ntpc/notes-manifest.json` | `scripts/rrb-ntpc/notes-manifest-ug.json` |
| Plan file | `scripts/ssc-cgl/reshape-chsl/<slug>.ts` | `scripts/rrb-ntpc/reshape/<slug>.ts` | `scripts/rrb-ntpc/reshape-ug/<slug>.ts` |
| Plan `lane:` | `"chsl"` | `"rrb"` | `"rrb-ug"` |
| Plan type import | `from "../reshape"` | `from "../../ssc-cgl/reshape"` | `from "../../ssc-cgl/reshape"` |
| Page / concept slugs | `chsl-<abbr>-*` / `chsl<abbr><2>-*` | `rrb-<abbr>-*` / `rrb<abbr><2>-*` | `rru-<abbr>-*` / `rru<abbr><2>-*` |
| Exports | `CHSL_<ABBR>_<PAGE>_NOTE`, `CHSL_<CHAPTER>_CHAPTER` | `RRB_...` | `RRU_...` |
| Dump | `generated-papers/_cdsk_chsl<abbr>.*` | `_cdsk_rrb<abbr>.*` | `_cdsk_rru<abbr>.*` |
| Tag map | `_tag-chsl-<abbr>.json`, `"exam": "SSC CHSL"` | `_tag-rrb-<abbr>.json`, `"exam": "RRB NTPC"` | `_tag-rru-<abbr>.json`, `"exam": "RRB NTPC Undergraduate"` |
| Report | `_prep-chsl-<abbr>.md` | `_prep-rrb-<abbr>.md` | `_prep-rru-<abbr>.md` |

The manifest's `routes[<subject>]` gives your route and display name. The plan's `subject:` is the
exact DB subject (RRB says `Mathematics`, CHSL `Quantitative Aptitude`). In `title`, write
"<chapter name>: <display name>" (for example "Time and Work: SSC CHSL Maths").

**Exam facts you may state.**
- **SSC CHSL Tier I:** 100 questions in 60 minutes, four parts of 25 (English, General Intelligence
  and Reasoning, Quantitative Aptitude, General Awareness), +2 right, −0.5 wrong. The bank holds 24
  Tier I shifts: 9 from 2024 and 15 from 2025, read from SSC's own response sheets; the keys are SSC's.
- **RRB NTPC CBT 1 (both levels):** 100 questions in 90 minutes, +1 right, −1/3 wrong (about 54
  seconds a question). Graduate: 24 shifts of March 2026, Maths, Reasoning and General Awareness
  mixed in one section. Undergraduate: 32 shifts of May and June 2026, three sections (Maths Q1-30,
  General Awareness Q31-70, Reasoning Q71-100). Keys: RRB's tentative key.
- Nothing else (cut-offs, posts, Tier II) unless you count it from the dump.

## The twin and the overlap

Your manifest row's `twin` is the slug of the SSC CGL chapter of the same name, at the CGL route for
your subject (`scripts/ssc-cgl/notes-manifest.json` routes; Computer Knowledge lives under
`ssc-cgl-tier-2-computer`). It is your TOPIC CHECKLIST and your shape model, and it is also the page
search engines will compare yours with: **write every sentence, example, table, rep and trap
yourself, with new numbers.** Do not copy CGL's page cut either: cut by YOUR rows (a CHSL chapter
often has a third of CGL's rows, so fewer, broader pages). The CGL brief's other twins (CDS, SPI)
apply too. **Never open the other RRB level's notes or plans** (the Graduate and Undergraduate
chapters are written at the same time by different agents and must not read alike). The main
session runs an overlap check against every sibling.

A chapter with no twin (`"twin": null`) has no notes anywhere: build the topic list from the rows.

## Small chapters

Many chapters here have 5 to 30 rows. The CGL rule "a page needs about 8 rows" still holds: a
chapter of 5 to 15 rows is ONE or TWO pages. A one-page chapter's intro must still be over 260
characters (a gate).

## The re-cut, without the database

The worktree has no database keys, so you cannot run `reshape.ts`. Check your plan offline instead:
`npx tsx scripts/ssc-cgl/plan-check.ts <plan> generated-papers/_cdsk_<pre><abbr>.json`
until it prints `PLAN OK`. The main session runs the real dry run (which also resolves repeat
blocks in the transcripts) before applying. Never pass `--apply` to anything.

## Figures

A row marked `IMG`: CHSL figures are at `scripts/ssc-cgl/figures/<shift id>/q<NNN>.png`, RRB at
`scripts/rrb-ntpc/figures/<shift id>/q<NNN>.png` (shift id = the transcript file name, e.g.
`chsl-t1-2024-07-01-s1`, `g1-2026-03-16-s1`, `u1-2026-05-07-s2`; look in the folder if a name
differs).

## Final message

At most 8 lines: `DONE <pre>-<abbr>`, pages / concepts / traps, `PLAN OK` or not, disputed keys
(id prefix + one line each, or "none"), flawed rows with no Note, and any check that did not pass.
Keep tool output small all along.

**Name each page file after the last part of its subtopic slug** (slug `rrb-rmo-subst` means `_data/subst.ts`). The ship step opens the file by that name and stops if it is missing.
