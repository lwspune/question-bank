/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Mirror and Water Images" (20 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 20 stems, figures and solutions (2026-12-22) and checked every key against the option
 * pictures. The ingest's two subtopics already cut the chapter by what the mirror acts on: a string of
 * letters and numbers (14 rows, 13 with a mirror beside the string and 1 with the mirror below it, a
 * water image) and a drawn figure (6 rows). Both cuts are kept. The figure page has 6 rows, under the
 * usual 8, but its method (parts swap sides, then each part flips) is not the string page's method of
 * reversing the order. No row is flawed, none carries a Note, no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  letters: "Letters and Numbers in a Mirror",
  figures: "Figures in a Mirror",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Mirror and Water Images",
  subject: "Reasoning",
  order: [T.letters, T.figures],
  byPrefix: {
    [T.letters]: [
      "07a820aa", "47c78c70", "60830634", "6ff56fc8", "72e3e209", "8c32228e", "a0de9d0d", "d121e562",
      "160384f4", "a788003c", "efd13cf0", "b08f9d69", "a7e70ed1",
      "8d2dfa4d",
    ],
    [T.figures]: ["2a0ffe1c", "3023acbc", "0ea24ae5", "445da545", "56690ac9", "7a95dfb2"],
  },
  expected: { [T.letters]: 14, [T.figures]: 6 },
  total: 20,
};

export default plan;
