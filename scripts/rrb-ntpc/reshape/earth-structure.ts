/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Geography "Earth's Structure, Landforms and Geological Time" (9 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 9 rows (2026-12-22, notes wave). The ingest left six subtopics, none above 3 rows, so the chapter
 * is one page: the layers inside the Earth, then the plates with the volcanoes and earthquakes they make,
 * then the surface (weathering, the landforms each agent carves, mass movements). The one "Disaster
 * Management and Hazards" row (01812728, the avalanche) is a mass movement, so it sits here too. Never
 * featured: 80385e5d (the glacier's U-shaped valley; the tentative key printed A, Note). The graduate
 * transcripts hold 9 rows for this chapter, the dump's count; no PRIVATE row is known.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  structure: "Earth's Layers, Plates and Landforms",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Geography",
  chapter: "Earth's Structure, Landforms and Geological Time",
  order: [T.structure],
  byPrefix: {
    [T.structure]: [
      "763f8d70", "b760611a",
      "9d9a5169", "b9be47b8", "feb673a2", "befc9791",
      "6aaae589", "80385e5d", "01812728",
    ],
  },
  expected: {
    [T.structure]: 9,
  },
  total: 9,
};

export default plan;
