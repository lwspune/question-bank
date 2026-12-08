/**
 * CUET UG sittings for the mock builder: one mock per committed subject paper
 * (scripts/cuet/commit.ts writes one source file per paper), each on its
 * subject's blueprint (cuetPaper in src/lib/mocks/blueprints.ts).
 *
 * A paper is listed in CUET_MOCK_PAPERS once its commit lands. A question NTA
 * dropped or keyed two ways rides as grace (src/lib/mocks/flawed.json), never
 * shortening the paper.
 *
 * Unit-tested in tests/mock-cuet.test.ts.
 */
import type { PaperQuestionRow } from "../../src/lib/mocks/reconstruct";
import { CUET_SUBJECT_NAMES, type CuetSubjectSlug } from "../../src/lib/mocks/blueprints";
import { paperById, sourceFile } from "../cuet/config";

export type CuetSitting = { key: string; subject: CuetSubjectSlug; year: number; sourceFile: string; slug: string; title: string };

/** The papers committed to the bank. Add a paper id here when its commit lands. */
export const CUET_MOCK_PAPERS: readonly string[] = [
  "2026-english",
  "2026-general-test",
  "2026-physics",
  "2026-chemistry",
  "2026-mathematics",
  "2026-biology",
  "2026-accountancy",
  "2026-economics",
  "2026-business-studies",
  "2025-physics",
  "2025-chemistry",
  "2025-mathematics",
  "2025-biology",
  "2025-english",
  "2025-general-test",
  "2025-accountancy",
  "2025-economics",
  "2025-business-studies",
  "2024-physics",
  "2024-chemistry",
  "2024-mathematics",
  "2024-biology",
  "2024-english",
  "2024-general-test",
  "2024-accountancy",
  "2024-economics",
  "2024-business-studies",
  "2023-physics",
  "2023-chemistry",
  "2023-mathematics",
  "2023-biology",
  "2023-english",
  "2023-general-test",
  "2023-accountancy",
  "2023-economics",
  "2023-business-studies",
];

const ORDER = Object.keys(CUET_SUBJECT_NAMES) as CuetSubjectSlug[];

export function deriveCuetSittings(papers: readonly string[]): CuetSitting[] {
  return papers
    .map((id) => paperById(id))
    .sort((a, b) => b.year - a.year || ORDER.indexOf(a.subject) - ORDER.indexOf(b.subject))
    .map((p) => ({
      key: p.id,
      subject: p.subject,
      year: p.year,
      sourceFile: sourceFile(p),
      slug: `cuet-ug-${p.id}`,
      title: `CUET UG ${p.year} ${CUET_SUBJECT_NAMES[p.subject]}`,
    }));
}

/**
 * Papers printing more than 50 questions: a core plus optional sections, of which
 * a candidate answers one. 2026 Accountancy prints Q1-45 core, Q46-50 Analysis of
 * Financial Statements, Q51-55 Computerized Accounting Systems; its mock is the
 * core plus the first optional section, so it stays 50 (every section is in the bank).
 * 2023 General Test prints 60, of which a candidate answers any 50; its mock is
 * the first 50 in NTA's order (all 60 are in the bank).
 */
export function cuetPrepare(paper: string): ((rows: PaperQuestionRow[]) => PaperQuestionRow[]) | undefined {
  if (paper === "2026-accountancy") return (rows) => rows.filter((r) => (r.sourceRow ?? 0) <= 50);
  if (paper === "2023-general-test" || paper === "2024-general-test") return (rows) => rows.filter((r) => (r.sourceRow ?? 0) <= 50);
  return undefined;
}

export function cuetSittings(): CuetSitting[] {
  return deriveCuetSittings(CUET_MOCK_PAPERS);
}
