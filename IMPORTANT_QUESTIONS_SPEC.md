# Important questions on the PYQs chapter page (trial: MH HSC 12)

Owner approved the design on 2026-12-07 ("looks good", sample v3). **Built 2026-12-07** (branch
`feat/important-questions-card`; switch `IMPORTANT_CARD_EXAMS` in `src/lib/questions/importantCard.ts`). Two
additions the owner OK'd on the sheet: **multiple-choice rows show their options** (label and text only, never
which is right), and a row whose figure the card leaves out says "Has a figure: see it with the answers."
Every HSC chapter with PYQs has a plan chapter, so the no-card path was not seen on a live page.

## Why

Students search for a chapter in two ways, and we only answer one:

| Search | What they want | Today |
|---|---|---|
| "mh hsc physics rotational dynamics pyqs" | every past question of the chapter | the /questions chapter page; Google and ChatGPT send students here |
| "rotational dynamics class 12 important questions maharashtra board" | a short list to do first | the Top 10 exists, but on `/homework/<plan>/top/<chapter>` (noindex) and inside /board (titled "Textbook Solutions") |

Evidence (2026-12-07):
- **Search Console, last 3 months:** queries containing "important" = 44 impressions, **0 clicks**, nearly all
  chapter-level ("origin and evolution of life class 12 important questions maharashtra board", 11 impressions,
  position 10.1; "elements of group 16 17 18 important questions", position 10.4). Google shows our
  **/questions chapter pages** for them. "repeated" = 5 impressions; "most asked" = 0. Students say "important
  questions", not "most repeated".
- **ChatGPT** sends students to /questions chapter pages (796 visitors 2026-12-04 to 12-07; ~2,000 of ~2,900
  ChatGPT sign-ups in 60 days landed on /questions). The Top 10 pages (/homework) got 2 ChatGPT visitors.
- **Students who land don't find the Top 10:** HSC /questions chapter pages 595 visitors vs HSC /top pages 92
  (an upper bound: /top also counts visits from the Most Asked tab).

So the page that already ranks has no important questions on it. This change puts the existing Top 10 list on
that page. No new URL, no new content.

## What changes (MH HSC 12 only)

Sample (design OK'd): `generated-papers/ui-shots/important-questions-sample/rotational-dynamics-v3.png`
(gitignored, main checkout only), built from the live
`/questions/mh-hsc-12/physics/rotational-dynamics` (127 sign-ups in 60 days, 105 from ChatGPT).

Layout of `/questions/mh-hsc-12/<subject>/<chapter>`, top to bottom:

```
Rotational Dynamics                      (h1, unchanged)
56 PYQs, 2016 to 2026                    (unchanged)
About this chapter v                     (unchanged)

+-------------------------------------------+   orange border (as the old button), flame icon
| (flame) Top 10 important questions     v  |   FOLDED by default
|         Asked again and again by the      |
|         board. Start here.                |
+-------------------------------------------+
  when open: 10 rows, each
    n. <question stem>                         serif, the content font
       Asked 3 times · Feb 2024, Feb 2026, Jun 2026 · 3 marks
       (or "This type asked 3 times" for a type group)
  footer link: Practise all 10 with answers ->  (to the /top page, prefetch={false})

All 56 PYQs                  [Download]     one line: h2 + the existing Download button
[All years] [Last 5 years] [Last 3 years] [More]
8 topics, in teaching order
...                                          (unchanged)
```

1. **The folded card.** A native `<details>`/`<summary>` (no JS needed to open). **All 10 questions must be in
   the server HTML while folded**: crawlers (Google, Bing, so ChatGPT) read folded content only if it is in the
   HTML. Never load the list on tap. Each row: the stem (plain stem as the question pages use, `plainStem` in
   `lib/questionPages/slug.ts`, or the existing math renderer; no images), the asked line and the marks. The
   asked line comes from the plan group: `tier` repeat -> "Asked N times", type -> "This type asked N times",
   then the sittings with month and year (the HSC rows are "Feb 2024", never just "2024": two sittings a year).
   Questions only, no answers in the card (answers stay one tap away on the /top page, which keeps the free-answer
   gate). Card colours: the old button's orange (`border-orange-200 bg-orange-50` family, dark variants
   `dark:border-orange-900 dark:bg-orange-950`); `Flame` icon from lucide. Visible focus ring on the summary.
2. **Remove the "Top 10 most asked" button** (its job is now the card's) for the trial exam only.
3. **"All N PYQs" heading with Download on the same line.** Today the topics heading ("8 topics, in teaching
   order") stays where it is, below the year buttons.
4. **Title.** `questionsLandingTitle` gains a flag for "this chapter has a Top 10": page types
   `["PYQs and Important Questions", "PYQs"]`. `fitTitle` already falls back so the chapter name stays first;
   when the long form does not fit, the old title is kept. Example:
   `Rotational Dynamics: MH HSC 12 Physics PYQs and Important Questions` (check the real output and length in a
   test). Description and canonical unchanged (one variable at a time).
5. **V.** `src/lib/chat/facts.ts` line ~239 describes the chapter page as "then Top 10 most asked and Download".
   Update it to say what an MH HSC 12 chapter shows (a folded Top 10 important questions card, then All N PYQs
   with Download) and what other exams still show (the button). Rule: V is told about everything a student sees.

**Not changing:** `/homework/<plan>/top/<chapter>` stays noindex (it becomes the card's "answers" page);
`/board` chapter pages untouched (105 ChatGPT sign-ups in 60 days land there: never noindex them);
`/homework` plan pages; every other exam's chapter pages (they keep the button and the old title).

## Where the code is

- `src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/page.tsx`: `loadTopTenHref` (line ~242) finds
  the plan slug via `getSubjectChapterTopSlug` and returns only the href. For the trial exam, load the list
  itself with `loadChapterTopPyqs(client, {examId, subjectId, chapterId}, "questions")`
  (`src/lib/homework/chapterTop.ts`, already shared by /board, /notes and /homework, returns null and logs on
  a failed read: the card is dropped, never the page). It loads full board questions
  (`loadBoardQuestions`); the card needs only stem + asked line + marks, so map to a small serialisable
  shape on the server and pass that, not the full slots (page weight, and the server->client prop rule).
  `generateMetadata` (line ~139) sets the title.
- `src/app/questions/_components/ChapterQuestions.tsx` ("use client"): renders the button row (line ~120)
  and the topics heading. Its header comment documents the layout (owner, 2026-12-06): update it.
- `src/lib/seo/pageTitles.ts`: `questionsLandingTitle`, `chapterTitle`, `fitTitle`.
- `src/lib/homework/chapters.ts`: `groupHeading` (wording for the /top page, longer than the card's line;
  write a short sibling for the card, do not change the /top page's).
- The trial switch: one exported constant, e.g. `IMPORTANT_CARD_EXAMS = ["mh-hsc-12"]`, read by both the page
  and the title. Undo = empty list.
- Page is ISR (`revalidate = 86400`); the extra read happens per render, only for the trial exam. Pre-built hot
  paths (`src/lib/seo/prerenderHotPaths.ts`) build under the build fetch limits: fine, but do not widen the
  trial before measuring build time.

## Tests first

- Title: trial exam + Top 10 -> long form; no Top 10 or other exam -> today's title exactly; a long chapter name
  falls back to the old title with the chapter name first.
- The card's row builder (pure): repeat vs type wording, month-year sittings, marks, 10 rows max, order kept.
- Trial switch: only `mh-hsc-12`; other exams render the button (source-level or loader-level test, no jsdom).
- Facts wording for V updated (existing chat facts tests).
- Long-form renderer contract (`tests/long-form-field-renderer-contract.test.ts`): if a stem can carry a table
  or math, render through `BlockText`/KaTeX, not raw text.

## Verify before merging

- `npm run gate` green.
- Dev server: `curl` `/questions/mh-hsc-12/physics/rotational-dynamics` and check the HTML holds all 10 stems
  with the card closed, the new `<title>`, no "Top 10 most asked" button; a CBSE 12 chapter page unchanged;
  an HSC chapter with no plan chapter renders with no card and the old title.
- Page weight: `npm run audit:page-weight` on the Rotational Dynamics page; the card should add a few KB of
  HTML, not the full question payload. Cold-page speed matters (ChatGPT, memory `project_chatgpt_main_channel`).
- Before/after sheet (`npm run ui:shots`), phone 390 + desktop 1440 + **dark mode** (new orange colours):
  Rotational Dynamics plus one Chemistry and one Maths chapter. The open state is behind a tap: say so, and ask
  the owner to open it on a phone.
- Close the dev server and the Edge profiles (`ui-shots-*`) afterwards (owner rules).

## Measure (readout 2 to 3 weeks after the push)

Everything is growing (HSC /questions sign-ups per week: 50, 65, 78, 152, 228 for the weeks from 2 Nov to
30 Nov), so compare against a **control**: CBSE 12 /questions chapter pages, which do not change.

Baselines to record on the push day:
- GSC, Performance, query contains "important", page filter `/questions/mh-hsc-12/`: impressions, clicks,
  position (3 months to 2026-12-07: 44 impressions, 0 clicks site-wide). Same for the CBSE 12 control.
- site_events (our counter, since 2026-12-04): visitors to `^/questions/mh-hsc-12/[^/]+/[^/]+$`, split by
  ChatGPT and Google (2026-12-05 to 12-07: 585 visitors, 247 ChatGPT, 243 Google). Same for CBSE 12.
- Sign-ups landing on HSC chapter pages per week, by source (above), and CBSE 12 the same.
- Add one event, `important_card_open` (props: exam, subject, chapter), sent when the summary is opened, so we
  know how many students use the card.

Success: clicks on "important questions" searches go from 0 to clearly above 0, and ChatGPT visitors and sign-ups
to HSC chapter pages grow at least as fast as the CBSE 12 control. **Undo if** ChatGPT visitors to the trial
pages fall against the control for 2 weeks, or page weight/speed regresses.

If it works: widen the switch to every exam with a published Top 10 plan (94 subjects), the board exams first
(CBSE 12, CBSE 10, MH SSC 10). Then consider the description line.

## Open points for the building session

- Card position relative to "About this chapter" when that is expanded: keep the card below it.
- Whether the card counts toward the free-answer gate: it shows no answers, so no.
- If a chapter's plan has fewer than 10 rows, the card says "Top N important questions".
