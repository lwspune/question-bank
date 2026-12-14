import { describe, expect, it } from "vitest";
import { revealScrollTop } from "@/lib/nav/revealActive";

/**
 * The Exams menu scrolls inside its own box. On open, the page's own exam must
 * be in view: with School boards first in Class 11-12 (owner, 2026-12-14),
 * JEE Mains sat below the box's edge on its own page.
 */
describe("revealScrollTop", () => {
  const view = { scrollTop: 0, height: 600 };

  it("leaves the box alone when the item is already fully in view", () => {
    expect(revealScrollTop(view, { top: 100, height: 36 })).toBeNull();
    expect(revealScrollTop(view, { top: 564, height: 36 })).toBeNull();
  });

  it("scrolls an item below the edge up to a third of the way down", () => {
    expect(revealScrollTop(view, { top: 620, height: 36 })).toBe(420);
  });

  it("scrolls an item cut off by the bottom edge, not only one fully below it", () => {
    expect(revealScrollTop(view, { top: 580, height: 36 })).toBe(380);
  });

  it("scrolls back up to an item above the view, never past the top", () => {
    expect(revealScrollTop({ scrollTop: 900, height: 600 }, { top: 300, height: 36 })).toBe(100);
    expect(revealScrollTop({ scrollTop: 900, height: 600 }, { top: 50, height: 36 })).toBe(0);
  });
});
