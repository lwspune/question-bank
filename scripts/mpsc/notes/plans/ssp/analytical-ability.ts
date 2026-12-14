/**
 * Reshape plan: MPSC State Services Prelims "Analytical Ability" (46 q). Keys are MPSC's final keys, read against each stored solution; rows with no solution checked where a page features them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/saa.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Arrangements and Grouping",
  t1: "Ranking, Truth-Tellers and Data Sufficiency",
  t2: "Directions, Calendars, Cubes, Sets and Routes",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Reasoning and Aptitude",
  chapter: "Analytical Ability",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["7907b964", "c5182540", "d40d637f", "fc2cbd38", "04898c5d", "47b33d61", "9fe164ad", "7324c640", "da16acd2", "456840e7", "2fd92095", "61a68cf6", "256abe7f", "053785b8", "0c1fd00d", "4268d07e", "db29bd0e", "b616d981", "6fa8ba1e", "d2ccf506", "f8960350"],
    [T.t1]: ["6e222d11", "83da5781", "b50530e6", "bbf99156", "95c0bafc", "d35118ea", "8380c056", "275d2191", "903f4b3a", "92eee53f", "482817be", "8cc93a15", "b6006d02"],
    [T.t2]: ["973918c5", "d28e4e8c", "1f56501a", "5a6148c1", "c159c756", "55c5a62a", "ff7af9c2", "61faf3eb", "e55424cd", "2b9030f9", "937ad517", "bcfa5424"],
  },
  expected: { [T.t0]: 21, [T.t1]: 13, [T.t2]: 12 },
  total: 46,
};

export default plan;
