/**
 * Reshape plan: RRB NTPC Undergraduate Chemistry "Chemical Reactions" (7 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 7 stems and solutions (2026-12-22) and solved every key; all agree and no row opens with a
 * Note. Six rows sit under "Types of Reactions and Energy Changes" and one under "Oxidation and
 * Reduction"; all seven are recall of the NCERT Class 10 chapter (physical against chemical change,
 * the kinds of reaction with their textbook examples, precipitates and state symbols, and what
 * oxidation means), so the chapter is one page and keeps the larger subtopic's name. The redox row
 * folds in: a single row cannot carry a page. Never featured: none held back.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 7 rows under this chapter (one in each
 * of 7 shifts), the same as the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  types: "Types of Reactions and Energy Changes",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Chemistry",
  chapter: "Chemical Reactions",
  order: [T.types],
  byPrefix: {
    [T.types]: [
      "0182d53b",
      "372f438e", "b8e60bfd",
      "602ba407", "6b606c82", "d4508f78",
      "5575e4dd",
    ],
  },
  expected: {
    [T.types]: 7,
  },
  total: 7,
};

export default plan;
