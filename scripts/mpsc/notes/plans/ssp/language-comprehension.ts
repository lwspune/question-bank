/**
 * Reshape plan: MPSC State Services Prelims "Language Comprehension" (119 q). Keys are MPSC final keys, read against each stored solution and the passage; rows with no solution solved by hand where a page features them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/slc.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "English Passages: Facts and Statements",
  t1: "English Passages: Words, Tone and Ideas",
  t2: "Marathi Passages",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Comprehension",
  chapter: "Language Comprehension",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["300d15d9", "a944a9de", "ecf930d5", "27f329ab", "4465280a", "65b824b7", "c51975d3", "d39636c7", "49f41662", "4b95a805", "74d1b272", "7a958761", "8533075a", "892f5e8b", "8b322030", "ff42b503", "6a3f8617", "827780b7", "d7726136", "dc81bad2", "99812d17", "b191d81f", "db82ef53", "dfbbee6b", "049bbad8", "370861cc", "64bd79f9", "a7f607eb", "124aefe4", "21df992c", "75770805", "a28f0273", "583f7e7c", "dabfee82", "e4c9dad9", "4140ba09", "87f3a2a1", "95098169", "583b2d4a", "5970f641", "6275253d", "6fd3a1d5", "ac3d1274", "0662e31f", "a257bfe0", "ed4aade7", "d94cfdbe"],
    [T.t1]: ["4e839af4", "7723d6a4", "4a3b8c6d", "79952e29", "80f347e0", "43709077", "6c3007fe", "74811f11", "b8f56f31", "f5e656bf", "9d849ebb", "579bd7a5", "164145a4", "372ba7d9", "d9124a73", "fa23f026", "7a6eff88", "abab7041", "0b8a7ef6", "56978412", "66f73584", "33d822e1", "92269c07", "e436f0f2", "227d0239", "34b52f11", "642e632c", "b0466dc3"],
    [T.t2]: ["1f4c022f", "3b025dd9", "514358ac", "7cb1f970", "244583fd", "8aa07428", "b37fd57d", "de05c374", "df11cfc5", "005c7591", "3fc6c097", "809158e4", "82a785b4", "f9b08feb", "097e469c", "286ea573", "5e63eb77", "c094f77c", "d710808f", "11ac0ecb", "35ca095b", "45e2f6d2", "c6c24b33", "c98f4562", "04777a4f", "7e0405d5", "9c88a7b4", "b54b43f0", "e3231e4d", "0abd252f", "a264badf", "ce3ffcf7", "d5865e8c", "f8bb3b88", "047d97b7", "53a1a306", "a436a61d", "ad480434", "d74ec807", "13dc47ef", "6481dc95", "7c6a8a1b", "c5bc103b", "ca28ed3b"],
  },
  expected: { [T.t0]: 47, [T.t1]: 28, [T.t2]: 44 },
  total: 119,
};

export default plan;
