/** The report page's chapter bars (2027-01-02): what a student reads, and the staff copy without practice links. */
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ChapterStrength from "@/components/answerSheets/ChapterStrength";

const rows = [
  { chapter: "Circle", awarded: 6, max: 7, pct: 86, questions: 4 },
  { chapter: "Similarity", awarded: 3, max: 3, pct: 100, questions: 1 },
];
const html = (over: Partial<Parameters<typeof ChapterStrength>[0]> = {}) =>
  renderToStaticMarkup(createElement(ChapterStrength, { chapters: { rows, leftOut: 0 }, practiseHref: (c) => `/browse?c=${c}`, ...over }));

describe("ChapterStrength", () => {
  it("writes each chapter's marks, percentage and question count, weakest first", () => {
    const text = html().replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    expect(text).toContain("Circle 6 / 7 · 86%");
    expect(text).toContain("4 questions");
    expect(text).toContain("1 question ");
    expect(text.indexOf("Circle")).toBeLessThan(text.indexOf("Similarity"));
    expect(text).not.toContain("left blank");
  });

  it("links practice only where marks were lost, and never on the staff copy", () => {
    expect(html()).toContain("/browse?c=Circle");
    expect(html()).not.toContain("/browse?c=Similarity");
    expect(html({ practiseHref: () => null })).not.toContain("<a ");
  });

  it("says what the bars leave out, and shows nothing without chapters", () => {
    expect(html({ chapters: { rows, leftOut: 1 } })).toContain("1 mark on questions left blank is not in these bars");
    expect(html({ chapters: { rows: [], leftOut: 0 } })).toBe("");
  });
});
