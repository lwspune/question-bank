/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Averages" (53 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 53 stems and solutions (2026-12-22) and re-solved every key (the 22 three-group
 * restaurant rows by a small script with exact fractions, the rest by hand). Every key agrees; no
 * row opens with a Note. The ingest filed the rows under six subtopics, three of them one row each.
 * Cut here by the method that solves the row: sum and count, with a constant added to or multiplied
 * into every value; a missing value from totals (a member left out, two overlapping parts, a
 * required run rate, ages across years, a member joining, a wrong entry); weighted and combined
 * averages (22 of its 25 rows are one three-group template); and consecutive or evenly spaced
 * numbers (1 to n, the first n even numbers, the first n multiples). 606e7440 (first 13 multiples
 * of 9) moves from Sum and Mean to the consecutive page, whose method it uses.
 * No PRIVATE row is known (the dump's 53 rows equal the manifest's count); if the dry run names
 * one, file it by its old subtopic: Sum and Mean to Sum and Mean unless it is a missing value,
 * Parts of a Total, Members Joining and Leaving and Replacements and Corrections to Missing Values
 * and Corrections, the other two names to the page of the same name.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  sum: "Sum and Mean",
  missing: "Missing Values and Corrections",
  weighted: "Weighted and Combined Averages",
  consecutive: "Averages of Consecutive Numbers",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Averages",
  order: [T.sum, T.missing, T.weighted, T.consecutive],
  byPrefix: {
    [T.sum]: [
      "1b6a51fe", "1f676ace", "24476883", "4007c8d9", "cd41ac05", "00634764", "725ec245", "c76eb6fa",
      "f0a4b1a9",
    ],
    [T.missing]: [
      "6eeec0f0", "a1bb08b1", "b0a305d0", "00787f74", "5e57513a", "0f1c5322", "2a19ceda", "8df007fa",
      "b2fba8f0",
    ],
    [T.weighted]: [
      "0f2d6c74", "3a17dce9", "44b6e923", "49f60119", "4e949ec3", "63231d07", "67e0273a", "7c93abe2",
      "8c6f6a6c", "ad7ee15f", "b7f7c9dd", "3c97cb83", "4fcf6073", "55993c09", "71abc314", "da09440c",
      "e1291f53", "e801d79b", "fa2f77db", "9cadfc96", "c8553ce3", "d70f4b3b", "bef1a39f", "aa0ac94c",
      "e9471e54",
    ],
    [T.consecutive]: [
      "68965129", "b2cec259", "c10135c4", "25490b6c", "89cf879e", "606e7440", "577601a9", "5a832bf8",
      "137b8842", "f4a3388a",
    ],
  },
  expected: {
    [T.sum]: 9,
    [T.missing]: 9,
    [T.weighted]: 25,
    [T.consecutive]: 10,
  },
  total: 53,
};

export default plan;
