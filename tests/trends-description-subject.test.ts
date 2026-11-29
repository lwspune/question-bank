/**
 * A trends page's search description names only its OWN subject's chapters (2026-11-29).
 *
 * WHY: the JEE Mains Physics trends page shipped with the Maths page's description
 * ("Conic Sections and Relations and Functions grew; Application of Derivatives roughly
 * halved"), so Google showed Maths chapters for a Physics page. The pages are written
 * from one another, so the copy-paste can recur on any of them. A chapter name that
 * exists only in a SIBLING subject's grid is the signal. A source scan, because the
 * page module pulls in server-only clients.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CHAPTER_MATRIX as JEE_MATHS } from "@/app/guide/jee-mains-maths/_data/matrix.generated";
import { CHAPTER_MATRIX as JEE_PHYSICS } from "@/app/guide/jee-mains-physics/_data/matrix.generated";
import { CHAPTER_MATRIX as JEE_CHEM } from "@/app/guide/jee-mains-chemistry/_data/matrix.generated";
import { CHAPTER_MATRIX as CET_MATHS } from "@/app/guide/mht-cet-maths/_data/matrix.generated";
import { CHAPTER_MATRIX as CET_PHYSICS } from "@/app/guide/mht-cet-physics/_data/matrix.generated";
import { CHAPTER_MATRIX as CET_CHEM } from "@/app/guide/mht-cet-chemistry/_data/matrix.generated";

const SUBJECTS: Record<string, { chapter: string }[]> = {
  "jee-mains-maths": JEE_MATHS,
  "jee-mains-physics": JEE_PHYSICS,
  "jee-mains-chemistry": JEE_CHEM,
  "mht-cet-maths": CET_MATHS,
  "mht-cet-physics": CET_PHYSICS,
  "mht-cet-chemistry": CET_CHEM,
};

/** Plain-English names a description may use for a chapter whose grid name reads oddly. */
const ALIASES: Record<string, string[]> = {
  "Optics (Ray)": ["Ray Optics"],
};

function description(slug: string): string {
  const src = readFileSync(join(process.cwd(), "src/app/guide", slug, "trends/page.tsx"), "utf8");
  const m = src.match(/description:\s*`([^`]*)`/);
  if (!m) throw new Error(`${slug}: no description template`);
  return m[1];
}

describe("trends descriptions stay on their own subject", () => {
  for (const slug of Object.keys(SUBJECTS)) {
    it(slug, () => {
      const own = new Set(SUBJECTS[slug].flatMap((r) => [r.chapter, ...(ALIASES[r.chapter] ?? [])]));
      const foreign = Object.entries(SUBJECTS)
        .filter(([s]) => s !== slug)
        .flatMap(([, rows]) => rows.map((r) => r.chapter))
        .filter((c) => c.length > 8 && ![...own].some((o) => o.includes(c)));
      const text = description(slug);
      expect(foreign.filter((c) => text.includes(c))).toEqual([]);
    });
  }
});
