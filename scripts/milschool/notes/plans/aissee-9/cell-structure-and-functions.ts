/**
 * Reshape plan: AISSEE Class 9 "Cell: Structure and Functions" (5 q, 2020, 2021, 2024, 2025). Every key re-solved and agreed.
 * One page: the parts of a cell and how plant and animal cells differ, and organelles.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { cells: "Plant and Animal Cells" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Cell: Structure and Functions",
  order: [T.cells],
  byPrefix: {
    [T.cells]: ["5a5cff80", "cf1c5a28", "f5d43b61", "fa9d9442", "1db5d490"],
  },
  expected: { [T.cells]: 5 },
  total: 5,
};

export default plan;
