/**
 * Reshape plan: AISSEE Class 9 "Series" (18 q, 2021, 2022, 2024, 2025, 2026). Every key re-solved;
 * the six figure rows checked on their figures. eea5146d (3, 12, 36, 72, 72, 36, ?) is doubtful: no
 * clean rule gives an option (halving the factors gives ÷2 then ÷3 = 12, not offered) and the key 9
 * is only the best fit; not featured. 880eff68's options are too faint in the scan to confirm; key kept,
 * not featured. 809b8a5e (count the 5s) is a sequence-counting row filed here; it sits on page 1.
 * Number and letter series first, then figure series.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  numbers: "Number and Letter Series",
  figures: "Figure Series",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Series",
  order: [T.numbers, T.figures],
  byPrefix: {
    [T.numbers]: ["e502d76c", "ddc0e779", "43321fbb", "e95109b6", "b09125e6", "c36a4948", "795f0402", "eea5146d", "9c4f15c4", "4915bf27", "8d27f6a5", "809b8a5e"],
    [T.figures]: ["3ce8dde9", "6c7bdab0", "01681683", "ef4f50dc", "b4500b20", "880eff68"],
  },
  expected: { [T.numbers]: 12, [T.figures]: 6 },
  total: 18,
};

export default plan;
