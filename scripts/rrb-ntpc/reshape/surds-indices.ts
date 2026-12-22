/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Surds, Indices and Simplification" (63 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 63 stems and solutions (2026-12-22) and solved every key by hand: all 63 keys stand, and
 * no row carries a Note. The dump shows no PRIVATE row (manifest 63 = dump 63). The ingest filed the
 * rows under nine subtopics, five of them with one to four rows, and put 32 rows under BODMAS that
 * mix three methods. The re-cut is by technique, in teaching order: the order of operations with
 * signed numbers, then fractions and decimals, then roots inside an expression, then the laws of
 * indices, then surds and the factor identities. Each page uses only what the pages before it teach.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  bodmas: "BODMAS and Brackets",
  fractions: "Fractions and Decimals",
  roots: "Roots in Expressions",
  indices: "Laws of Indices",
  surds: "Surds and Identity Shortcuts",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  chapter: "Surds, Indices and Simplification",
  subject: "Mathematics",
  order: [T.bodmas, T.fractions, T.roots, T.indices, T.surds],
  byPrefix: {
    [T.bodmas]: [
      // whole numbers: division and multiplication before addition and subtraction
      "135f0678", "1f8f6f8b", "21ebc998", "4f2b21a5", "7391c3ff", "7804e12b", "902f8f06", "95d38eeb",
      "caf6d4e3",
      // a word statement read as one expression
      "050f4e00",
      // signed numbers in brackets
      "1d843f7c", "1f395f94", "3af4f41e", "4066a5a0", "4d07648a", "65bfd419", "76d1f685", "7c031102",
      "96ffa99e", "a9b44fc6", "ad399cde", "dc36cb4e", "e95b692f", "f5f5696c", "f8d42178",
    ],
    [T.fractions]: [
      // decimals: shifting the point, pairing factors
      "0003e7eb", "cb9936ec", "0b3ed8be", "b891ae6b", "e17499e9",
      // fractions, mixed numbers and "of"
      "5de189be", "5e3ac656", "8b5f4fcc",
      // recurring decimals
      "5adda4ec", "cb365786",
    ],
    [T.roots]: [
      // perfect squares: the find-y equation
      "0830b02b", "1f7a18c5", "864c36dc", "902a0f4e", "91425b84",
      // cube and fourth roots in a product chain, cube roots of decimals
      "7beadf77", "0d3eff7e", "19a3294c", "2c230582", "87783e1c",
      // a percentage minus a product of roots
      "16580ccd", "5184c269", "6be096f3", "6f12812a", "683c12c2",
    ],
    [T.indices]: [
      // laws of indices on a common base
      "d857bab6", "a8fc0fef",
      // reciprocal bases: equating exponents
      "624a4683", "62bfa010", "9df741e6", "b4d83f3a", "b997ed36",
    ],
    [T.surds]: [
      // factor identities that cancel
      "0fe4f17e", "218cf750", "f0954adb",
      // conjugate surds
      "64b01315", "6e7c1799",
      // square root of a surd
      "fe58bbd5",
    ],
  },
  expected: {
    [T.bodmas]: 25,
    [T.fractions]: 10,
    [T.roots]: 15,
    [T.indices]: 7,
    [T.surds]: 6,
  },
  total: 63,
};

export default plan;
