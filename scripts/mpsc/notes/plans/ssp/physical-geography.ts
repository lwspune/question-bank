/**
 * Reshape plan: MPSC State Services Prelims "Physical Geography" (68 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/spg.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Earth, Solar System and Time",
  t1: "Interior, Plates, Volcanoes and Rocks",
  t2: "Landforms and Oceans",
  t3: "Atmosphere, Heat and Moisture",
  t4: "Winds, Cyclones and El Nino",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Geography",
  chapter: "Physical Geography",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["1bdb31b0", "2b7c9f72", "845e3edd", "d7f97aa9", "b9341eed", "6a9a56e5", "714ce2ba", "38a1bc33", "2a2b5e91", "3a5e9ae6", "275c1c65", "96407fca", "c58bcfd6", "cd542b44", "027d61b7"],
    [T.t1]: ["88411ca2", "98f1b337", "a871824c", "859df929", "54fc46e5", "aad109af", "4a961536", "cb22fb67", "01d88765", "19d5ec6d", "fb069a1d", "87fbf0b4", "fdb1d65f", "6e663442", "99a7ad61", "1d53945c", "213b78fe", "6d7def86"],
    [T.t2]: ["d91421f2", "e5dc6d0b", "7189a6b4", "f4b2775a", "3f2fb0d3", "7b4be4c8", "a16734bd", "1b61ac92", "3ac3c8a5", "721439c1", "96329ae1", "b1b70bf8"],
    [T.t3]: ["c63f1974", "45e02a39", "fc1dbb89", "0d52f525", "e73fa8db", "e4af0470", "a3ac878f", "09b88339", "d535f02c", "b6d9c27d", "44f33063", "201fd81e", "9dfb7dfc"],
    [T.t4]: ["9909e674", "8c1acd90", "3b8b9979", "b005ed17", "70aae477", "42a773b7", "f11d3cab", "a1dc17eb", "de46b74d", "e19327ef"],
  },
  expected: { [T.t0]: 15, [T.t1]: 18, [T.t2]: 12, [T.t3]: 13, [T.t4]: 10 },
  total: 68,
};

export default plan;
