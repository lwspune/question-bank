import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Business Studies, Staffing (20 q, 2023-2026), re-cut for /notes into two pages: the
 * meaning and process of staffing with recruitment; and selection, training and development.
 * Every key re-derived 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Business Studies",
  chapter: "Staffing",
  order: ["Staffing Process and Recruitment", "Selection, Training and Development"],
  bySubtopic: {
    "Staffing Process and Recruitment": ["Importance and Process of Staffing", "Recruitment"],
    "Selection, Training and Development": ["Selection", "Training and Development"],
  },
  expected: {
    "Staffing Process and Recruitment": 11,
    "Selection, Training and Development": 9,
  },
  total: 20,
};
export default plan;
