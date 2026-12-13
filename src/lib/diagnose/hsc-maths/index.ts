/**
 * "Find what's missing" over Maharashtra HSC Class 12 Mathematics (owner, 2026-12-13): every
 * chapter map the button runs on, one file per bank chapter as for HSC Physics and Chemistry. Its
 * basics come from the Maharashtra Class 11 course first (own course first), then any other course
 * that carries them.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { MATHEMATICAL_LOGIC } from "./mathematical-logic";
import { MATRICES } from "./matrices";
import { PAIR_OF_STRAIGHT_LINES } from "./pair-of-straight-lines";
import { TRIGONOMETRIC_FUNCTIONS } from "./trigonometric-functions";

export const HSC_MATHS_MAPS: readonly ChapterMap[] = [
  MATHEMATICAL_LOGIC,
  MATRICES,
  TRIGONOMETRIC_FUNCTIONS,
  PAIR_OF_STRAIGHT_LINES,
];

export const HSC_MATHS = configFromMaps(
  HSC_MATHS_MAPS,
  { exam: "Maharashtra HSC Class 12", subject: "Mathematics" },
  ["mh-hsc-12-maths", "mh-sb-11-maths"],
);
