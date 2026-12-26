/**
 * The question card's action row is ONE line on a phone (owner, 2026-12-26):
 *   Hint · Solution · Ask V                     [flag] [page]
 * Hint and Solution drop their icons there, the question page link is an icon
 * after the Report flag, and the line scrolls sideways if a label makes it too
 * long. Desktop keeps the icons and the words. It used to take three lines:
 * the wrapped button group filled the width and pushed the flag below it.
 *
 * A source scan, because this repo renders no components in tests.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const CARD = readFileSync(join(process.cwd(), "src", "app", "browse", "QuestionCard.tsx"), "utf8");
const start = CARD.indexOf("{/* One action row");
const row = CARD.slice(start, CARD.indexOf("function ResourceChip", start));

describe("the question card's action row", () => {
  it("is one row that scrolls sideways on a phone instead of wrapping", () => {
    expect(row.match(/flex-wrap/g)?.length).toBe(1);
    expect(row).toContain("max-sm:flex-nowrap");
    expect(row).toContain("max-sm:overflow-x-auto");
    expect(row).not.toContain("justify-between");
  });

  it("puts the flag, then the question page, at the right end", () => {
    const end = row.indexOf('className="ml-auto');
    const flag = row.indexOf("<ReportQuestionDialog");
    const page = row.indexOf("href={pageHref}");
    expect(end).toBeGreaterThan(row.indexOf("<AskVButton"));
    expect(flag).toBeGreaterThan(end);
    expect(page).toBeGreaterThan(flag);
  });

  it("hides the Hint and Solution icons on a phone only", () => {
    expect(row.match(/max-sm:\[&_svg\]:hidden/g)?.length).toBe(2);
  });

  it("keeps the words Question page in the HTML for search and screen readers", () => {
    expect(row).toMatch(/<span className="max-sm:sr-only">Question page<\/span>/);
  });
});
