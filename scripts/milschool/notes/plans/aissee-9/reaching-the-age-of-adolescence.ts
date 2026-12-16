/**
 * Reshape plan: AISSEE Class 9 "Reaching the Age of Adolescence" (9 q, 2020, 2022, 2024, 2025). Every key re-solved and agreed.
 * One page: the changes at puberty and the menstrual cycle, hormones and their glands, and sex determination and HIV.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { puberty: "Puberty and Hormones" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Reaching the Age of Adolescence",
  order: [T.puberty],
  byPrefix: {
    [T.puberty]: ["866105d0", "d1e655d6", "ea7ba233", "41c051a1", "75f0bb56", "cb193494", "78e52911", "92880e63", "d102b9c2"],
  },
  expected: { [T.puberty]: 9 },
  total: 9,
};

export default plan;
