# PYQ Vault design rules and journey maps

**Status: APPROVED by the owner 2026-12-24, all four decisions in Part 5 = yes.** Written after the wave 5 UI analysis (owner: "it feels like it is made by an intern"). **Every UI change from now on is checked against these rules** and its before/after sheet names the rules it applies. Nothing here is built yet: pages change one at a time, each through its own before/after sheet and the owner's OK. Order of work: chapter page, single-question page, paper page, notes chapter (Part 2 says why), then home and the rest. Ledger of proposals: `generated-papers/ui-shots/AUDIT_LEDGER.md` (local, gitignored).

**How to read this.** Each rule says what to do, *why* (the published principle behind it), and *how sure* that is:

- **Standard:** a published standard or a well-replicated finding (WCAG, platform guidelines, decades of usability research).
- **Convention:** what most well-designed products do. The exact number is a choice.
- **Our call:** my judgement for this site and these students. Correct it freely.

Principles say which *direction* to go. They rarely give the exact number. Where a number is mine, it is marked as our call.

---

## Part 1. The rules

### Rule 1. One main action per screen
Each screen (one phone screenful) has at most one filled button: the thing this page is for. Everything else is an outlined button or a plain link.

- **Why:**
  - Hick's law: the more equal choices, the longer the decision.
  - The isolation (von Restorff) effect: one item that looks different is noticed and remembered.
  - Nielsen's heuristic 8, "aesthetic and minimalist design".
  - Material Design reserves its filled button for "the most important action".
- **How sure:** Standard (the direction). "One per screen" is a Convention.
- **What it changes here:**
  - Paper page: "Show answer" sits under every question, so ~70 filled buttons. It becomes an outlined button, and "Report" goes into a ⋯ menu.
  - Notes chapter: "Sign in to download as PDF" stops being the loudest thing on a free page.
- **Repeated per-item buttons are never filled.** Filled is for the page's action, not for every item's.

### Rule 2. Three button types, one filled colour
| Type | Looks | Use for |
|---|---|---|
| Primary | Filled blue (`--brand`), white text | The one main action (Rule 1) |
| Secondary | White, 1 px border, navy text | Other real actions |
| Tertiary | Blue text + icon, no box | "See all", "Read more", next-page links |
| Icon | Icon only, no border, 44 × 44 tap area, `aria-label` | Save, share, ⋯ menu |

- The navy filled button (`variant="default"`) is retired, so a filled button always means the same thing. Today the header "Sign in" is navy and page buttons are blue, so they compete.
- **Why:** Nielsen's heuristic 4, "consistency and standards", and Jakob's law (people expect a control to look the same everywhere).
- **How sure:** Standard (the direction). Four types is a Convention.

### Rule 3. Blue means "you can tap this"
| Colour | Role, and only this role |
|---|---|
| Navy `#0F1D4A` | Text and headings |
| Grey `#55657F` | Secondary text (dates, counts, captions) |
| Blue `#1D4ED8` | Things you can tap: primary buttons, links, the active tab, the selected chip, the focus ring |
| Amber | "Important / look here": Top 10, warnings. One meaning |
| Green / red (`--result-*`) | Right / wrong / progress only, always with a word or icon beside it |
| Navy band | One brand moment per page (the hero), as today |

- **Not blue any more:** big stat numbers, heading accent bars, year tags, question-number chips. They become navy or grey. If a student taps something blue and nothing happens, that is a dead tap (`DEAD_TAPS.md` measured 10% of reveal taps as dead).
- **Why:**
  - Don Norman's *signifiers*: what something looks like should say what it does.
  - Colour roles in Material 3.
  - WCAG 1.4.1: colour is never the only signal, because about 1 in 12 men cannot tell red from green.
  - WCAG 1.4.3: text contrast 4.5 : 1, already enforced by `tests/theme-contrast.test.ts`.
  - WCAG 1.4.11: 3 : 1 for buttons and borders.
- **How sure:** Standard for contrast and colour-as-only-signal. "Blue only for taps" is a Convention used by most calm products.
- **Unchanged (off-limits):** the /notes and /guide teaching colours, and V's indigo.

### Rule 4. Five text sizes, nothing under 12 px
| Size | Use |
|---|---|
| 12 px | Captions, meta (year, marks, counts) |
| 14 px | UI text: buttons, labels, list rows |
| 16 px | Body text and question text |
| 20 px | Section headings |
| 28 px (phone) / 32 px (desktop) | Page title |

- **Weights:** 400 regular, 600 for headings and buttons. Line height 1.5 for body text, 1.25 for headings. Body lines at most ~75 characters on desktop.
- **Today:** 13 sizes are in use. 235 places set page text under 12 px (`npm run audit:design`), and about 4,000 use 12 px (`text-xs`) for meta, so most small text sits at the floor already. That is the "big boxes, tiny grey text" look: bulky and cramped at once. (Corrected 2026-12-24: the first count, 3,075, included about 2,800 labels inside notes diagrams, whose size is in SVG viewBox units and scales with the drawing. Diagram labels are not page text and are not under this floor.)
- **Why:**
  - A modular type scale, a standard typographic practice: fewer sizes make a clear order of importance.
  - Apple's minimum is 11 pt and Material's smallest label is 11 sp.
  - Body text of 16 px is also what stops iPhone Safari zooming in when a student taps a text box.
  - Line length of 45 to 75 characters comes from Bringhurst's *Elements of Typographic Style* and is backed by reading studies.
- **How sure:**
  - The 12 px floor is our call: one step stricter than Apple, because many students read on cheap, small phones.
  - The five sizes are a Convention.
  - The one exception is the bottom-nav labels at 11 px, which matches iOS and Android tab bars.

### Rule 5. One box deep
A card can hold rows, dividers and spacing, but never another bordered box. The only things allowed inside a card with their own border are an input field, a maths/code block or an image.

- A list of similar things is **one card with divider rows** (as wave 2 did for chapters and mocks), not a card per item.
- A card per item is only for items that carry their own content and actions (a question card).
- **Three corner sizes only:**
  - 8 px for buttons and inputs;
  - 12 px for cards;
  - fully round for pills and avatars.
  - Today: seven.
- **Why:**
  - Gestalt "common region" (Palmer, 1992): a border already says "these belong together", so a second border inside adds no meaning and costs width.
  - Gestalt "proximity": spacing groups things more quietly than lines.
- **How sure:** Standard (the principle). "One deep" is our call.
- **What it changes here:** the desktop chapter page today has a question card inside a set box inside a topic card, three borders before the text.

### Rule 6. Spacing on a 4 px grid, related things closer
- Steps of 4, 8, 12, 16, 24, 32 and 48 px.
- Side padding is 16 px on a phone and 24 to 32 px on desktop.
- The gap inside a group is always smaller than the gap between groups.
- **Why:** Gestalt proximity. The 4/8 px grid is what Material and Apple use.
- **How sure:** Standard (proximity). The grid is a Convention. It fits the spacing tiers already in CLAUDE.md.

### Rule 7. Every page has the same three layers
1. **Top (the first phone screen):**
   - breadcrumb (one line);
   - title;
   - one line of facts ("56 PYQs, 2016 to 2026");
   - the page's ONE main action;
   - tools that act on the content (filters, year pills) go directly above that content.
2. **Middle:** the content. Long introductions fold to 2 to 3 lines with "Read more". Promos and explainers come after the first real piece of content.
3. **Bottom: "Next step".** One primary action that continues the journey, plus at most 3 tertiary links. Never a dead end.

- **Why:**
  - Nielsen Norman Group's eye-tracking: people scan the top and the headings first ("layer-cake" pattern).
  - Information foraging theory (Pirolli and Card): people follow the link with the strongest "scent" of what they want, and leave when there is none.
  - The "inverted pyramid": most important first.
  - Progressive disclosure (Nielsen): show the rest on request.
- **How sure:** Standard.
- **What it changes here:**
  - Chapter page: Notes, Chapter test, Practice and Filters move from the very bottom. Filters go up with the year pills. The chapter test becomes the bottom "Next step".
  - Notes chapter: the main action becomes "Start reading topic 1". The PDF goes secondary, and the chapter test becomes the next step.

### Rule 8. Say it once
- What the page already states (the exam name, "Tap an option to check", the subject) is said once at the top, never on every item.
- A row shows at most 3 pieces of meta and at most 2 visible actions. The rest go into a ⋯ menu.
- **Why:** Nielsen's heuristic 8, and Tufte's "data-ink" idea: every mark should carry information.
- **How sure:** Standard (the direction). "3 and 2" is our call.
- **What it changes here:**
  - the chapter-test list ("MH HSC 12 … · Chapter test" on every row);
  - the Report link under every question;
  - the generic book icon on about half the exam cards (either a real icon per exam family, or no icon).

### Rule 9. One component per job
The same job looks the same everywhere.

- **Exam picker:** today there are four designs (home pill cloud, home cards on the same page, /browse folding groups, /exams rows). It becomes one picker, with the student's own exam first.
- **Language switch:** one control (today the paper page has a link *and* a switch).
- **Counts:** one source and one word. "PYQs" means past-year questions only. Textbook and practice questions are always named separately. Today:
  - home says 1,42,909 and /browse says 1,91,562;
  - Rotational Dynamics shows 56 on its questions page and 96 on its notes page.
- **Why:**
  - Nielsen's heuristic 4.
  - Heuristic 6, "recognition rather than recall".
  - Stanford's web-credibility research (Fogg, 2002): visible mistakes and contradictions lower trust in everything else on the site.
- **How sure:** Standard.

### Rule 10. Reach, and nothing covering anything
- Tap targets are at least 44 × 44 px, with 8 px between them.
- On a phone, the main action is full width and in the lower half where it can be.
- The floating V button never covers a control. Every page gets bottom room for it, as /me did in wave 3. Today it covers a Start button on /mock.
- **Why:**
  - WCAG 2.5.5 (44 px, AAA) and 2.5.8 (24 px minimum, AA).
  - Apple's 44 pt and Material's 48 dp.
  - Fitts's law: bigger and closer targets are faster to hit.
  - Steven Hoober's field studies: about half of people use a phone one-handed, so the bottom of the screen is easiest to reach.
- **How sure:** Standard.

### Rule 11. Value before the sign-in ask
- On a free page, a sign-in wall is never the loudest element.
- The ask appears at the moment the student has something to keep (a finished test, mistakes to fix, a saved question), and says in one line what signing in gives them.
- **Why:**
  - "Lazy registration" or "gradual engagement" (Luke Wroblewski).
  - Reciprocity: people give more after they have received something.
  - This also follows the project's own engagement gate ([[signup-gate-placement]]: gate the reward, not the door).
- **How sure:** Standard for the pattern. The data below shows the paper page, where students see value first, already converts best (17% go to sign-in).

### Rule 12. Accessibility stays a hard floor
- Visible focus rings.
- `aria-label` on icon-only buttons.
- AA contrast in light and dark modes.
- Every core flow works by keyboard.
- These are already the owner's rules. Listed so a redesign never trades them away.
- **How sure:** Standard (WCAG 2.2 AA).

---

### Rule 13. Never redesign away what search engines read
Before changing an element, check whether it carries search value. If it does, the redesign may restyle it but must keep:
- **its text in the server HTML**, folded or not. A list a crawler only sees after a tap is a list Google and ChatGPT never read;
- **the words students search for**, visible on the page ("important questions", not our own name for it, "most asked");
- **its heading level, its links and anything the page title or structured data depends on.**

- **Elements known to carry search value** (check the spec for any other): the Top 10 important questions card on chapter pages (`IMPORTANT_QUESTIONS_SPEC.md`: Google clicks on "important questions" went from 0 to 7 within two weeks of it going live), page titles and descriptions (`lib/seo/pageTitles.ts`), the chapter lists and question text on `/questions` and `/board` pages (most sign-ups arrive from Google and ChatGPT on them).
- **Start every redesign from an inventory of the live page:** fetch its server HTML and list every heading, fold (`<details>`), internal-link group and signed-in-only block, top to bottom. The mockup accounts for every row (kept, moved, restyled, or removed with a reason the owner approves). Added 2026-12-24: the first chapter-page mockup dropped "About this chapter", the 56 question-page links, "More questions with full solutions", 10 of 15 chapter links and the exam list, and renamed "All 56 PYQs"; the owner caught it.
- **Prove it before merging:** save the live server HTML first (`npm run audit:page-weight -- --save-html=<dir> --pages=...`), then `npm run audit:page-weight -- --html-diff --redesign[=allowed.json] --before=<dir> --after=http://localhost:3000 --pages=...`. A heading added or removed, or a URL the page no longer links at all, blocks (exit 1) unless the owner approved it in `allowed.json`; moved items, new link text, extra links and changed text are listed for review. In Git Bash set `MSYS_NO_PATHCONV=1`, or `/questions/...` turns into a Windows path.
- **An element under a running experiment keeps its look until its readout** (the Top 10 card's widening: readout ~2027-01-07).
- **Why:** 57% of students arrive on a deep page from search (Part 2); a cleaner page that ranks worse loses more students than it gains.
- **How sure:** Standard (Google's own guidance: content must be in the HTML to be indexed reliably). Added 2026-12-24 after the first chapter-page mockup turned the Top 10 card into a "10 most asked" button; the owner caught it.

## Part 2. How students move today (data)

*Source: `site_events`, the week 17-24 Dec 2026, www only, `page_view` events. "Entries" = visitors whose week started on that page type. "Left" = no second page view from that browser that week. Ad blockers send nothing, so these are floors.*

**Bots are left out (corrected 2026-12-24).** A visitor whose first page view is `source = 'direct' and device = 'desktop' and coalesce(country, '') <> 'IN'` is counted as a bot: 3,004 of that week's 19,080 entries (16%). Almost all of them leave after one page, so leaving them in made some pages look far worse than they are: the single-question page read 95% (1,290 of its 1,631 entries were bots), the notes chapter 68% and /browse 69%. **Any journey readout adds this filter**, on the visitor's FIRST page view: `and not (source = 'direct' and device = 'desktop' and coalesce(country, '') <> 'IN')`. It drops a few real overseas desktop students too; that is the price of a filter that needs no bot list.

| Entry page | Entries | Left after 1 page | Top next steps |
|---|---|---|---|
| Chapter page | 6,284 | **50%** | another chapter 21%, sign-in 6%. Notes and test each under 4% |
| Paper page | 1,613 | 50% | another paper 26%, **sign-in 17%** |
| Notes chapter | 914 | 52% | another notes chapter 29%, sign-in 10%. Test under 4% |
| Notes index | 875 | 19% | a notes chapter 67% |
| Home | 826 | 18% | /exams 38%, sign-in 11%, questions index 10% |
| Questions index | 738 | 16% | a chapter 58%, /browse 13% |
| /exams page | 640 | 25% | a chapter 26%, /browse 17%, mocks 9% |
| Mock list | 469 | 38% | more mock lists 33%, sign-in 12%, **a mock only 9%** |
| /me | 465 | 8% | other /me tabs 32%, a chapter 11%, /board 10% |
| Single-question page | 359 | **75%** | another question 14% |
| /browse | 260 | 31% | more /browse 37% |

**What it says:**
1. **Most students arrive deep** (a chapter, paper, notes or question page from Google), not on home. Home is the 5th entry page. So the design effort belongs on the chapter, paper and question pages first.
2. **The next step is not working.** From the chapter and notes pages, under 4% reach a chapter test, the step that turns a reader into a student.
3. **The single-question page is the worst dead end:** 75% leave, the highest of any entry page. It is small (359 real entries a week), so it matters less than its rate suggests.
4. **Index pages work** (notes index, questions index): students pick something. Lists are fine; the pages they lead to don't lead on.
5. **Pages with a clear value moment convert to sign-in best:** the paper page at 17% and mock results at 13%.

---

## Part 3. The three journeys, and each page's one main action

### Journey A. The Google student (57% of entries: 9,170 of 16,076 that week, bots left out)
*Goal: "Find the questions for my chapter and check whether I can do them." Then: "How do I do better?"*

```
Google ──► Chapter page ──► try questions ──► Chapter test ──► Result ──► Sign in to fix mistakes ──► /review
   │                                              ▲
   ├────► Single-question page ──► rest of chapter┘
   └────► Paper page ──► Show answer ──► Sign in to get it checked / next paper
```

| Page | Its ONE main action (top) | Next step (bottom) |
|---|---|---|
| Chapter page | Open the Top 10 important questions card (stays a folded card with its 10 questions in the HTML: Rule 13) | **Test yourself: 10 questions, 15 min** |
| Single-question page | Check your answer | **Next question in this chapter** + "All 56 in Rotational Dynamics" |
| Paper page | Start the paper (answer as you go) | Get it checked / next paper of this subject |
| Notes chapter | Start reading topic 1 | **Take the chapter test** |
| Chapter test result | Fix your mistakes (the sign-in ask lives here) | Next chapter's test |

**Measure after:** the share of chapter-page entries that reach a chapter test (today under 4%), and the share leaving the single-question page (today 75%). Both with the bot filter above.

### Journey B. The new student who starts at home
*Goal: "Get to my exam's material in two taps."*

```
Home ──► pick exam (one picker, own exam first) ──► Exam page ──► Sit a paper  or  Start a chapter
```

| Page | Its ONE main action | Next step |
|---|---|---|
| Home | Pick your exam (the picker *is* the hero, not a slideshow of another exam) | How it works, after the picker |
| Exam page | Sit a past paper (or, for board exams, start with the most-asked chapter) | Chapter list |
| Mock list | Start the first paper (grouped by subject, own subject first) | My attempts |

**Measure after:** home → exam page in one tap (today 37% reach /exams). Mock list → a mock started (today 8%).

### Journey C. The signed-in student coming back
*Goal: "What should I do today?"*

```
/me ──► today's one task (fix N mistakes / next paper / next chapter test) ──► result ──► back to /me, progress shown
```

| Page | Its ONE main action | Next step |
|---|---|---|
| /me | Today's single task (the Today card), nothing else filled | Progress, Map tabs |
| /review, /drill | Start fixing | Back to /me with the count gone down |

This journey is already built around `ENGAGEMENT_SPEC.md`. The rules here change its look, not its logic.

---

## Part 4. How the rules stay true after today

The owner's rule is that a learning becomes a check, not a memory. These landed before the first page redesign, test first, so the first page is built on the tokens rather than retrofitted.

- **Tokens, not one-off values:**
  - the five text sizes go into `tailwind.config` as named sizes;
  - the Button component drops to the four types in Rule 2;
  - the corner sizes drop to three.
- **A ratchet test like the em-dash one:** any `src/` file that *gains* a text size under 12 px, a raw palette colour outside /notes, /guide and V (amber is left out: it is the one "important" colour and has no token yet), or a retired Button type fails the gate. Existing uses come down page by page as each page is redesigned. **Built 2026-12-24:** `tests/design-ratchet.test.ts`, report `npm run audit:design`, lock in a drop with `-- --update`; core `scripts/lib/designRatchet.ts`.
- **The tokens (built 2026-12-24):** text sizes `text-caption` 12 · `text-ui` 14 · `text-body` 16 · `text-section` 20 · `text-title` 28 · `text-title-lg` 32; corners `rounded-control` 8 · `rounded-card` 12 · `rounded-full`; buttons Primary `variant="brand"`, Secondary `"outline"`, Tertiary `"tertiary"`, Icon `"ghost"` + `size="iconTap"`. A new named size or corner must also be added to `cn()` in `src/lib/utils.ts`, or tailwind-merge reads it as a colour and drops it.
- **The before/after sheet** for every UI change also lists which rules it applies.

## Part 5. Decisions (owner, 2026-12-24: all yes)

1. **Header "Sign in" becomes an outlined button.** The page's own action is the one filled button (Rules 1 and 2).
2. **Header Learn / Store / Play: same style as the other header links, same place.** Their place stays until Learn's header readout (~2027-01-21, 28 days after it went live on 2026-12-24); only their louder tinted-pill style goes.
3. **The 12 px floor is applied page by page** as each page is redesigned, not in one sweep (235 uses, corrected 2026-12-24 from ~3,000, which counted diagram labels).
4. **"PYQs" means past-year questions only, everywhere.** Textbook and practice questions are counted and named separately, so the same kind of number never shows two values (home 1,42,909 vs /browse 1,91,562 on 2026-12-24).

## Sources (for checking)
- Jakob Nielsen, *10 usability heuristics for user interface design* (NN/g, 1994, updated 2020).
- W3C, *WCAG 2.2*: 1.4.1, 1.4.3, 1.4.11, 2.5.5, 2.5.8.
- Apple *Human Interface Guidelines* (layout, typography); Google *Material Design 3* (buttons, colour roles, type scale).
- Hick (1952) / Hyman (1953) on choice reaction time; Fitts (1954) on target acquisition.
- von Restorff (1933), isolation effect.
- Palmer (1992), common region; Wertheimer's Gestalt grouping laws.
- Pirolli and Card (1999), information foraging.
- NN/g eye-tracking studies on scanning patterns (F-pattern, layer-cake).
- Don Norman, *The Design of Everyday Things* (signifiers).
- Robert Bringhurst, *The Elements of Typographic Style* (line length, scale).
- Edward Tufte, *The Visual Display of Quantitative Information* (data-ink).
- Steven Hoober (2013), how people hold mobile phones.
- Luke Wroblewski, *Web Form Design* / "gradual engagement".
- B.J. Fogg et al. (2002), Stanford web credibility research.
