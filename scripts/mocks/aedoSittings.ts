/**
 * BPSC AEDO sittings for the mock builder: one mock per committed booklet
 * (scripts/bpsc-aedo/commit.ts writes one source file per booklet).
 *
 * Every mock is the full 100. A question ruled defective keeps its key and rides
 * as grace through src/lib/mocks/flawed.json (commit.ts writes it there), so no
 * `prepare` step is needed: every committed row carries one correct option.
 *
 * Unit-tested in tests/mock-aedo.test.ts.
 */
import {
  AEDO_GENERAL_APTITUDE,
  AEDO_GENERAL_LANGUAGE,
  AEDO_GENERAL_STUDIES,
  type MockPaperBlueprint,
} from "../../src/lib/mocks/blueprints";
import { PAPERS, PAPER_NAME, type Paper } from "../bpsc-aedo/config";

export type AedoSitting = {
  key: string;
  year: number;
  sourceFile: string;
  slug: string;
  title: string;
  blueprint: MockPaperBlueprint;
};

const BLUEPRINT: Record<Paper["paper"], MockPaperBlueprint> = {
  1: AEDO_GENERAL_LANGUAGE,
  2: AEDO_GENERAL_STUDIES,
  3: AEDO_GENERAL_APTITUDE,
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "17 Apr 2026" -> a sortable day number. */
function heldDay(p: Paper): number {
  const [d, m, y] = p.held.split(" ");
  return Number(y) * 400 + MONTHS.indexOf(m) * 32 + Number(d);
}

export function deriveAedoSittings(papers: readonly Paper[]): AedoSitting[] {
  return [...papers]
    .sort((a, b) => heldDay(a) - heldDay(b) || a.paper - b.paper)
    .map((p) => {
      const [day, month] = p.held.split(" ");
      const bp = BLUEPRINT[p.paper];
      return {
        key: p.id,
        year: p.pyqYear,
        sourceFile: p.sourceFile,
        slug: `bpsc-aedo-${p.pyqYear}-${bp.code}-${day}-${month.toLowerCase()}`,
        title: `BPSC AEDO ${PAPER_NAME[p.paper]}, ${p.held}`,
        blueprint: bp,
      };
    });
}

export function aedoSittings(): AedoSitting[] {
  return deriveAedoSittings(Object.values(PAPERS));
}
