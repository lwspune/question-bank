/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Trigonometric Ratios and Identities" (18 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 18 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees; no
 * row opens with a Note. The ingest filed the rows under seven subtopics, five of them one or two rows,
 * so the chapter is two pages. Page one is the triangle: the six ratios from sides or from one given
 * ratio, and the standard values at 30°, 45° and 60° (a71daa06, the value of 2 tan 30° / (1 + tan² 30°),
 * is a standard-value row). Page two is everything that needs an identity: the three square identities
 * (with the substitution and given-sum rows 8b4034e1 and 1a94138e), simplifying a fraction of ratios,
 * complementary angles (c4c00c09 and 3a2838e4; the second leans on sec² − tan² = 1, so it must come
 * after the identities) and the double and triple angle formulas (16015cc0).
 * No PRIVATE row is known (the dump's 18 rows equal the manifest's count); if the dry run names one,
 * file it by its old subtopic: Ratios in a Right Triangle and Degree, Radian and Standard Values to the
 * first page, every other subtopic to the second.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  triangle: "Ratios in a Right Triangle",
  identities: "Simplifying and Proving Identities",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Trigonometric Ratios and Identities",
  order: [T.triangle, T.identities],
  byPrefix: {
    [T.triangle]: [
      "a69a599a", "0e203918", "5b7187b5", "c4b601f5", "362a9eff", "74f37390", "da7207d9", "a71daa06",
    ],
    [T.identities]: [
      "0725006e", "a27390f4", "f30101ae", "8b4034e1", "1a94138e", "11f49fac", "fc43e501", "c4c00c09",
      "3a2838e4", "16015cc0",
    ],
  },
  expected: {
    [T.triangle]: 8,
    [T.identities]: 10,
  },
  total: 18,
};

export default plan;
