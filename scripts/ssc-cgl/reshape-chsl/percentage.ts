/**
 * Reshape plan: SSC CHSL Tier I "Percentage, Profit and Loss" (92 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 92 stems and solutions (2026-12-22) and solved every key by hand. The ingest filed them
 * under seven subtopics, one of them tiny (Faulty Weights and Article Counts, 3 rows). CHSL has about
 * a quarter of CGL's rows, so this cut is broader, in teaching order: percentage as a fraction, the
 * change on the original base and comparing quantities; successive changes as a product of factors
 * (population growth and price against quantity sit here, they are the same product); word problems
 * (elections, income and savings, a part of a changing group or mixture); cost price, selling price,
 * per-unit rates, overall profit on several items and short weights; and last, marked price with
 * single and successive discounts. The faulty-measure row 20eeefba also carries a mark-up and a
 * discount, so it sits on the discount page, after short weights have been taught on the profit page.
 * Never featured: 9c2eace9, 06ea65d9 and 58eebba4 (SSC's provisional key is wrong; each solution
 * opens with a Note), a99e2c06 ("increases his savings by five times" read as "become five times")
 * and a89e3e35 (the stem does not say on which cost the 15% profit is reckoned).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  basics: "Percentage Basics",
  successive: "Successive Percentage Change",
  problems: "Percentage Word Problems",
  profit: "Profit and Loss",
  discount: "Marked Price and Discount",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Percentage, Profit and Loss",
  subject: "Quantitative Aptitude",
  order: [T.basics, T.successive, T.problems, T.profit, T.discount],
  byPrefix: {
    [T.basics]: [
      "cd6a9439", "2a04fc53", "999ca70e",
      "40cd2efc", "493634ba", "34e83d87", "ceb1ad45", "0977615b",
      "571ad7a6", "8fc4590d", "9c2eace9",
    ],
    [T.successive]: [
      "19e216b8", "69aa4f17", "87f79a2b", "06ea65d9", "58eebba4", "c94fb1a1",
      "32632431", "59dc32a2", "7519ee4f", "a16ba5dc", "142d4b4a", "1b6618f4", "715ab5db",
      "3252851e", "391c8b82",
    ],
    [T.problems]: [
      "1a6ca6aa", "3a877c01", "5ddbb371", "7b36e677", "cb333ad6",
      "16cfe3f1", "349094cc", "90f3a300", "a99e2c06", "5960178a",
      "7d0420fb", "f359e3e3", "56d1a83d",
    ],
    [T.profit]: [
      "48be27e4", "664fa3b1", "bf4d75c2", "286a93c2", "b64ef146", "e1051f94", "0e31373d", "7c947091",
      "b0826bca", "c6ddbb98", "6367c6bf", "65642102", "3d72a664",
      "6b1037cc", "37300642", "5869b2c5", "6ca2d6e2", "7442ef14", "a89e3e35", "f31e0aa9",
      "5753499d", "7d45c875",
    ],
    [T.discount]: [
      "0ccfe7f2", "19d45e84", "2d615243", "5105e928", "752c23f5", "79bc7835", "7d1c0e4d", "dfdc6295",
      "24e433b1", "923d3904", "1caf476e",
      "00cedafd", "4ebd295a", "df898341", "1acb6bd9", "5980196c", "658e42cb", "c176e35d", "20eeefba",
      "013640a1", "462e381c", "9bb3f66a", "01355be6", "04574eda", "421a1860", "5e52d9d0", "8ffa2b91",
      "a9101e42", "c989650a", "f34f9a8d", "f4a58138",
    ],
  },
  expected: {
    [T.basics]: 11,
    [T.successive]: 15,
    [T.problems]: 13,
    [T.profit]: 22,
    [T.discount]: 31,
  },
  total: 92,
};

export default plan;
