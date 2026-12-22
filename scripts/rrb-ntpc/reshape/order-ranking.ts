/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Reasoning "Order, Ranking and Arrangement" (120 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 120 stems and solutions (2026-12-22) and re-solved every key. Every row is from the 24
 * Graduate shifts of March 2026, exactly five a shift. The ingest used two subtopics: "Linear and
 * Circular Seating" (48: 42 round a table, 6 in a straight line) and "Scheduling and Puzzles" (72:
 * 35 six-floor buildings, 17 box stacks, 20 weekly schedules). The cut is by the line the people sit
 * on. A straight row and a stack of boxes are the same one-line order counted from an end, so the six
 * row questions join the boxes ("Rows and Box Stacks"). Floors keep their own page because their
 * clues add floor-number arithmetic (odd, even, sum, product, prime). A week is a line of seven days
 * with "immediately after" blocks. The round table comes last because it adds the one new idea, that
 * a seat's left is clockwise and the line closes on itself. PRIVATE rows: the Graduate transcripts
 * file exactly 120 rows in this chapter, all PUBLIC. Never featured: 026a0f72 (its solution opens
 * with a Note: the clues allow several stacks), db806398 and ef59a1ce (two arrangements fit, and only
 * the printed options pick one; no Note).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  rows: "Rows and Box Stacks",
  floors: "Floor Puzzles",
  days: "Weekly Schedules",
  circle: "Circular Seating",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  chapter: "Order, Ranking and Arrangement",
  subject: "Reasoning",
  order: [T.rows, T.floors, T.days, T.circle],
  byPrefix: {
    [T.rows]: [
      "5c9002a4", "abaea0c3", "ceeea88b", "dcdf68ea", "ef59a1ce", "ff09d361",
      "026a0f72", "05989306", "16c97196", "34f74cb0", "5414736d", "564dff78",
      "6a78ef97", "73b98cd5", "82d04ea5", "8c998011", "9e130bee", "a68d64d2",
      "b1c616cc", "b230646b", "cf8a4505", "df123fe9", "fe4a696d",
    ],
    [T.floors]: [
      "0bd3e567", "0d43b2be", "0eac30e0", "28184888", "3189508e", "48de6bf2",
      "48eb0cef", "524756ab", "60318f9b", "6351efbf", "635238b4", "6aa01611",
      "6da47ef3", "714ae08b", "786c9bab", "8bd1493c", "8e064ce3", "97bcebdc",
      "a227ca5f", "a43cfd25", "a6c3cbe4", "a70b6810", "ad59a35a", "adf8cbf9",
      "be51d46a", "bf4b39fc", "cbd8cfeb", "d1ffc57b", "d2ad4cbc", "dcc4bb0c",
      "dfade4f9", "f42b224a", "f4b34a45", "fb4e7594", "ff81ff12",
    ],
    [T.days]: [
      "0578a5f4", "09f9bc52", "11e7415a", "17d5126c", "2388c4cd", "29e45637",
      "33e25e8c", "577f60e2", "5834e40b", "932f9d40", "933b9bf0", "999c3fe9",
      "aef4e05f", "b1658295", "b7bdafa3", "db806398", "dcebcda8", "de21251a",
      "e07f1b01", "fa73ae83",
    ],
    [T.circle]: [
      "0079bee1", "06937ffc", "16e8be21", "1bda20f6", "1c7217a9", "27a3efba",
      "29e47254", "3d9a2ffe", "420ce311", "424e9846", "42f33a80", "4573d743",
      "493e700e", "4f2305c5", "53edffe0", "56a2ec4f", "59a03349", "659b80a0",
      "66aaa558", "670e0011", "68849544", "72164340", "72593cef", "758e952a",
      "8136eb76", "8646af1a", "99a1ad24", "a31a7888", "a4269741", "a4e5bd92",
      "a5b3c84f", "b4b490fe", "c39fc385", "cec9b88e", "d7a46ab0", "d847d323",
      "db058317", "dd376bb5", "ec93b44a", "efc449e0", "f6a5e21b", "fe6879b2",
    ],
  },
  expected: {
    [T.rows]: 23,
    [T.floors]: 35,
    [T.days]: 20,
    [T.circle]: 42,
  },
  total: 120,
};

export default plan;
