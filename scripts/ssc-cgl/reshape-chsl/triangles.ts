/**
 * Reshape plan: SSC CHSL Tier I Quantitative Aptitude "Triangles" (31 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 31 stems and solutions (2026-12-22) and solved every key by hand; no key is disputed and
 * no row opens with a Note. The ingest filed the rows under ten subtopics, seven of them with 1 to 4
 * rows (Angles 4, Parallels 3, Medians 2, Centres 2, and one row each for Congruent Triangles,
 * Pythagoras, the altitude to the hypotenuse and the sine rule). CHSL has far fewer rows than CGL, so
 * this cut is two pages. The first holds every row that is solved with angle facts or one right
 * triangle (angle sum and exterior angle, isosceles and congruent triangles, Pythagoras with the
 * altitude, the 30-60-90 sides and the right-triangle circumradius, then the centroid and the
 * centres). The second holds every row solved with a scale factor: the similarity tests, the
 * parallel-line ratio, areas as the square of the scale, and a parallel cut that halves an area.
 * 47f1998c is correct, but its stem and options carry a tab character where "\text" lost its "\t",
 * so it is not featured.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  angles: "Angles, Sides and Centres",
  similar: "Similar Triangles",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Triangles",
  subject: "Quantitative Aptitude",
  order: [T.angles, T.similar],
  byPrefix: {
    [T.angles]: [
      // angle sum, exterior angle, a bisector and an altitude
      "b24e58d4", "231870af", "693bccd0",
      // isosceles and congruent triangles
      "d28731e8", "c6996f35",
      // right triangles: Pythagoras, the altitude, 30-60-90, the circumradius
      "e68b124a", "9081d6f9", "9d5f1c07", "b0141fea",
      // medians, the centroid and the incentre
      "41f7f886", "f6baa29d", "650a62d0",
    ],
    [T.similar]: [
      // the similarity tests and the scale factor for lengths
      "9a0ecba6", "2aabe699", "18b9a8d9",
      // a line parallel to one side
      "7f797509", "a7f3679c", "096fbad8",
      // areas as the square of the scale factor
      "5c87e5a3", "6fbe924e", "06b0398c", "47f1998c", "95b7eb7f",
      "9a72593e", "3813dde9", "9979ef08", "e2a5f3ee", "1dac881a",
      // a parallel cut: half the area, the trapezoid left over
      "d2b57ea2", "ec4c676e", "0831a909",
    ],
  },
  expected: {
    [T.angles]: 12,
    [T.similar]: 19,
  },
  total: 31,
};

export default plan;
