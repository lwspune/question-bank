/**
 * Reshape plan: RRB NTPC (Graduate) Reasoning "Series" (143 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 143 stems and solutions (2026-12-22) and checked every key with a small solver (number
 * differences, letter steps per position, and the token rules of the mixed series), then by hand.
 * Every key agrees; no row opens with a Note. The ingest filed the rows under six subtopics, one of
 * them ("Alphanumeric and Pattern Series", 81 rows) holding two unrelated kinds: letter-number
 * clusters and questions about a printed row of letters, numbers and symbols. Cut here by method:
 * number series whose differences grow or shrink by a fixed amount; differences that are primes,
 * squares or cubes; letter-number clusters; positions after dropping one kind of term; and counting
 * terms by their neighbours. No PRIVATE row is known for this chapter (the dump's 143 rows equal the
 * manifest's count); if the dry run names one, file it by its old subtopic: Difference Series,
 * Squares, Cubes and Primes and Number Series rows to the first two pages by their differences,
 * Letter Clusters to Letter Clusters, Counting in Letter, Number and Symbol Series to the last page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  differences: "Difference Series",
  powers: "Squares, Cubes and Primes",
  clusters: "Letter Clusters",
  dropping: "Positions After Dropping Terms",
  counting: "Counting in Letter, Number and Symbol Series",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Reasoning",
  chapter: "Series",
  order: [T.differences, T.powers, T.clusters, T.dropping, T.counting],
  byPrefix: {
    [T.differences]: [
      "09d49897", "236c10a3", "2a88af8e", "30c806ee", "6a9b2553", "833566a8", "b36f3672", "bf078ae7",
      "e045252f", "366bde90", "b2188fc7", "fda88686",
    ],
    [T.powers]: [
      "027b3dd4", "172daf16", "3b1ddef6", "3f62b7b5", "54911948", "791e31a7", "838756c2", "891c10c0",
      "8e85b418", "a0ab397a", "aec8ee87", "b4a33056", "b5ca2206", "c816220f", "da7d39a2", "dca7cf48",
      "dfa46e58", "e3426286", "f38b707a", "348a2e27", "3c2c27f0", "3d8114b3", "5430cc99", "804d2424",
      "8f25254c", "92848f03", "b2ea8149", "c5b9cc44", "dbe3bd76", "de605de8", "e27e0c2f", "e98e8885",
      "e9e846cc", "2175743d", "9c76af58", "ce40002a",
    ],
    [T.clusters]: [
      "00e5951e", "245af92b", "2b307259", "2f5e1a08", "2fdc0e38", "30a80447", "3b58f619", "3ef6d85b",
      "4987a199", "569ada95", "5a0298c7", "706757ab", "7250d07a", "7cc1c57a", "808cff08", "83fde662",
      "8e35e88e", "91d284b5", "96082b47", "9b8be2b6", "a2ec8c5e", "b4b99279", "b5e1baac", "bd0d082b",
      "c667d78c", "ce2e15fc", "d20fd494", "dc27b9ec", "f548a207", "fc9af16d", "fca40f85", "34ef6a89",
      "4c95afe3", "4ce92008", "95e90133", "d4e30be6", "e8c52b75", "eadf3653", "f8e60270", "03aa2a01",
      "1139e957", "62477f3b", "d858ffca", "25c74105", "18cbec07", "45b1de4e", "b1f951d7", "e4098dac",
    ],
    [T.dropping]: [
      "0bf378d2", "1b4ac9ea", "3d4bb45e", "6012f4e4", "a0862819", "a9b43163", "c29339ed", "da185efd",
      "0f04b91b", "24593324", "2654278b", "77d8e4f1", "f19f9762",
    ],
    [T.counting]: [
      "15dc80bf", "1cf11afc", "221ebeae", "272702bd", "3d524070", "4d448d63", "4dad33bf", "8484dbda",
      "b0f19f1a", "b124ff73", "b7c6ba2a", "ba0ede28", "bb8459be", "d46f933b", "dab884dd", "f728bce6",
      "084102c9", "13f4eb2a", "3cf23a2e", "51b31a8f", "5699451f", "66d0331a", "79f99f1b", "7c9db2a2",
      "83f2bb37", "8e6f3ac2", "aa0606d5", "b2d53100", "ba59a59c", "c0d79203", "d538c818", "409484b5",
      "be0401a5", "bf46e40b",
    ],
  },
  expected: {
    [T.differences]: 12,
    [T.powers]: 36,
    [T.clusters]: 48,
    [T.dropping]: 13,
    [T.counting]: 34,
  },
  total: 143,
};

export default plan;
