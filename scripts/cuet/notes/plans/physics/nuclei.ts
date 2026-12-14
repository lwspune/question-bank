import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Nuclei (9 q, 2023-2026): four thin subtopics become one page.
 * Every key re-derived 2026-12-15: all 9 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Nuclei",
  order: ["Nuclear Size, Binding Energy, Nuclear Force and Fission"],
  bySubtopic: {
    "Nuclear Size, Binding Energy, Nuclear Force and Fission": [
      "Size of the Nucleus",
      "Mass-Energy and Nuclear Binding Energy",
      "Nuclear Force",
      "Nuclear Energy",
    ],
  },
  expected: { "Nuclear Size, Binding Energy, Nuclear Force and Fission": 9 },
  total: 9,
};
export default plan;
