/**
 * Reshape plan: RRB NTPC Undergraduate Reasoning "Classification" (98 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 98 stems and solutions (2026-12-22). The ingest filed them under "Letter Classification"
 * (88), "Letter Gap Patterns" (9) and "Number Pairs" (1). Every row but one is an odd-one-out on
 * letter positions, and the method splits on the shape of the option: a single cluster of three
 * or four letters, judged by the steps inside it (50 rows), and a pair of two-letter clusters,
 * judged by how each letter moves from the first cluster to the second (47 rows). The one number
 * row (c2592ea4: find the pair made by the same rule as two given pairs) uses the pair method on
 * numbers, so it sits with the pairs. Every key was re-derived by a script that reads the steps of
 * each option: all 98 keys stand, and no row is flawed as printed.
 *
 * PRIVATE rows: none known to the drafting agent (the dump lists PUBLIC rows only). If the dry run
 * names one, file it by its old subtopic: "Letter Classification" or "Letter Gap Patterns" on the
 * page that matches its option shape, "Number Pairs" on the pairs page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  letters: "Letter Classification",
  pairs: "Letter-Cluster Pairs",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  chapter: "Classification",
  subject: "Reasoning",
  order: [T.letters, T.pairs],
  byPrefix: {
    [T.letters]: [
      // steps inside one cluster, no wrap round the alphabet (30)
      "005b2455", "014be175", "06954369", "1e978c48", "200fa133", "2a240250", "32957d8b", "44278799",
      "504f338c", "531d068e", "55bde4e2", "5c7d8162", "5d359a18", "5f65c558", "633687a6", "6fcfd0f3",
      "708ef68d", "7253ab60", "8dcb1e85", "8f565396", "ada8a005", "b46e8de9", "bcd940d2", "c0a07e7c",
      "d421d791", "d5be6909", "f1efcee7", "fe42296b", "350a7cd3", "579cb0af",
      // a step that counts round past Z or before A (20)
      "110eeefa", "15e2e870", "23ae189d", "2598f68d", "2d4d0369", "3020edb9", "32d10a7c", "3c686992",
      "453190aa", "61ae96f6", "70f408f7", "88119d0b", "af579706", "b9b4bad1", "be466336", "bef2183b",
      "cebcad40", "d816f6ad", "dc18d261", "ff9413bf",
    ],
    [T.pairs]: [
      // both letters make the same move (22)
      "3da6fccc", "44833fbd", "452e6f37", "5bbfdc55", "62d3cf52", "662e2da4", "6ccd9c09", "73ae99af",
      "73f9b180", "76b720cf", "a1da054a", "a8f32663", "ac2d8e54", "b2dfb4d6", "b52f88dc", "bb52aa47",
      "be417127", "d5564f4c", "ea29da88", "f260c03b", "f7303cc7", "f73181e3",
      // each letter makes its own move (25)
      "01019b87", "0194e026", "05886f86", "124dd691", "1ee64c4c", "341b152c", "3a9bbc5d", "47415bea",
      "6776e548", "74d5299e", "75d2a499", "767bcb98", "7aee3eb7", "83184885", "a4fb2030", "aa7ce8a7",
      "ad5d955f", "b249c606", "b6cbaa73", "bd36a78a", "ca188047", "d840216d", "e3500897", "f378051b",
      "f792fccc",
      // a number pair made by the same rule (1)
      "c2592ea4",
    ],
  },
  expected: {
    [T.letters]: 50,
    [T.pairs]: 48,
  },
  total: 98,
};

export default plan;
