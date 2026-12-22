/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Dice and Cubes" (12 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 stems, figures and solutions (2026-12-22) and checked every key against its picture.
 * Every row asks one thing: which face is opposite a given face. Nine give a flat net and three give
 * two views of the dice. The ingest split them into "Cube Nets" (9) and "Opposite Faces of a Dice" (3),
 * but a 3-row page is far under the usual 8, and both halves rest on the same fact (a face has four
 * neighbours and one opposite face). So the chapter is ONE page, "Opposite Faces of a Dice". The CHSL
 * transcripts carry exactly these 12 rows for the chapter, so there is no PRIVATE row to file.
 * No row is flawed, none carries a Note, no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  opposite: "Opposite Faces of a Dice",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Dice and Cubes",
  subject: "Reasoning",
  order: [T.opposite],
  byPrefix: {
    [T.opposite]: [
      // nets: a line of four with two flaps
      "1aa94b8b", "858aef29", "8bd040de", "e5872238", "fd4ec53b",
      // nets: stepped, read as straight runs of three
      "6e8c7ada", "841c7de7", "a5fd7965", "c42b7157",
      // two views of a dice
      "aad57e97", "abb8517f", "fcb12b62",
    ],
  },
  expected: { [T.opposite]: 12 },
  total: 12,
};

export default plan;
