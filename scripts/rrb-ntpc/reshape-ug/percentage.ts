/**
 * Reshape plan: RRB NTPC Undergraduate "Percentage, Profit and Loss" (188 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 188 stems and solutions (2026-12-22). The ingest's eight subtopics are re-cut into seven
 * teaching pages: percentage basics (the old Percentage Word Problems folded in, since every one of
 * them is a percentage of a known base), successive change (the price-and-consumption row joins it),
 * profit and loss, marked price and discount, successive discounts, discount schemes and free offers
 * (the sixteen four-scheme toy questions, the four-shop cookers, buy-get-free and order slabs), and
 * faulty weights. Never featured: de69fc44 and b4077d6b (Note rows), 9fe15d83 (scheme D's wording
 * allows a second reading, see the prep report).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  basics: "Percentage Basics",
  successive: "Successive Percentage Change",
  profit: "Profit and Loss",
  discount: "Marked Price and Discount",
  equivalent: "Successive Discount and Marked Price",
  schemes: "Discount Schemes and Free Offers",
  weights: "Faulty Weights and Article Counts",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Percentage, Profit and Loss",
  order: [T.basics, T.successive, T.profit, T.discount, T.equivalent, T.schemes, T.weights],
  byPrefix: {
    [T.basics]: [
      // was Percentage Basics
      "05e4aa39", "2157f325", "3578fc41", "45da5ffe", "48dd20bc", "49f7e813", "53d6035b", "60a17d15",
      "61f32fcb", "b680c95c", "e9efea46", "f6e4982d", "fe38d6d2",
      // was Percentage Word Problems
      "0a7d9725", "2bb526e3", "2e20ac72", "54b8534e", "6108ed25", "630a8744", "85e33734", "8af48fa2",
      "a49317a6", "a5003404", "c39aa007", "d51af6a6",
      // was Marked Price and Discount: a plain 20% cut of a price
      "ac607371",
    ],
    [T.successive]: [
      "0619dce4", "0d5f8edf", "11977cc8", "1424d8b6", "181578e4", "1dba5fca", "1ec29ad6", "227ad83d",
      "236fb378", "352a3e15", "57ac4125", "5c9e9c59", "5dbd80e1", "5efc6f2d", "70431ed2", "83fb0e38",
      "93e7591e", "9526d083", "9723dc2a", "9e0fa65b", "a0795120", "b008fef1", "c0a70dac", "c741c646",
      "d5e2c047", "e08ba46c", "e2335453", "e7d793de", "e7db1765", "efbcf777", "f3b287bb", "fda3cf82",
      // was Percentage Word Problems: price up, consumption down
      "08d47231",
    ],
    [T.profit]: [
      "085bb090", "09e464d9", "0b7dfc07", "12d10181", "18a66db2", "2216c4b2", "24df2d5d", "25276f53",
      "2b85a37f", "3255049e", "351842fe", "379eae32", "3bc8225d", "40f8c7ed", "41d2da14", "52ed34ea",
      "56ab5d43", "60b75bba", "65503ec3", "66b83c5f", "6b90ee02", "6fb288dc", "7364ef59", "79147d03",
      "7dfe466e", "88399f80", "8c232877", "8c607a5f", "8d9310ba", "8f7889b0", "91728161", "9f0657bf",
      "a491799c", "b3c17a24", "c8f93a5c", "cbc3f487", "cc8a4ee3", "d0a71a35", "d5bf3b4f", "e9fb4596",
      "ea3a0dbd", "f9fcbe3e",
      // from Linear Equations (2026-12-22): a club's income and expenditure, surplus or deficit
      "fcaca400",
    ],
    [T.discount]: [
      "02946d4f", "0418eaea", "3da339f2", "3f26b4c9", "4117298e", "5006d7da", "60645750", "6ba9ad0e",
      "7b452f93", "a4943268", "aa93f108", "bf82af67", "d4f9ee73", "d6329ffd", "e05cf71b", "ec91a2fe",
      "f5d98907",
    ],
    [T.equivalent]: [
      // was Successive Discount and Marked Price
      "05f2c166", "077a6e1b", "2344e865", "39dd121e", "4012cded", "5ab9a594", "79afc856", "ad18bf9e",
      // was Successive Discounts and Offers: plain chains of discounts
      "081c9bf7", "134368ca", "1e7fe4f6", "4553b93c", "54bf27d4", "567665ec", "6644531c", "664d538c",
      "855dab5e", "89877425", "a91a8492", "ad7bf6f6", "b08ead38", "b88537f1", "b9867d84", "cc8b264a",
      "e2fa9672", "ee141a37", "fbdeed30",
    ],
    [T.schemes]: [
      // the four-scheme toy questions
      "0bbd6f15", "29f66c77", "3375d8d8", "3fd3df88", "50ed9daa", "5c174936", "818ead84", "83a387fa",
      "8ea10423", "9fe15d83", "acb0ff8c", "ccfcc2a8", "dc40749c", "de69fc44", "ea36a412", "f6684522",
      // four shops, one cooker
      "a0ff5666", "db4fb399",
      // buy some, get some free
      "459d8008", "9c058e70", "bd769547", "c978b9b7", "f59b4ccf",
      // order slabs and thresholds
      "d455716c", "8a9b3dca",
      // was Marked Price and Discount: slabs, half-price extras, a discount split over parts of the price
      "6e310d83", "726d3abc", "48d345b9",
    ],
    [T.weights]: [
      "1bcd2344", "230a7ef0", "23e2a707", "23fced71", "2602c74d", "30736161", "53a99afc", "8126f86a",
      "92ebc2d8", "95b808a4", "aad9b3a9", "b4077d6b", "b86a75d5", "d08d9d8a", "de5d6d1e",
    ],
  },
  expected: {
    [T.basics]: 26,
    [T.successive]: 33,
    [T.profit]: 43,
    [T.discount]: 17,
    [T.equivalent]: 27,
    [T.schemes]: 28,
    [T.weights]: 15,
  },
  total: 188,
};

export default plan;
