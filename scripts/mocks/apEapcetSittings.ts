/**
 * AP EAPCET sittings for the mock builder: one mock per committed shift paper (scripts/ap-eapcet/
 * commit.ts writes one source file per paper), on its stream's blueprint (apEapcetPaper in
 * src/lib/mocks/blueprints.ts). A question whose tick we overrode or that is defective as printed
 * is grace (src/lib/mocks/flawed.json, written by the commit), never shortening the paper.
 *
 * Unit-tested in tests/ap-eapcet-lib.test.ts.
 */
import type { ApEapcetStream } from "../../src/lib/mocks/blueprints";
import { apSitting } from "../ap-eapcet/lib";

export type ApEapcetSitting = { key: string; stream: ApEapcetStream; year: number; sourceFile: string; slug: string; title: string };

/** The papers committed to the bank. Add a paper id here when its commit lands. */
export const AP_EAPCET_MOCK_PAPERS: readonly string[] = ["2026-0512-s1", "2026-0512-s2", "2026-0513-s1", "2026-0513-s2", "2026-0514-s1", "2026-0514-s2", "2026-0515-s1", "2026-0515-s2", "2026-0518-s1", "2026-0518-s2", "2026-0519-s1", "2026-0519-s2", "2026-0520-s1", "2026-0520-s2"];

/** Newest shift first within each stream. */
export function deriveApEapcetSittings(papers: readonly string[]): ApEapcetSitting[] {
  return [...papers]
    .sort((a, b) => b.localeCompare(a))
    .map((id) => {
      const s = apSitting(id);
      return { key: id, stream: s.stream, year: s.year, sourceFile: s.sourceFile, slug: s.mockSlug, title: s.mockTitle };
    });
}

export function apEapcetSittings(): ApEapcetSitting[] {
  return deriveApEapcetSittings(AP_EAPCET_MOCK_PAPERS);
}

/** TS EAPCET's committed papers ("ts-<year>-<MMDD>-s<shift>"). Add a paper id here when its commit lands. */
export const TS_EAPCET_MOCK_PAPERS: readonly string[] = ["ts-2026-0509-s1", "ts-2026-0509-s2", "ts-2026-0510-s1", "ts-2026-0510-s2", "ts-2026-0511-s1", "ts-2026-0511-s2", "ts-2026-0504-s1", "ts-2026-0504-s2", "ts-2026-0505-s1", "ts-2025-0429-s1", "ts-2025-0429-s2", "ts-2025-0430-s1", "ts-2025-0502-s1", "ts-2025-0502-s2", "ts-2025-0503-s1", "ts-2025-0503-s2", "ts-2025-0504-s1", "ts-2025-0504-s2"];

/** Newest shift first: the same shape as AP's (the ids sort by date after "ts-"). */
export const deriveTsEapcetSittings = deriveApEapcetSittings;

export function tsEapcetSittings(): ApEapcetSitting[] {
  return deriveTsEapcetSittings(TS_EAPCET_MOCK_PAPERS);
}
