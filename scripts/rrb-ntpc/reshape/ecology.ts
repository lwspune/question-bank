/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Biology "Ecology and Environment" (8 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 rows and solutions (2026-12-22) and checked every key by hand. Every key agrees, and
 * no row opens with a Note. 1d95ad35 (the largest source of nutrients behind eutrophication) is
 * kept but never featured: its key, agricultural runoff, is the standard answer, yet sewage is
 * also a large source, so the key rests on a judgement of "most significant".
 * The ingest split the rows over two subtopics of 5 and 3 rows. Neither reaches eight, so the
 * chapter is one page: the parts of an ecosystem and what the environment does, population growth
 * to a carrying capacity, then air pollution and water pollution.
 *
 * PRIVATE rows: the dump's 8 rows equal the manifest's count, so none is known. If the main
 * session's dry run names one, file it on this page whatever its old subtopic ("Environment and
 * Biodiversity" or "Ecosystems, Biomes and Ecological Interactions").
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  ecosystems: "Ecosystems, Population and Pollution",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Biology",
  chapter: "Ecology and Environment",
  order: [T.ecosystems],
  byPrefix: {
    [T.ecosystems]: [
      // parts of an ecosystem and the functions of the environment
      "912e3a97", "d4e29824", "0db1348c",
      // logistic growth and carrying capacity
      "960f27cf",
      // air pollution
      "3f12bd14", "bbad2c93",
      // water pollution
      "b9e93b12", "1d95ad35",
    ],
  },
  expected: {
    [T.ecosystems]: 8,
  },
  total: 8,
};

export default plan;
