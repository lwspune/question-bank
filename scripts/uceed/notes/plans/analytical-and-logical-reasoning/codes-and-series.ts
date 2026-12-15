import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Analytical and Logical Reasoning, Codes and Series (43 q), three /notes pages: number
 * series and patterns; letter and symbol codes; figure series. Every key read against its stem and
 * solution 2026-12-16: all agree with IIT Bombay's key.
 */
const plan: ReshapePlan = {
  subject: "Analytical and Logical Reasoning",
  chapter: "Codes and Series",
  order: ["Number Series and Patterns", "Letter and Symbol Codes", "Figure Series"],
  bySubtopic: {
    "Number Series and Patterns": ["Number patterns", "Symbol arithmetic"],
    "Letter and Symbol Codes": ["Letter codes"],
    "Figure Series": ["Figure series", "Transforming a pattern"],
  },
  expected: {
    "Number Series and Patterns": 16,
    "Letter and Symbol Codes": 16,
    "Figure Series": 11,
  },
  total: 43,
};
export default plan;
