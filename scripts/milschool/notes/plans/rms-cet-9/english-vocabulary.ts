/**
 * Reshape plan: RMS CET Class 9 "Vocabulary" (76 q). Every key re-solved and agreed. Three pages.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Synonyms and Antonyms",
  t1: "One Word and Spelling",
  t2: "Idioms and Phrasal Verbs",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "English",
  chapter: "Vocabulary",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["1338174d", "339f3c81", "3cc8fad1", "4339410c", "464efd3e", "4ac7cfbd", "4d0015fe", "509e93ce", "60ff030a", "613ed68a", "61e1b507", "63d4921b", "6726afc0", "6e914a70", "6fdf68f6", "7a76c656", "828089dc", "8fbdc597", "907f0be2", "96924acf", "99969817", "acca7715", "aee14530", "b7b9b519", "b9ef3787", "c92c3deb", "cea5135e", "d1d983f4", "d416be06", "d43a46f7", "d7980d5b", "dedd6a4c", "dfa12893", "ef9ea8d2", "f11f262d", "f5d8faec", "f6c1b290"],
    [T.t1]: ["4a040942", "533b208c", "5400cb9e", "571209a5", "5e8d255f", "7f11b988", "843a5081", "84c39469", "862db0f4", "87b19953", "92e47deb", "98101a93", "b18f6411", "b292724f", "bffef831", "c429786f", "c507a788", "cf4de619", "d36327d2", "d608fd06", "e2931b7f", "e2ca5bd6", "e601a426", "e81db29b", "e8584dfe", "ebc05009"],
    [T.t2]: ["4faff6d8", "500a6b89", "58b3933f", "5a6b3ec5", "77127f11", "77ea3853", "8139ac69", "87949129", "b377545a", "d0afbbc4", "d0e8aee8", "d90184f1", "f42a46fe"],
  },
  expected: { [T.t0]: 37, [T.t1]: 26, [T.t2]: 13 },
  total: 76,
};

export default plan;
