/**
 * JEE Advanced sittings for the mock builder: one mock per paper in the bank, each on its own
 * blueprint (jeeAdvPaper: the sections and marking change from year to year and paper to paper).
 * Grace: a question with a notice (a key with two answers, a cancelled question) is listed in
 * src/lib/mocks/flawed.json by scripts/jee-adv/commit.ts, which every builder applies.
 *
 * Unit-tested in tests/jee-adv-mock.test.ts.
 */
import { jadvSitting } from "../jee-adv/lib";

export type JeeAdvSitting = { key: string; year: number; sourceFile: string; slug: string; title: string };

/** The papers whose rows are in the bank. */
export const JEE_ADV_MOCK_PAPERS = ["2025-p1", "2026-p1", "2026-p2"] as const;

export function deriveJeeAdvSittings(papers: readonly string[]): JeeAdvSitting[] {
  return [...papers].sort().map((paper) => {
    const s = jadvSitting(paper);
    return { key: paper, year: s.year, sourceFile: s.sourceFile, slug: s.mockSlug, title: s.mockTitle };
  });
}

export function jeeAdvSittings(): JeeAdvSitting[] {
  return deriveJeeAdvSittings(JEE_ADV_MOCK_PAPERS);
}
