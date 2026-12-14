/**
 * Reshape plan: MPSC Group B & C Prelims "Non-Verbal Reasoning" (40 q). Keys are MPSC's final keys; figure rows have no stored solution, so each featured figure was checked against its image.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gnv.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Figure Series and Odd Figures",
  t1: "Paper Folding, Cubes and Dice",
  t2: "Counting, Embedded Figures and Diagrams",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Reasoning and Aptitude",
  chapter: "Non-Verbal Reasoning",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["0ac0a22e", "41dff03e", "4eb76e79", "5ad742e2", "655819bf", "7cee04f3", "81c70106", "915c99a3", "caabf606", "cf6bab93", "ead69a34", "0f9e6ff0", "19f94a4f", "e44f2e5a", "3112db1f"],
    [T.t1]: ["00fb36c3", "534e78ca", "597bd070", "87dafff8", "32f9b540", "45f00a33", "598a78fc", "71e6ed96", "94b91609", "c5ca206e", "fc013fdd", "81d18019", "8d7bff37"],
    [T.t2]: ["0eddadc7", "33ec3736", "76e43eb6", "97dbfce3", "c6c8ce82", "de635e9f", "e1091781", "7b5de88a", "c1db7fc0", "e081021e", "f65f4884", "ff61ac3c"],
  },
  expected: { [T.t0]: 15, [T.t1]: 13, [T.t2]: 12 },
  total: 40,
};

export default plan;
