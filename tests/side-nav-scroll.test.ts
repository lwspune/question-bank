/**
 * The shared side menu scrolls (2026-12-05). The PYQs Exams menu lists ~60
 * exams; on a phone the sheet's list had no scroll box, so every exam below
 * the screen's edge could not be reached, and the sticky desktop rail had the
 * same flaw. A SOURCE scan (no jsdom here): the sheet's nav and the rail's box
 * must each carry overflow-y-auto with a height bound.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const src = readFileSync(join(__dirname, "../src/app/guide/_components/GuideSideNav.tsx"), "utf8");

describe("GuideSideNav scrolls", () => {
  it("the phone sheet is a column whose nav scrolls", () => {
    const sheet = src.slice(src.indexOf("<SheetContent"), src.indexOf("</SheetContent>"));
    expect(sheet).toMatch(/<SheetContent[^>]*className="[^"]*\bflex\b[^"]*\bflex-col\b/);
    expect(sheet).toMatch(/<nav className="[^"]*\bflex-1\b[^"]*\boverflow-y-auto\b/);
  });

  it("the desktop rail is height-bound and scrolls", () => {
    const rail = src.slice(src.indexOf("export function GuideSideNavRail"));
    expect(rail).toMatch(/sticky[^"]*max-h-\[[^\]]+\][^"]*overflow-y-auto/);
  });
});
