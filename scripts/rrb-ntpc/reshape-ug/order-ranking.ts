/**
 * Reshape plan: RRB NTPC Undergraduate Reasoning "Order, Ranking and Arrangement" (160 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 160 stems and solutions (2026-12-22). The ingest used three subtopics. "Linear and
 * Circular Seating" (64) held two methods: a row facing north is read left to right on the page,
 * a round table facing the centre needs left turned into clockwise first, so it splits into
 * "Linear Seating" (33) and "Circular Seating" (31). "Scheduling and Puzzles" (65) is every one a
 * stack of boxes, so it becomes "Box Stacking", and takes the three box stacks the ingest filed
 * under "Ranking and Position" (8df118ce, e04a525e, e7491d88). "Ranking and Position" keeps the
 * 28 rank questions (two ranks to a total, a rank turned to the other end, people between).
 * Teaching order: ranks, a row, a stack (a row stood on its end), then the circle.
 * Never featured: 798d7e64 (its solution opens with a Note: two stacks fit every clue).
 * No PRIVATE rows: the transcripts hold exactly 160 blocks for this chapter.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  ranks: "Ranking and Position",
  linear: "Linear Seating",
  boxes: "Box Stacking",
  circular: "Circular Seating",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  chapter: "Order, Ranking and Arrangement",
  subject: "Reasoning",
  order: [T.ranks, T.linear, T.boxes, T.circular],
  byPrefix: {
    [T.ranks]: [
      "04e93e67", "363a2464", "49de2889", "58d391b1", "5d764410", "758f563b", "8513d795",
      "8b1efe28", "aed66cb6", "d6d707ab", "d7030bee", "f86e93e7",
      "06c9f5fe", "2a313ceb", "33e56f92", "490d78c9", "6c3e3ccb", "6ea47207", "be56f7a3",
      "d803ade4", "e1154bc7",
      "096a4ae7", "29c5efb2", "605f920c", "6781e4d1", "77730dcc", "f4b9090b", "f560ae12",
    ],
    [T.linear]: [
      "07b1cec9", "1934912b", "198d1140", "532f08d2", "6815c2d3", "78c549f7", "b2ea1033",
      "cc3dfc8e", "f3b94422", "e600eda2", "d9d9303e",
      "053edd6e", "1d0c7186", "2146e7f3", "25b39c3d", "7d640f57", "6cc9227f", "baa02f8d",
      "bf366098", "fa61d7dd", "e8dcfb98",
      "022e18fa", "774edb6c", "796b174f", "99247e5f", "fb20cb4f", "45d05b92", "02b70129",
      "3f0c4de1", "885061b7", "7bc87c06", "4b1bb8c4", "d02b4d21",
    ],
    [T.boxes]: [
      "0f0b45be", "13bae616", "1a356d4e", "268ad412", "2f2618e0", "36a46b7a", "3a594ec3",
      "3f434d0b", "63d5fb22", "7fc47efb", "96655983", "9679f831", "97144c48", "a3c4e472",
      "e947d843", "f9b24796", "e04a525e", "3fe917e2", "c42236f4",
      "0763b286", "14018541", "183b1d5c", "22708cec", "2c2543e6", "33edf13c", "3b165df4",
      "43940aab", "43b1acb0", "53c38450", "6a722d51", "a335cab4", "b0b25e8d", "b4b87eb9",
      "b7e96a7b", "c1df818f", "ccf437e9", "d61e95b9", "ec150019", "fe96d48f", "e7491d88",
      "fd1b003c", "9b7321ee", "f9b8afd4", "1682c235", "4dcf68c7", "50123728", "0a309f72",
      "31381865", "8df118ce",
      "1016ddc0", "2b7e6c87", "37856a56", "56f68c5c", "798d7e64", "a2b91ede", "b0792b77",
      "b7a7fb87", "c37b76ff", "d748883b", "e395cc68", "f9d00268", "036efc13", "1d468356",
      "29df7cc1", "89173716", "acc9e417", "efb6721f", "70b78c10",
    ],
    [T.circular]: [
      "07c76b20", "24e13538", "395ec8f7", "744f4ef4", "7fd39147", "8a544f03", "9c76b8bd",
      "a7f773bd", "febcfd52",
      "059be2be", "17d010e4", "19ee7eb3", "3e517852", "473fbeb7", "51e6625d", "54921542",
      "8c350c5c", "9bdab3da", "ce4653aa", "e43a8728", "f9326c06",
      "25cac9cb", "2b487927", "bbef1407", "ee88e6dd", "8388339b", "89ee4ed9", "9dd3626b",
      "c1f4829b", "8fbf9f11", "1328ea99",
    ],
  },
  expected: {
    [T.ranks]: 28,
    [T.linear]: 33,
    [T.boxes]: 68,
    [T.circular]: 31,
  },
  total: 160,
};

export default plan;
