/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Geography "Indian Geography — Physical Features" (37 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 37 rows (2026-12-22, notes wave). The ingest left eight subtopics, six of them under 8 rows.
 * Cut here into four pages in teaching order: where India sits (neighbours, border lengths and the
 * island groups); the relief (the Himalaya, the plains and desert, the two coasts); the rivers
 * (Himalayan and peninsular systems, deltas and estuaries, lakes); and climate with soils and forests,
 * which use the relief and rivers taught before them. The one "Rivers, Lakes and Water Resources" row
 * (fd753e0e, what a tributary is) joins the rivers page. Never featured: 6e8f0147 (two pairs of
 * neighbours both beat China's border, Note) and 6951c5a2 (black soil and cropping, two defensible
 * options, Note). The dump holds 37 rows, the manifest's count; no PRIVATE row is known for this chapter.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  location: "Location, Neighbours and Islands",
  relief: "Mountains, Plateaus and Plains of India",
  rivers: "Indian Rivers, Lakes and Water Bodies",
  climate: "Climate, Soils and Vegetation of India",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Geography",
  chapter: "Indian Geography — Physical Features",
  order: [T.location, T.relief, T.rivers, T.climate],
  byPrefix: {
    [T.location]: [
      "2ccc541e", "5ad72e8a", "6e8f0147", "9026d206", "b6b67c30",
      "1bdf7d71", "37c4775d", "6d259e3a", "736f9351",
    ],
    [T.relief]: [
      "1f018f45", "419a5b74", "4a35b48e", "7f9ed3dc", "81c59ae2", "a72432b7", "b684c6cf", "c826f5ea",
      "e16af61f", "e79ebb3b", "fab7f3f5",
    ],
    [T.rivers]: ["0dcf5a22", "168c4de3", "6f592e8b", "a21e4abf", "aea52e90", "cc5b68fb", "fdb27a94", "fd753e0e"],
    [T.climate]: [
      "113eb5a7", "1517db5f", "4564b0de", "4799fe48", "c6ee8323",
      "1331c2d4", "6951c5a2",
      "034328bb", "cfe7d152",
    ],
  },
  expected: {
    [T.location]: 9,
    [T.relief]: 11,
    [T.rivers]: 8,
    [T.climate]: 9,
  },
  total: 37,
};

export default plan;
