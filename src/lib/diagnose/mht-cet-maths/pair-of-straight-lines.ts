/**
 * MHT-CET Maths Pair of Straight Lines: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { ANGLE_BETWEEN, DISTANCE, PARALLEL_DISTANCE, TRIANGLE_CENTRES } from "./straight-line";

const pl = learnChapter("pair-of-straight-lines");
const COMBINED = pl("C01", "Combined equation of two lines");
const SEPARATE = pl("C02", "Separate equations from the combined one");
const SLOPES = pl("C03", "Sum and product of slopes");
const ANGLE = pl("C04", "Angle between the lines");
const PAIRS_AT_ANGLE = pl("C05", "Pairs perpendicular or at an angle to given lines");
const TRIANGLES = pl("C06", "Triangles formed with a third line");
const BISECTORS = pl("C07", "Bisectors of the angles between the lines");
const GENERAL_PAIR = pl("C08", "When a general equation is a pair of lines");
const PARALLEL_PAIR = pl("C09", "Angle, parallel pair and point of intersection");

export const PAIR_OF_STRAIGHT_LINES: ChapterMap = {
  bankChapter: "Pair of Straight Lines",
  notes: "pair-of-straight-lines",
  skills: {
    "cetpsl-joint-equation-as-a-product": [COMBINED],
    "cetpsl-factorising-a-pair": [SEPARATE],
    "cetpsl-triangle-formed-with-a-third-line": [TRIANGLES, TRIANGLE_CENTRES],
    "cetpsl-sum-and-product-of-slopes": [SLOPES],
    "cetpsl-slope-ratio-identity": [SLOPES],
    "cetpsl-common-line-and-perpendicular-to-a-given-line": [SEPARATE, PAIRS_AT_ANGLE],
    "cetpsl-angle-formula-perpendicular-and-parallel": [ANGLE],
    "cetpsl-pair-at-a-given-angle-to-a-line": [PAIRS_AT_ANGLE, ANGLE_BETWEEN],
    "cetpsl-bisectors-of-the-pair": [BISECTORS],
    "cetpsl-condition-for-a-pair": [GENERAL_PAIR],
    "cetpsl-parallel-lines-and-their-distance": [PARALLEL_PAIR, PARALLEL_DISTANCE],
    "cetpsl-product-of-distances-from-a-point": [SEPARATE, DISTANCE],
  },
  cross: [],
};
