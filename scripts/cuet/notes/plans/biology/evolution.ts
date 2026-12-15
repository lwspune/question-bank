import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Evolution (14 q, 2023-2026), re-cut for /notes into two pages: the evidence
 * (fossils, homology and analogy, adaptive radiation); and the mechanism and the history of life
 * (Hardy-Weinberg, mutation and selection, the geological record, human evolution). The two
 * homology rows of "Biological Evolution" move to the evidence page by id.
 * Every key re-derived 2026-12-16: all 14 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Evolution",
  order: ["Evidence for Evolution and Adaptive Radiation", "Mechanism of Evolution and the History of Life"],
  bySubtopic: {
    "Evidence for Evolution and Adaptive Radiation": ["Evidences for Evolution", "Adaptive Radiation"],
    "Mechanism of Evolution and the History of Life": [
      "Mechanism of Evolution",
      "Origin and Evolution of Man",
      "Biological Evolution",
    ],
  },
  byPrefix: {
    "Evidence for Evolution and Adaptive Radiation": ["81ae3bbb", "e9384832"],
  },
  expected: {
    "Evidence for Evolution and Adaptive Radiation": 7,
    "Mechanism of Evolution and the History of Life": 7,
  },
  total: 14,
};
export default plan;
