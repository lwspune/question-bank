/**
 * Reshape plan: MPSC State Services Prelims "Union and State Government" (57 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sug.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "President and Vice-President",
  t1: "Parliament's Officers and Members",
  t2: "Parliamentary Procedure and Committees",
  t3: "Governor, Chief Minister and State Legislature",
  t4: "Inter-State Bodies, Services and Territories",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Polity",
  chapter: "Union and State Government",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["0f248910", "06ad9b3d", "c376f065", "8114694c", "d10a9510", "41804b66", "e384fc31", "75a27ffd", "363762cb", "3db9ea89"],
    [T.t1]: ["b482ea6c", "0a293450", "af807c7d", "6c94d9da", "a1762a46", "a1d6bb4f", "aafe1ad2", "65e61bb2", "bd8d635e", "163943fc"],
    [T.t2]: ["1d3d6d7a", "3f717148", "3f3fa10e", "15e4f820", "c02b7237", "4121e1c8", "dfa540bd", "b42dd0a5", "a67ce0da", "22f509aa", "c1c5f00c", "0607223b", "42667773", "a20c0947"],
    [T.t3]: ["9dab68ac", "baf55fd0", "6d919311", "800ab4ee", "ea9bbc3c", "8f24eeaf", "d5f78da9", "cf977ac5", "86f36d42", "ca8f7319", "71c74f63", "f9a46833", "9fbf8b71"],
    [T.t4]: ["30806640", "e890ad2e", "02022779", "b132b082", "62ed2899", "f8f8e784", "8b7cafc8", "4b3e8171", "eaede4c0", "ff0e5ac1"],
  },
  expected: { [T.t0]: 10, [T.t1]: 10, [T.t2]: 14, [T.t3]: 13, [T.t4]: 10 },
  total: 57,
};

export default plan;
