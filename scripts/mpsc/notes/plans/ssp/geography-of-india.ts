/**
 * Reshape plan: MPSC State Services Prelims "Geography of India" (79 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sgi.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Location, Borders and Islands",
  t1: "Mountains, Plateaus and Plains",
  t2: "Rivers, Waterfalls and Dams",
  t3: "Climate, Soils and Forests",
  t4: "Minerals, Energy, Industry and Transport",
  t5: "Population and Census 2011",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Geography",
  chapter: "Geography of India",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5],
  byPrefix: {
    [T.t0]: ["c6126f59", "1a803c22", "cdf486f7", "a6e5e436", "f045e357", "474c1e9f", "2766980b", "1a35202a"],
    [T.t1]: ["1fbc6ba2", "7d8c41a0", "c0e4d467", "2e67fca4", "85bf6ab9", "bd099ff1", "749a504f", "91dc16a1", "195c002e", "b1293f46", "33e70a92", "0755faad", "2c588583"],
    [T.t2]: ["44418e06", "d664a8d2", "3ca7f456", "b751e42b", "3eb9aa23", "bb0b293b", "5a9950b0", "f5c01b54", "531a7fd0", "68d285d4", "69764a22", "e5f72ffa", "fc45c0b8", "63b3339c", "8dc8c9b3", "8455db11"],
    [T.t3]: ["e293942d", "0d83a235", "20b3144b", "8d6ddba6", "0f6267f3", "5ef3b1a1", "afe33e7d", "b84a808e", "feaabfd6", "8138499e", "48c7b128", "21788aa6"],
    [T.t4]: ["0812e990", "a6cddbf4", "531a33e4", "7847c999", "9b180cc4", "042f9e18", "ab4569b5", "e099ca9d", "482cacf3", "f472e8c3", "b223fd4f", "173fac5f", "06d682db", "f4d3bbe7", "0c85852e"],
    [T.t5]: ["421bf3ca", "102181a4", "94dfcd6f", "b82c4d9f", "b818388f", "ce938a0c", "17af9bcc", "18088c2b", "09c24a18", "428f82f8", "63689f2f", "d7070df5", "da451c49", "fabf8847", "d5e52c38"],
  },
  expected: { [T.t0]: 8, [T.t1]: 13, [T.t2]: 16, [T.t3]: 12, [T.t4]: 15, [T.t5]: 15 },
  total: 79,
};

export default plan;
