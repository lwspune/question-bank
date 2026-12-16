/**
 * Reshape plan: AISSEE Class 9 "Social Reform and the National Movement" (15 q, 2020-2026). Every key re-solved;
 * 76ef1635 carries a notice and 5496a292's key is disputed (Mountbatten was the first Governor General).
 * Two pages: social reform, the national movement.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  reform: "Social and Religious Reform",
  freedom: "The National Movement",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Social Science",
  chapter: "Social Reform and the National Movement",
  order: [T.reform, T.freedom],
  byPrefix: {
    [T.reform]: ["eb87371e", "707296d5", "f3e07bfe", "bbe51751", "71828c72"],
    [T.freedom]: ["b3d5a7c7", "76ef1635", "90f89805", "a7952e81", "c7c8de3e", "e55abbc3", "5496a292", "cac82f3c", "ecfb13c6", "5fe97836"],
  },
  expected: { [T.reform]: 5, [T.freedom]: 10 },
  total: 15,
};

export default plan;
