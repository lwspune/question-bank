/**
 * The CLAT 2027 paper as the score calculator marks it (2026-12-07).
 *
 * Its own small file because score.ts (the calculator list) needs it and
 * clat.ts (the marking) needs score.ts: one module each way would be a cycle.
 *
 * MARKING comes from the mock's blueprint (CLAT_PAPER: +1, minus 0.25), so the
 * timed mock and the calculator cannot disagree. The SECTIONS follow Set O's
 * booklet, the one the bank was read from: every other set is turned into Set
 * O numbers before marking (clatSets.ts), so one section list fits all four.
 */
import { CLAT_PAPER, type MockPaperBlueprint } from "@/lib/mocks/blueprints";

/** Set O's printed sections, by question number. */
export const CLAT_CALC_SECTIONS = [
  { key: "current-affairs", label: "Current Affairs including General Knowledge", from: 1, to: 28 },
  { key: "logical", label: "Logical Reasoning", from: 29, to: 52 },
  { key: "english", label: "English Language", from: 53, to: 76 },
  { key: "quant", label: "Quantitative Techniques", from: 77, to: 88 },
  { key: "legal", label: "Legal Reasoning", from: 89, to: 120 },
] as const;

export const CLAT_QUESTION_COUNT = 120;

export const CLAT_CALC_PAPER: MockPaperBlueprint = {
  ...CLAT_PAPER,
  sections: CLAT_CALC_SECTIONS.map((s) => ({ key: s.key, label: s.label, subjects: [s.label], count: s.to - s.from + 1 })),
};
