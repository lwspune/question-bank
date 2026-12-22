/**
 * Reshape plan: RRB NTPC (Graduate) Computer Knowledge "Computer Fundamentals" (22 q), for
 * scripts/ssc-cgl/reshape.ts. Read all 22 stems and keys (2026-12-22). The ingest filed five
 * characteristic and application rows under "Computer Terminology and Abbreviations", so the cut is
 * by what a student learns together: what a computer is good at and where it is used (13), then
 * its history, data units, character codes and the two abbreviation rows (9). No subtopic of 1 to 5
 * rows is left on its own. No key disputed; no row flawed as printed.
 * No PRIVATE row is known for this chapter (the Graduate bank is PUBLIC); the main session's dry run
 * will name any.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  traits: "Characteristics and Applications of Computers",
  history: "Generations, Data Units and Abbreviations",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Computer Knowledge",
  chapter: "Computer Fundamentals",
  order: [T.traits, T.history],
  byPrefix: {
    [T.traits]: [
      // characteristics: speed, diligence, versatility, consistency
      "2bc795f8", "efdd15af", "5f4ccf79", "9bef687b", "a323c961", "f10281ad",
      // limits: garbage in, garbage out
      "2dd3f608", "c3d2e9ef",
      // applications by field
      "2ece5b55", "4a42e5ed", "4d6e375e", "b18cf806", "c7aa5d9c",
    ],
    [T.history]: [
      // pioneers and generations
      "25c8bfe2", "66971a7d", "dfbc4953", "ac77e90e",
      // data units and character codes
      "a15fb23b", "4898361b", "a2e987b0",
      // abbreviations
      "1c0d79bb", "872e4417",
    ],
  },
  expected: {
    [T.traits]: 13,
    [T.history]: 9,
  },
  total: 22,
};

export default plan;
