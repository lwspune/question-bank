/**
 * The PYQs chapter page's layout (DESIGN_SPEC.md, chapter page redesign,
 * owner OK'd the mockup 2026-12-24; earlier shape 2026-12-06):
 *   About this chapter                    (folded, in the HTML)
 *   Top 10 important questions card       (trial exams; unchanged, Rule 13)
 *   Notes · Chapter test · [Top 10 most asked] · Download    blue links, one row
 *   All N PYQs                            (trial exams)
 *   [All years | Last 5 | Last 3 | More]
 *   N topics, in teaching order
 *   the topics, one card with a row per topic
 *   More questions with full solutions    (folded)
 *   Next step: the ONE filled button (the chapter test), then notes, guide,
 *     practice, next chapter, More filters as plain rows (Rules 1 and 2)
 *   More chapters in this subject: 5 rows, the rest folded
 * On a wide screen the next step and the chapters stand in a right column,
 * and the left column lists this chapter's topics; the exams list stays in
 * the HTML behind the Exams button (Rule 13).
 *
 * A source scan, because this repo renders no components in tests.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");
const PAGE = read("src", "app", "questions", "[examSlug]", "[subjectSlug]", "[chapterSlug]", "page.tsx");
const QUESTIONS = read("src", "app", "questions", "_components", "ChapterQuestions.tsx");
const CARD = read("src", "app", "questions", "_components", "ImportantQuestionsCard.tsx");
const CARD_DETAILS = read("src", "app", "questions", "_components", "ImportantCardDetails.tsx");

describe("the chapter page's top", () => {
  it("the top row is the chapter's links, Top 10 (non-trial) and Download, then All N PYQs, then the years", () => {
    const actions = QUESTIONS.indexOf("{actions}");
    const top = QUESTIONS.indexOf("Top 10 most asked");
    const download = QUESTIONS.indexOf("<ChapterDownload");
    const heading = QUESTIONS.indexOf("{allHeading && <h2");
    const years = QUESTIONS.indexOf('aria-label="Years"');
    expect(actions).toBeGreaterThan(-1);
    expect(top).toBeGreaterThan(actions);
    expect(download).toBeGreaterThan(top);
    expect(heading).toBeGreaterThan(download);
    expect(years).toBeGreaterThan(heading);
    expect(PAGE).not.toContain("Top 10 most asked");
  });

  it("More filters is the last row of the next-step card, not a button beside the years (owner, 2026-12-26)", () => {
    expect(QUESTIONS).not.toContain("filtersHref");
    expect(QUESTIONS).not.toContain("SlidersHorizontal");
    const foot = PAGE.indexOf('aria-label="More for this chapter"');
    const filters = PAGE.indexOf("href={browseHrefFor(landing)}");
    expect(filters).toBeGreaterThan(PAGE.lastIndexOf("href={next.href}"));
    expect(filters).toBeGreaterThan(foot);
    expect(filters).toBeLessThan(PAGE.indexOf("</nav>", foot));
  });

  it("the topics heading sits under the year row, on the topics", () => {
    const years = QUESTIONS.indexOf('aria-label="Years"');
    expect(QUESTIONS.indexOf("<ChapterTopics")).toBeGreaterThan(years);
    // Drawn by ChapterTopics since 2026-12-30, on one line with the Hide switch.
    const topics = read("src", "app", "questions", "_components", "ChapterTopics.tsx");
    expect(topics.indexOf("{heading && (")).toBeGreaterThan(-1);
    expect(topics.indexOf("{topics.map(")).toBeGreaterThan(topics.indexOf("{heading && ("));
  });

  it("More opens one button per year, then goes away", () => {
    expect(QUESTIONS).toContain("moreOpen");
    expect(QUESTIONS).toMatch(/!moreOpen && more\.length > 0/);
  });

  it("the next step sits after the questions; notes and the test are also in the top row", () => {
    const questions = PAGE.indexOf("<ChapterQuestions");
    const foot = PAGE.indexOf('aria-label="More for this chapter"');
    expect(foot).toBeGreaterThan(questions);
    // Searched from the questions on: next.href is also built by the loader above.
    for (const link of ["resources.guide.href", "practice.href", "next.href"]) {
      expect(PAGE.indexOf(link, questions)).toBeGreaterThan(foot);
    }
    for (const link of ["chapterNotes.href", "mock.href"]) {
      expect(PAGE.indexOf(link)).toBeLessThan(foot);
      expect(PAGE.lastIndexOf(link)).toBeGreaterThan(foot);
    }
  });

  it("one filled button on the page, the brand blue one; the navy filled card is gone (Rules 1 and 2)", () => {
    expect(PAGE.match(/variant="brand"/g)?.length).toBe(1);
    expect(PAGE).not.toMatch(/\bbg-primary\b/);
  });

  it("more chapters: the first few as rows, the rest folded in a <details> (every link in the HTML)", () => {
    expect(PAGE).toContain("SIBLINGS_SHOWN");
    const siblings = PAGE.slice(PAGE.indexOf("function SiblingLinks"));
    expect(siblings).toContain("<details");
    expect(siblings).toContain("More chapters in this subject");
  });

  it("the trial exam: the card sits above the questions, under About this chapter, behind the switch", () => {
    const about = PAGE.indexOf('summary="About this chapter"');
    const card = PAGE.indexOf("<ImportantQuestionsCard");
    const questions = PAGE.indexOf("<ChapterQuestions");
    expect(about).toBeGreaterThan(-1);
    expect(card).toBeGreaterThan(about);
    expect(questions).toBeGreaterThan(card);
    expect(PAGE).toContain("showsImportantCard(");
  });

  it("the trial exam: no Top 10 button where the card shows", () => {
    // The button only renders where the page passes a Top 10 href, and the
    // page passes none where it shows the card.
    expect(QUESTIONS).toMatch(/\{topTenHref && \(/);
    expect(PAGE).toMatch(/showsImportantCard\(landing\.examSlug\) \? Promise\.resolve\(null\) : loadTopTenHref/);
  });
});

describe("picking up where they stopped (2026-12-30)", () => {
  const PROGRESS = read("src", "app", "questions", "_components", "ChapterProgress.tsx");
  const TOPICS = read("src", "app", "questions", "_components", "ChapterTopics.tsx");

  it("the progress box and Up next name the same topic", () => {
    expect(PROGRESS).toContain("resumeTopic(");
    expect(TOPICS).toContain("resumeTopic(topics, answers)");
  });

  it("only a tap on Continue goes to a question, never the page load", () => {
    expect(PROGRESS).toMatch(/onClick=\{\(\) => window\.dispatchEvent\(new Event\(PYQS_CONTINUE_EVENT\)\)\}/);
    expect(TOPICS).toMatch(/if \(!continueTapped \|\| !allYears\) return;/);
  });

  it("a phone's link up says All chapters; the crumb's own word stays in the HTML", () => {
    expect(PAGE).toMatch(/"PYQs", phoneLabel: "All chapters"/);
    const crumbs = read("src", "components", "nav", "Breadcrumbs.tsx");
    expect(crumbs).toContain('<span className="max-sm:hidden">{item.label}</span>');
  });
});

describe("the wide layout", () => {
  const SHELL = read("src", "app", "guide", "_components", "GuideShell.tsx");
  const TOPICS = read("src", "app", "questions", "_components", "ChapterTopics.tsx");

  it("the page gives the shell its own left column; the exams list stays in the HTML behind the Exams button", () => {
    expect(PAGE).toMatch(/leftRail=\{/);
    // With a left column of its own, the exams list is still rendered (hidden), never dropped.
    expect(SHELL).toMatch(/leftRail \? \(\s*<div hidden>\s*<GuideSideNavRail/);
  });

  it("a left-column topic link opens its topic", () => {
    expect(TOPICS).toContain("hashchange");
    expect(PAGE).toMatch(/href=\{`#topic-\$\{i \+ 1\}`\}/);
  });

  it("the next step and the chapters stand in a right column on a wide screen, one copy in the HTML", () => {
    expect(PAGE).toMatch(/xl:grid-cols-\[minmax\(0,1fr\)_18rem\]/);
    expect(PAGE.match(/aria-label="More for this chapter"/g)?.length).toBe(1);
  });
});

describe("the important questions card", () => {
  it("the card is server HTML in a native <details>: every question is in the page while folded", () => {
    expect(CARD).not.toMatch(/^\s*["']use client["']/);
    expect(CARD).toContain("<ImportantCardDetails");
    expect(CARD).toContain("rows.map(");
    expect(CARD).toContain("<BlockText");
    expect(CARD).toContain("prefetch={false}");
    expect(CARD_DETAILS).toContain("<details");
    expect(CARD_DETAILS).toContain("<summary");
    expect(CARD_DETAILS).toContain("focus-visible:ring-2");
    // Opening is counted; the list is never fetched on tap.
    expect(CARD_DETAILS).toMatch(/trackFunnelOnce\(\s*"important_card_open"/);
    expect(CARD_DETAILS).not.toContain("fetch(");
  });
});
