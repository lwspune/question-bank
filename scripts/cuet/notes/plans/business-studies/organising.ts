import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Organising (18 q, 2023-2026), re-cut for /notes into two pages: the
 * organising process, organisation structures and formal and informal organisation; and
 * delegation and decentralisation. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Organising",
  order: ["Organising Process and Structures", "Delegation and Decentralisation of Authority"],
  bySubtopic: {
    "Organising Process and Structures": [
      "Organising Process and Importance",
      "Organisation Structure",
      "Formal and Informal Organisation",
    ],
    "Delegation and Decentralisation of Authority": ["Delegation and Decentralisation"],
  },
  expected: {
    "Organising Process and Structures": 11,
    "Delegation and Decentralisation of Authority": 7,
  },
  total: 18,
};
export default plan;
