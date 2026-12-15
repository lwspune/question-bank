import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Marketing Management (21 q, 2023-2026), re-cut for /notes into two
 * pages: marketing philosophies, the marketing mix, pricing and place; and product, branding,
 * packaging and promotion. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Marketing Management",
  order: ["Marketing Concepts and the Marketing Mix", "Product, Packaging and Promotion"],
  bySubtopic: {
    "Marketing Concepts and the Marketing Mix": [
      "Marketing Concepts and Functions",
      "Marketing Mix",
      "Pricing",
      "Physical Distribution",
    ],
    "Product, Packaging and Promotion": ["Product, Branding and Packaging", "Promotion"],
  },
  expected: {
    "Marketing Concepts and the Marketing Mix": 11,
    "Product, Packaging and Promotion": 10,
  },
  total: 21,
};
export default plan;
