/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Lines, Angles and Polygons" (18 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 18 stems and solutions (2026-12-22), viewed the six figures, and re-solved every key:
 * all agree, and no row opens with a Note. The ingest filed the rows under four subtopics (twelve
 * under Lines, Angles and Parallels, three under Interior and Exterior Angles of Polygons, two under
 * Regular Polygons, one under Angles, Parallels and Polygon Sums). Cut here by what the row needs:
 * angle pairs at one line and at two parallel lines cut by a transversal (with the algebra and the
 * triangle steps built on them), then the angles of a polygon (the two sums, each angle of a regular
 * polygon, sides from a sum, and the regular hexagon). The polygon page has six rows, below the usual
 * eight, but its rows share one method and do not fit the lines page.
 * No PRIVATE row is known (the dump's 18 rows equal the manifest's count and the transcripts' count);
 * if the dry run names one, file Lines, Angles and Parallels on the lines page and the three polygon
 * subtopics on the polygon page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  lines: "Lines, Angles and Parallels",
  polygons: "Polygon Angle Sums and Regular Polygons",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Lines, Angles and Polygons",
  order: [T.lines, T.polygons],
  byPrefix: {
    [T.lines]: [
      "e702f84f",
      "96c53bc6", "fb8aa41c", "c424287e", "5d649105", "a0cd61be",
      "ab161a95", "ae5c6b54", "d3546e46",
      "2146e9da", "f313fd99", "61c720cd",
    ],
    [T.polygons]: [
      "f753e6c6", "30f618e4", "a0f31fc0",
      "13a5ed03", "39dcd078",
      "905bb004",
    ],
  },
  expected: {
    [T.lines]: 12,
    [T.polygons]: 6,
  },
  total: 18,
};

export default plan;
