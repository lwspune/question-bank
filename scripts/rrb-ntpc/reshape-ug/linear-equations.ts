/**
 * Reshape plan: RRB NTPC Undergraduate Mathematics "Linear Equations" (57 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 57 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees and
 * no row opens with a Note. The ingest filed the rows under three subtopics, one of them only two
 * rows ("Solving Linear Systems"). Cut here by the method that solves the row, in teaching order:
 * two given equations solved by elimination, substitution or the add-and-subtract shortcut (the
 * two Solving Linear Systems rows plus the cost and two-number rows that state both equations
 * outright); word problems where the student must build the equation (notes and coins, a cost with
 * a difference, fractions of a whole, fixed plus variable bills, money passed between two people,
 * marks with a penalty); ages at one moment (a sum with a difference, a ratio with a sum, "after n
 * years the sum is"); and ages compared at two moments (then and now, times or ratio).
 * Moves: 5315e15e, b18a76b7, f21a2237, 033a3b5d, cf7bbbdc, dff54a88 and f70487a8 leave Word Problems
 * for Solving Linear Systems; the nine one-moment age rows leave Age Problems for Age Sums and
 * Differences.
 * Never featured: f86d1a92 ("seven times older", only the "seven times as old" reading reaches a
 * printed option) and fcaca400 (an income and expenditure account, not a linear equation; tagged
 * on the word page, never featured).
 * No PRIVATE row is known (the dump's 57 rows equal the manifest's count); if the dry run names one,
 * file it by its old subtopic: Solving Linear Systems, Number of Solutions and Integral Solutions to
 * Solving Linear Systems; Word Problems and Applications to Word Problems and Applications; Age
 * Problems to Age Problems, unless the stem compares no two moments (then Age Sums and Differences).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  solve: "Solving Linear Systems",
  word: "Word Problems and Applications",
  sums: "Age Sums and Differences",
  ages: "Age Problems",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Linear Equations",
  order: [T.solve, T.word, T.sums, T.ages],
  byPrefix: {
    [T.solve]: [
      "6a5f433c", "97f4fbc0", "5315e15e", "b18a76b7", "f21a2237", "033a3b5d", "cf7bbbdc", "dff54a88",
      "f70487a8",
    ],
    [T.word]: [
      "14237fb7", "2ab50018", "4348b340", "43f6407d", "4dd20bb7", "5884a212", "76ca9d0a", "789afd39",
      "8614f792", "8dae6472", "a3ecb465", "b897817b", "bd2db662", "bd2f1bef", "d1ac7f2a", "e96aec28",
      "fcaca400",
    ],
    [T.sums]: [
      "0312d066", "03d3b576", "05869beb", "a8d8a7ec", "e3f852e9", "60e8eccb", "d83b450d", "e8ad0792",
      "11501144",
    ],
    [T.ages]: [
      "119dc51d", "13fe1a58", "14223aa2", "1f4b24aa", "4e7375ca", "4ef9efdf", "5da8d383", "6123aac9",
      "77ae688c", "7a64486c", "9d5275d3", "ac50ced9", "b2d4950b", "b9fbcdf1", "cb7f1874", "d0b97f8a",
      "d12fde7f", "de2213cf", "de543043", "f86d1a92", "fbadc0f0", "fd82420e",
    ],
  },
  expected: {
    [T.solve]: 9,
    [T.word]: 17,
    [T.sums]: 9,
    [T.ages]: 22,
  },
  total: 57,
};

export default plan;
