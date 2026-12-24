/**
 * The links that lead to a LIVE /browse render are quiet (2026-11-28): fetched
 * on a finger, a mouse or keyboard focus, never just because they are on screen.
 *
 * WHY. /browse cannot be cached once a filter is in its address, and the PYQs
 * tab's address carries one whenever an exam is chosen (resolveBankHref:
 * `/browse?examId=...`). Next prefetches every link in view, so each page view
 * built a whole /browse for the tab, about twice for a signed-in visitor.
 * Measured on 2026-11-28 (Vercel, last 24 h): /browse took 26K function calls,
 * about a quarter of the site's, 0% cached, against ~800 real /browse views a
 * day (Web Analytics). The /questions chapter page's "More filters" chip (was "Filter or download")
 * (its "See all N questions" button until 2026-12-04) is the same shape: a
 * filtered /browse on every chapter page.
 *
 * QuietLink keeps the tap close to instant (the fetch starts on touch) without
 * paying for the visitors who never tap.
 *
 * EVERY STUDY TAB AND THE LOGO since 2026-12-14 (owner). The other tabs had kept
 * prefetching on purpose (owner, 2026-11-24): on Vercel their pages were cached,
 * so a prefetch cost nothing. On AWS (since 2026-12-04) their link data still
 * reaches the server: CloudFront's request log, 24 h to 2026-12-14 21:00 IST,
 * counted ~97K server calls for /notes, /homework, /mock, /board, / and /me
 * link data (about a fifth of all server calls) against ~16K page views a day.
 * Fix (/drill) never prefetches at all; staff-only tabs are left as they were.
 *
 * Source scans, as the other no-prefetch tests here: there is no DOM in this
 * suite, and a rendered check of a nav would need one.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");

const STUDY_TABS = ["bank", "notes", "homework", "mock", "board"] as const;

describe("every study tab is a quiet link", () => {
  it.each(STUDY_TABS)("%s, on tablet and desktop (PrimaryNav)", (id) => {
    const src = read("src", "components", "PrimaryNav.tsx");
    expect(src).toMatch(/import QuietLink from "@\/components\/QuietLink"/);
    expect(src).toMatch(new RegExp(`\\{\\s*id:\\s*"${id}",[^}]*quiet:\\s*true\\s*\\}`));
  });

  it("PrimaryNav hands a quiet tab to QuietLink", () => {
    const src = read("src", "components", "PrimaryNav.tsx");
    expect(src).toMatch(/quiet\s*\?\s*QuietLink\s*:\s*Link/);
  });

  it("Fix (/drill) still never prefetches, in either nav", () => {
    const desktop = read("src", "components", "PrimaryNav.tsx");
    expect(desktop).toMatch(/\{\s*id:\s*"fix",[^}]*prefetch:\s*false\s*\}/);
    const phone = read("src", "components", "MobileTabBar.tsx");
    expect(phone).toMatch(/prefetch=\{id === "fix" \? false : undefined\}/);
  });

  it("on a phone (MobileTabBar): every tab but Fix is QuietLink", () => {
    const src = read("src", "components", "MobileTabBar.tsx");
    expect(src).toMatch(/import QuietLink from "@\/components\/QuietLink"/);
    expect(src).toMatch(/id === "fix"\s*\?\s*Link\s*:\s*QuietLink/);
  });
});

describe("the header logo is a quiet link", () => {
  it("HeaderBar renders the home link (/ or /me) through QuietLink", () => {
    const src = read("src", "components", "header", "HeaderBar.tsx");
    expect(src).toMatch(/<QuietLink\s+href=\{resolveHomeHref\(session\)\}/);
    expect(src).not.toMatch(/<Link\s+href=\{resolveHomeHref\(session\)\}/);
  });
});

describe("a chapter page's More filters chip is a quiet link", () => {
  it("on /questions/<exam>/<subject>/<chapter>", () => {
    const src = read("src", "app", "questions", "[examSlug]", "[subjectSlug]", "[chapterSlug]", "page.tsx");
    expect(src).toMatch(/import QuietLink from "@\/components\/QuietLink"/);
    // The chip moved into the questions list with the chapter page redesign
    // (2026-12-24): the page hands the filtered /browse over as filtersHref...
    expect(src).toMatch(/filtersHref=\{browseHrefFor\(landing\)\}/);
    // ...and no link on the page itself may lead there.
    expect(src).not.toMatch(/<Link[^>]*href=\{browseHrefFor\(landing\)\}/);
    // The Practice questions chip can open a filtered /browse too (2026-12-04).
    expect(src).toMatch(/<QuietLink href=\{practice\.href\}/);
  });

  it("in the chapter's questions list, which renders it", () => {
    const src = read("src", "app", "questions", "_components", "ChapterQuestions.tsx");
    expect(src).toMatch(/import QuietLink from "@\/components\/QuietLink"/);
    expect(src).toMatch(/<QuietLink href=\{filtersHref\}[\s>]/);
    expect(src).not.toMatch(/<Link[^>]*href=\{filtersHref\}/);
  });
});
