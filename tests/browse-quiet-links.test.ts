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
 * paying for the visitors who never tap. The other study tabs keep prefetching
 * on purpose (owner, 2026-11-24): their pages are cached, so a prefetch is
 * cheap there.
 *
 * Source scans, as the other no-prefetch tests here: there is no DOM in this
 * suite, and a rendered check of a nav would need one.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");

describe("the PYQs tab is a quiet link", () => {
  it("on tablet and desktop (PrimaryNav)", () => {
    const src = read("src", "components", "PrimaryNav.tsx");
    expect(src).toMatch(/import QuietLink from "@\/components\/QuietLink"/);
    expect(src).toMatch(/\{\s*id:\s*"bank",[^}]*quiet:\s*true\s*\}/);
    // The flag must reach the anchor: a quiet tab renders QuietLink.
    expect(src).toMatch(/quiet\s*\?\s*QuietLink\s*:\s*Link/);
  });

  it("on a phone (MobileTabBar)", () => {
    const src = read("src", "components", "MobileTabBar.tsx");
    expect(src).toMatch(/import QuietLink from "@\/components\/QuietLink"/);
    expect(src).toMatch(/id === "bank"\s*\?\s*QuietLink\s*:\s*Link/);
  });

  it("and only the PYQs tab: the other study tabs still prefetch", () => {
    const src = read("src", "components", "PrimaryNav.tsx");
    expect(src.match(/quiet:\s*true/g) ?? []).toHaveLength(1);
  });
});

describe("a chapter page's More filters chip is a quiet link", () => {
  it("on /questions/<exam>/<subject>/<chapter>", () => {
    const src = read("src", "app", "questions", "[examSlug]", "[subjectSlug]", "[chapterSlug]", "page.tsx");
    expect(src).toMatch(/import QuietLink from "@\/components\/QuietLink"/);
    expect(src).toMatch(/<QuietLink href=\{browseHrefFor\(landing\)\}[\s>]/);
    // No other link on the page may lead to the filtered /browse.
    expect(src).not.toMatch(/<Link[^>]*href=\{browseHrefFor\(landing\)\}/);
    // The Practice questions chip can open a filtered /browse too (2026-12-04).
    expect(src).toMatch(/<QuietLink href=\{practice\.href\}/);
    // The Practice questions chip can open a filtered /browse too (2026-12-04).
    expect(src).toMatch(/<QuietLink href=\{practice\.href\}/);
  });
});
