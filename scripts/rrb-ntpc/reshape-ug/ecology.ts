/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Biology "Ecology and Environment" (10 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 10 rows (2026-12-22). The ingest filed eight under Environment and Biodiversity and two
 * under Ecosystems, Biomes and Ecological Interactions. Ten rows make one page: the ecosystem and
 * succession terms, water pollution (eutrophication, biomagnification, point and non-point sources),
 * air pollution and global warming, and conservation. Every key checked; none disputed, no row flawed
 * as printed, no solution opens with a Note. 0febf147 is read with "Urban stormwater drain" as a
 * point outlet, as its solution says (urban runoff in general is often called non-point); the key,
 * agricultural runoff, is the standard non-point example either way.
 *
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 10 rows in this chapter, the same as
 * the dump, so the chapter has none. Were one to appear, both old subtopics go to the one page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  environment: "Ecosystems, Pollution and Conservation",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Biology",
  chapter: "Ecology and Environment",
  order: [T.environment],
  byPrefix: {
    [T.environment]: [
      "ec682ebe", "145dc935",
      "0bbd0cfb", "21430b22", "afbc87f4", "0febf147",
      "aa0e2650", "b80d0859", "48eb8ef9",
      "e9815343",
    ],
  },
  expected: {
    [T.environment]: 10,
  },
  total: 10,
};

export default plan;
