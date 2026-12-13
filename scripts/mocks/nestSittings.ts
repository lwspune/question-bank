/**
 * NEST sittings for the mock builder: one mock per committed paper (scripts/nest/commit.ts writes
 * one source file per paper, "NEST 2019 Session 1"), each with its own printed sections
 * (nestPaper in src/lib/mocks/blueprints.ts, from scripts/nest/config.ts PAPERS).
 *
 * Grace: a question NEST dropped ("ignored for all candidates", key "DROPPED" in the
 * transcription) is stored keyless (cancelled_note), so it rides as grace here, by its number
 * straight through the paper. A question defective as printed carries a notice and is grace
 * through src/lib/mocks/flawed.json, which the commit writes and every builder applies.
 *
 * Unit-tested in tests/nest-mock-blueprint.test.ts.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { NestPaperSection } from "../../src/lib/mocks/blueprints";
import { DATA, PAPERS } from "../nest/config";
import { nestPaper } from "../nest/lib";

export type NestSitting = {
  key: string;
  year: number;
  sourceFile: string;
  slug: string;
  title: string;
  spec: { durationMins: number; sections: readonly NestPaperSection[] };
  graceNumbers: number[];
};

/** The papers committed to the bank. Add a paper id here when its commit lands. */
export const NEST_MOCK_PAPERS: readonly string[] = [
  "2018",
  "2019-s1",
  "2019-s2",
  "2020-s1",
  "2020-s2",
  "2021-s1",
  "2021-s2",
  "2022-s1",
  "2022-s2",
  "2023-s1",
  "2023-s2",
  "2024-s1",
  "2024-s2",
  "2025",
  "2026",
];

export function deriveNestSittings(papers: readonly string[], dropped: (paper: string) => number[]): NestSitting[] {
  return papers
    .map((id) => ({ id, meta: nestPaper(id) }))
    .sort((a, b) => b.meta.year - a.meta.year || (a.meta.session ?? 0) - (b.meta.session ?? 0))
    .map(({ id, meta }) => ({
      key: id,
      year: meta.year,
      sourceFile: meta.sourceFile,
      slug: meta.mockSlug,
      title: meta.label,
      spec: { durationMins: PAPERS[id].durationMins, sections: PAPERS[id].sections },
      graceNumbers: dropped(id),
    }));
}

/** The numbers (straight through the paper) of the questions NEST dropped, marks to all. */
export function droppedInNestPaper(paper: string): number[] {
  const t = JSON.parse(readFileSync(join(DATA, `${paper}.questions.json`), "utf-8")) as { questions: { n: number; key: unknown }[] };
  return t.questions
    .filter((q) => q.key === "DROPPED")
    .map((q) => q.n)
    .sort((a, b) => a - b);
}

export function nestSittings(): NestSitting[] {
  return deriveNestSittings(NEST_MOCK_PAPERS, droppedInNestPaper);
}
