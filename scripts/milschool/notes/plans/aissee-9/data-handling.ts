/**
 * Reshape plan: AISSEE Class 9 "Data Handling" (23 q, 2020-2022 and 2024-2026). Every key re-solved and
 * agreed; all nine figure rows read from their figures. Three pages: frequency words and bar graphs, then
 * mean, median and mode, then pie charts.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { graphs: "Frequency and Bar Graphs", mean: "Mean, Median and Mode", pie: "Pie Charts" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Data Handling",
  order: [T.graphs, T.mean, T.pie],
  byPrefix: {
    [T.graphs]: ["fcd69bac", "5d2bf4b7", "e8ab3a72", "70f23d82", "47b49af6"],
    [T.mean]: ["efb91a46", "bb257def", "be6bf7f5", "52d05ddb", "658ec225", "9549c1fb", "e4177f1b", "5d6b573e", "b9e1d97e", "ef6afe0a"],
    [T.pie]: ["6e0a256b", "95df7863", "a42e0e04", "ffb858f6", "d975d1ba", "71f281fb", "5b0313ad", "8775d746"],
  },
  expected: { [T.graphs]: 5, [T.mean]: 10, [T.pie]: 8 },
  total: 23,
};

export default plan;
