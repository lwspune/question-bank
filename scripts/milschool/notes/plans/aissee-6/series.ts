/**
 * Reshape plan: AISSEE Class 6 "Series" (26 q, 2020 and 2022-2026). Every key re-solved and agreed,
 * the four figure rows checked on their figures. Number series, then letter series, then repeating
 * letter patterns and figure series.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  numbers: "Number Series",
  letters: "Letter Series",
  patterns: "Patterns and Figure Series",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Intelligence",
  chapter: "Series",
  order: [T.numbers, T.letters, T.patterns],
  byPrefix: {
    [T.numbers]: ["3ad587fb", "e4b45648", "85ce2930", "557c3804", "730d6924", "39a05acd", "3c720bb5", "6dcf3a16", "6a055874", "911508f2", "d7fe7779"],
    [T.letters]: ["ab38292c", "b0a5c0bd", "e27c35f0", "3ce3730d", "8716299d", "37a3c58c", "3eab3042", "f061b14a", "828daf90"],
    [T.patterns]: ["ba5bb0f2", "ecfdcec5", "f9773892", "cc18c6de", "ea6edf1d", "523b3ab4"],
  },
  expected: { [T.numbers]: 11, [T.letters]: 9, [T.patterns]: 6 },
  total: 26,
};

export default plan;
