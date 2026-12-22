/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Geography "Earth's Structure, Landforms and
 * Geological Time" (12 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 rows (2026-12-22, draft agent). Five small subtopics folded into two pages of six:
 * the inside of the Earth and the processes that work on its crust (layers, seismic waves, volcanism
 * as an inner force, weathering as an outer one); then the landforms those outer agents leave
 * (river and ice valleys, caves, desert forms, plateau types). Every key checked; none disputed,
 * no row flawed as printed.
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row by its old subtopic:
 * Earth's Interior, Crust and Plate Tectonics, Earthquakes and Seismic Waves, Volcanoes and Igneous
 * Activity, Weathering and Denudation (and any rocks or geological-time subtopic) -> interior;
 * Landforms and Mass Movements -> landforms.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  interior: "Earth's Interior and Geomorphic Processes",
  landforms: "Landforms of Rivers, Caves, Deserts and Plateaus",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Geography",
  chapter: "Earth's Structure, Landforms and Geological Time",
  order: [T.interior, T.landforms],
  byPrefix: {
    [T.interior]: [
      "dce837bc",
      "076d6f0f", "abc7e021",
      "da70f86c", "1e14144b", "64045b61",
    ],
    [T.landforms]: [
      "9f04a443", "878abab0",
      "51664a02",
      "91eb6f35", "6d60b144",
      "edae7b50",
    ],
  },
  expected: {
    [T.interior]: 6,
    [T.landforms]: 6,
  },
  total: 12,
};

export default plan;
