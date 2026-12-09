/**
 * KCET sittings for the mock builder: one mock per committed subject paper (scripts/kcet/commit.ts
 * writes one source file per paper), each on its subject's blueprint (kcetPaper in
 * src/lib/mocks/blueprints.ts). A question KEA gave marks to all, left out of the marks or keyed
 * two ways is grace (src/lib/mocks/flawed.json, written by the commit), never shortening the paper.
 *
 * Unit-tested in tests/kcet-lib.test.ts.
 */
import { KCET_SUBJECT_NAMES, type KcetSubjectSlug } from "../../src/lib/mocks/blueprints";
import { kcetSitting } from "../kcet/lib";

export type KcetSitting = { key: string; subject: KcetSubjectSlug; year: number; sourceFile: string; slug: string; title: string };

/** The papers committed to the bank. Add a paper id here when its commit lands. */
export const KCET_MOCK_PAPERS: readonly string[] = ["2026-physics", "2026-chemistry", "2026-mathematics", "2025-chemistry", "2025-mathematics", "2025-physics", "2024-chemistry", "2024-mathematics", "2024-physics", "2023-chemistry", "2023-mathematics", "2023-physics", "2022-chemistry", "2022-mathematics", "2022-physics"];

const ORDER = Object.keys(KCET_SUBJECT_NAMES) as KcetSubjectSlug[];

export function deriveKcetSittings(papers: readonly string[]): KcetSitting[] {
  return papers
    .map((id) => ({ id, s: kcetSitting(id), subject: id.split("-")[1] as KcetSubjectSlug }))
    .sort((a, b) => b.s.year - a.s.year || ORDER.indexOf(a.subject) - ORDER.indexOf(b.subject))
    .map(({ id, s, subject }) => ({ key: id, subject, year: s.year, sourceFile: s.sourceFile, slug: s.mockSlug, title: s.mockTitle }));
}

export function kcetSittings(): KcetSitting[] {
  return deriveKcetSittings(KCET_MOCK_PAPERS);
}
