/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Economics "Money, Banking and Public
 * Finance" (14 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 14 rows (2026-12-22). The ingest's five subtopics are re-cut into two teaching pages:
 * banking (the RBI's tools and the 2016 demonetisation, NABARD with its RIDF and NAFIS rows, the
 * one stock exchange row) and public finance (fiscal policy, the FRBM Act, the one tax committee
 * row). No row opens with a Note and no key is disputed.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 14 rows in this chapter, the same as
 * the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  banking: "Banking, RBI and Financial Institutions",
  budget: "Union Budget and Fiscal Policy",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Economics",
  chapter: "Money, Banking and Public Finance",
  order: [T.banking, T.budget],
  byPrefix: {
    [T.banking]: [
      // was Money, the RBI and Monetary Policy
      "00b8e710", "084c34ac", "f2891286",
      // was Banking, RBI and Financial Institutions
      "01ae0b42", "b9a6a06f", "c03e5eed", "d8e8dc25",
      // was Banks, Microfinance and Financial Inclusion
      "b66cd7b2",
    ],
    [T.budget]: [
      // was Union Budget and Fiscal Policy
      "0c868122", "5885ba53", "7538f419", "b4be4e25", "bf140c38",
      // was Taxation and Public Finance
      "baaa5bb4",
    ],
  },
  expected: {
    [T.banking]: 8,
    [T.budget]: 6,
  },
  total: 14,
};

export default plan;
