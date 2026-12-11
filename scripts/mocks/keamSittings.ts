/**
 * KEAM sittings for the mock builder: one mock per committed shift paper (scripts/keam/commit.ts
 * writes one source file per paper), on its stream's blueprint (keamPaper in
 * src/lib/mocks/blueprints.ts; 2024 B.Pharm has its own section split). A cancelled question or
 * one with a notice is grace (src/lib/mocks/flawed.json, written by the commit), never
 * shortening the paper.
 *
 * Unit-tested in tests/keam-lib.test.ts.
 */
import type { KeamStream } from "../../src/lib/mocks/blueprints";
import { keamSitting } from "../keam/lib";

export type KeamMockSitting = { key: string; stream: KeamStream; year: number; sourceFile: string; slug: string; title: string };

/** The papers committed to the bank. Add a paper id here when its commit lands. */
export const KEAM_MOCK_PAPERS: readonly string[] = ["2024-e1", "2024-e2", "2024-e3", "2024-e4", "2024-e5", "2024-p1", "2025-e1", "2025-e2", "2025-e3", "2025-e4", "2025-e5", "2025-e6", "2025-p1", "2025-p2", "2025-p3", "2026-e1", "2026-e2", "2026-e3", "2026-e4", "2026-e5", "2026-e6", "2026-p1", "2026-p2", "2026-p3"];

/** Newest year first, then shift order. */
export function deriveKeamSittings(papers: readonly string[]): KeamMockSitting[] {
  return [...papers]
    .map((id) => keamSitting(id))
    .sort((a, b) => b.year - a.year || a.shift - b.shift)
    .map((s) => ({ key: s.paper, stream: s.stream, year: s.year, sourceFile: s.sourceFile, slug: s.mockSlug, title: s.mockTitle }));
}

export function keamSittings(): KeamMockSitting[] {
  return deriveKeamSittings(KEAM_MOCK_PAPERS);
}
