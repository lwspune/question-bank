import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Accountancy, Spreadsheet (6 q, 2023-2026), one /notes page: cells, references and
 * ranges, financial functions and Paste Special, and charts. Every key re-derived 2026-12-15:
 * all agree.
 */
const plan: ReshapePlan = {
  subject: "Accountancy",
  chapter: "Spreadsheet",
  order: ["Working with a Spreadsheet"],
  bySubtopic: {
    "Working with a Spreadsheet": [
      "Cell References and Ranges",
      "Financial Functions",
      "Data Handling Commands",
      "Graphs and Charts",
    ],
  },
  expected: {
    "Working with a Spreadsheet": 6,
  },
  total: 6,
};
export default plan;
