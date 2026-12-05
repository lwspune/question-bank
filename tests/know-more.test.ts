/**
 * Page intros folded behind "Know more" (owner, 2026-12-05) must stay in the
 * server HTML: search engines index collapsed <details> content and ChatGPT's
 * crawlers read the raw page, but text loaded on a click or rendered only on
 * the client is gone from both. A SOURCE scan (no jsdom here): KnowMore is a
 * server component built on <details>, and the pages that fold an intro use it.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(join(__dirname, "..", p), "utf8");

describe("KnowMore keeps the intro in the HTML", () => {
  const src = read("src/components/KnowMore.tsx");

  it("is a server component on a plain <details>", () => {
    expect(src).not.toMatch(/^\s*["']use client["']/m);
    expect(src).toMatch(/<details\b/);
    expect(src).toMatch(/<summary\b/);
    expect(src).not.toMatch(/useState|useEffect|dynamic\(/);
  });

  for (const page of [
    "src/app/questions/page.tsx",
    "src/app/questions/[examSlug]/page.tsx",
    "src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/page.tsx",
  ]) {
    it(`${page} folds its intro with KnowMore`, () => {
      expect(read(page)).toMatch(/<KnowMore\b/);
    });
  }
});
