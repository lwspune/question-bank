/**
 * Reshape plan: AISSEE Class 6 "Data Handling" (10 q, 2020 and 2022). Every key re-solved and agreed;
 * one page (reading a table and a bar graph, differences, and totals).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { graphs: "Tables and Bar Graphs" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Data Handling",
  order: [T.graphs],
  byPrefix: {
    [T.graphs]: ["3b1fec26", "8f4ac673", "af9c204b", "d1257395", "ed97c36e", "3556bfd8", "53b26a05", "72277601", "b334e813", "d4b062d6"],
  },
  expected: { [T.graphs]: 10 },
  total: 10,
};

export default plan;
