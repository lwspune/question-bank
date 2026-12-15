import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Goodwill: Nature and Valuation (13 q, 2023-2026), re-cut for /notes into two
 * pages: what goodwill is and the average profit method; and the super profit and capitalisation
 * methods. Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Goodwill: Nature and Valuation",
  order: ["Goodwill and the Average Profit Method", "Super Profit and Capitalisation"],
  bySubtopic: {
    "Goodwill and the Average Profit Method": ["Nature of Goodwill"],
    "Super Profit and Capitalisation": ["Methods of Valuation"],
  },
  byPrefix: {
    "Goodwill and the Average Profit Method": ["57b62183", "d8d351ec", "40789f01"],
  },
  expected: {
    "Goodwill and the Average Profit Method": 7,
    "Super Profit and Capitalisation": 6,
  },
  total: 13,
};
export default plan;
