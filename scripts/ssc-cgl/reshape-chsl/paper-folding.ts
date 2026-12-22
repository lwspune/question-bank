/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Paper Folding and Cutting" (14 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 14 stems, question figures, option figures and solutions (2026-12-22) and checked every key
 * against the pictures. The ingest filed 12 rows under "Paper Folding and Punching", one under "Paper
 * Cutting" and one under "Unfolding a Quarter", but punching and cutting are one method: every fold is a
 * mirror line, undone last fold first. With 14 rows the chapter is ONE page, in four steps: a single
 * fold (2 rows), two half folds down to a quarter, where the copies land (6 rows) and which way they
 * face (4 rows), then slanting corner folds (2 rows). The transcripts carry exactly these 14 rows for
 * this chapter, so no PRIVATE row is known. No row is flawed, none carries a Note, no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  punch: "Paper Folding and Punching",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Paper Folding and Cutting",
  subject: "Reasoning",
  order: [T.punch],
  byPrefix: {
    [T.punch]: [
      // a single fold
      "e6f5018c", "f3787895",
      // two half folds: where the copies land
      "21252ffc", "3bdb0aa3", "7ca6511b", "ba28079d", "a6dc5b7e", "c3078f9a",
      // two half folds: which way the copies face
      "d325e451", "1cfd55d9", "87f08113", "907ff340",
      // slanting corner folds
      "05b69b17", "76b48d51",
    ],
  },
  expected: { [T.punch]: 14 },
  total: 14,
};

export default plan;
