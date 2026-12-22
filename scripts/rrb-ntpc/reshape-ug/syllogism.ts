/**
 * Reshape plan: RRB NTPC Undergraduate Reasoning "Syllogism" (59 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 59 stems and solutions (2026-12-22) and re-solved every key by hand: every key agrees and
 * no row opens with a Note. Every row is a two-statement question with two conclusions, so the
 * ingest's one subtopic (Two-Statement Syllogism) holds the whole chapter. Cut here by the method
 * that settles the row: first what follows from All and Some statements (turning round, chains,
 * a Some joined to an All, two statements about the same group); then statements with No (joined
 * to an All, joined to a Some, and what a No leaves open); last the groups the statements never
 * link (both sent into the same group, an All or Some followed by a Some, and the either-or pairs
 * where no option offers "either").
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 59 Syllogism rows, the same as the
 * dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  chain: "Converse and Chain Rules",
  negative: "Negative Statements",
  nolink: "Groups With No Definite Link",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Reasoning",
  chapter: "Syllogism",
  order: [T.chain, T.negative, T.nolink],
  byPrefix: {
    [T.chain]: [
      // two All statements in a chain
      "118f2861", "25fc0e48", "3553d1cb", "61f709d5", "a4bf05cc", "b1fe1ddd", "d5add107", "f35b8eae",
      // a Some statement joined to an All
      "2ced7be6", "463e302a", "4e9d1658", "4f315143", "a1eeca77", "d3cb4f5f", "db491fd4", "df93a96f",
      "f70e47de", "fc789736",
      // two statements about the same first group
      "5c7a53ac", "b200d839", "d7a6c824", "e02b735b",
    ],
    [T.negative]: [
      // an All statement joined to a No
      "11ab392f", "7fc3957f", "88d69f82", "890656ce", "f4da9f4c", "f9a9d023", "af7508fb", "66e89e6e",
      // a Some statement joined to a No
      "12432128", "67afce47", "a0838f88",
      // what a No statement leaves open
      "02b8075a", "2841befa", "81f4e696", "d5c5aece",
    ],
    [T.nolink]: [
      // two groups both placed in a third group
      "0c4741ce", "28ea61bc", "3c4dd5c6", "4a8410a5", "a2970ad5", "aae59ba5", "ca053009", "9657b449",
      // an All or a Some followed by a Some
      "27a7b16f", "29c2c175", "2d9020bd", "48ef00fa", "58a19292", "632673bc", "69cccefc", "951b658a",
      "dc8237d8", "de2c6eda",
      // either-or pairs with no "either" option
      "5fd26e33", "da442f95", "524618da", "d57ce2ce",
    ],
  },
  expected: { [T.chain]: 22, [T.negative]: 15, [T.nolink]: 22 },
  total: 59,
};

export default plan;
