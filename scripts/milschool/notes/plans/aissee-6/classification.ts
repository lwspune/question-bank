/**
 * Reshape plan: AISSEE Class 6 "Classification" (22 q, 2020 and 2022-2026). Every key re-solved and
 * agreed. 7ae31df7 carries a notice (NTA accepted two options) and is not featured; e9a2cc72's
 * solution miscounts the parts (key stands) and d2b614c7 has a faint symbol, so neither is featured.
 * Odd word out first, then odd letter groups, numbers and figures.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  words: "Odd Word Out",
  patterns: "Letters, Numbers and Figures",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Intelligence",
  chapter: "Classification",
  order: [T.words, T.patterns],
  byPrefix: {
    [T.words]: ["6c17e223", "769a0480", "a87d3d54", "e23c14ea", "7ae31df7", "a1a59944", "bd664235", "ff8a5766", "51e044d6", "a3f63294", "67b66858", "b9eeef08", "ba194b49"],
    [T.patterns]: ["b821ad94", "375ffd2b", "bcf595ff", "6de9c88d", "af23f687", "dfea2753", "ce01a0dc", "e9a2cc72", "d2b614c7"],
  },
  expected: { [T.words]: 13, [T.patterns]: 9 },
  total: 22,
};

export default plan;
