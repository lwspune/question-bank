/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Biology "Human Physiology" (12 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 rows (2026-12-22). The ingest filed them under five subtopics of one to four rows each,
 * so they are cut into two pages by what a student learns together: food and what the gut does with
 * it (the four nutrition rows and the three digestion rows), and the body's other systems (bones and
 * joints, the brain, hormones: the two endocrine rows and the one nervous system row fold in here).
 * Every key checked; none disputed, no row flawed as printed, no solution opens with a Note.
 *
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 12 rows in this chapter, the same as
 * the dump, so the chapter has none. Were one to appear: Nutrition, Vitamins and Minerals and
 * Digestive System and Enzymes -> food; Organ Systems of the Body, Endocrine System and Hormones and
 * Nervous System and Sense Organs -> body.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  food: "Nutrition and Digestion",
  body: "Organ Systems of the Body",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Biology",
  chapter: "Human Physiology",
  order: [T.food, T.body],
  byPrefix: {
    [T.food]: [
      "444fba14", "81214b1b", "95b71147", "fc44b42b",
      "ab5f7825", "b91a69e3", "ebf94bee",
    ],
    [T.body]: [
      "8e2e38f5", "dac7e724",
      "c00c2a58",
      "0af5c46d", "33168094",
    ],
  },
  expected: {
    [T.food]: 7,
    [T.body]: 5,
  },
  total: 12,
};

export default plan;
