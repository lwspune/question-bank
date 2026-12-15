import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Biotechnology and its Applications (14 q, 2023-2026), re-cut for /notes into two
 * pages: GM crops, Bt crops and RNA interference; and medicine, transgenic animals and ethics.
 * Every key re-derived 2026-12-16: all 14 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Biotechnology and its Applications",
  order: ["GM Crops, Bt Crops and RNA Interference", "Medicine, Transgenic Animals and Ethics"],
  bySubtopic: {
    "GM Crops, Bt Crops and RNA Interference": ["Biotechnological Applications in Agriculture"],
    "Medicine, Transgenic Animals and Ethics": ["Biotechnological Applications in Medicine", "Ethical Issues"],
  },
  expected: {
    "GM Crops, Bt Crops and RNA Interference": 5,
    "Medicine, Transgenic Animals and Ethics": 9,
  },
  total: 14,
};
export default plan;
