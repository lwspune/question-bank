/**
 * Reshape plan: SSC CHSL Tier I English "Sentence Rearrangement" (10 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 10 rows (2026-12-22, notes wave). The ingest filed them under three subtopics (seven in
 * "Ordering Sentences in a Paragraph", one in "Links Between Sentences", two in "Time Order and
 * Lists"), but ten rows make one page: every row is four whole sentences P, Q, R, S settled the same
 * way (find the opener, follow the pronouns and pointer words, follow the order of the steps, then
 * check the options). So all ten go to "Ordering Sentences in a Paragraph" and the concepts split
 * them by what decides the order. No row carries a Note. The CHSL transcripts hold 10 rows of this
 * chapter, the same as the PUBLIC dump, so no PRIVATE row is expected; if the real dry run names one,
 * file it here.
 */
import type { ReshapePlan } from "../reshape";

const T = { paragraph: "Ordering Sentences in a Paragraph" } as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "English",
  chapter: "Sentence Rearrangement",
  order: [T.paragraph],
  byPrefix: {
    [T.paragraph]: [
      "02b7caa1", "cce1a105", "cbe3af67",
      "15701dc4", "0407fdf1", "7d2d65d2",
      "3e6dd194", "48165f38", "fed46712", "fbd897e9",
    ],
  },
  expected: { [T.paragraph]: 10 },
  total: 10,
};

export default plan;
