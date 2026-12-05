# PYQs pages tidy: spec

**Asked by the owner on 2026-12-05**, from iPhone screenshots of `/questions/nda`. To be built in its own session. The plan below has not been shown to the owner as a mockup yet: **show a phone mockup and get an OK before writing code** (global CLAUDE.md: plan first, TDD, before/after sheet).

Context: on 2026-12-05 the PYQs tab went back to `/browse` for everyone except the superadmin (commit 90495b15c). The PYQs pages (`/questions`, `/questions/<exam>`, chapter pages) stay live: links, search and ChatGPT reach them. The work below improves those pages; it does **not** put the tab back. Bringing the tab back is a separate decision for the owner.

## The problem, in one line

On a phone the exam page spends its first screen on text and cards, a paper box nobody needs and a bar that looks like progress but is not.

## The six changes

### 1. Intro paragraph behind "Know more"

- **Now:** under the H1 on `/questions/<exam>` sits a 4-5 line paragraph ("5,130 previous year questions from 2017 to 2026 in 104 chapters, … where your time pays most"), in `src/app/questions/[examSlug]/page.tsx`.
- **Change:** keep the H1. Put the paragraph inside `<details>` with a summary line "Know more" (the chapter page's "About this chapter" `<details>` is the model, from 2026-10-10: same classes, same chevron).
- **SEO / GEO is safe** because `<details>` keeps the text in the HTML: Google indexes collapsed content on mobile-first, and ChatGPT's crawlers read the raw HTML. The `<meta description>` already carries the same numbers. **Do not** load the text after a click or render it on the client only: that would remove it from the HTML.
- **Same on the other PYQs pages:**
  - `/questions` (index): the paragraph under "Question bank by chapter" (`src/app/questions/page.tsx` ~line 132). The "filter the whole bank" link inside it must stay reachable: keep it inside the panel, or move it next to the H1 as a small link.
  - Chapter page (`src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/page.tsx` ~line 393): the `landingLead` paragraph is still visible above the existing "About this chapter" panel. Move it into that same panel, so there is one panel, not two.
  - **Ask the owner** whether "other pages" also means /notes, /guide or /board intros. This spec covers the three PYQs pages only.
- **Check:** `curl` each page and confirm the paragraph text is in the HTML.

### 2. "For you" cards as a horizontal slider

- **Now:** `PyqsForYou` (`src/app/questions/_components/PyqsForYou.tsx`) stacks up to 3 full-width cards (Continue · N mistakes waiting · Start next · weak spot): about 550 px of a phone screen.
- **Change:** one row that scrolls sideways, like the subject chips: `flex gap-3 overflow-x-auto snap-x snap-mandatory`, each card `snap-start shrink-0 w-[80%] sm:w-auto`, so the next card peeks in and the student can see there is more. From `sm` up, a 2-3 column grid as now (the width is there).
- Cards shorter: one title line + one sub line, the icon smaller; the "Review" action stays inside the card (on the screenshot it is cut off at the right edge, so make sure it fits inside the 80% card).
- Keyboard: each card is a link, so Tab moves through them; the row needs `aria-label="For you"`, and focus must scroll the card into view (the browser does this by default for a focused link in an overflow box).
- Still a client island (it is personal), so the cached HTML is unchanged.

### 3. Remove the "Paper II, General Ability Test" box

- **Now:** each subject tab opens with a shaded box: paper name, "600 marks · 150 questions", the marking scheme, and links to "Past papers as mocks" and "Notes" (`ExamChapterTabs.tsx`, the `s.strip || pastPapersHref || notesHref` block).
- **Change:** delete the box. Mocks and Notes are already tabs in the bottom bar on a phone and in the header on desktop, so no link is lost.
- Then the page no longer needs `loadExamPaperFactsOnly` or `paperStrip` (page.tsx lines ~93-99 and 109): remove that read (one less database read a render) and the `strip`, `pastPapersHref` and `notesHref` props. `paperStrip` is used nowhere else: delete it and its tests in `tests/pyqs-core.test.ts`. The marks line on each chapter ("70 of 600 marks a paper") comes from `loadChapterWeights`, not from this read, so it stays.

### 4. One chapter bar: right · wrong · not done

- **Now:** the bar under each chapter is the chapter's **marks share** against the subject's biggest chapter (`pct` in page.tsx). On the screenshot Vocabulary's bar is full while the chip says 1/333 done: it reads as "done", which is wrong.
- **Change (owner, 2026-12-05): ONE bar with colour segments**, read from data the page already loads (`useMyPyqProgress` → `answered`, `graded`, `right` per chapter, migrations 0312/0313; no migration needed):
  - **Right** = `right`. Green.
  - **Wrong** = `graded - right`. Red.
  - **Seen, no mark** = `answered - graded`. About a third of answers have no verdict: written and numeric reveals, MCQs revealed without a pick (see 0313). **Decision for the owner:** show these as a 4th, light segment ("Seen"), or count them as not done. The spec's suggestion is a light blue "Seen" segment: hiding them makes a student who read 40 solutions look as if they did nothing.
  - **Not done** = `count - answered` (floored at 0). Grey track.
  - Widths are shares of the chapter's question count. A non-zero segment gets at least 2% width so a single answer still shows.
- **Not colour alone (WCAG 1.4.1):** the chip next to the bar keeps its text ("34/120 · 70% right"), the bar gets `role="img"` and an `aria-label` such as "34 of 120 done: 24 right, 10 wrong". Add a one-line legend above the chapter list, signed-in only: "● Right ● Wrong ● Seen ● Not done".
- **Contrast (WCAG 1.4.11):** each segment needs 3:1 against the track and against its neighbour, in light and dark mode. Suggested: emerald-600 / rose-500 / sky-300 on `bg-muted`; check dark mode. Add the pairs to `tests/theme-contrast.test.ts` if the colours become tokens.
- **Signed out:** no bar (there is nothing of theirs to show). The marks line stays as text, so the "most marks first" message is not lost. A signed-in student with nothing answered sees an all-grey bar with "Not started".
- **One bar for both pages:** make a small `ChapterResultBar` component and use it on the exam page **and** on the chapter page's "Your progress" box (`ChapterProgress.tsx`, which today draws one blue "done" bar), so the two pages tell the same story. The chapter page reads per-answer rows (`useMyChapterAnswers`), so it can compute the same four numbers.
- **TDD:** a pure function `resultSegments({count, answered, graded, right})` → four widths + the aria label, with tests for: nothing answered, all right, answered > count (cap), graded = 0, one answer in 333 (min width).

### 5. The Exams side panel does not scroll

- **Now:** on a phone the "Exams" button opens a left sheet (`GuideSideNavSheet` in `src/app/guide/_components/GuideSideNav.tsx`). `SheetContent` is `h-full` but nothing in it scrolls, so the list is cut off below "UP Board Class 12" and the rest cannot be reached.
- **Change:** `SheetContent className="flex w-72 flex-col p-0"`, header stays fixed, `<nav className="flex-1 overflow-y-auto overscroll-contain p-4">`. Add bottom padding for the iPhone home bar (`pb-[env(safe-area-inset-bottom)]`).
- **This sheet is shared by ~120 pages** (guides, notes, mocks: everything on `GuideShell`), so the fix helps all of them. Check on a phone that /mock's and /notes' menus still open and scroll.
- Cannot be screenshotted headless (behind a tap): the owner checks it on the phone.

### 6. Group the exams in collapsible sections

- **Now:** `pyqsSideNav` (`src/lib/pyqs/pyqsNav.ts`) lists "All exams" then every www exam with chapter pages flat (the registry holds 60: 18 school, 18 senior, 24 graduate on 2026-12-05), in registry order; `mineFirst` moves the student's own exams to the top after load. The side nav already supports headed groups (`SideNavItem.group`, `lib/nav/sideNavGroups`, used by /homework), so headings need no new component. Collapsing is new.
- **Proposed grouping (owner said "think about it": confirm before building).** Use the exam's registry `tier`, which every exam must declare and which the /questions exam picker already uses for its stage tabs:

  | Section | Registry tier | Examples |
  |---|---|---|
  | **Your exams** (signed in, from the profile; else the `qb_exam` cookie) | n/a | NDA, Foundation |
  | **Up to Class 10** | `school` | CBSE 10, MH SSC 10, MH Class 9, ICSE 10, UP Board 10, SPI, AISSEE, RMS CET, RIMC, Homi Bhabha, MH Scholarship (Class 4-8), Foundation |
  | **Class 11, 12 and droppers** | `senior` | NDA, JEE Mains, NEET, MHT-CET, CBSE 11/12, MH SB 11, MH HSC 12, ISC, UP Board 12, Karnataka II PUC, CLAT, IPMAT, JIPMAT, UCEED, IISER IAT, Worksheets 11+12 |
  | **After graduation** | `graduate` | CDS, AFCAT, CAPF, UPSC CSE, SSC CGL/CHSL/CPO, RRB NTPC, MPSC, RPSC RAS, UGC NET, CTET, GATE CS |

  - The `school` tier's existing label is "Class 9–10" (`examContext.ts` line ~106), but it also holds Class 4-8 exams (MH Scholarship Class 4, AISSEE Class 6, Homi Bhabha VI), so this menu needs its own label, "Up to Class 10". Do not change the shared label without checking where else it shows.
  - **Open by default:** Your exams + the section holding the current page's exam; the rest collapsed. Signed out with no exam: all collapsed except the current exam's section.
  - Collapse with `<details>`/`<summary>` (no JS, every link stays in the HTML for crawlers; the open state can be set after load for the personal part). Each summary shows a count: "After graduation (24)".
  - Exams in a family (MPSC, SSC, IPMAT, Sainik schools) could fold one level more, as /mock's menu does (`alsoActive`, `members`). Not needed for v1: say so to the owner.
  - The desktop rail (`GuideSideNavRail`) gets the same sections.
- **Alternatives considered:** by kind (entrance / board / government job) mixes ages and needs a new field on every exam; by stage in five steps (Class 9-10, 11, 12, dropper, college) splits NDA's and JEE's students across three headings. Tier matches how students already pick on /questions and /welcome.
- **TDD:** `pyqsSideNav` returns groups in order, every exam with chapters in exactly one group, intl pages unchanged (intl exams only), and an exam with no tier fails a test (it cannot: the field is required).

## Order of work

1. Exams panel scroll (5): a two-line fix with the biggest effect (half the exams cannot be reached on a phone). Can ship alone first.
2. Paper box removal (3): deletions only.
3. Intro behind "Know more" (1), all three pages.
4. For you slider (2).
5. Result bar (4): after the owner answers the "Seen" question.
6. Grouped exam menu (6): after the owner OKs the grouping.

## Done means

- `npm run gate` green; `npm run pyqs:smoke` passes (the exam page's data chain).
- `curl` shows the intro text and every exam link still in the HTML of `/questions`, `/questions/nda` and one chapter page.
- Before/after sheet (`npm run ui:shots -- --pages=/questions,/questions/nda,<a chapter page>`) at phone 390 px and desktop 1440 px, plus dark mode (the bar adds colours). Sent to the owner before merging.
- Not capturable headless, for the owner to check on the phone: the Exams sheet (scroll + sections), the For you slider and the result bar (both signed-in only).
- V: no new page or tab, but if V describes the exam page's parts (`src/lib/chat/facts.ts`, the `/questions/<exam>` line), update the wording for the slider, the bar and the removed paper box.

## Owner's answers (2026-12-05)

1. Bar: **a 4th "Seen" segment**. Built as blue (sky-600 / sky-400), not light blue: a pale segment cannot reach 3:1 on the light track, so the colour is mid blue and a gap in the track colour separates neighbours.
2. Exam menu: **the three stage sections, Your exams on top: OK.** A section opens when it holds the page's own exam.
   - **Then (owner, on the sheet): "Class 9–10" should be Class 4 to 10, or the scholarship exams are missed.** The shared `TIER_LABELS.school` became **"Class 4–10"** (it was shown only by the /questions picker), and the menu now uses `TIER_LABELS` too instead of its own wording, so the picker and the menu name a stage the same way: Class 4–10 · Class 11–12 & droppers · Graduation & after. A test pins the school label to its youngest exam's class.
3. "Same for other pages": **also /notes, /guide and /board.** The PYQs pages are done on `feat/pyqs-page-tidy`; which /notes, /guide and /board intros fold is proposed separately (see the session's proposal) before building.
4. Phone mockup: **OK, build it.**
