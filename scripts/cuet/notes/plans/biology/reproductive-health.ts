import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Reproductive Health (11 q, 2023-2026), re-cut for /notes into two pages:
 * population and birth control; and MTP, sexually transmitted infections and infertility.
 * Every key re-derived 2026-12-16: all 11 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Reproductive Health",
  order: ["Contraception and Birth Control", "MTP, STIs and Assisted Reproduction"],
  bySubtopic: {
    "Contraception and Birth Control": ["Population Explosion and Birth Control"],
    "MTP, STIs and Assisted Reproduction": [
      "Medical Termination of Pregnancy",
      "Sexually Transmitted Infections",
      "Infertility",
    ],
  },
  expected: {
    "Contraception and Birth Control": 6,
    "MTP, STIs and Assisted Reproduction": 5,
  },
  total: 11,
};
export default plan;
