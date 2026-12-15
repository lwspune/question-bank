import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Practical and Scientific Knowledge, Mechanisms and Machines (51 q), four /notes pages:
 * levers and forces; gears, pulleys and screws; linkages and frames; motion and animation. Every
 * key read against its stem and solution 2026-12-16: all agree with IIT Bombay's key (1 grace row
 * keeps its notice and is never featured).
 */
const plan: ReshapePlan = {
  subject: "Practical and Scientific Knowledge",
  chapter: "Mechanisms and Machines",
  order: ["Levers and Forces", "Gears, Pulleys and Screws", "Linkages and Frames", "Motion and Animation"],
  bySubtopic: {
    "Levers and Forces": ["Levers", "Tension and compression", "Product usability"],
    "Gears, Pulleys and Screws": ["Gears and pulleys", "Screws and threads"],
    "Linkages and Frames": ["Linkages", "Knots"],
    "Motion and Animation": ["Motion and animation", "Matching a part to the whole"],
  },
  expected: {
    "Levers and Forces": 11,
    "Gears, Pulleys and Screws": 11,
    "Linkages and Frames": 12,
    "Motion and Animation": 17,
  },
  total: 51,
};
export default plan;
