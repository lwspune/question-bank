/**
 * Reshape plan: MPSC Group B & C Prelims "Biology" (162 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gbi.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Plant Groups",
  t1: "Classifying Living Things",
  t2: "Protozoa, Sponges, Cnidarians and Flatworms",
  t3: "Annelids, Arthropods and Molluscs",
  t4: "Fishes and Amphibians",
  t5: "Reptiles, Birds and Mammals",
  t6: "Blood, Digestion and Hormones",
  t7: "Nerves and Sense Organs",
  t8: "Cells, Genes and Biotechnology",
  t9: "Microbes, Food and Health",
  t10: "Plant Nutrition and Soil Water",
  t11: "Nitrogen Fixation and Biofertilisers",
  t12: "Plant Diseases and Pests",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "General Science",
  chapter: "Biology",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7, T.t8, T.t9, T.t10, T.t11, T.t12],
  byPrefix: {
    [T.t0]: ["f4a554eb", "ffbbeffc", "e3137632", "80386a05", "c5995e22", "8329b78f", "6d6cd6b5", "6313c8d8", "8ebb2877", "e26c385b", "2cbbee3e", "76765b65", "93615b86", "8b5cfcd4"],
    [T.t1]: ["e787d3c2", "f2b4c510", "aa184992", "0b970a5d", "908ea4b6", "440846e8", "dc67bd7f", "6024d2f0", "9f0c474c", "bc20a92f"],
    [T.t2]: ["6929e0f1", "8543fc11", "d9646d05", "3365bdc6", "712f92b6", "1f130851", "a7495d95", "d32af05f", "b46033ef", "0498c070", "4f97a613", "234f8128", "84c18e3e", "cddaff64"],
    [T.t3]: ["8ffb9dd6", "d4dff4c0", "99757341", "f79f7114", "ee3e3175", "8d211d44", "d33122ae", "d417acff", "35213b6c", "c116b5d0", "be89b035"],
    [T.t4]: ["24fd9ba7", "45d2b40c", "baf008d7", "44677d1f", "72471cbb", "af8ade7b", "0881d9ed", "d34a30d6", "1f33fba4", "240b6744", "61e9fc0e", "308e1c24", "a922d0e6"],
    [T.t5]: ["a7080255", "05afae8e", "9a7cdd50", "55d1fe7a", "451c12c5", "8a1ada44", "d8716319", "c45efd2f", "6745f780", "f7b67ea9", "76bbcc76", "ef841b5c", "9efe1a73"],
    [T.t6]: ["a87de7c8", "cacbfc53", "3211daaf", "eca98b93", "c9b890fd", "afff77df", "ad8c498c", "df355f13", "404458bf", "84ad9bbd", "0be1d0ba", "4dd30603", "bc5bd5dc", "7035e453", "192bc7f4"],
    [T.t7]: ["a0f648d8", "c5300674", "88c5758c", "dd5f27ec", "323f6ce1", "8f2feeab", "296f6887", "097c66c8"],
    [T.t8]: ["55e490e3", "a03254e7", "d41bdf78", "3238e7d0", "d5c4bea2", "090ad7e3", "dd14f3ed", "56c8d267", "7bfdb1b1"],
    [T.t9]: ["785cbcf7", "8a541c08", "ddfba978", "c0989429", "61ea1cf0", "65627267", "96b69be8", "dc42155c", "aa0d681b", "b71b2103", "fbad7f26", "0daca8bb", "9701e0f8", "fb1b9f06"],
    [T.t10]: ["1ae23bf1", "30ade041", "363e23fb", "23ef473d", "48248045", "a381550b", "d35698d9", "4da52cca", "ffb940d2", "b2d4b53c", "79eff44f", "d8de5ee6"],
    [T.t11]: ["48a452a3", "9b804820", "9dd19ccc", "1c887f06", "d6e6244f", "6b4ef9f3", "94aa39ad", "89a9c99d", "ae9adb32", "e0dbe00f", "64939d6f"],
    [T.t12]: ["9ef3965f", "977faee8", "faddabdc", "eddee337", "8984aee4", "51f2b77b", "2397fd88", "5569981d", "e166f6fb", "ccc4a40a", "2c48620d", "a68bc71a", "b5fa55c8", "75208772", "fdb17b40", "1878fdb8", "7676d455", "f362e86d"],
  },
  expected: { [T.t0]: 14, [T.t1]: 10, [T.t2]: 14, [T.t3]: 11, [T.t4]: 13, [T.t5]: 13, [T.t6]: 15, [T.t7]: 8, [T.t8]: 9, [T.t9]: 14, [T.t10]: 12, [T.t11]: 11, [T.t12]: 18 },
  total: 162,
};

export default plan;
