/**
 * Every trends report with a share image links to it from its Key numbers box,
 * and to its OWN image (2026-11-29). The pages are copied from one another, so a
 * slug pasted from a sibling would offer Maths numbers on a Physics page. A
 * source scan: the page modules pull in server-only clients.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { WEIGHTAGE_SUBJECTS } from "@/lib/guide/weightageSubjects";

describe("trends pages offer their own share image", () => {
  it.each(WEIGHTAGE_SUBJECTS.map((s) => [s.slug]))("%s", (slug) => {
    const src = readFileSync(join(process.cwd(), "src/app/guide", slug, "trends/page.tsx"), "utf8");
    const slugs = [...src.matchAll(/<KeyInsights[^>]*imageSlug="([^"]+)"/g)].map((m) => m[1]);
    expect(slugs).toEqual([slug]);
  });

  it("the Key numbers box renders the link as a download", () => {
    const src = readFileSync(join(process.cwd(), "src/app/guide/_components/KeyInsights.tsx"), "utf8");
    expect(src).toContain("weightageImagePath(imageSlug)");
    expect(src).toMatch(/download=\{/);
  });
});
