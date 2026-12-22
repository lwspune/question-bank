/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Biology "Human Physiology" (5 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 rows and solutions (2026-12-22) and checked every key by hand. Every key agrees, and
 * no row opens with a Note. The ingest split the rows over three subtopics of 3, 1 and 1 rows
 * (nutrition, the sense organs, the kidney). None reaches eight, so the chapter is one page:
 * nutrients and diet, vitamins and their deficiency diseases, the receptors of the sense organs,
 * then the kidney and what shows up in urine.
 *
 * PRIVATE rows: the dump's 5 rows equal the manifest's count, so none is known. If the main
 * session's dry run names one, file it on this page whatever its old subtopic ("Nutrition, Vitamins
 * and Minerals", "Nervous System and Sense Organs" or "Excretory and Reproductive Anatomy").
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  body: "Nutrition, Senses and Excretion",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Biology",
  chapter: "Human Physiology",
  order: [T.body],
  byPrefix: {
    [T.body]: [
      // nutrients and diet
      "c7e5dbc1", "d77f686a",
      // vitamins and deficiency diseases
      "50fe7e46",
      // receptors of the sense organs
      "1edbf6e9",
      // the kidney and urine
      "bd1c4d69",
    ],
  },
  expected: {
    [T.body]: 5,
  },
  total: 5,
};

export default plan;
