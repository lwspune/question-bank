/**
 * AILET sittings for the mock builder: one mock per whole paper in the bank,
 * NLU Delhi's BA LLB paper (scripts/ailet/commit.ts writes one source file per
 * year). 2020 is not here: NLU Delhi's file lacks 25 of its questions, and a
 * mock is the real paper or nothing.
 *
 * Section sizes and minutes come from years.json (each booklet's cover and its
 * printed sections). 2023 prints English and Logical Reasoning in alternating
 * runs, so a section's count is the sum of its runs. A question NLU Delhi
 * dropped rides as grace (src/lib/mocks/flawed.json), never shortening a
 * section.
 *
 * Unit-tested in tests/mock-ailet.test.ts.
 */
import type { AiletSection } from "../../src/lib/mocks/blueprints";
import { MOCK_YEARS, sectionCounts, sourceFile, yearCfg } from "../ailet/config";

export type AiletSitting = {
  key: string;
  year: number;
  sourceFile: string;
  slug: string;
  title: string;
  minutes: number;
  counts: Partial<Record<AiletSection, number>>;
};

/** Every whole paper: years.json's years less those with absent questions. */
export const AILET_MOCK_YEARS: readonly number[] = [...MOCK_YEARS];

export function ailetSittings(years: readonly number[] = AILET_MOCK_YEARS): AiletSitting[] {
  return [...years]
    .sort((a, b) => a - b)
    .map((year) => ({
      key: String(year),
      year,
      sourceFile: sourceFile(year),
      slug: `ailet-${year}`,
      title: `AILET ${year}`,
      minutes: yearCfg(year).minutes,
      counts: sectionCounts(year) as Partial<Record<AiletSection, number>>,
    }));
}
