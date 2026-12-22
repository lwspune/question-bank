/**
 * Reshape plan: RRB NTPC Undergraduate CBT 1 Reasoning "Venn Diagrams" (5 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 PUBLIC rows and their figures (2026-12-22, draft agent). Every row shows a drawn diagram of
 * three overlapping circles with a number in each region and asks for the people in a described part,
 * so the chapter is one page under its current subtopic, and nothing moves. All five keys check out
 * against the figures. PRIVATE rows: the 32 Undergraduate transcripts file exactly 5 Venn Diagrams rows,
 * the same as the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  counting: "Counting from a Venn Diagram",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Reasoning",
  chapter: "Venn Diagrams",
  order: [T.counting],
  byPrefix: {
    [T.counting]: ["77143df7", "798fb217", "af5eb696", "b829655e", "dbe2c1f7"],
  },
  expected: {
    [T.counting]: 5,
  },
  total: 5,
};

export default plan;
