/**
 * JEE Advanced sittings for the mock builder: one mock per paper in the bank, each on its own
 * blueprint (jeeAdvPaper: the sections and marking change from year to year and paper to paper).
 * Grace: a key with two answers is listed in src/lib/mocks/flawed.json by
 * scripts/jee-adv/commit.ts, which every builder applies. A question the final key gives marks
 * to all is stored keyless (cancelled_note, migration 0119), so it rides as grace here, by its
 * paper-wide number (the row's source_row), read from the committed key file.
 *
 * Unit-tested in tests/jee-adv-mock.test.ts.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { jadvSitting } from "../jee-adv/lib";

export type JeeAdvSitting = { key: string; year: number; sourceFile: string; slug: string; title: string; graceRows: number[] };

/** The papers whose rows are in the bank. */
export const JEE_ADV_MOCK_PAPERS = ["2022-p1", "2022-p2", "2023-p1", "2023-p2", "2024-p1", "2024-p2", "2025-p1", "2025-p2", "2026-p1", "2026-p2"] as const;

export function deriveJeeAdvSittings(papers: readonly string[], cancelled: (paper: string) => number[]): JeeAdvSitting[] {
  return [...papers].sort().map((paper) => {
    const s = jadvSitting(paper);
    return { key: paper, year: s.year, sourceFile: s.sourceFile, slug: s.mockSlug, title: s.mockTitle, graceRows: cancelled(paper) };
  });
}

/** The paper-wide numbers the committed key marks cancelled (marks to all). */
export function cancelledInKey(paper: string): number[] {
  const file = join(__dirname, "..", "jee-adv", "data", `${paper}.key.json`);
  const key = JSON.parse(readFileSync(file, "utf-8")) as { answers: { n: number; cancelled?: string }[] };
  return key.answers.filter((a) => a.cancelled).map((a) => a.n);
}

export function jeeAdvSittings(): JeeAdvSitting[] {
  return deriveJeeAdvSittings(JEE_ADV_MOCK_PAPERS, cancelledInKey);
}
