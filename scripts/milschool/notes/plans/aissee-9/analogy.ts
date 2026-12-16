/**
 * Reshape plan: AISSEE Class 9 "Analogy" (29 q, all six papers 2020, 2021, 2022, 2024, 2025, 2026).
 * Every key re-solved and agreed. 30adf7bb (Thermometer : Temperature :: Odometer : ?) has no key and
 * no solution: an odometer measures distance, which no option gives, so it is flawed and never featured.
 * 50d22fd9's solution adds a wrong aside (n² − n gives 30 for 6, not 24); its key (×4, 20) stands.
 * Word pairs, then letter shifts and rearrangements, then number rules and letter values, then figures.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  words: "Word Analogies",
  letters: "Letter Analogies",
  numbers: "Numbers and Letter Values",
  figures: "Figure Analogies",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Analogy",
  order: [T.words, T.letters, T.numbers, T.figures],
  byPrefix: {
    [T.words]: ["cd1b4482", "406bc4d3", "7b02ac09", "88a1cbda", "ca88b2f2", "4ca3cd75", "30adf7bb", "4255bdbc", "ad59951d", "fd7b1a28"],
    [T.letters]: ["51288a45", "7e069047", "b65911d7", "eb756370", "30a476a0"],
    [T.numbers]: ["50d22fd9", "59cdc2c2", "72561e0b", "9a74fb77", "4290a723", "45c561b3", "efcbbca2", "2aea1ccc", "ef3df251", "f46a6e02", "ee86b6ed"],
    [T.figures]: ["edc1730b", "41a6252d", "c482880a"],
  },
  expected: { [T.words]: 10, [T.letters]: 5, [T.numbers]: 11, [T.figures]: 3 },
  total: 29,
};

export default plan;
