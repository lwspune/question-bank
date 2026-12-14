/**
 * Reshape plan: MPSC Group B & C Prelims "Geography of India" (112 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/ggi.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Location, Extent and Neighbours",
  t1: "Himalayas, Plateaus and Islands",
  t2: "Rivers, Lakes and Dams",
  t3: "Climate and Monsoon",
  t4: "Soils, Forests and Wildlife",
  t5: "Agriculture, Minerals and Energy",
  t6: "Industry and Transport",
  t7: "Population and Settlements",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Geography",
  chapter: "Geography of India",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7],
  byPrefix: {
    [T.t0]: ["0d7de915", "619b7b67", "181c3a5f", "a45650e2", "144d3c2c", "a2331be4", "39fc5df0", "e96fa03a", "817e1d6e", "33e6ca56", "0b90f208"],
    [T.t1]: ["59d5e665", "9f243c97", "8aa6bacc", "a8f55253", "e1dd057a", "b00f7961", "b6962076", "e183895d", "237a4aff", "6fe8af6c", "8de1026a", "d8f2335b"],
    [T.t2]: ["765d7756", "8ba8cac3", "cf424a37", "995b45c4", "746aaeb0", "76ec5e3f", "fa1da0fd", "a494a3c7", "3a785719", "98c98168", "76036662", "073c927a", "f69a0e78", "1e941026", "935a526f"],
    [T.t3]: ["1de66dd5", "2ed006ee", "20022036", "6161f7e7", "bbf7879b", "d47ef1db", "c955059a", "fd41be98"],
    [T.t4]: ["4c96de0a", "5210e2d9", "a53ac05d", "8e232c34", "45137c24", "dff5731b", "a0feee7d", "2b10bd64", "9270926b", "93faea59", "02457be8", "5edb5e9e", "bde6f6d5", "52d77008", "c5f304c0"],
    [T.t5]: ["4a0ad326", "8d69d1f2", "dc316f9d", "12d77b11", "75e021b1", "e9784cf9", "7ddd27af", "1e064d79", "76e98d00", "44a9f2cd", "c9192764", "a9823b63", "2f28a9a5", "f6a60f77", "86d25d0c", "338773c1", "df0b8b0d"],
    [T.t6]: ["6763aad2", "b60f3e51", "46d4c833", "ab388418", "73774d8b", "4b03aceb", "9bcd7234", "c77bd2d5", "ec009c16", "549c7d66", "5fbd527f", "b9363cd0", "3b47cde8", "8a69d0f0", "54be92fe", "f54b42b3", "d6664d64"],
    [T.t7]: ["4bdace76", "8d3e2662", "a0bb602b", "fbe840a7", "881c9e96", "0e3da05b", "4b0666a1", "624a0b7e", "aa1076bb", "b269ac31", "1e2c9225", "c834f952", "8b813a27", "06408cf1", "7e99b0a6", "845dc454", "1a97d29e"],
  },
  expected: { [T.t0]: 11, [T.t1]: 12, [T.t2]: 15, [T.t3]: 8, [T.t4]: 15, [T.t5]: 17, [T.t6]: 17, [T.t7]: 17 },
  total: 112,
};

export default plan;
