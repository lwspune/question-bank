/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Percentage, Profit and Loss" (109 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 109 stems and solutions (2026-12-22). The ingest used nine subtopics, four of them under 7
 * rows ("Percentage" 4, "Percentage Basics" 6, "Successive Discount and Marked Price" 5, "Successive
 * Discounts and Offers" 5), and "Percentage Word Problems" mixed basic arithmetic with elections and
 * marks. Cut here by technique, in teaching order: percentage of a number and the changing base;
 * successive changes as a product of factors (and undoing one); elections and marks; cost price,
 * selling price, chains of sales and overall profit; marked price with discount, equal rupee
 * discounts, and selling at two fractions of one price; successive discounts and free-article
 * offers; false balances and "cost of x equals selling price of y". Every row of the chapter is
 * PUBLIC (109 transcript blocks, 109 bank rows). No row is flawed as printed and no key is disputed.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  basics: "Percentage Basics",
  successive: "Successive Percentage Change",
  problems: "Percentage Word Problems",
  profit: "Profit and Loss",
  discount: "Marked Price and Discount",
  offers: "Successive Discounts and Offers",
  weights: "Faulty Weights and Article Counts",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Percentage, Profit and Loss",
  order: [T.basics, T.successive, T.problems, T.profit, T.discount, T.offers, T.weights],
  byPrefix: {
    [T.basics]: [
      "38ca1f77", "880e9ba8", "882c9c00", "a0863ae9", "c61e1ce1", "b32046ed",
      "942c3645", "0685a0f1", "27998c38", "c01944e7", "d0bc9569",
      "1614cfaf", "3567c957",
    ],
    [T.successive]: [
      "1245933f", "1f94aeac", "6c614156", "86ada7df", "ca945e68", "ce3e35b2", "1156be8d", "49862a1c",
      "8069180c", "8979c98a",
    ],
    [T.problems]: [
      "04961dfa", "2c456420", "44d43d8b", "4ba42010", "9710c504", "c444ecb7", "e438194e", "f8de8391",
      "30587bf5", "309d2c56", "63bb5d8d", "a57576e2", "a780f4f9", "c34201a2",
    ],
    [T.profit]: [
      "10a82620", "25160f53", "2c9ee099", "35dff453", "3fcc8220", "42f11dc5", "a1001e11", "a3083b16",
      "a40239af", "c82bb60e", "c9151049", "d250bb03", "2da3945f",
      "6d430458", "8678dbc6", "992423b5", "aedf8d51", "e986be76", "fbf88fd0", "ff860495", "37bb6acf",
      "ff539f90",
      "388898dd", "b6e115dd", "41f632bd", "93ec1e47", "09a98386",
    ],
    [T.discount]: [
      "04f78e13", "0efaa74d", "1355777b", "239708e3", "2789a281", "43fb1dc2", "4aa72a7b", "6d59bdad",
      "7ff08cd0", "af1a3d82", "ca683a39", "ec4cc497",
      "13788cf8", "f55f6ccd",
      "a77d7a7c", "d4894986", "eaf3a800", "f692b2e8", "e537ea71", "3fb8d99a", "906c3ca0", "bdc5c91b",
      "d5efbaf4", "ddb52bc9",
    ],
    [T.offers]: [
      "1ddebbbe", "2b32a374", "3cd2aec8", "e3439d84", "f03c0e8a", "f2fbe407",
      "51b45626", "ed495125", "5476d913", "ebc13f0b",
    ],
    [T.weights]: [
      "024fba3a", "605480e8", "8e755e4d", "be4027b9", "c68721ca", "c8c4285a", "f4d237ef", "f87a4e44",
      "a6b902de", "590fe9f9", "b3d9b948",
    ],
  },
  expected: {
    [T.basics]: 13,
    [T.successive]: 10,
    [T.problems]: 14,
    [T.profit]: 27,
    [T.discount]: 24,
    [T.offers]: 10,
    [T.weights]: 11,
  },
  total: 109,
};

export default plan;
