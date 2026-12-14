/**
 * ISI B.Stat and B.Math sittings for the mock builder: one mock per UGA paper (30 MCQs; UGB is
 * written proofs and has no mock), all on ISI_UGA_PAPER (src/lib/mocks/blueprints.ts). The source
 * file is the one scripts/inst/commit.ts writes. A grace question (2022 Q29) rides from
 * src/lib/mocks/flawed.json.
 *
 * Unit-tested in tests/isi-mocks.test.ts.
 */
import { ISI_YEARS, PAPERS } from "../inst/config";

export type IsiMockSitting = { key: string; year: number; sourceFile: string; slug: string; title: string };

/** Every ISI year in the bank has a UGA paper. */
export const ISI_MOCK_YEARS: readonly number[] = ISI_YEARS;

/** Newest year first. */
export function deriveIsiSittings(years: readonly number[]): IsiMockSitting[] {
  return [...years]
    .sort((a, b) => b - a)
    .map((year) => {
      const p = PAPERS.find((c) => c.exam === "isi" && c.paper === `${year}-uga`);
      if (!p) throw new Error(`no ISI UGA paper for ${year}`);
      return {
        key: p.paper,
        year,
        sourceFile: p.sourceFile,
        slug: `isi-uga-${year}`,
        title: `ISI B.Stat & B.Math ${year}, UGA`,
      };
    });
}

export function isiSittings(): IsiMockSitting[] {
  return deriveIsiSittings(ISI_MOCK_YEARS);
}
