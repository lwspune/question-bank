/**
 * Review's list (2026-12-30): busy students had up to 33 chapters waiting, each
 * drawn with a bar and a reason line that repeated its count. The top five show,
 * the rest behind one button, and the reason line only where it adds something.
 */
import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import FixOverview from "@/app/review/FixOverview";
import type { FixChapter } from "@/lib/review/fixList";

const ch = (i: number, over: Partial<FixChapter> = {}): FixChapter => ({
  chapterId: `c${i}`,
  name: `Chapter ${i}`,
  place: "Mathematics · NDA",
  count: 3,
  wrong: 3,
  reviewLater: 0,
  vUnclear: 0,
  ...over,
});
const html = (chapters: FixChapter[]) =>
  renderToStaticMarkup(
    createElement(FixOverview, { list: { total: chapters.reduce((n, c) => n + c.count, 0), chapters }, focusExam: null, savedCount: 0 })
  );
const many = (n: number) => Array.from({ length: n }, (_, i) => ch(i + 1));

describe("Review's chapter list", () => {
  it("shows five chapters and a button naming how many there are", () => {
    const out = html(many(33));
    expect(out).toContain("Chapter 5<");
    expect(out).not.toContain("Chapter 6<");
    expect(out).toContain("Show all 33 chapters");
    expect(out).toContain('aria-expanded="false"');
  });

  it("has no button at five or fewer", () => {
    expect(html(many(5))).not.toContain("Show all");
  });

  it("keeps the way to the chapter's questions on every row: its traps and basics are there", () => {
    const out = html(many(5));
    expect(out.match(/See the questions/g)).toHaveLength(5);
  });

  it("says why only where the count alone does not", () => {
    const out = html([ch(1), ch(2, { wrong: 0, vUnclear: 3 }), ch(3, { wrong: 1, reviewLater: 2 })]);
    expect(out).not.toContain(">3 wrong<");
    expect(out).toContain(">3 not clear after V<");
    expect(out).toContain(">1 wrong · 2 Review later<");
  });

  it("says the list is done five at a time", () => {
    expect(html(many(2))).toContain("Five at a time.");
  });
});
