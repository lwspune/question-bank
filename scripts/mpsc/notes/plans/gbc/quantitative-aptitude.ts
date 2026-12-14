/**
 * Reshape plan: MPSC Group B & C Prelims "Quantitative Aptitude" (59 q). Keys are MPSC's final keys, read against each stored solution; rows with no solution checked where a page features or teaches them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gqa.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Algebra, Indices and Surds",
  t1: "Mensuration and Geometry",
  t2: "Word Problems",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Reasoning and Aptitude",
  chapter: "Quantitative Aptitude",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["26f9121b", "604f3aef", "66b716c4", "a54727f9", "ab627955", "c4ccc226", "ca192766", "d402e1e1", "e579b4da", "f147ac0b", "f586916a", "2e7a5402", "65f4c394", "056dd690", "253a5e13", "85cb3f1c", "bf8eda03", "d34aa281", "d138021f", "f82b5cdd", "84edf867", "efe5f488", "9af88766"],
    [T.t1]: ["16e6f24c", "3da4ee79", "3e775346", "67e5ad04", "6fbabf34", "737602c5", "7a9eae65", "7b19fb70", "81c6496f", "93fdd52c", "b5f58ba1", "c71bed88", "c7497815", "df99ebdd", "9a077215", "e3762425", "9b181260", "eade7d8e", "13608a8e", "21974908", "3c3fc272", "079ba474"],
    [T.t2]: ["18a0f905", "26516414", "b75119f0", "059e031c", "43752840", "452ebe4b", "7e2123fe", "8991359c", "94c9c2b3", "b9ba4411", "17cf300c", "484ea655", "d8a5bb24", "ec5c843b"],
  },
  expected: { [T.t0]: 23, [T.t1]: 22, [T.t2]: 14 },
  total: 59,
};

export default plan;
