/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Linear Equations" (27 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 27 stems and solutions (2026-12-22) and re-solved every key by putting the keyed values
 * back into every printed equation or condition. Every key agrees; no row opens with a Note. The
 * ingest filed the rows under four subtopics. Two pages here, cut by method:
 *  - Solving Linear Systems (13): the twelve three-equation systems (eliminate, or test the
 *    options) plus the one "how many solutions" row 8b691981, which folds in because it is read
 *    from the same elimination (the first two equations add to the third).
 *  - Word Problems and Applications (14): the five word rows and the nine age rows. Every one is
 *    "name the unknown, write the sentence as an equation, solve"; six of the nine age rows are one
 *    template (three family ages summed some years ago).
 * No PRIVATE row is known (the dump's 27 rows equal the manifest's count); if the dry run names
 * one, file it by its old subtopic: Solving Linear Systems and Number of Solutions to the first
 * page, Word Problems and Applications and Age Problems to the second.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  solve: "Solving Linear Systems",
  word: "Word Problems and Applications",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Linear Equations",
  order: [T.solve, T.word],
  byPrefix: {
    [T.solve]: [
      "14ba2fba", "263e5ce3", "33267842", "5acd30d5", "5d32c1ea", "617afc90", "678386d8", "86377a7d",
      "8e4ac6e7", "97a56637", "aef0a758", "e5988527", "8b691981",
    ],
    [T.word]: [
      "23a96013", "4ceb94b6", "64ec06c3", "79169d4d", "cd8bf499", "0eac36b4", "1b52f707", "714cbd54",
      "73ae8897", "8b7837d3", "8f7f2191", "c9451977", "e9e24d7f", "ff71cda1",
    ],
  },
  expected: {
    [T.solve]: 13,
    [T.word]: 14,
  },
  total: 27,
};

export default plan;
