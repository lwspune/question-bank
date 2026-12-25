/**
 * The page list for the before/after comparison of each step of Phase 2 (the notes move out of
 * the code). Why and what: scripts/lib/notesParityPages.ts.
 */
import { describe, it, expect } from "vitest";
import { parityPages, routeFileToPath } from "../scripts/lib/notesParityPages";

describe("routeFileToPath", () => {
  it("turns a route file into the path it serves", () => {
    expect(routeFileToPath("src/app/page.tsx")).toBe("/");
    expect(routeFileToPath("src/app/guide/mht-cet-maths/page.tsx")).toBe("/guide/mht-cet-maths");
    expect(routeFileToPath("src/app/(marketing)/about/page.tsx")).toBe("/about");
    expect(routeFileToPath("src/app/sitemap.ts")).toBe("/sitemap.xml");
    expect(routeFileToPath("src/app/intl/sitemap.ts")).toBe("/intl/sitemap.xml");
    expect(routeFileToPath("src/app/formula/[slug]/[subjectSlug]/[chapterSlug]/page.tsx")).toBe("/formula/[slug]/[subjectSlug]/[chapterSlug]");
  });

  it("returns null for files that are not a page of their own", () => {
    expect(routeFileToPath("src/app/api/notes/titles/route.ts")).toBeNull();
    expect(routeFileToPath("src/app/notes/layout.tsx")).toBeNull();
    expect(routeFileToPath("src/app/notes/opengraph-image.tsx")).toBeNull();
  });
});

describe("parityPages", () => {
  const chapters = [
    { subjectRoute: "nda-maths", chapterSlug: "statistics", slugs: ["central-tendency", "dispersion"] },
    { subjectRoute: "nda-maths", chapterSlug: "vectors", slugs: ["dot-product", "cross-product"] },
    { subjectRoute: "imat-biology", chapterSlug: "cells", slugs: ["membranes"] },
  ];

  it("takes each subject's page, first and last chapter, and a topic from each end", () => {
    const r = parityPages(chapters, []);
    expect(r.www).toEqual([
      "/notes",
      "/notes/nda-maths",
      "/notes/nda-maths/statistics",
      "/notes/nda-maths/statistics/central-tendency",
      "/notes/nda-maths/vectors",
      "/notes/nda-maths/vectors/cross-product",
    ]);
  });

  it("puts IMAT subjects apart, for the intl site", () => {
    const r = parityPages(chapters, []);
    expect(r.intl).toEqual(["/notes/imat-biology", "/notes/imat-biology/cells", "/notes/imat-biology/cells/membranes"]);
    expect(r.www.some((p) => p.includes("imat"))).toBe(false);
  });

  it("adds the reaching routes that are plain pages, skips API routes, and lists [param] routes apart", () => {
    const r = parityPages(chapters, [
      "src/app/guide/mht-cet-maths/page.tsx",
      "src/app/sitemap.ts",
      "src/app/api/notes/titles/route.ts",
      "src/app/formula/[slug]/[subjectSlug]/[chapterSlug]/page.tsx",
      "src/app/notes/[slug]/page.tsx",
      "src/app/notes/[slug]/[chapterSlug]/page.tsx",
      "src/app/notes/[slug]/[chapterSlug]/[subtopicSlug]/page.tsx",
    ]);
    expect(r.www).toContain("/guide/mht-cet-maths");
    expect(r.www).toContain("/sitemap.xml");
    expect(r.www.some((p) => p.startsWith("/api"))).toBe(false);
    expect(r.needParams).toEqual(["/formula/[slug]/[subjectSlug]/[chapterSlug]", "/notes/[slug]"]);
  });
});
