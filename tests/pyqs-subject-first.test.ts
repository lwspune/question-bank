import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { subjectTabOrder } from "@/lib/pyqs/tabOrder";

describe("subjectTabOrder (owner 2026-12-07: the chosen subject leads the row)", () => {
  const keys = ["maths", "physics", "chemistry", "history", "biology"];

  it("puts the chosen subject first and keeps the rest in their order", () => {
    expect(subjectTabOrder(keys, 4)).toEqual([4, 0, 1, 2, 3]);
    expect(subjectTabOrder(keys, 2)).toEqual([2, 0, 1, 3, 4]);
  });

  it("leaves the order alone when the first subject is chosen", () => {
    expect(subjectTabOrder(keys, 0)).toEqual([0, 1, 2, 3, 4]);
  });

  it("leaves the order alone for an index outside the list", () => {
    expect(subjectTabOrder(keys, -1)).toEqual([0, 1, 2, 3, 4]);
    expect(subjectTabOrder(keys, 9)).toEqual([0, 1, 2, 3, 4]);
  });
});

describe("the exam crumb on PYQs pages opens that exam's PYQs page (owner 2026-12-07)", () => {
  const pages = [
    "src/app/questions/[examSlug]/page.tsx",
    "src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/page.tsx",
    "src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/[questionSlug]/page.tsx",
  ];

  it.each(pages)("%s", (file) => {
    const src = readFileSync(file, "utf8");
    const trail = src.match(/(?:breadcrumbs|items)=\{\[([\s\S]*?)\]\}/);
    expect(trail, "breadcrumb trail not found").not.toBeNull();
    expect(trail![1]).not.toContain("examHomeHref(");
    expect(trail![1]).toMatch(/href: pyqsExamHref\([^)]*\), label: (exam\.displayName|landing\.examName)/);
  });
});
