/**
 * CUSAT CAT sittings for the mock builder: one mock per committed shift paper (scripts/inst/
 * commit.ts writes one source file per shift), all on CUSAT_CAT_PAPER (src/lib/mocks/blueprints.ts).
 * A question with a notice or grace rides as grace (src/lib/mocks/flawed.json), never shortening
 * the paper.
 *
 * Unit-tested in tests/cusat-mocks.test.ts.
 */
import { CUSAT_PAPERS } from "../inst/config";

/** A question CUSAT re-asked word for word: the bank holds it once, under the shift that came first. */
export type CusatRepeat = { number: number; questionId: string; subjectName: string; answer: "A" | "B" | "C" | "D" };

export type CusatMockSitting = { key: string; year: number; sourceFile: string; slug: string; title: string; repeats: CusatRepeat[] };

/**
 * Per paper, the questions deduped into another shift's row on commit ("deduped into a row
 * outside this paper"), so the mock serves that row at this paper's own number.
 */
export const CUSAT_REPEATS: Readonly<Record<string, CusatRepeat[]>> = {
  // = 2024 Shift 2 Q206
  "2025-s1": [{ number: 186, questionId: "122a5568-6293-4620-8a32-26269946d04b", subjectName: "Mathematics", answer: "A" }],
  // = 2024 Shift 4 Q188
  "2025-s3": [{ number: 170, questionId: "d4e04a80-5a29-4c39-ba21-d4b06b2f4cbe", subjectName: "Mathematics", answer: "B" }],
};

/** The papers committed to the bank. Add a paper id here when its commit lands. */
export const CUSAT_MOCK_PAPERS: readonly string[] = ["2024-s1", "2024-s2", "2024-s3", "2024-s4", "2024-s5", "2025-s1", "2025-s2", "2025-s3", "2025-s4"];

/** Newest year first, then shift order. */
export function deriveCusatSittings(papers: readonly string[]): CusatMockSitting[] {
  return papers
    .map((id) => {
      const p = CUSAT_PAPERS.find((c) => c.paper === id);
      if (!p) throw new Error(`unknown CUSAT paper: ${id}`);
      const shift = Number(id.slice(id.indexOf("-s") + 2));
      return { p, shift };
    })
    .sort((a, b) => b.p.year - a.p.year || a.shift - b.shift)
    .map(({ p, shift }) => ({
      key: p.paper,
      year: p.year,
      sourceFile: p.sourceFile,
      slug: `cusat-cat-${p.year}-s${shift}`,
      title: `CUSAT CAT ${p.year}, Shift ${shift}`,
      repeats: CUSAT_REPEATS[p.paper] ?? [],
    }));
}

export function cusatSittings(): CusatMockSitting[] {
  return deriveCusatSittings(CUSAT_MOCK_PAPERS);
}
