/**
 * The Homi Bhabha Std IX paper as the score calculator marks it (2026-11-29).
 *
 * Its own small file because score.ts (the calculator list) needs it and
 * homiBhabha.ts (the marking) needs score.ts: one module each way would be a
 * cycle.
 *
 * MARKING comes from the mock's blueprint (HOMI_BHABHA_9_PAPER: +1, no
 * penalty), so the timed mock and the calculator cannot disagree. Only the
 * SECTIONS differ: the mock is one Science section because subjects there
 * follow the topic, while the calculator splits by the headings the booklet
 * prints, which is how a student reads their own paper.
 */
import { HOMI_BHABHA_9_PAPER, type MockPaperBlueprint } from "@/lib/mocks/blueprints";

/** The booklet's printed sections, by question number (2026-27 booklet). */
export const HB_SECTIONS = [
  { key: "physics", label: "Physics", from: 1, to: 30 },
  { key: "chemistry", label: "Chemistry", from: 31, to: 60 },
  { key: "biology", label: "Biology", from: 61, to: 90 },
  { key: "current-affairs", label: "Current Affairs", from: 91, to: 100 },
] as const;

export const HB_QUESTION_COUNT = 100;

export const HOMI_BHABHA_CALC_PAPER: MockPaperBlueprint = {
  ...HOMI_BHABHA_9_PAPER,
  sections: HB_SECTIONS.map((s) => ({ key: s.key, label: s.label, subjects: [s.label], count: s.to - s.from + 1 })),
};
