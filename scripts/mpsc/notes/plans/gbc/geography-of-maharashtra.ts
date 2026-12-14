/**
 * Reshape plan: MPSC Group B & C Prelims "Geography of Maharashtra" (197 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/ggm.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Location, Extent and Divisions",
  t1: "Relief: Ranges, Peaks and the Plateau",
  t2: "The Konkan Coast and the Ghats",
  t3: "Rivers and Basins",
  t4: "Climate and Rainfall",
  t5: "Soils, Forests and Wildlife",
  t6: "Dams, Irrigation and Power",
  t7: "Minerals, Industry and Farming",
  t8: "Population and Census 2011",
  t9: "Towns, Places and Transport",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Geography",
  chapter: "Geography of Maharashtra",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7, T.t8, T.t9],
  byPrefix: {
    [T.t0]: ["5b579e1c", "73fd745c", "c1b3579c", "04af537a", "c754d9b3", "23711416", "c872fac0", "e39bed64", "3b08095f", "c0a54991", "ed748ba0", "571f79c7", "a4715fb5", "c4ff5670", "32b0e9de", "6fc60b2b", "31ab3778", "450da556"],
    [T.t1]: ["e0109f6b", "88b6e119", "cb88198c", "32eba57a", "33d0386f", "524bea8c", "d7cc6305", "9c2ba862", "fc708323", "2b112812", "4200ba13", "8027baec", "ca11566f", "c3ec1f7a", "0e8c6294", "ff558e25", "4398dd77", "774cc269", "92b4aa2b", "21a77cc5", "ce487bc4", "78fd65af", "27c4f278", "8702b5f0"],
    [T.t2]: ["232f2b1f", "5ee3a15a", "896810b4", "09beafa1", "4018c5b2", "881c15ac", "e7b8ee0b", "7b9efaf3", "45224622", "aab67fab", "190150f7", "11be5527", "d7539e07", "725f0c0e"],
    [T.t3]: ["1718f6e8", "207e050e", "94ac7348", "1561fc9e", "2859c3bb", "c1d2a32b", "e5f9f070", "fa6c5025", "12d17ae7", "146b2de4", "2e4832db", "61a36ef8", "ccf6f4e4", "ec9fb109", "58f49bf8", "6fee3f21", "42540187", "45b4864e", "47ac4bd5", "141df47e", "7aec28b2", "833b1356", "0dc68e97"],
    [T.t4]: ["8ba2950f", "8dc33409", "c6e81e28", "d6a8953f", "4ac402c0", "72bc036d", "7f2049ff", "4fafd229", "451191b7", "2b4acae3", "21d5932f", "26127b12", "b4d9f33f", "e3d2e2e1", "f4918267"],
    [T.t5]: ["638d33d6", "d85d037e", "133d3e8d", "278ff3d2", "8be881ec", "697a995f", "4a2b973b", "62c8e035", "89246916", "d0d27b2f", "90a5fd8e", "e703adcd"],
    [T.t6]: ["c7163894", "e2e45cd2", "245b960d", "a6c70b36", "f64aad16", "b516cd6a", "f78d1a24", "42b39361", "64327830", "61b57ad4", "1d60eb0e", "316d6815", "9c4fb766", "e6dadeda", "a87dd7c4", "3c697ce2", "db6e316c"],
    [T.t7]: ["58445ddf", "6263f2b5", "70f7c61b", "a40c9e89", "d9ec1eda", "0253eb4a", "2cc0f669", "3ae6eb2c", "445a7a3d", "c1928137", "dbb782c1", "7937575d", "c03504d4", "4cfbc41a", "f5d06bac", "37ab212c", "c2d2696b", "51e22235", "6ab83d04", "d9980280", "055e355b", "0f0be96f", "3e5c7c14", "d9286421", "75d4b924"],
    [T.t8]: ["5515db84", "66a21b9d", "02b79e97", "2adcd4a2", "2d07b92a", "7ee6ae31", "c5cebadb", "16e383dc", "7257cf30", "b6952d0a", "e0e9f628", "27c602c2", "8e7bf61b", "dcfa7fd8", "597ba9ed", "34561e71", "92bcec3d", "c657e7f9", "06f9c976", "35d05be1", "49eb0f64", "cd7d2d28", "2591d32a", "e0023fcc", "19070072", "f8bf4b1b", "035ec7ba", "19a9ab95", "5e6f0135"],
    [T.t9]: ["0fa281af", "2fca8dae", "7733d68a", "b3b17118", "3e24d33a", "93e23fc5", "f9d6b9dc", "7dfd060b", "0baaa08a", "ff75a98a", "10a3b571", "69c1169b", "24b907a2", "537b177d", "5728c26e", "dedf9d33", "1c272424", "014bc36c", "a22e540f", "e3b98538"],
  },
  expected: { [T.t0]: 18, [T.t1]: 24, [T.t2]: 14, [T.t3]: 23, [T.t4]: 15, [T.t5]: 12, [T.t6]: 17, [T.t7]: 25, [T.t8]: 29, [T.t9]: 20 },
  total: 197,
};

export default plan;
