/**
 * Reshape plan: AISSEE Class 6 "Analogy" (36 q, 2020 and 2022-2026). Every key re-solved and agreed.
 * 518e5552 carries a notice (two figures fit) and is not featured. Word pairs, then letter shifts and
 * rearrangements, then number rules and letter values, then figure changes.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  words: "Word Analogies",
  letters: "Letter Analogies",
  numbers: "Numbers and Letter Values",
  figures: "Figure Analogies",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Intelligence",
  chapter: "Analogy",
  order: [T.words, T.letters, T.numbers, T.figures],
  byPrefix: {
    [T.words]: ["b69b3e71", "48207641", "69ab8420", "b4156121", "d55892fa", "d5d5b886", "e1ecfd02", "39a8c427", "89185912", "964c37f0", "a00d883e", "95b1f646"],
    [T.letters]: ["5fee741d", "a83fc316", "1e9ef229", "9803f361", "7c3f35dc", "8b164434", "8f61da86", "a6e5704d"],
    [T.numbers]: ["7b14505f", "9ff1e87f", "ccbeb785", "6c854bcc", "a46ba64c", "896a756c", "bcaae6d8", "64152e50", "bf76f47c", "4895e98e"],
    [T.figures]: ["56801eab", "ae1e0332", "39ea0f2e", "518e5552", "ce1b90ef", "7b9c0210"],
  },
  expected: { [T.words]: 12, [T.letters]: 8, [T.numbers]: 10, [T.figures]: 6 },
  total: 36,
};

export default plan;
