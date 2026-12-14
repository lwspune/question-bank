/**
 * Reshape plan: MPSC State Services Prelims "Ancient India" (43 q). Every key re-solved.
 * Owner notices (grace in mocks; never featured): c049cd70 (Ashoka's Dhamma is in the major
 * rock edicts, MPSC keys the minor ones), f58ee881 (the Battle of Ten Kings option).
 * Not featured: ae44fa4c (its solution is only a language note), 3f4eedc2, 9a22d3f7 and
 * 6471fb0e (no stored solution).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Prehistory and the Indus Civilisation",
  t1: "The Vedic Age",
  t2: "Mahajanapadas, Magadha and the Mauryas",
  t3: "Guptas, Harsha and the Regional Dynasties",
  t4: "Literature, Art, Coins and Trade",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "History",
  chapter: "Ancient India",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["587fa066", "ac778b61", "232ab869", "dc418775", "0792563a", "4410fb21", "ae44fa4c"],
    [T.t1]: ["bb72849b", "5b01f2dc", "f58ee881", "dc218f85", "056aaa8a", "18f208f3"],
    [T.t2]: ["6e35e059", "386cf908", "9d4fe318", "90608a3c", "bd2119a8", "2555e24a", "ba6f7f0b", "f9031287", "0bb36de0", "c049cd70", "5338d04e"],
    [T.t3]: ["26bc9253", "a4fbcb92", "d90f5d09", "3f4eedc2", "507669af", "b41c458d", "68f45610", "81fc4ef4", "da8faf4c", "8ab95e16", "a93649f0"],
    [T.t4]: ["7d17cfbb", "c99f919c", "9a22d3f7", "3e9431a1", "6471fb0e", "50a9c7f6", "108e4c8a", "d87acb2e"],
  },
  expected: { [T.t0]: 7, [T.t1]: 6, [T.t2]: 11, [T.t3]: 11, [T.t4]: 8 },
  total: 43,
};

export default plan;
