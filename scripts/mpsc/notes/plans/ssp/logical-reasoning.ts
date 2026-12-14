/**
 * Reshape plan: MPSC State Services Prelims "Logical Reasoning" (118 q). Keys are MPSC's final keys, read against each stored solution; rows with no solution checked where a page features or teaches them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/slr.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Series, Codes and Operators",
  t1: "Relations, Directions and Puzzles",
  t2: "Syllogisms and Venn Diagrams",
  t3: "Arguments, Assumptions and Conclusions",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Reasoning and Aptitude",
  chapter: "Logical Reasoning",
  order: [T.t0, T.t1, T.t2, T.t3],
  byPrefix: {
    [T.t0]: ["110c2e8f", "9c43ec25", "e24b4a8f", "f1340bae", "f77604ca", "15f279a5", "228613e6", "282cf5b8", "3bf6b751", "41dfeeff", "55168f20", "b2e99565", "c60e8b6b", "da5c7b5d", "eb0304ef", "edc7dc2f", "4b74e737", "90e4b99d", "a6228c88", "bcae27d9", "c3bab9f8", "203b3409", "5c134dfe", "9e07dc55", "d81dc81c", "d8300a1a", "1bdba527", "52a6dc66", "13f4f2c6", "5c46383b", "04745a20", "c362c267", "fc3443c5", "5f5dea77"],
    [T.t1]: ["7b51af23", "9acc0dcd", "5b709610", "a799a8b8", "4c80b973", "5535e2d1", "8658730c", "e4da1666", "f96b03b0", "fc261f75", "ff10492e", "335a5ecb", "e716a0e1", "eb63c389", "8e854352", "9c31b103", "b0fd0a79", "24ba6892", "41d8f09b", "53121c16", "8c680d60", "af32e855", "4d85ec3e", "c9f3c30d", "5bb0809b", "64f03109", "68545366", "95aae990", "f0de17b1"],
    [T.t2]: ["76f6ebc5", "c4ec2e3c", "abc06a76", "bb13b4ef", "16ef6e60", "33b9ee18", "d1b64881", "71b95f31", "8307218e", "000341b5", "a377289a", "6e8396b7", "a47c7d48", "0e9b33a0", "105ada51", "cea56714"],
    [T.t3]: ["eeb54945", "2bc3199f", "e7121a80", "e7ee28c0", "20097659", "4b5bbc04", "7c1ad913", "f00c9f1a", "50881f91", "87cce8e4", "b20737b6", "d4bb5a71", "0604a2e9", "19782122", "281a389f", "169403bc", "22381948", "2eaacd76", "b59b78c2", "ea760fe9", "0eb139f7", "26b4f5b6", "47ae71bb", "57626f8c", "ef161867", "53f7f870", "61f15247", "7da55ef4", "b979bba0", "e155a968", "00a6eb02", "59e8647f", "74bc1729", "bae646b9", "cb580760", "277688ea", "6d9bb8b4", "d0a79abe", "effb1419"],
  },
  expected: { [T.t0]: 34, [T.t1]: 29, [T.t2]: 16, [T.t3]: 39 },
  total: 118,
};

export default plan;
