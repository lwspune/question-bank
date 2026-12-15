import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Human Reproduction (12 q, 2023-2026), re-cut for /notes into two pages: the male
 * and female systems with gametogenesis; and the menstrual cycle, fertilisation, pregnancy and
 * parturition.
 * Every key re-derived 2026-12-16: all 12 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Human Reproduction",
  order: ["Reproductive Systems and Gametogenesis", "Menstrual Cycle, Fertilisation and Pregnancy"],
  bySubtopic: {
    "Reproductive Systems and Gametogenesis": [
      "The Male Reproductive System",
      "The Female Reproductive System",
      "Gametogenesis",
    ],
    "Menstrual Cycle, Fertilisation and Pregnancy": [
      "Menstrual Cycle",
      "Fertilisation and Implantation",
      "Pregnancy and Embryonic Development",
      "Parturition and Lactation",
    ],
  },
  expected: {
    "Reproductive Systems and Gametogenesis": 7,
    "Menstrual Cycle, Fertilisation and Pregnancy": 5,
  },
  total: 12,
};
export default plan;
