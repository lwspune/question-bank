import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Environment and Society, Brands, Logos and Symbols (9 q, 2015-2026), one /notes page:
 * hazard symbols, telling a true logo from its near copies, and designers, letterforms and
 * Olympic pictograms. Every key read against its figure 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Environment and Society",
  chapter: "Brands, Logos and Symbols",
  order: ["Logos, Symbols and Pictograms"],
  bySubtopic: {
    "Logos, Symbols and Pictograms": ["Logos", "Signs and road rules"],
  },
  expected: {
    "Logos, Symbols and Pictograms": 9,
  },
  total: 9,
};
export default plan;
