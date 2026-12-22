/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Biology "Genetics and Evolution" (5 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 rows and solutions (2026-12-22) and solved every key by hand. Every key agrees, and
 * no row opens with a Note. All five sit in one subtopic, "Heredity and DNA", and the name still
 * fits, so the chapter is one page: genes and alleles, how DNA's message leaves the nucleus,
 * Mendel's laws, then the monohybrid cross and the Punnett square.
 *
 * PRIVATE rows: the Graduate transcripts (g1-*) name this chapter on exactly 5 lines, equal to the
 * dump's PUBLIC count, so none is known. If the main session's dry run names one, file it on this
 * page whatever its old subtopic ("Heredity and DNA" or "Theory of Evolution").
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  heredity: "Heredity and DNA",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Biology",
  chapter: "Genetics and Evolution",
  order: [T.heredity],
  byPrefix: {
    [T.heredity]: [
      // genes and alleles
      "b6f5c2d1",
      // DNA to mRNA to protein
      "fe161927",
      // Mendel's laws
      "3f383274",
      // the monohybrid cross and the Punnett square
      "30215715", "685345a3",
    ],
  },
  expected: {
    [T.heredity]: 5,
  },
  total: 5,
};

export default plan;
