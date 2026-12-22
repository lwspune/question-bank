/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Blood Relations" (12 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 stems and solutions (2026-12-22) and solved every key from the stem. Nine come from the
 * 2024 shifts and three from the 2025 shifts. The ingest filed them under three subtopics: "Coded
 * Statements and Expressions" (7), "Spoken Relation Chains" (3) and "Coded Relations" (2). Every row
 * is one method: break the relation into single links (parent, child, sibling, spouse), place each
 * link on a small family tree, then read the route from the person asked about to the other. A spoken
 * chain and a symbol chain differ only in how the links are written, and no subtopic reaches 8 rows,
 * so the chapter is one page under a new name, "Relation Chains". PRIVATE rows: the CHSL transcripts
 * file exactly 12 rows in this chapter, all PUBLIC. No row is flawed, none carries a Note, no key is
 * disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  chains: "Relation Chains",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Blood Relations",
  subject: "Reasoning",
  order: [T.chains],
  byPrefix: {
    [T.chains]: [
      // spoken chains (2025)
      "087ae581", "1c860377", "550f31cb",
      // symbol chains decoded to a relation (2024)
      "3bde6ea0", "3ea52517", "549964a7", "72ee4fb6", "b4757fda", "bcaba76c", "cd014d81", "d404d281",
      // which expression gives a stated relation (2024)
      "5fa33d21",
    ],
  },
  expected: { [T.chains]: 12 },
  total: 12,
};

export default plan;
