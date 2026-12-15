import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Visualization and Spatial Reasoning, Mazes and Paths (21 q), two /notes pages: one-stroke
 * figures and route counting; mazes, maps and tangled paths. Every row sat under "Tracing paths",
 * so the first page's rows move by id. Every key read against its stem and solution 2026-12-16: all
 * agree with IIT Bombay's key (1 grace row keeps its notice and is never featured).
 */
const plan: ReshapePlan = {
  subject: "Visualization and Spatial Reasoning",
  chapter: "Mazes and Paths",
  order: ["One-Stroke Figures and Route Counting", "Mazes, Maps and Tangled Paths"],
  bySubtopic: {
    "Mazes, Maps and Tangled Paths": ["Tracing paths"],
  },
  byPrefix: {
    "One-Stroke Figures and Route Counting": [
      "e88010e4",
      "377697a7",
      "3785e56f",
      "5cc9be6c",
      "c41be2e2",
      "56878a8f",
      "f5b878f9",
      "01741326",
      "0bb3dab1",
      "ca001259",
      "d920c3e2",
    ],
  },
  expected: {
    "One-Stroke Figures and Route Counting": 11,
    "Mazes, Maps and Tangled Paths": 10,
  },
  total: 21,
};
export default plan;
