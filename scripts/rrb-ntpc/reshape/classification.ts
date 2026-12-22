/**
 * Reshape plan: RRB NTPC (Graduate) Reasoning "Classification" (49 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 49 stems and solutions (2026-12-22) and checked every key with a small solver (the signed
 * step list of every letter cluster, wrapping round past Z), then the one number pair by hand. Every
 * key agrees; no row opens with a Note. The ingest filed them under "Letter Classification" (29),
 * "Letter Gap Patterns" (19) and "Number Pairs" (1), but the first two were not split by method: each
 * held both three-letter clusters and two-cluster pairs. Cut here by the shape the student reads:
 * three-letter clusters (two steps), and pairs (four letters read as a run or as a shift), with the
 * single number-pair row folded onto the pairs page, whose method (find the rule linking first to
 * second, then test the options) it shares. No PRIVATE row is known: the Graduate bank is all PUBLIC
 * and the dump's 49 rows equal the manifest's count. If the dry run names one, file it by its shape:
 * a three-letter cluster to Three-Letter Clusters, a two-cluster pair or a Number Pairs row to
 * Letter and Number Pairs.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  triads: "Three-Letter Clusters",
  pairs: "Letter and Number Pairs",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Reasoning",
  chapter: "Classification",
  order: [T.triads, T.pairs],
  byPrefix: {
    [T.triads]: [
      "0f590716", "19b7656d", "4109f9c7", "58592070", "b9d541db", "bf33ea41",
      "2dbcac3f", "38dd74fa", "3d804167", "aaca5a81", "b5b7004c",
      "03317464", "12e481d2", "1e3e8f70", "25cd279e", "330a374d", "51827450", "5d825d17", "75f602e6",
      "990b8347", "bf2a26ad", "caa8b078", "e9b3c665",
    ],
    [T.pairs]: [
      "06507358", "06845d26", "0da11e24", "13f41d17", "1f63eab2", "2867ee79", "3747326b", "3b470094",
      "4620647c", "7c490d17", "84d75aeb", "ac6d872f", "af1019f2", "b7da45ec", "dd643952",
      "518cf750", "593755bb", "7dd14132", "8cc62f67", "8d1d13a6", "afa78240", "b41c9090", "c4521c19",
      "d57402e0", "fa829e19",
      "d8d23ee2",
    ],
  },
  expected: {
    [T.triads]: 23,
    [T.pairs]: 26,
  },
  total: 49,
};

export default plan;
