import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Biotechnology: Principles and Processes (16 q, 2023-2026), re-cut for /notes into
 * two pages: the tools (restriction enzymes, vectors, competent hosts and other ways in); and the
 * process (isolating and cutting DNA, gel electrophoresis, PCR, bioreactors and downstream processing).
 * Every key re-derived 2026-12-16: all 16 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Biotechnology: Principles and Processes",
  order: ["Restriction Enzymes, Vectors and Hosts", "From Isolating DNA to the Product"],
  bySubtopic: {
    "Restriction Enzymes, Vectors and Hosts": ["Restriction Enzymes", "Cloning Vectors and Competent Host"],
    "From Isolating DNA to the Product": [
      "Isolation, Cutting and Amplification of DNA",
      "Insertion, Expression and Downstream Processing",
    ],
  },
  expected: {
    "Restriction Enzymes, Vectors and Hosts": 7,
    "From Isolating DNA to the Product": 9,
  },
  total: 16,
};
export default plan;
