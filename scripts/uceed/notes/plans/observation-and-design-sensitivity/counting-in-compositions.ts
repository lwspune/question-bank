import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Observation and Design Sensitivity, Counting in Compositions (47 q, 2015-2026), three
 * /notes pages: counting shapes in a figure; counting objects in a picture; counting types and
 * solids. Rows move by id where a subtopic held more than one kind of count. Every key read
 * against its stem and figure 2026-12-16: all agree with IIT Bombay's final key (2 grace rows keep
 * their notices and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Observation and Design Sensitivity",
  chapter: "Counting in Compositions",
  order: ["Counting Shapes in a Figure", "Counting Objects in a Picture", "Counting Types and Solids"],
  bySubtopic: {
    "Counting Shapes in a Figure": ["Counting shapes", "Counting intersections"],
    "Counting Objects in a Picture": ["Counting objects"],
    "Counting Types and Solids": ["Counting letters"],
  },
  byPrefix: {
    "Counting Objects in a Picture": ["9363a5ac", "e4a2fb5d", "cc0a9a88", "680608e6"],
    "Counting Types and Solids": [
      "bb013716",
      "4455c28f",
      "28f1dfbd",
      "e234b1b6",
      "2373cb78",
      "44a0415e",
      "a5d227ee",
      "698862d1",
      "acefbade",
      "c9f5d236",
      "278cbf33",
      "f07d50e3",
    ],
  },
  expected: {
    "Counting Shapes in a Figure": 18,
    "Counting Objects in a Picture": 14,
    "Counting Types and Solids": 15,
  },
  total: 47,
};
export default plan;
