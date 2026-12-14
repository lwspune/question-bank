/**
 * Reshape plan: MPSC Group B & C Prelims "Chemistry" (65 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gch.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Atoms and the Periodic Table",
  t1: "Chemical Bonding and Solids",
  t2: "Metals, Ores and Alloys",
  t3: "Reactions and Electrochemistry",
  t4: "Chemistry in Everyday Life",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "General Science",
  chapter: "Chemistry",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["0dfea946", "f3b529f2", "f6956fdd", "146a7f31", "297a08e8", "9d81b692", "519deda2", "ea7ff33c", "dcf94be1", "8da60836", "51f3b64f", "71957281", "beaefbda", "37e944a0", "62fe7469", "c13cf411"],
    [T.t1]: ["6cfdc381", "e0a9b95e", "89eaa619", "0921a935", "10e89e26", "5e4ce72c", "3e4e35b8", "593ab171", "8bd4046a", "49c4a501", "791accb4", "9f017674"],
    [T.t2]: ["2c2028a1", "94d5663b", "95e4ced9", "9a2ef8e0", "7b38289c", "4fabd76c", "6ccbd614", "1e715813", "9564d8a0", "39258c51", "741a7076", "1ddd3acc", "34b0105d", "27d52505", "eb5db496", "fe6b4e90", "8a89b1b2"],
    [T.t3]: ["b75cd77f", "4b434abc", "225933bf", "b6ca83bc", "27f38a4d", "b69c62fa", "535fa831", "dcad01f8"],
    [T.t4]: ["2cbf3acf", "70f4cd3b", "88a65b91", "3d786e66", "4dced38f", "e1dd2f0a", "5c2b5365", "cb91d428", "26fec17d", "45d14277", "15a01da8", "e1b25215"],
  },
  expected: { [T.t0]: 16, [T.t1]: 12, [T.t2]: 17, [T.t3]: 8, [T.t4]: 12 },
  total: 65,
};

export default plan;
