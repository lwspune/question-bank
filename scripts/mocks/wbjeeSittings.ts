/**
 * WBJEE sittings for the mock builder: one mock per committed booklet (scripts/wbjee/commit.ts
 * writes one source file per paper), each on its booklet's blueprint (wbjeePaper in
 * src/lib/mocks/blueprints.ts). A question WBJEEB withdrew is stored keyless (cancelled_note), so
 * it rides as grace here, by its printed number (the row's source_row), read from the committed
 * key file. One whose key we overrode carries a notice and is grace too (src/lib/mocks/flawed.json,
 * written by the commit).
 *
 * Unit-tested in tests/wbjee-mock-blueprint.test.ts.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { WbjeePaperKind } from "../../src/lib/mocks/blueprints";
import { wbSitting } from "../wbjee/lib";

export type WbjeeSitting = { key: string; kind: WbjeePaperKind; year: number; sourceFile: string; slug: string; title: string; graceRows: number[] };

/** The papers committed to the bank. Add a paper id here when its commit lands. */
export const WBJEE_MOCK_PAPERS: readonly string[] = ["2019-maths", "2019-pc", "2020-maths", "2020-pc", "2022-maths", "2022-pc", "2023-maths", "2023-pc", "2024-maths", "2024-pc", "2025-maths", "2025-pc"];

const ORDER: WbjeePaperKind[] = ["maths", "pc"];

export function deriveWbjeeSittings(papers: readonly string[], cancelled: (paper: string) => number[]): WbjeeSitting[] {
  return papers
    .map((id) => ({ id, s: wbSitting(id) }))
    .sort((a, b) => b.s.year - a.s.year || ORDER.indexOf(a.s.kind) - ORDER.indexOf(b.s.kind))
    .map(({ id, s }) => ({ key: id, kind: s.kind, year: s.year, sourceFile: s.sourceFile, slug: s.mockSlug, title: s.mockTitle, graceRows: cancelled(id) }));
}

/** The printed numbers the committed key marks withdrawn (marks to all). */
export function cancelledInWbjeeKey(paper: string): number[] {
  const file = join(__dirname, "..", "wbjee", "data", `${paper}.key.json`);
  const key = JSON.parse(readFileSync(file, "utf-8")) as { answers: { n: number; cancelled?: string }[] };
  return key.answers.filter((a) => a.cancelled).map((a) => a.n);
}

export function wbjeeSittings(): WbjeeSitting[] {
  return deriveWbjeeSittings(WBJEE_MOCK_PAPERS, cancelledInWbjeeKey);
}
