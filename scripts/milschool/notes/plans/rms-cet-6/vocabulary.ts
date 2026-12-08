/**
 * Reshape plan: RMS CET Class 6 "Vocabulary" (49 q). Every key re-solved and agreed. e79442f9 (Busy) carries a notice and a1685335 (green hands) is a loose key; neither featured. Two pages: word meanings, spelling and idioms.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Word Meanings",
  t1: "Spelling and Idioms",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "English",
  chapter: "Vocabulary",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["8a717361", "44db06d2", "df91c630", "d89a7836", "fb7d2f65", "7ca654fc", "7dc7cced", "875e5f4e", "af75e0e7", "bdd93a52", "c2653539", "dbaf6a08", "35532437", "91ec2d62", "cf1c6fa2", "e79442f9", "6fbb3784", "bec0e27c", "d8660651", "ef74ec76", "dc3195be", "85864400", "6855d5cd", "d2f87460", "294a2b84", "19374bdc", "e0bbe589", "5e8ae9c3", "c3abc536", "fcea6225"],
    [T.t1]: ["b039174d", "c545454b", "681a86de", "c4b4869b", "862ba937", "5f13679e", "d4122295", "da33bf93", "91d12061", "724a8243", "e771ecf5", "a9897cb0", "4f2e653f", "8723e53a", "e51ad7e9", "d3af4f01", "a1685335", "a8e074f9", "b54920cd"],
  },
  expected: { [T.t0]: 30, [T.t1]: 19 },
  total: 49,
};

export default plan;
