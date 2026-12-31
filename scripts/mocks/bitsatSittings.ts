/**
 * BITSAT sittings for the mock builder: one 130-question mock a year (scripts/inst/ commits one
 * source file a year), on BITSAT_PAPER (src/lib/mocks/blueprints.ts). A question with a notice
 * rides as grace (src/lib/mocks/flawed.json), never shortening the paper.
 *
 * Unit-tested in tests/bitsat-mocks.test.ts.
 */
import { BITSAT_PAPERS } from "../inst/config";
import type { CusatRepeat } from "./cusatSittings";

export type BitsatMockSitting = { key: string; year: number; sourceFile: string; slug: string; title: string; repeats: CusatRepeat[] };

/** The years committed to the bank, newest first. */
export const BITSAT_MOCK_YEARS: readonly number[] = [2026, 2025, 2024, 2023, 2022];

/**
 * Per year, the questions another year also asked: the bank holds the question once ("deduped
 * into a row outside this paper" on commit), and this paper's mock serves it at its own number.
 */
export const BITSAT_REPEATS: Readonly<Record<number, CusatRepeat[]>> = {};

export function bitsatSittings(): BitsatMockSitting[] {
  return BITSAT_MOCK_YEARS.map((year) => {
    const p = BITSAT_PAPERS.find((x) => x.year === year);
    if (!p) throw new Error(`unknown BITSAT year: ${year}`);
    return { key: p.paper, year, sourceFile: p.sourceFile, slug: `bitsat-${year}`, title: `BITSAT ${year}`, repeats: BITSAT_REPEATS[year] ?? [] };
  });
}
