/**
 * WBJEE sittings for the mock builder: one mock per committed booklet (scripts/wbjee/commit.ts
 * writes one source file per paper), each on its booklet's blueprint (wbjeePaper in
 * src/lib/mocks/blueprints.ts). A question WBJEEB withdrew is cancelled (grace); one whose key we
 * overrode carries a notice and is grace too (src/lib/mocks/flawed.json, written by the commit).
 *
 * Unit-tested in tests/wbjee-mock-blueprint.test.ts.
 */
import type { WbjeePaperKind } from "../../src/lib/mocks/blueprints";
import { wbSitting } from "../wbjee/lib";

export type WbjeeSitting = { key: string; kind: WbjeePaperKind; year: number; sourceFile: string; slug: string; title: string };

/** The papers committed to the bank. Add a paper id here when its commit lands. */
export const WBJEE_MOCK_PAPERS: readonly string[] = [];

const ORDER: WbjeePaperKind[] = ["maths", "pc"];

export function deriveWbjeeSittings(papers: readonly string[]): WbjeeSitting[] {
  return papers
    .map((id) => ({ id, s: wbSitting(id) }))
    .sort((a, b) => b.s.year - a.s.year || ORDER.indexOf(a.s.kind) - ORDER.indexOf(b.s.kind))
    .map(({ id, s }) => ({ key: id, kind: s.kind, year: s.year, sourceFile: s.sourceFile, slug: s.mockSlug, title: s.mockTitle }));
}

export function wbjeeSittings(): WbjeeSitting[] {
  return deriveWbjeeSittings(WBJEE_MOCK_PAPERS);
}
