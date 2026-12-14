/**
 * Reshape plan: MPSC State Services Prelims "Basic Numeracy" (95 q). Keys are MPSC's final keys, read against each stored solution; rows with no solution checked where a page features or teaches them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sbn.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Percentages, Profit and Interest",
  t1: "Ratios, Averages, Ages and Mixtures",
  t2: "Time, Work and Speed",
  t3: "Counting and Probability",
  t4: "Numbers and Equations",
  t5: "Geometry and Mensuration",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Reasoning and Aptitude",
  chapter: "Basic Numeracy",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5],
  byPrefix: {
    [T.t0]: ["2b61d682", "6cb0251e", "7461961a", "3eae737e", "2900177a", "2eaf645b", "4b8d878f", "8ec08c64", "aa9cfd3a", "10008265", "fc0b670b", "bae2ece5", "550665b7", "f8aa22f8", "3895311b", "b98971dd", "1872b483", "95342fd8", "abc63b7a"],
    [T.t1]: ["1776c15f", "d91823bc", "13bdce80", "d57038dd", "827d56cd", "98e4f44f", "11aaab9f", "abc76b88", "2221edeb", "1146ed7a", "1317aa37", "039235b2", "34666b74", "6c4481b7", "d7233b13", "d4deed3b", "dfdb3e41"],
    [T.t2]: ["eee5b5dc", "f3094f7a", "f360d6b4", "7e3f1deb", "e7e84841", "bbd84abe", "5088f7cf", "9563a6d9", "c4e94db6", "d1ff45b7", "8da487c0", "289c7eca", "fedc2448", "12a67b59", "5637b761"],
    [T.t3]: ["d382ce8e", "f4766c20", "b19855c4", "d128ed78", "8fda73a3", "5827aafc", "207272d6", "47d5380b", "8cfd17f1", "cdcd1de6", "8809fcaa", "445f1991", "ac319935", "e1c06661", "dcfbe3a3", "ed038d51"],
    [T.t4]: ["6150c846", "13565f1c", "28edd450", "19d4b8d3", "219fa473", "2c4d852d", "c61b3522", "3b4c5d2e", "4329fc02", "d4cf8045", "e2eb6014", "a699f3b9", "3a152c54", "b0bd051b", "e80e8a31", "0bcdbfb8", "b0f05915", "ab906305", "5071c02e", "6c3c6ec5", "868f7e2b", "dd9cefe6"],
    [T.t5]: ["58090434", "6b9363a4", "50fd283f", "96cc0907", "e5ac644b", "52c9501d"],
  },
  expected: { [T.t0]: 19, [T.t1]: 17, [T.t2]: 15, [T.t3]: 16, [T.t4]: 22, [T.t5]: 6 },
  total: 95,
};

export default plan;
